import { IAppSettings } from "../Interfaces/IAppSettings";
import { IAiStudioSettings } from "../Interfaces/IAiStudioSettings";
import { ISelfConstructible } from "../Interfaces/ISelfConstructible";
import { IYoutubeSettings } from "../../YouTube/VideoSummary/Interfaces/IYoutubeSettings";
import { AiStudioSettings } from "./AiStudioSettings";
import { YoutubeSettings } from "../../YouTube/VideoSummary/Models/YoutubeSettings";
import { ILoggerSettings } from "../Interfaces/ILoggerSettings";
import { LoggerSettings } from "./LoggerSettings";
import { CatalogSettings } from "../../CatalogSummary/Models/CatalogSettings";
import { IYoutubeChannelInactivityCheckerSettings } from "../../YouTube/ChannelInactivityCheck/Interfaces/IYoutubeChannelInactivityCheckerSettings";
import { ICatalogSettings } from "../../CatalogSummary/Interfaces/ICatalogSettings";
import { YoutubeChannelInactivityCheckerSettings } from "../../YouTube/ChannelInactivityCheck/Models/YoutubeChannelInactivityCheckerSettings";

export class AppSettings implements IAppSettings, ISelfConstructible<IAppSettings> {
    loggerSettings!: ILoggerSettings;
    aiStudioSettings!: IAiStudioSettings;
    youtubeSettings!: IYoutubeSettings;
    youtubeChannelInactivityCheckerSettings!: IYoutubeChannelInactivityCheckerSettings;
    catalogSettings!: ICatalogSettings;

    constructor(settings?: IAppSettings) {
        if (!settings) return;

        this.loggerSettings = new LoggerSettings(settings.loggerSettings);
        this.aiStudioSettings = new AiStudioSettings(settings.aiStudioSettings);
        this.youtubeSettings = new YoutubeSettings(settings.youtubeSettings);
        this.youtubeChannelInactivityCheckerSettings = new YoutubeChannelInactivityCheckerSettings(settings.youtubeChannelInactivityCheckerSettings);
        this.catalogSettings = new CatalogSettings(settings.catalogSettings);
    }

    createDefault(): IAppSettings {
        return {
            loggerSettings: new LoggerSettings().createDefault(),
            aiStudioSettings: new AiStudioSettings().createDefault(),
            youtubeSettings: new YoutubeSettings().createDefault(),
            youtubeChannelInactivityCheckerSettings: new YoutubeChannelInactivityCheckerSettings().createDefault(),
            catalogSettings: new CatalogSettings().createDefault()
        };
    }
}