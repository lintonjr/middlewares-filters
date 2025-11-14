import { Request, Response, NextFunction, RequestHandler } from "express";
import { Filter } from "./types";

/**
 * Aplica uma lista de filtros antes do handler.
 * Se qualquer filtro lançar erro, o errorHandler tratará.
 */
export function withFilters(filters: Filter[], handler: RequestHandler): RequestHandler {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            for (const f of filters) {
                await Promise.resolve(f(req));
            }
            return handler(req, res, next);
        } catch (err) {
            next(err);
        }
    };
}
