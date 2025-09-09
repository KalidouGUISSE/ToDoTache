import {Etat, PrismaClient, type Tache} from "@prisma/client";
import type { IRepository } from "./Irepository.js";

export class ToDoRepository implements IRepository<Tache>{
    private prisma : PrismaClient = new PrismaClient;

    async findAll(): Promise<Tache[]> {
        const taches = await this.prisma.tache.findMany();
        return taches;
    }

    async findById(id: number): Promise<Tache | null>{
        return await this.prisma.tache.findUnique({
            where : {id},
            include: { auteur: true }
        })
    }

    // async create(data: Omit<Tache, "id">): Promise<Tache> {
    //     console.log(data);
    //     // return this.prisma.tache.create({ data });
    //     return this.prisma.tache.create({
    //         data: {
    //             titre: data.titre,
    //             auteur: {
    //                 connect: { id: data.idAuteur }
    //             }
    //         }
    //     });
    // }

    async create(data: { titre: string; idAuteur: number; etat?: Etat }): Promise<Tache> {
    return this.prisma.tache.create({
        data: {
            titre: data.titre,
            etat: data.etat ?? "EnCours",
            auteur: {
                connect: { id: data.idAuteur }   // 🔗 lien avec User existant
            }
        }
    });
}
    async update(
        id: number,
        data: Partial<Omit<Tache, "id" >>
    ): Promise<Tache> {
        return this.prisma.tache.update({ where: { id }, data });
    }

    async delete(id: number): Promise<void> {
        await this.prisma.tache.delete({ 
            where: { id } 
        })
    }
}