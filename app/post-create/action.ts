"use server";

export async function createPostAction(formData: FormData) {
    const title = formData.get("title");
    const content = formData.get("content");

    console.log("=== 서버 액션 작동 완료! ===");
    console.log("저정할 제목 : ", title);
    console.log("저장할 내용 : ", content);
    
}