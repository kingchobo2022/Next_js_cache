"use server";

export async function createPostWithValidation(prevState: any, formData: FormData) {
    const title = formData.get("title") as string; // 타입단언 type assertion
    const content = formData.get("content");

    if(!title || title.length < 2) {
        return {
            success: false,
            message: "❌ 제목은 최소 2글자 이상 입력하셔야 합니다!",
        };
    }

    console.log("=== 서버 액션 작동 완료! ===");
    console.log("저정할 제목 : ", title);
    console.log("저장할 내용 : ", content);

    return {
        success: true,
        message: "🎉 게시글이 성공적으로 등록되었습니다!",
    }
    
}