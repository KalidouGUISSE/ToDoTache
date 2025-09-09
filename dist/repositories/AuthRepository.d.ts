export declare class AuthRepository {
    findUserByLogin(login: string): Promise<{
        id: number;
        name: string;
        login: string;
        password: string;
    } | null>;
    verifyPassword(password: string, hash: string): Promise<boolean>;
}
//# sourceMappingURL=AuthRepository.d.ts.map