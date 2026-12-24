export interface ICatalogItem {
    $type: string;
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