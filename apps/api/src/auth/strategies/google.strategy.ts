import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(config: ConfigService) {
    const clientID = config.get<string>('GOOGLE_CLIENT_ID');
    const clientSecret = config.get<string>('GOOGLE_CLIENT_SECRET');
    const apiUrl = config.get<string>('API_URL') ?? 'http://localhost:3001';

    // Fallback placeholders allow the API to boot without Google OAuth configured
    super({
      clientID: clientID || 'google-oauth-not-configured',
      clientSecret: clientSecret || 'google-oauth-not-configured',
      callbackURL: `${apiUrl}/api/auth/google/callback`,
      scope: ['email', 'profile'],
    });
  }

  validate(
    _accessToken: string,
    _refreshToken: string,
    profile: { id: string; displayName: string; emails: { value: string }[]; photos: { value: string }[] },
    done: VerifyCallback,
  ): void {
    const { id, displayName, emails, photos } = profile;
    done(null, {
      googleId: id,
      name: displayName,
      email: emails[0].value,
      avatar: photos?.[0]?.value,
    });
  }
}
