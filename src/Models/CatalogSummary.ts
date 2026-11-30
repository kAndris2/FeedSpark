import { CatalogItem } from "../Interfaces/ICatalogItem";
import { ISummary } from "../Interfaces/ISummary";

export class CatalogSummary implements ISummary {
    catalogItemTypeMap!: Map<string, CatalogItem[]>;
    runDateStr!: string;
    catalogItemCount!: number;

    count() : number {
        return Array.from(this.catalogItemTypeMap.values())
            .reduce((total, items) => total + items.length, 0);
    }
}