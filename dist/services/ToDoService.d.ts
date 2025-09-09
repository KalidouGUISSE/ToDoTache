import { Etat, type Tache } from "@prisma/client";
export declare class ToDoService {
    private repo;
    private prisma;
    constructor();
    getAllToDo(): Promise<Tache[]>;
    getById(id: number): Promise<Tache | null>;
    createTache(data: {
        titre: string;
        idAuteur: number;
        etat?: Etat;
    }): Promise<Tache>;
    deleteToDo(id: number): Promise<void>;
    changeEtat(id: number, etat: "EnCours" | "Archiver"): Promise<{
        id: number;
        etat: import("@prisma/client").$Enums.Etat;
        CreateDate: Date;
        UpdateDate: Date;
        titre: string;
        idAuteur: number;
    }>;
}
//# sourceMappingURL=ToDoService.d.ts.map