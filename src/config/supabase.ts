import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseSecretKey) {
    throw new Error(
        "Variáveis de ambiente SUPABASE_URL e SUPABASE_SECRET_KEY são obrigatórias. " +
        "Copie o arquivo .env.example para .env e preencha os valores.",
    );
}

const supabase = createClient(supabaseUrl, supabaseSecretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
});

export default supabase;
