import { IAppSettings } from "./Common/Interfaces/IAppSettings";
import { LogSeverity } from "./Common/Misc/LogSeverity";
import { YoutubeSettings } from "./YouTube/VideoSummary/Models/YoutubeSettings";
import { CatalogMailService } from "./CatalogSummary/Services/CatalogMailService";
import { CatalogService } from "./CatalogSummary/Services/CatalogService";
import { DriveService } from "./Common/Services/DriveService";
import { GenericLogger } from "./Common/Services/GenericLogger";
import { LoggerDriveService } from "./Common/Services/LoggerDriveService";
import { YoutubeAiService } from "./YouTube/Common/Services/YoutubeAiService";
import { YoutubeChannelClassifier } from "./YouTube/ChannelDatabase/Services/YoutubeChannelClassifier";
import { YoutubeInactiveChannelCollector } from "./YouTube/ChannelInactivityCheck/Services/YoutubeInactiveChannelCollector";
import { YoutubeInactiveChannelCollectorMailService } from "./YouTube/ChannelInactivityCheck/Services/YoutubeInactiveChannelCollectorMailService";
import { YoutubeMailService } from "./YouTube/VideoSummary/Services/YoutubeMailService";
import { YoutubeRssProcessor } from "./YouTube/VideoSummary/Services/YoutubeRssProcessor";

const driveService = new DriveService();
let configBase: IAppSettings;
let loggerDriveService: LoggerDriveService;

class AppInitializer {
    static initialize() {
        configBase = driveService.getConfiguration();
        loggerDriveService = new LoggerDriveService(configBase.loggerSettings);
    }
}

function youtubeReaderEntry() {
    GenericLogger.addLog("Main", "Script started => youtubeReaderEntry", LogSeverity.Info);

    try {
        AppInitializer.initialize();

        const config = configBase.youtubeSettings;
        const aiService = new YoutubeAiService(configBase.aiStudioSettings);
        const rssProcessor = new YoutubeRssProcessor(config as YoutubeSettings, aiService);
        const summaries = rssProcessor.getSummaries();

        const mailService = new YoutubeMailService();
        summaries.forEach(summary => mailService.sendSummary(summary));

        GenericLogger.addLog("Main", "Script finished successfully!", LogSeverity.Info);
    }
    catch (e) {
        GenericLogger.addLog("Main", "Script stopped because of an exception!", LogSeverity.Error);
    }
    finally {
        loggerDriveService.finalize();
    }
}

function youtubeTopicSelectorEntry() {
    GenericLogger.addLog("Main", "Script started => youtubeTopicSelectorEntry", LogSeverity.Info);

    try {
        AppInitializer.initialize();

        const config = configBase.youtubeSettings.topicSettings;
        const aiService = new YoutubeAiService(configBase.aiStudioSettings);
        const channelClassifier = new YoutubeChannelClassifier(config, aiService);

        channelClassifier.classifyChannels();

        GenericLogger.addLog("Main", "Script finished successfully!", LogSeverity.Info);
    }
    catch (e) {
        GenericLogger.addLog("Main", "Script stopped because of an exception!", LogSeverity.Error);
    }
    finally {
        loggerDriveService.finalize();
    }
}

function youtubeCollectInactiveChannelsEntry() {
    GenericLogger.addLog("Main", "Script started => youtubeCollectInactiveChannelsEntry", LogSeverity.Info);

    try {
        AppInitializer.initialize();

        const config = configBase.youtubeChannelInactivityCheckerSettings;
        const summary = new YoutubeInactiveChannelCollector(config)
            .getInactiveChannels();

        if (summary) {        
            new YoutubeInactiveChannelCollectorMailService()
                .sendSummary(summary);
        }

        GenericLogger.addLog("Main", "Script finished successfully!", LogSeverity.Info);
    }
    catch (e) {
        GenericLogger.addLog("Main", "Script stopped because of an exception!", LogSeverity.Error);
    }
    finally {
        loggerDriveService.finalize();
    }
}

function catalogReaderEntry() {
    GenericLogger.addLog("Main", "Script started => catalogReaderEntry", LogSeverity.Info);

    try {
        AppInitializer.initialize();

        const summary = new CatalogService(driveService, configBase.catalogSettings)
            .getSummaries();
        new CatalogMailService()
            .sendSummary(summary);

        GenericLogger.addLog("Main", "Script finished successfully!", LogSeverity.Info);
    }
    catch (e) {
        GenericLogger.addLog("Main", "Script stopped because of an exception!", LogSeverity.Error);
    }
    finally {
        loggerDriveService.finalize();
    }
}