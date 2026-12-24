import { CatalogItemUnion } from "../Misc/CatalogItemUnion";

export interface ICatalogSummary {
    catalogItemTypeMap: Map<string, CatalogItemUnion[]>;
}