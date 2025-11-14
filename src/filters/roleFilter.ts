import { Request } from "express";
import { Filter } from "./types";

/** Exige que o usuário autenticado tenha um dos papéis informados */
export function requireRole(...allowed: Array<"user" | "admin">): Filter {
    return (req: Request) => {
        const role = req.user?.role;
        if (!role || !allowed.includes(role)) {
            const err = new Error("Forbidden: insufficient role");
            (err as any).status = 403;
            throw err;
        }
    };
}
