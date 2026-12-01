import { CatalogItemUnion } from "./ICatalogItem";

export interface ICatalogSummary {
    catalogItemTypeMap: Map<string, CatalogItemUnion[]>;
}