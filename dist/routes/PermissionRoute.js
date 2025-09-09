import { Router } from "express";
import { PermissionController } from "../controllers/PermissionController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { canUserEditOrDelete } from "../middleware/permissionMiddleware.js";
const router = Router();
// Donner une permission → seul l'auteur peut donner
router.post("/:id", authMiddleware, canUserEditOrDelete("edit"), // optionnel : tu peux restreindre aux auteurs
PermissionController.givePermission);
// Retirer une permission
router.delete("/:id", authMiddleware, canUserEditOrDelete("edit"), // optionnel
PermissionController.revokePermission);
export default router;
//# sourceMappingURL=PermissionRoute.js.map