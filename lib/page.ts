import { Page } from "@/types/page";
import { api } from "./api";

export async function getPage(siteId: number, slug: string){
    return api<Page>(`/api/public/pages?siteId=${siteId}&slug=&${slug}`);
}