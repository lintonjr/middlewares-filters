import { Request, Response, NextFunction } from "express";

export interface AuthUser {
    id: string;
    role: "user" | "admin";
    name: string;
}

declare global {
    namespace Express {
        interface Request {
            user?: AuthUser;
        }
    }
}

/**
 * Auth simples:
 *  - Authorization: Bearer devtoken      => user comum
 *  - Authorization: Bearer admintoken    => admin
 */
export function auth(req: Request, _res: Response, next: NextFunction) {
    const header = req.header("Authorization") || "";
    const token = header.replace(/^Bearer\s+/i, "");

    if (!token) {
        const err = new Error("Missing Authorization header");
        (err as any).status = 401;
        return next(err);
    }

    if (token === "devtoken") {
        req.user = { id: "u1", role: "user", name: "Dev User" };
        return next();
    }

    if (token === "admintoken") {
        req.user = { id: "a1", role: "admin", name: "Admin User" };
        return next();
    }

    const err = new Error("Invalid token");
    (err as any).status = 401;
    return next(err);
}
