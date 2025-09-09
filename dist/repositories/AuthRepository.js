import { prisma } from "../prisma/client.js";
import bcrypt from "bcrypt";
export class AuthRepository {
    async findUserByLogin(login) {
        return prisma.user.findUnique({ where: { login } });
    }
    async verifyPassword(password, hash) {
        return bcrypt.compare(password, hash);
    }
}
//# sourceMappingURL=AuthRepository.js.map