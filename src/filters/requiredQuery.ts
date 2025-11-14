import { Request } from "express";
import { Filter } from "./types";

/** Exige que a query contenha um parâmetro específico (ex.: ?q=...) */
export function requiredQuery(param: string): Filter {
    return (req: Request) => {
        const value = req.query[param];
        if (value === undefined || value === null || value === "") {
            const err = new Error(`Missing required query param: ${param}`);
            (err as any).status = 400;
            throw err;
        }
    };
}
