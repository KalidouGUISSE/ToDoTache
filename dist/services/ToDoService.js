// import { Tache } from "@prisma/client"
import { PrismaClient } from "@prisma/client";
import { ToDoRepository } from "../repositories/ToDoRepository.js";
export class ToDoService {
    repo;
    prisma = new PrismaClient;
    constructor() {
        this.repo = new ToDoRepository();
    }
    getAllToDo() {
        return this.repo.findAll();
    }
    getById(id) {
        return this.repo.findById(id);
    }
    // createTache(data: Omit<Tache, "id">): Promise<Tache> {
    //     return this.repo.create(data);
    // }
    // services/ToDoService.ts
    createTache(data) {
        return this.repo.create(data);
    }
    async deleteToDo(id) {
        await this.repo.delete(id);
    }
    async changeEtat(id, etat) {
        return this.prisma.tache.update({
            where: { id },
            data: { etat }
        });
    }
}
//# sourceMappingURL=ToDoService.js.map