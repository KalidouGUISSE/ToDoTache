import { NextFunction, Request, Response } from "express";
export declare class ToDoController {
    static getAll(_req: Request, res: Response): Promise<void>;
    static create(req: Request, res: Response, _next: NextFunction): Promise<Response<any, Record<string, any>>>;
    static delete(req: Request, res: Response, _next: NextFunction): Promise<void>;
    static getById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    static changeEtat(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=ToDoController.d.ts.map