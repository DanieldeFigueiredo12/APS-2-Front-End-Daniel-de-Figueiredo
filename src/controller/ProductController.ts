import type { Request, Response } from "express";
import Product from "../models/Product.js";
import { handleDatabaseError, parseId, sanitizeKeyword } from "../utils/http.js";
import { validateProduct } from "../utils/validation.js";

async function getAll(_req: Request, res: Response) {
    try {
        const products = await Product.findAll();

        res.status(200).json(products);
    } catch (error) {
        handleDatabaseError(res, error, "Erro ao buscar produtos.");
    }
}

async function getByKeyword(req: Request<{ keyword: string }>, res: Response) {
    const keyword = sanitizeKeyword(req.params.keyword);

    if (!keyword) {
        res.status(400).json({ message: "Palavra-chave não informada ou inválida." });
        return;
    }

    try {
        const products = await Product.searchByKeyword(keyword);

        res.status(200).json(products);
    } catch (error) {
        handleDatabaseError(res, error, "Erro ao pesquisar produtos.");
    }
}

async function getById(req: Request<{ id: string }>, res: Response) {
    const id = parseId(req.params.id);

    if (id === null) {
        res.status(400).json({ message: "ID do produto inválido." });
        return;
    }

    try {
        const product = await Product.findById(id);

        if (!product) {
            res.status(404).json({ message: "Produto não encontrado." });
            return;
        }

        res.status(200).json(product);
    } catch (error) {
        handleDatabaseError(res, error, "Erro ao buscar produto.");
    }
}

async function create(req: Request, res: Response) {
    const validation = validateProduct(req.body, "create");

    if (!validation.ok) {
        res.status(400).json({ message: validation.message });
        return;
    }

    try {
        const product = await Product.create(validation.data);

        res.status(201).json(product);
    } catch (error) {
        handleDatabaseError(res, error, "Erro ao criar produto.");
    }
}

async function update(req: Request<{ id: string }>, res: Response) {
    const id = parseId(req.params.id);

    if (id === null) {
        res.status(400).json({ message: "ID do produto inválido." });
        return;
    }

    const validation = validateProduct(req.body, "update");

    if (!validation.ok) {
        res.status(400).json({ message: validation.message });
        return;
    }

    try {
        const product = await Product.update(id, validation.data);

        if (!product) {
            res.status(404).json({ message: "Produto não encontrado." });
            return;
        }

        res.status(200).json(product);
    } catch (error) {
        handleDatabaseError(res, error, "Erro ao atualizar produto.");
    }
}

async function remove(req: Request<{ id: string }>, res: Response) {
    const id = parseId(req.params.id);

    if (id === null) {
        res.status(400).json({ message: "ID do produto inválido." });
        return;
    }

    try {
        const removed = await Product.remove(id);

        if (!removed) {
            res.status(404).json({ message: "Produto não encontrado." });
            return;
        }

        res.status(200).json({ message: "Produto removido com sucesso." });
    } catch (error) {
        handleDatabaseError(res, error, "Erro ao remover produto.");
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
