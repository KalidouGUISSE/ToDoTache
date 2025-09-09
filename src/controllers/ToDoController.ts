import { NextFunction, Request, Response } from "express";
// import { Tache } from "@prisma/client";
import { ToDoService } from "../services/ToDoService.js";
import { CreateTacheShema } from "../validator/ToDoValidator.js"; 
const service = new ToDoService();

export class ToDoController {

    static async getAll(_req: Request, res: Response) {
        try {
            const taches = await service.getAllToDo();
            res.json(taches);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    // static async create (req: Request, res : Response, _next: NextFunction ) {
    //     try {
            
    //         const data = CreateTacheShema.parse(req.body) as Omit<Tache, "id">;
        
    //         const tache = await service.createTache(data);
            
    //         res.status(201).json(tache);
    //     } catch (error: any) {
    //         const errors = error.errors ?? [{ message: error.message }];
    //         res.status(400).json({ errors });
    //     }
    // }

    static async create(req: Request, res: Response, _next: NextFunction) {
    try {
        const { titre } = CreateTacheShema.parse(req.body);

        if (!req.user) {
            return res.status(401).json({ error: "Utilisateur non authentifié" });
        }

        const tache = await service.createTache({
            titre,
            idAuteur: req.user.id,   // 🔑 récupéré depuis le JWT
            etat: "EnCours"
        });

        return res.status(201).json(tache);
    } catch (error: any) {
        const errors = error.errors ?? [{ message: error.message }];
        return res.status(400).json({ errors });
    }
}

    static async delete( req: Request, res: Response, _next: NextFunction ){
        try
        {
            const id: number = Number(req.params.id);
            await service.deleteToDo(id)
            return
            console.log('========================');
        }
        catch(err:any)
        {
            res.status(400).json({ error: err.message });
        }
    }

    static async getById(req: Request, res: Response){
        try 
        {
            const id: number = Number(req.params.id) 
            const tache = await service.getById(id);

            if (!tache) {
                return res.status(404).json({ error: "Tâche introuvable" });
            }

            return res.json(tache);
        } 
        catch (e: any) 
        {
            return res.status(204).json({error:e.message})
        }
    }


    static async changeEtat(req: Request, res: Response){
        try {
            const id = Number(req.params.id);
            const { etat } = req.body; // "EnCours" ou "Archiver"

            if (!etat || !["EnCours", "Archiver"].includes(etat)) {
                return res.status(400).json({ error: "Etat invalide" });
            }

            const tache = await service.changeEtat(id, etat as "EnCours" | "Archiver");
            return res.json(tache);

        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    }



}