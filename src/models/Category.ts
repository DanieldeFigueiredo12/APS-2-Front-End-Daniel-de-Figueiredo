import supabase from "../config/supabase.js";
import type { CategoryInput } from "../utils/validation.js";

async function findAll() {
    const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("display_order", { ascending: true });

    if (error) {
        throw error;
    }

    return data;
}

/** Retorna a categoria ou null caso não exista. */
async function findById(id: number) {
    const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("id", id)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
}

async function create(category: CategoryInput) {
    const { data, error } = await supabase
        .from("categories")
        .insert(category)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;
}

/** Retorna a categoria atualizada ou null caso não exista. */
async function update(id: number, category: CategoryInput) {
    const { data, error } = await supabase
        .from("categories")
        .update(category)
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
        .from("categories")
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
        .from("categories")
        .select("*")
        .or(`name.ilike.%${keyword}%,description.ilike.%${keyword}%`)
        .order("display_order", { ascending: true });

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
