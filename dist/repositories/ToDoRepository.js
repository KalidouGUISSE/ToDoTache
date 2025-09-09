import { PrismaClient } from "@prisma/client";
export class ToDoRepository {
    prisma = new PrismaClient;
    async findAll() {
        const taches = await this.prisma.tache.findMany();
        return taches;
    }
    async findById(id) {
        return await this.prisma.tache.findUnique({
            where: { id },
            include: { auteur: true }
        });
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
    async create(data) {
        return this.prisma.tache.create({
            data: {
                titre: data.titre,
                etat: data.etat ?? "EnCours",
                auteur: {
                    connect: { id: data.idAuteur } // 🔗 lien avec User existant
                }
            }
        });
    }
    async update(id, data) {
        return this.prisma.tache.update({ where: { id }, data });
    }
    async delete(id) {
        await this.prisma.tache.delete({
            where: { id }
        });
    }
}
//# sourceMappingURL=ToDoRepository.js.map