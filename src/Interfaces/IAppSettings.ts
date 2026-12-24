import { IAiStudioSettings } from "./IAiStudioSettings";
import { ICatalogSettings } from "./ICatalogSettings";
import { ILoggerSettings } from "./ILoggerSettings";
import { IYoutubeChannelInactivityCheckerSettings } from "../YouTube/ChannelInactivityCheck/Interface/IYoutubeChannelInactivityCheckerSettings";
import { IYoutubeSettings } from "./IYoutubeSettings";

export interface IAppSettings {
    loggerSettings: ILoggerSettings;
    aiStudioSettings: IAiStudioSettings;
    youtubeSettings: IYoutubeSettings;
    youtubeChannelInactivityCheckerSettings: IYoutubeChannelInactivityCheckerSettings;
    catalogSettings: ICatalogSettings;
}