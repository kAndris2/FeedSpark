export interface IVideoCatalogItem {
    $type: string;
    quality: string;
    posterUrl: string;
    backdropUrl: string;
    rate: number;
    genres: string[];
    titleInfo: ITitleInfo;
    language: string;
}

export interface ITitleInfo {
    primaryTitle: string;
    secondaryTitle: string;
}