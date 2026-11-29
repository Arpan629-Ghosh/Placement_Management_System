import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../errors/AppError.js";
import { TokenPayload } from "../types/middlewares/token.js";

export function verifyAccessToken(token: string): TokenPayload{
    try {
        
        return jwt.verify(token, env.jwtSecret) as TokenPayload;
        
    } catch (error) {
        throw new AppError(401, 'Invalid or expired access token');
    }
}