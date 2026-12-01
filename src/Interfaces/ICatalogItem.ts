interface ICatalogItemMap {
    movie: IMovieCatalogItem;
    series: ISeriesCatalogItem;
}

export type CatalogItemUnion = {
    [K in keyof ICatalogItemMap]:
        ICatalogItemMap[K] & { $type: K }
}[keyof ICatalogItemMap];

export interface ICatalogItem {
    $type: string;
    originalTitle: string;
    publishedDate: Date;
}

export interface IVideoCatalogItem extends ICatalogItem {
    quality: string;
    posterUrl: string;
    backdropUrl: string;
    rate: number;
    genres: string[];
    titleInfo: ITitleInfo;
    language: string;
}

export interface IMovieCatalogItem extends IVideoCatalogItem {
    releaseYear: number;
}

export interface ISeriesCatalogItem extends IVideoCatalogItem {
    season: string;
}

export interface ITitleInfo {
    primaryTitle: string;
    secondaryTitle: string;
}