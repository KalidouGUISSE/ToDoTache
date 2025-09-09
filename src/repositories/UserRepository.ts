import { prisma } from "../prisma/client.js";
import type { User } from "@prisma/client";
import type { IRepository } from "./Irepository.js";

export class UserRepository implements IRepository<User> {
    async findAll(): Promise<User[]> {
        return prisma.user.findMany();
    }

    async findById(id: number): Promise<User | null> {
        return prisma.user.findUnique({ where: { id } });
    }

    async create(data: Omit<User, "id">): Promise<User> {
        return prisma.user.create({ data });
    }

    async update(id: number, data: Partial<Omit<User, "id">>): Promise<User> {
        return prisma.user.update({ where: { id }, data });
    }

    async delete(id: number): Promise<void> {
        await prisma.user.delete({ where: { id } });
    }
}
