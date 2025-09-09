import jwt from "jsonwebtoken";
import { AuthRepository } from "../repositories/AuthRepository.js";
export declare class AuthService {
    private repo;
    constructor(repo: AuthRepository);
    login(login: string, password: string): Promise<{
        accessToken: string;
        refreshToken: string;
        user: {
            id: number;
            name: string;
            login: string;
            password: string;
        };
    }>;
    verifyAccessToken(token: string): Promise<string | jwt.JwtPayload>;
    verifyRefreshToken(token: string): Promise<string | jwt.JwtPayload>;
}
//# sourceMappingURL=AuthService.d.ts.map