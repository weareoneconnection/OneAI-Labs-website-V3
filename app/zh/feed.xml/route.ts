import { feed } from "@/lib/insights";

export const dynamic = "force-static";
export const GET = () => feed("zh");
