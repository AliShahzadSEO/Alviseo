"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addVendor(
  _prevState: { error?: string } | undefined,
  formData: FormData
) {
  const supabase = await createClient();

  const name = (formData.get("name") as string).trim();
  const budget = parseFloat(formData.get("budget_allocated") as string);

  if (!name) return { error: "Vendor name is required." };
  if (isNaN(budget) || budget < 0) return { error: "Enter a valid budget amount." };

  const { error } = await supabase
    .from("vendors")
    .insert({ name, budget_allocated: budget });

  if (error) return { error: error.message };

  revalidatePath("/backlink-tracking");
}
