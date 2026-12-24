import { IAiStudioSettings } from "./IAiStudioSettings";
import { ILoggerSettings } from "./ILoggerSettings";
import { IYoutubeChannelInactivityCheckerSettings } from "../YouTube/ChannelInactivityCheck/Interfaces/IYoutubeChannelInactivityCheckerSettings";
import { IYoutubeSettings } from "./IYoutubeSettings";
import { ICatalogSettings } from "../CatalogSummary/Interfaces/ICatalogSettings";

export interface IAppSettings {
    loggerSettings: ILoggerSettings;
    aiStudioSettings: IAiStudioSettings;
    youtubeSettings: IYoutubeSettings;
    youtubeChannelInactivityCheckerSettings: IYoutubeChannelInactivityCheckerSettings;
    catalogSettings: ICatalogSettings;
}