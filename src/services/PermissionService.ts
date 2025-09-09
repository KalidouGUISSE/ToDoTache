// import prisma from "../config/prisma.js";
import { prisma } from "../prisma/client.js";


export class PermissionService {
  /**
   * Donner ou mettre à jour une permission sur une tâche
   */
  static async givePermission(
    tacheId: number,
    userId: number,
    canEdit: boolean,
    canDelete: boolean
  ) {
    return prisma.tachePermission.upsert({
      where: { userId_tacheId: { userId, tacheId } }, // clé composite unique
      update: { canEdit, canDelete },
      create: { tacheId, userId, canEdit, canDelete },
    });
  }

  /**
   * Retirer une permission
   */
  static async revokePermission(tacheId: number, userId: number) {
    return prisma.tachePermission.delete({
      where: { userId_tacheId: { userId, tacheId } },
    });
  }
}
