import { Site } from "@/types/site";
import { api } from "./api";

export async function getSiteByHost(host: string): Promise<Site>{
    return api<Site>(`/api/public/site?host=${host}`)
}