import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma/client.js";

type Action = "edit" | "delete";

interface PermissionCheckParams {
  userId: number;
  tacheId: number;
  action: Action;
}

/**
 * Vérifie si un utilisateur est autorisé à effectuer une action sur une tâche
 */
async function isUserAuthorized({ userId, tacheId, action }: PermissionCheckParams): Promise<boolean> {
  const tache = await prisma.tache.findUnique({
    where: { id: tacheId },
    include: { permissions: true }, // Assure-toi que ton modèle Prisma inclut bien une relation `permissions`
  });

  if (!tache) return false;

  // ✅ L’auteur a toujours tous les droits
  if (tache.idAuteur === userId) return true;

  // ✅ Vérifie si une permission spécifique existe
  const permission = tache.permissions.find((p) => p.userId === userId);
  if (!permission) return false;

  switch (action) {
    case "edit":
      return permission.canEdit;
    case "delete":
      return permission.canDelete;
    default:
      return false;
  }
}

/**
 * Middleware générique d’autorisation basé sur la tâche
 */
export function canUserEditOrDelete(action: Action) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.id;
      const tacheId = Number(req.params.id);

      if (!userId) {
        res.status(401).json({ error: "Utilisateur non authentifié" });
        return;
      }

      if (isNaN(tacheId)) {
        res.status(400).json({ error: "ID de tâche invalide" });
        return;
      }

      const authorized = await isUserAuthorized({ userId, tacheId, action });

      if (!authorized) {
        res.status(403).json({ error: "Accès refusé" });
        return;
      }

      next();
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Erreur interne du serveur" });
    }
  };
}
