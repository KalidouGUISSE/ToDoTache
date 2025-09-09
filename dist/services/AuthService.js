import jwt from "jsonwebtoken";
export class AuthService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async login(login, password) {
        const user = await this.repo.findUserByLogin(login);
        if (!user)
            throw new Error("Utilisateur introuvable");
        console.log('================');
        console.log(user);
        console.log(password);
        console.log(user.password);
        const valid = await this.repo.verifyPassword(password, user.password);
        console.log(valid);
        if (!valid)
            throw new Error("Mot de passe incorrect");
        const accessToken = jwt.sign({ id: user.id, login: user.login }, process.env.JWT_ACCESS_SECRET, // <-- doit avoir une valeur
        { expiresIn: "15m" });
        console.log(accessToken);
        const refreshToken = jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET, // <-- doit avoir une valeur
        { expiresIn: "7d" });
        return { accessToken, refreshToken, user };
    }
    async verifyAccessToken(token) {
        return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    }
    async verifyRefreshToken(token) {
        return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    }
}
//# sourceMappingURL=AuthService.js.map