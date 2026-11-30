import { CatalogItemUnion } from "../Interfaces/ICatalogItem";
import { ILogable, LogSeverity } from "../Interfaces/ILogable";
import { DateHelper } from "../Misc/DateHelper";
import { CatalogSummary } from "../Models/CatalogSummary";
import { DriveService } from "./DriveService";
import { GenericLogger } from "./GenericLogger";

enum CatalogCategory {
    Movie = "movie",
    Series = "series"
}

export class CatalogService implements ILogable {
    private readonly _driveService: DriveService;

    constructor(driveService: DriveService) {
        this._driveService = driveService;
    }

    log(severity: LogSeverity, message: string): void {
        GenericLogger.addLog(this.constructor.name, message, severity);
    }

    public getSummaries() : CatalogSummary {
        const catalogItems = this._driveService.getCatalogItems();
        const summaryMap = new Map<string, CatalogItemUnion[]>();

        Object.keys(CatalogCategory)
            .filter(key => isNaN(Number(key)))
            .forEach(key => {
                const category = CatalogCategory[key as keyof typeof CatalogCategory];

                const filteredItems = catalogItems.filter(c => c.$type == category);
                this.log(LogSeverity.Info, `${category} found: ${filteredItems.length}`);

                const categoryName = this._getCatalogItemCategoryName(category);
                summaryMap.set(categoryName, filteredItems);
            });
        
        return new CatalogSummary({
            catalogItemTypeMap: summaryMap,
            runDateStr: DateHelper.getFormattedDateStr(new Date(), "yyyy.MM.dd")
        });
    }

    private _getCatalogItemCategoryName(category: string) : string {
        try {
            switch (category) {
                case CatalogCategory.Movie: return "Movies";
                case CatalogCategory.Series: return "Series";
                default: throw new Error(`Unknown catalog category! - ${category}`);
            }
        }
        catch (e: any) {
            this.log(LogSeverity.Error, e.message);
            throw e;
        }
    }
}