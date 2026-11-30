import { CatalogItem } from "./ICatalogItem";

export interface ICatalogSummary {
    catalogItemTypeMap: Map<string, CatalogItem[]>;
    runDateStr: string;
}