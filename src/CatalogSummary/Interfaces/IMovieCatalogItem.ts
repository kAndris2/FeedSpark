import { IVideoCatalogItem } from "./IVideoCatalogItem";

export interface IMovieCatalogItem extends IVideoCatalogItem {
    releaseYear: number;
}