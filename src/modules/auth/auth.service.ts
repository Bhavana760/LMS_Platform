import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../../config/db';
import { env } from '../../config/env';
import { RegisterInput, LoginInput } from './auth.schema';

export class AuthService {
    private static readonly SALT_ROUNDS = 10;

    static async register(input: RegisterInput) {
        const existingUser = await prisma.user.findUnique({
            where: { email: input.email },
        });

        if (existingUser) {
            throw new Error('User already exists');
        }

        const password_hash = await bcrypt.hash(input.password, this.SALT_ROUNDS);

        const user = await prisma.user.create({
            data: {
                email: input.email,
                password_hash,
                role: 'STUDENT',
            },
        });

        const { password_hash: _, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    static async login(input: LoginInput) {
        const user = await prisma.user.findUnique({
            where: { email: input.email },
        });

        if (!user || !(await bcrypt.compare(input.password, user.password_hash))) {
            throw new Error('Invalid email or password');
        }

        const accessToken = this.generateAccessToken(user.id, user.email, user.role);
        const refreshToken = this.generateRefreshToken(user.id);

        // Hash refresh token before storing
        const refreshTokenHash = await bcrypt.hash(refreshToken, this.SALT_ROUNDS);

        await prisma.refreshToken.create({
            data: {
                user_id: user.id,
                token_hash: refreshTokenHash,
                expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
            },
        });

        return { accessToken, refreshToken, user: { id: user.id, email: user.email, role: user.role } };
    }

    static async refresh(refreshToken: string) {
        const payload = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as { userId: string };

        const dbToken = await prisma.refreshToken.findFirst({
            where: { user_id: payload.userId },
            orderBy: { created_at: 'desc' },
        });

        if (!dbToken || !(await bcrypt.compare(refreshToken, dbToken.token_hash))) {
            throw new Error('Invalid refresh token');
        }

        if (dbToken.expires_at < new Date()) {
            await prisma.refreshToken.delete({ where: { id: dbToken.id } });
            throw new Error('Refresh token expired');
        }

        const user = await prisma.user.findUnique({ where: { id: payload.userId } });
        if (!user) throw new Error('User not found');

        const accessToken = this.generateAccessToken(user.id, user.email, user.role);
        return { accessToken };
    }

    static async logout(refreshToken: string) {
        try {
            const payload = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as { userId: string };

            const dbTokens = await prisma.refreshToken.findMany({
                where: { user_id: payload.userId },
            });

            for (const token of dbTokens) {
                if (await bcrypt.compare(refreshToken, token.token_hash)) {
                    await prisma.refreshToken.delete({ where: { id: token.id } });
                    break;
                }
            }
        } catch (error) {
            // Token might be invalid or expired, just proceed
        }
    }

    private static generateAccessToken(userId: string, email: string, role: string) {
        return jwt.sign({ userId, email, role }, env.JWT_ACCESS_SECRET, { expiresIn: '15m' });
    }

    private static generateRefreshToken(userId: string) {
        return jwt.sign({ userId }, env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
    }
}
