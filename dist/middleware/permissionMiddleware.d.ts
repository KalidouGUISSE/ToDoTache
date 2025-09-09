import { Request, Response, NextFunction } from "express";
type Action = "edit" | "delete";
/**
 * Middleware générique d’autorisation basé sur la tâche
 */
export declare function canUserEditOrDelete(action: Action): (req: Request, res: Response, next: NextFunction) => Promise<void>;
export {};
//# sourceMappingURL=permissionMiddleware.d.ts.map