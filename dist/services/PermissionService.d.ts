export declare class PermissionService {
    /**
     * Donner ou mettre à jour une permission sur une tâche
     */
    static givePermission(tacheId: number, userId: number, canEdit: boolean, canDelete: boolean): Promise<{
        id: number;
        userId: number;
        tacheId: number;
        canEdit: boolean;
        canDelete: boolean;
    }>;
    /**
     * Retirer une permission
     */
    static revokePermission(tacheId: number, userId: number): Promise<{
        id: number;
        userId: number;
        tacheId: number;
        canEdit: boolean;
        canDelete: boolean;
    }>;
}
//# sourceMappingURL=PermissionService.d.ts.map