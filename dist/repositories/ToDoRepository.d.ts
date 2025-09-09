import { Etat, type Tache } from "@prisma/client";
import type { IRepository } from "./Irepository.js";
export declare class ToDoRepository implements IRepository<Tache> {
    private prisma;
    findAll(): Promise<Tache[]>;
    findById(id: number): Promise<Tache | null>;
    create(data: {
        titre: string;
        idAuteur: number;
        etat?: Etat;
    }): Promise<Tache>;
    update(id: number, data: Partial<Omit<Tache, "id">>): Promise<Tache>;
    delete(id: number): Promise<void>;
}
//# sourceMappingURL=ToDoRepository.d.ts.map