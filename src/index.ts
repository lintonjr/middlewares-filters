import express from "express";
import { logger } from "./middleware/logger";
import { auth } from "./middleware/auth";
import { errorHandler } from "./middleware/error";
import { withFilters } from "./filters/withFilters";
import { requireRole } from "./filters/roleFilter";
import { requiredQuery } from "./filters/requiredQuery";


const app = express();
app.use(express.json());

// Middleware global (todas as rotas passam aqui)
app.use(logger);

/**
 * ENDPOINT 1: GET /api/profile
 * - Passa pelo logger (global)
 * - Passa pelo auth (rota)
 * - Sem filtros extras
 * Teste:
 *  curl -H "Authorization: Bearer devtoken" http://localhost:3000/api/profile
 */
app.get("/api/profile", auth, (req, res) => {
    res.json({
        message: "Perfil do usuário autenticado",
        user: req.user
    });
});

/**
 * ENDPOINT 2: GET /api/admin/reports?q=...
 * - Passa pelo logger (global)
 * - Passa pelo auth (rota)
 * - Filtros: requireRole('admin') e requiredQuery('q')
 * Teste:
 *  curl -H "Authorization: Bearer admintoken" "http://localhost:3000/api/admin/reports?q=october"
 */
app.get(
    "/api/admin/reports",
    auth,
    withFilters(
        [requireRole("admin"), requiredQuery("q")],
        (req, res) => {
            res.json({
                message: `Relatório admin gerado com q='${req.query.q}'`,
            });
        }
    )
);

// Rota simples para ver servidor vivo (também passa pelo logger)
app.get("/health", (_req, res) => res.json({ ok: true }));

// Error handler (último)
app.use(errorHandler);

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => {
    console.log(`HTTP server running on http://localhost:${PORT}`);
});
