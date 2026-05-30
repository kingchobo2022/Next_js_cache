"use server";

import { revalidateTag } from "next/cache";

export async function triggerCacheBoom() {
    revalidateTag("dogs-data", "max");
}