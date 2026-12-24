import { ICatalogSettings } from "../Interfaces/ICatalogSettings";
import { ILogable } from "../../Common/Interfaces/ILogable";
import { CatalogCategory } from "../Misc/CatalogCategory";
import { CatalogItemUnion } from "../Misc/CatalogItemUnion";
import { LogSeverity } from "../../Common/Misc/LogSeverity";
import { CatalogSummary } from "../Models/CatalogSummary";
import { DriveService } from "../../Common/Services/DriveService";
import { GenericLogger } from "../../Common/Services/GenericLogger";

export class CatalogService implements ILogable {
    private readonly _driveService: DriveService;
    private readonly _catalogSettings: ICatalogSettings;

    constructor(driveService: DriveService, catalogSettings: ICatalogSettings) {
        this._driveService = driveService;
        this._catalogSettings = catalogSettings;
    }

    log(severity: LogSeverity, message: string): void {
        GenericLogger.addLog(this.constructor.name, message, severity);
    }

    public getSummaries() : CatalogSummary {
        const catalogItems = this._getRelevantCatalogItems();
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
            catalogItemTypeMap: summaryMap
        });
    }

    private _getRelevantCatalogItems() : CatalogItemUnion[] {
        const catalogItems = this._driveService.getCatalogItems();
        const genreBlackList = new Set(this._catalogSettings.genreBlackList);
        const typeFilter = new Set(this._catalogSettings.typeFilter);

         return catalogItems
            .filter(item => typeFilter.has(item.$type))
            .filter(item => !item.genres.some(genre => genreBlackList.has(genre)))
            .filter(item => !this._catalogSettings.preferredLanguage
                || this._catalogSettings.preferredLanguage === '*'
                || item.language.toLowerCase().includes(this._catalogSettings.preferredLanguage.toLowerCase()))
            .filter(item => item.$type !== 'movie'
                || item.releaseYear === 0
                || item.releaseYear >= this._catalogSettings.minimumMovieReleaseYearFilter);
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