import { CatalogItemUnion } from "../Misc/CatalogItemUnion";
import { ICatalogSummary } from "../Interfaces/ICatalogSummary";
import { ISummary } from "../../Common/Interfaces/ISummary";

export class CatalogSummary implements ISummary, ICatalogSummary {
    catalogItemTypeMap!: Map<string, CatalogItemUnion[]>;

    constructor(summary: ICatalogSummary) {
        Object.assign(this, summary);
    }

    count() : number {
        return Array.from(this.catalogItemTypeMap.values())
            .reduce((total, items) => total + items.length, 0);
    }
}