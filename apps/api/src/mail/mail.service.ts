import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: nodemailer.Transporter;

  constructor(private config: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: config.get<string>('SMTP_HOST'),
      port: config.get<number>('SMTP_PORT') ?? 587,
      secure: false,
      auth: {
        user: config.get<string>('SMTP_USER'),
        pass: config.get<string>('SMTP_PASS'),
      },
    });
  }

  async sendVerification(email: string, name: string, token: string) {
    const url = `${this.config.get('FRONTEND_URL')}/auth/verify-email?token=${token}`;
    await this.send(email, 'Verify your CppMaster email', this.verifyTemplate(name, url));
  }

  async sendPasswordReset(email: string, name: string, token: string) {
    const url = `${this.config.get('FRONTEND_URL')}/auth/reset-password?token=${token}`;
    await this.send(email, 'Reset your CppMaster password', this.resetTemplate(name, url));
  }

  private async send(to: string, subject: string, html: string) {
    try {
      await this.transporter.sendMail({
        from: `"CppMaster" <${this.config.get('SMTP_FROM') ?? 'noreply@cppmaster.dev'}>`,
        to,
        subject,
        html,
      });
    } catch (err) {
      this.logger.error(`Failed to send email to ${to}`, err);
    }
  }

  private verifyTemplate(name: string, url: string) {
    return `
      <div style="font-family:Inter,sans-serif;max-width:480px;margin:auto;padding:32px;background:#050816;color:#e2e8f0;border-radius:16px">
        <h1 style="color:#818cf8">CppMaster</h1>
        <p>Hi ${name},</p>
        <p>Click the button below to verify your email address.</p>
        <a href="${url}" style="display:inline-block;margin:16px 0;padding:12px 28px;background:linear-gradient(to right,#6366f1,#4f46e5);color:#fff;border-radius:10px;text-decoration:none;font-weight:600">
          Verify Email
        </a>
        <p style="color:#64748b;font-size:12px">Link expires in 24 hours.</p>
      </div>`;
  }

  private resetTemplate(name: string, url: string) {
    return `
      <div style="font-family:Inter,sans-serif;max-width:480px;margin:auto;padding:32px;background:#050816;color:#e2e8f0;border-radius:16px">
        <h1 style="color:#818cf8">CppMaster</h1>
        <p>Hi ${name},</p>
        <p>Click the button below to reset your password.</p>
        <a href="${url}" style="display:inline-block;margin:16px 0;padding:12px 28px;background:linear-gradient(to right,#6366f1,#4f46e5);color:#fff;border-radius:10px;text-decoration:none;font-weight:600">
          Reset Password
        </a>
        <p style="color:#64748b;font-size:12px">Link expires in 1 hour. If you didn't request this, ignore this email.</p>
      </div>`;
  }
}
