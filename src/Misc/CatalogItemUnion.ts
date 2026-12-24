import { IMovieCatalogItem } from "../Interfaces/IMovieCatalogItem";
import { ISeriesCatalogItem } from "../Interfaces/ISeriesCatalogItem";

interface ICatalogItemMap {
    movie: IMovieCatalogItem;
    series: ISeriesCatalogItem;
}

export type CatalogItemUnion = {
    [K in keyof ICatalogItemMap]:
        ICatalogItemMap[K] & { $type: K }
}[keyof ICatalogItemMap];