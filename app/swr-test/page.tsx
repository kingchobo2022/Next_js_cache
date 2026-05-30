import Image from "next/image";
import { triggerCacheBoom } from "./action";

export default async function SWRTest() {
    const response = await fetch("https://dog.ceo/api/breeds/image/random", {
        cache: "force-cache",
        next: { tags : ["dogs-data"]},
    });

    const data = await response.json();

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-3xl shadow-3xl border text-center">
            <Image
                src={data.message}
                alt="cached dog"
                loading="eager"
                width={320}
                height={240}
                style={{ borderRadius: "8px", objectFit: "cover" }}
            />
            <form action={triggerCacheBoom}>
                <button className="mt-3 w-full bg-rose-600 text-white py-3 rounded-xl 
                font-bold hover:bg-rose-700 active:scale-95 transition-all shadow-md">
                    💥 즉시 캐시 폭파하기 (데이터 갱신)
                </button>
            </form>
        </div>
    );
}