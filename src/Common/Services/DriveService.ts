import { IAppSettings } from "../Interfaces/IAppSettings";
import { CatalogItemUnion } from "../../CatalogSummary/Misc/CatalogItemUnion";
import { LogSeverity } from "../Misc/LogSeverity";
import { PropertyType } from "../Misc/PropertyType";
import { ScriptPropertiesKeyVault } from "../Misc/ScriptPropertiesKeyVault";
import { AppSettings } from "../Models/AppSettings";
import { DriveServiceBase } from "./DriveServiceBase";
import { GenericLogger } from "./GenericLogger";
import { PropertyService } from "./PropertyService";

export class DriveService extends DriveServiceBase {
    override log(severity: LogSeverity, message: string): void {
        GenericLogger.addLog(this.constructor.name, message, severity);
    }

    public getCatalogItems() : CatalogItemUnion[] {
        const fileName = PropertyService.getProperty<string>(ScriptPropertiesKeyVault.catalogStorageFilename, "string", PropertyType.Script);
        const catalogItems = this.get<CatalogItemUnion[]>(fileName);

        if (!catalogItems)
            throw new Error("No catalog items found!");

        catalogItems.forEach(item => {
            item.genres = Array.from(item.genres ?? []);
        });

        return catalogItems;
    }

    public getConfiguration() : IAppSettings {
        const fileName = this.createFileName("config", "json");
        const config = this.get<IAppSettings>(fileName);

        if (config) {
            this.log(LogSeverity.Info, "Configuration inicialized!");
            return new AppSettings(config);
        }

        this.moveFileToFolder(this.scriptFile, this.scriptFolder);
        const defaultPrimitiveConfig = this._createDefaultPrimitiveConfiguration(fileName);

        return new AppSettings(defaultPrimitiveConfig);
    }

    private _createDefaultPrimitiveConfiguration(fileName: string) : IAppSettings {
        const defaultConfig = new AppSettings().createDefault();
        this.scriptFolder.createFile(fileName, JSON.stringify(defaultConfig), "text/plain");

        this.log(LogSeverity.Info, "Default configuration created!");
        return defaultConfig;
    }
}