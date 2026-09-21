import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as argon2 from 'argon2';
import { v4 as uuid } from 'uuid';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { MailService } from '../mail/mail.service';
import { User } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
    private config: ConfigService,
    private mail: MailService,
  ) {}

  // ── Register ────────────────────────────────────────────────────────────

  async register(dto: RegisterDto) {
    const exists = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (exists) throw new ConflictException('Email already in use');

    const hash = await argon2.hash(dto.password);
    const verifyToken = uuid();

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        passwordHash: hash,
        emailVerifyToken: verifyToken,
      },
    });

    // Send verification email (non-blocking)
    void this.mail.sendVerification(user.email, user.name, verifyToken);

    return { message: 'Registration successful. Please verify your email.' };
  }

  // ── Login ───────────────────────────────────────────────────────────────

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user || !user.passwordHash)
      throw new UnauthorizedException('Invalid credentials');

    if (!user.emailVerified)
      throw new UnauthorizedException('Please verify your email first');

    const valid = await argon2.verify(user.passwordHash, dto.password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    return this.buildAuthResponse(user);
  }

  // ── Google OAuth callback ────────────────────────────────────────────────

  async googleLogin(profile: {
    googleId: string;
    email: string;
    name: string;
    avatar?: string;
  }) {
    let user = await this.prisma.user.findFirst({
      where: { OR: [{ googleId: profile.googleId }, { email: profile.email }] },
    });

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          name: profile.name,
          email: profile.email,
          googleId: profile.googleId,
          avatar: profile.avatar,
          provider: 'GOOGLE',
          emailVerified: true,
        },
      });
    } else if (!user.googleId) {
      // Existing local account — link Google
      user = await this.prisma.user.update({
        where: { id: user.id },
        data: { googleId: profile.googleId, avatar: user.avatar ?? profile.avatar, emailVerified: true },
      });
    }

    return this.buildAuthResponse(user);
  }

  // ── Verify email ─────────────────────────────────────────────────────────

  async verifyEmail(token: string) {
    const user = await this.prisma.user.findFirst({ where: { emailVerifyToken: token } });
    if (!user) throw new BadRequestException('Invalid verification token');

    await this.prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: true, emailVerifyToken: null },
    });

    return { message: 'Email verified successfully' };
  }

  // ── Forgot password ──────────────────────────────────────────────────────

  async forgotPassword(email: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    // Always return 200 to prevent email enumeration
    if (!user) return { message: 'If that email exists, a reset link was sent.' };

    const token = uuid();
    const expiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await this.prisma.user.update({
      where: { id: user.id },
      data: { resetPasswordToken: token, resetPasswordExpiry: expiry },
    });

    void this.mail.sendPasswordReset(user.email, user.name, token);
    return { message: 'If that email exists, a reset link was sent.' };
  }

  // ── Reset password ───────────────────────────────────────────────────────

  async resetPassword(token: string, newPassword: string) {
    const user = await this.prisma.user.findFirst({
      where: {
        resetPasswordToken: token,
        resetPasswordExpiry: { gt: new Date() },
      },
    });
    if (!user) throw new BadRequestException('Token invalid or expired');

    const hash = await argon2.hash(newPassword);
    await this.prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: hash, resetPasswordToken: null, resetPasswordExpiry: null },
    });

    return { message: 'Password updated successfully' };
  }

  // ── Helper ───────────────────────────────────────────────────────────────

  private buildAuthResponse(user: User) {
    const accessToken = this.jwt.sign(
      { sub: user.id, email: user.email, role: user.role },
      { expiresIn: this.config.get('JWT_EXPIRES_IN') ?? '7d' }
    );

    const {
      passwordHash: _ph,
      emailVerifyToken: _evt,
      resetPasswordToken: _rpt,
      resetPasswordExpiry: _rpe,
      createdAt,
      updatedAt: _ua,
      lastActiveDate,
      ...safeUser
    } = user;

    return {
      user: {
        ...safeUser,
        createdAt: createdAt.toISOString(),
        ...(lastActiveDate ? { lastActiveDate: lastActiveDate.toISOString() } : {}),
      },
      accessToken,
    };
  }
}
