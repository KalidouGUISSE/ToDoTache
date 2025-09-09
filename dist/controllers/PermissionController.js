import { PermissionService } from "../services/PermissionService.js";
export class PermissionController {
    static async givePermission(req, res) {
        try {
            const tacheId = Number(req.params.id);
            const { userId, canEdit, canDelete } = req.body;
            if (!userId) {
                return res.status(400).json({ error: "userId manquant" });
            }
            const permission = await PermissionService.givePermission(tacheId, userId, Boolean(canEdit), Boolean(canDelete));
            return res.json(permission);
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    }
    static async revokePermission(req, res) {
        try {
            const tacheId = Number(req.params.id);
            const { userId } = req.body;
            if (!userId) {
                return res.status(400).json({ error: "userId manquant" });
            }
            await PermissionService.revokePermission(tacheId, userId);
            return res.json({ message: "Permission retirée avec succès" });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    }
}
//# sourceMappingURL=PermissionController.js.map