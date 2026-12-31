import jwt from "jsonwebtoken";
import type { UserRole } from "@prisma/client";

const ACCESS_SECRET =
  process.env.JWT_ACCESS_SECRET || "mentorops-access-dev-secret";
const REFRESH_SECRET =
  process.env.JWT_REFRESH_SECRET || "mentorops-refresh-dev-secret";

export interface TokenPayload {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
}

export function signAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, ACCESS_SECRET, {
    expiresIn: (process.env.JWT_ACCESS_EXPIRES_IN || "15m") as jwt.SignOptions["expiresIn"],
  });
}

export function signRefreshToken(payload: TokenPayload): string {
  return jwt.sign(payload, REFRESH_SECRET, {
    expiresIn: (process.env.JWT_REFRESH_EXPIRES_IN || "7d") as jwt.SignOptions["expiresIn"],
  });
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, ACCESS_SECRET) as TokenPayload;
}

export function verifyRefreshToken(token: string): TokenPayload {
  return jwt.verify(token, REFRESH_SECRET) as TokenPayload;
}
