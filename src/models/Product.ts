import supabase from "../config/supabase.js";
import type { ProductInput } from "../utils/validation.js";

async function findAll() {
    const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("name", { ascending: true });

    if (error) {
        throw error;
    }

    return data;
}

/** Retorna o produto ou null caso não exista. */
async function findById(id: number) {
    const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
}

async function create(product: ProductInput) {
    const { data, error } = await supabase
        .from("products")
        .insert(product)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;
}

/** Retorna o produto atualizado ou null caso não exista. */
async function update(id: number, product: ProductInput) {
    const { data, error } = await supabase
        .from("products")
        .update(product)
        .eq("id", id)
        .select()
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
}

/** Retorna true se removeu, false se o registro não existia. */
async function remove(id: number) {
    const { data, error } = await supabase
        .from("products")
        .delete()
        .eq("id", id)
        .select();

    if (error) {
        throw error;
    }

    return data.length > 0;
}

async function searchByKeyword(keyword: string) {
    const { data, error } = await supabase
        .from("products")
        .select("*")
        .or(`name.ilike.%${keyword}%,description.ilike.%${keyword}%`)
        .order("name", { ascending: true });

    if (error) {
        throw error;
    }

    return data;
}

export default {
    findAll,
    findById,
    create,
    update,
    remove,
    searchByKeyword,
};
