import { CatalogItemUnion } from "../Interfaces/ICatalogItem";
import { ICatalogSummary } from "../Interfaces/ICatalogSummary";
import { ISummary } from "../Interfaces/ISummary";

export class CatalogSummary implements ISummary, ICatalogSummary {
    catalogItemTypeMap!: Map<string, CatalogItemUnion[]>;
    runDateStr!: string;

    constructor(summary: ICatalogSummary) {
        Object.assign(this, summary);
    }

    count() : number {
        return Array.from(this.catalogItemTypeMap.values())
            .reduce((total, items) => total + items.length, 0);
    }
}