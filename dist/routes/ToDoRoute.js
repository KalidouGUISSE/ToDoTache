import Router from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { ToDoController } from "../controllers/ToDoController.js";
import { canUserEditOrDelete } from "../middleware/permissionMiddleware.js";
const router = Router();
router.get("/", ToDoController.getAll);
router.get("/:id", ToDoController.getById);
// router.post("/",ToDoController.create);
// router.delete("/:id",ToDoController.delete);
// PATCH /ToDo/:id/etat
router.patch("/:id/etat", ToDoController.changeEtat);
export default router;
router.post("/", authMiddleware, ToDoController.create);
router.delete("/:id", authMiddleware, ToDoController.delete);
// // Modifier une tâche (auteur ou collaborateur avec canEdit)
// router.put("/:id", authMiddleware, canUserEditOrDelete("edit"), ToDoController.update);
// Supprimer une tâche (auteur ou collaborateur avec canDelete)
router.delete("/:id", authMiddleware, canUserEditOrDelete("delete"), ToDoController.delete);
//# sourceMappingURL=ToDoRoute.js.map