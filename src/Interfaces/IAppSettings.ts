import { IAiStudioSettings } from "./IAiStudioSettings";
import { ICatalogSettings } from "./ICatalogSettings";
import { ILoggerSettings } from "./ILoggerSettings";
import { IYoutubeSettings } from "./IYoutubeSettings";

export interface IAppSettings {
    loggerSettings: ILoggerSettings;
    aiStudioSettings: IAiStudioSettings;
    youtubeSettings: IYoutubeSettings;
    catalogSettings: ICatalogSettings;
}