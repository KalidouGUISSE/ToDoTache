import { prisma } from "../prisma/client.js";
export class UserRepository {
    async findAll() {
        return prisma.user.findMany();
    }
    async findById(id) {
        return prisma.user.findUnique({ where: { id } });
    }
    async create(data) {
        return prisma.user.create({ data });
    }
    async update(id, data) {
        return prisma.user.update({ where: { id }, data });
    }
    async delete(id) {
        await prisma.user.delete({ where: { id } });
    }
}
//# sourceMappingURL=UserRepository.js.map