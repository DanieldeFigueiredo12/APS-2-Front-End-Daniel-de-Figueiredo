import type { Request, Response } from "express";
import Category from "../models/Category.js";
import { handleDatabaseError, parseId, sanitizeKeyword } from "../utils/http.js";
import { validateCategory } from "../utils/validation.js";

async function getAll(_req: Request, res: Response) {
    try {
        const categories = await Category.findAll();

        res.status(200).json(categories);
    } catch (error) {
        handleDatabaseError(res, error, "Erro ao buscar categorias.");
    }
}

async function getByKeyword(req: Request<{ keyword: string }>, res: Response) {
    const keyword = sanitizeKeyword(req.params.keyword);

    if (!keyword) {
        res.status(400).json({ message: "Palavra-chave não informada ou inválida." });
        return;
    }

    try {
        const categories = await Category.searchByKeyword(keyword);

        res.status(200).json(categories);
    } catch (error) {
        handleDatabaseError(res, error, "Erro ao pesquisar categorias.");
    }
}

async function getById(req: Request<{ id: string }>, res: Response) {
    const id = parseId(req.params.id);

    if (id === null) {
        res.status(400).json({ message: "ID da categoria inválido." });
        return;
    }

    try {
        const category = await Category.findById(id);

        if (!category) {
            res.status(404).json({ message: "Categoria não encontrada." });
            return;
        }

        res.status(200).json(category);
    } catch (error) {
        handleDatabaseError(res, error, "Erro ao buscar categoria.");
    }
}

async function create(req: Request, res: Response) {
    const validation = validateCategory(req.body, "create");

    if (!validation.ok) {
        res.status(400).json({ message: validation.message });
        return;
    }

    try {
        const category = await Category.create(validation.data);

        res.status(201).json(category);
    } catch (error) {
        handleDatabaseError(res, error, "Erro ao criar categoria.");
    }
}

async function update(req: Request<{ id: string }>, res: Response) {
    const id = parseId(req.params.id);

    if (id === null) {
        res.status(400).json({ message: "ID da categoria inválido." });
        return;
    }

    const validation = validateCategory(req.body, "update");

    if (!validation.ok) {
        res.status(400).json({ message: validation.message });
        return;
    }

    try {
        const category = await Category.update(id, validation.data);

        if (!category) {
            res.status(404).json({ message: "Categoria não encontrada." });
            return;
        }

        res.status(200).json(category);
    } catch (error) {
        handleDatabaseError(res, error, "Erro ao atualizar categoria.");
    }
}

async function remove(req: Request<{ id: string }>, res: Response) {
    const id = parseId(req.params.id);

    if (id === null) {
        res.status(400).json({ message: "ID da categoria inválido." });
        return;
    }

    try {
        const removed = await Category.remove(id);

        if (!removed) {
            res.status(404).json({ message: "Categoria não encontrada." });
            return;
        }

        res.status(200).json({ message: "Categoria removida com sucesso." });
    } catch (error) {
        handleDatabaseError(res, error, "Erro ao remover categoria.");
    }
}

export default {
    getAll,
    getById,
    getByKeyword,
    create,
    update,
    remove,
};
