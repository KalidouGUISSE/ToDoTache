import { prisma } from "../prisma/client.js";
import bcrypt from "bcrypt";

export class AuthRepository {
    async findUserByLogin(login: string) {
        return prisma.user.findUnique({ where: { login } });
    }

    async verifyPassword(password: string, hash: string) {
        return bcrypt.compare(password, hash);
    }
}
