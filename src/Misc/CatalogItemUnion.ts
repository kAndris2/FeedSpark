import { IMovieCatalogItem, ISeriesCatalogItem } from "../Interfaces/IVideoCatalogItem";

interface ICatalogItemMap {
    movie: IMovieCatalogItem;
    series: ISeriesCatalogItem;
}

export type CatalogItemUnion = {
    [K in keyof ICatalogItemMap]:
        ICatalogItemMap[K] & { $type: K }
}[keyof ICatalogItemMap];