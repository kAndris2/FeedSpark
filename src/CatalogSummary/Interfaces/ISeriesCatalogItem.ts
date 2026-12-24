import { IVideoCatalogItem } from "./IVideoCatalogItem";

export interface ISeriesCatalogItem extends IVideoCatalogItem {
    season: string;
}