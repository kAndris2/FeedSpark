import { IMovieCatalogItem } from "./IMovieCatalogItem";
import { ISeriesCatalogItem } from "./ISeriesCatalogItem";

export interface ICatalogItemMap {
    movie: IMovieCatalogItem;
    series: ISeriesCatalogItem;
}