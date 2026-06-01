"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createPostAction(formData: FormData) {

    // 로딩 상태를 확실히 눈으로 보기 위해 2초간 강제로 서버를 대기시킵니다.
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const title = formData.get("title");
    const content = formData.get("content");

    console.log("=== 서버 액션 작동 완료! ===");
    console.log("저정할 제목 : ", title);
    console.log("저장할 내용 : ", content);

    revalidatePath("/blog");

    redirect("/blog");
    
    
}