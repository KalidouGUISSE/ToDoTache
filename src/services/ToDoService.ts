// import { Tache } from "@prisma/client"
import {Etat, PrismaClient, type Tache} from "@prisma/client";

import  { ToDoRepository } from "../repositories/ToDoRepository.js";

export class ToDoService {
    private repo: ToDoRepository;
    private prisma : PrismaClient = new PrismaClient;
    

    constructor() {
        this.repo = new ToDoRepository();
    }

     getAllToDo(): Promise<Tache[]> {
        return this.repo.findAll();
    }

    getById(id: number): Promise<Tache | null> {
        return this.repo.findById(id)
    }


    // createTache(data: Omit<Tache, "id">): Promise<Tache> {
    //     return this.repo.create(data);
    // }

    // services/ToDoService.ts
createTache(data: { titre: string; idAuteur: number; etat?: Etat }): Promise<Tache> {
    return this.repo.create(data);
}


    async deleteToDo(id: number): Promise<void> {
        await this.repo.delete(id);
    }

    async changeEtat(id: number, etat: "EnCours" | "Archiver") {
        return this.prisma.tache.update({
            where: { id },
            data: { etat }
        });
    }


}