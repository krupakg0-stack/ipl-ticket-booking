import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qhsrcrxgvgtzjggcnslb.supabase.co";
const supabaseKey = "sb_publishable_e6wutEXOCziscSPECi9uIw_je3rLyi0";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
