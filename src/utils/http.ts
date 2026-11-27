import type { Response } from "express";

/** Converte o parâmetro de rota em ID numérico válido (inteiro positivo) ou null. */
export function parseId(value: unknown): number | null {
    if (typeof value !== "string" || !/^\d+$/.test(value)) {
        return null;
    }

    const id = Number(value);

    return Number.isSafeInteger(id) && id > 0 ? id : null;
}

/**
 * Remove caracteres que têm significado na sintaxe de filtros do PostgREST
 * (vírgula, parênteses, %, *, aspas, barra invertida, _) para evitar
 * injeção de filtros na busca por palavra-chave.
 */
export function sanitizeKeyword(value: unknown): string {
    if (typeof value !== "string") {
        return "";
    }

    return value.replace(/[,()%*_"'\\]/g, " ").replace(/\s+/g, " ").trim();
}

/** Traduz erros do Postgres/Supabase para respostas HTTP adequadas. */
export function handleDatabaseError(
    res: Response,
    error: unknown,
    fallbackMessage: string,
): void {
    const code =
        typeof error === "object" && error !== null && "code" in error
            ? String((error as { code: unknown }).code)
            : "";

    console.error(`${fallbackMessage} `, error);

    switch (code) {
        case "23503": // foreign_key_violation
            res.status(409).json({
                message: "Operação inválida: violação de relacionamento (chave estrangeira).",
            });
            return;
        case "23505": // unique_violation
            res.status(409).json({ message: "Já existe um registro com esses dados." });
            return;
        case "23502": // not_null_violation
        case "23514": // check_violation
        case "22P02": // invalid_text_representation
            res.status(400).json({ message: "Dados inválidos." });
            return;
        default:
            res.status(500).json({ message: fallbackMessage });
    }
}
