import { ICatalogTitleInfo } from "./ICatalogTitleInfo";

export interface IVideoCatalogItem {
    $type: string;
    quality: string;
    posterUrl: string;
    backdropUrl: string;
    rate: number;
    genres: string[];
    titleInfo: ICatalogTitleInfo;
    language: string;
}