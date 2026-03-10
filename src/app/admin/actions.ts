"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createAgent(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const tags = (formData.get("tags") as string)
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const imageFile = formData.get("image") as File;
  let image_url: string | null = null;

  if (imageFile && imageFile.size > 0) {
    const ext = imageFile.name.split(".").pop();
    const fileName = `${Date.now()}.${ext}`;
    const { error } = await supabase.storage
      .from("agent-images")
      .upload(fileName, imageFile);

    if (!error) {
      const { data } = supabase.storage
        .from("agent-images")
        .getPublicUrl(fileName);
      image_url = data.publicUrl;
    }
  }

  await supabase.from("agents").insert({
    name: formData.get("name") as string,
    emoji: (formData.get("emoji") as string) || "🤖",
    description: formData.get("description") as string,
    detail: (formData.get("detail") as string) || null,
    tags,
    link: (formData.get("link") as string) || null,
    image_url,
    status: formData.get("status") as string,
    sort_order: parseInt(formData.get("sort_order") as string) || 0,
  });

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function updateAgent(id: string, formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const tags = (formData.get("tags") as string)
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const imageFile = formData.get("image") as File;
  let image_url: string | undefined;

  if (imageFile && imageFile.size > 0) {
    const ext = imageFile.name.split(".").pop();
    const fileName = `${Date.now()}.${ext}`;
    const { error } = await supabase.storage
      .from("agent-images")
      .upload(fileName, imageFile);

    if (!error) {
      const { data } = supabase.storage
        .from("agent-images")
        .getPublicUrl(fileName);
      image_url = data.publicUrl;
    }
  }

  const updateData: Record<string, unknown> = {
    name: formData.get("name") as string,
    emoji: (formData.get("emoji") as string) || "🤖",
    description: formData.get("description") as string,
    detail: (formData.get("detail") as string) || null,
    tags,
    link: (formData.get("link") as string) || null,
    status: formData.get("status") as string,
    sort_order: parseInt(formData.get("sort_order") as string) || 0,
  };

  if (image_url) {
    updateData.image_url = image_url;
  }

  // 이미지 삭제 요청
  if (formData.get("remove_image") === "true" && !image_url) {
    updateData.image_url = null;
  }

  await supabase.from("agents").update(updateData).eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath(`/agents/${id}`);
  redirect("/admin");
}

export async function deleteAgent(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  await supabase.from("agents").delete().eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
