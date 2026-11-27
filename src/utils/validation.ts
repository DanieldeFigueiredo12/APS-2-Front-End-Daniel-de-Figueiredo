export type ValidationResult<T> =
    | { ok: true; data: T }
    | { ok: false; message: string };

function isPlainObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

// =================
// Category
// =================
export type CategoryInput = {
    name?: string;
    description?: string;
    icon?: string;
    display_order?: number;
    active?: boolean;
};

export function validateCategory(
    body: unknown,
    mode: "create" | "update",
): ValidationResult<CategoryInput> {
    if (!isPlainObject(body)) {
        return { ok: false, message: "Corpo da requisição inválido." };
    }

    const data: CategoryInput = {};

    if (body.name !== undefined) {
        if (typeof body.name !== "string" || body.name.trim() === "") {
            return { ok: false, message: "O campo 'name' deve ser um texto não vazio." };
        }
        data.name = body.name.trim();
    } else if (mode === "create") {
        return { ok: false, message: "O campo 'name' é obrigatório." };
    }

    if (body.description !== undefined) {
        if (typeof body.description !== "string") {
            return { ok: false, message: "O campo 'description' deve ser um texto." };
        }
        data.description = body.description.trim();
    }

    if (body.icon !== undefined) {
        if (typeof body.icon !== "string") {
            return { ok: false, message: "O campo 'icon' deve ser um texto." };
        }
        data.icon = body.icon.trim();
    }

    if (body.display_order !== undefined) {
        if (!Number.isInteger(body.display_order) || (body.display_order as number) < 0) {
            return { ok: false, message: "O campo 'display_order' deve ser um inteiro maior ou igual a 0." };
        }
        data.display_order = body.display_order as number;
    }

    if (body.active !== undefined) {
        if (typeof body.active !== "boolean") {
            return { ok: false, message: "O campo 'active' deve ser verdadeiro ou falso." };
        }
        data.active = body.active;
    }

    if (mode === "update" && Object.keys(data).length === 0) {
        return { ok: false, message: "Nenhum campo válido informado para atualização." };
    }

    return { ok: true, data };
}

// =================
// Product
// =================
export type ProductInput = {
    category_id?: number;
    name?: string;
    description?: string;
    price?: number;
    active?: boolean;
};

export function validateProduct(
    body: unknown,
    mode: "create" | "update",
): ValidationResult<ProductInput> {
    if (!isPlainObject(body)) {
        return { ok: false, message: "Corpo da requisição inválido." };
    }

    const data: ProductInput = {};

    if (body.category_id !== undefined) {
        if (!Number.isInteger(body.category_id) || (body.category_id as number) <= 0) {
            return { ok: false, message: "O campo 'category_id' deve ser um inteiro positivo." };
        }
        data.category_id = body.category_id as number;
    } else if (mode === "create") {
        return { ok: false, message: "O campo 'category_id' é obrigatório." };
    }

    if (body.name !== undefined) {
        if (typeof body.name !== "string" || body.name.trim() === "") {
            return { ok: false, message: "O campo 'name' deve ser um texto não vazio." };
        }
        data.name = body.name.trim();
    } else if (mode === "create") {
        return { ok: false, message: "O campo 'name' é obrigatório." };
    }

    if (body.description !== undefined) {
        if (typeof body.description !== "string") {
            return { ok: false, message: "O campo 'description' deve ser um texto." };
        }
        data.description = body.description.trim();
    }

    if (body.price !== undefined) {
        if (typeof body.price !== "number" || !Number.isFinite(body.price) || body.price < 0) {
            return { ok: false, message: "O campo 'price' deve ser um número maior ou igual a 0." };
        }
        data.price = body.price;
    } else if (mode === "create") {
        return { ok: false, message: "O campo 'price' é obrigatório." };
    }

    if (body.active !== undefined) {
        if (typeof body.active !== "boolean") {
            return { ok: false, message: "O campo 'active' deve ser verdadeiro ou falso." };
        }
        data.active = body.active;
    }

    if (mode === "update" && Object.keys(data).length === 0) {
        return { ok: false, message: "Nenhum campo válido informado para atualização." };
    }

    return { ok: true, data };
}
