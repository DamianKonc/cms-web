import { Block } from "./block";

export interface Page{
    id: number;
    slug: string;
    title: string;
    blocks: Block[];
}