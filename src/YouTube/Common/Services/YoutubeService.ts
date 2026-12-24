import { ILogable } from "../../../Common/Interfaces/ILogable";
import { IYoutubeChannel } from "../Interfaces/IYoutubeChannel";
import { IYoutubeChannelImageData } from "../Interfaces/IYoutubeChannelImageData";
import { IYoutubeVideoStatistics } from "../../VideoSummary/Interfaces/IYoutubeVideoStatistics";
import { GeneralService } from "../../../Common/Misc/GeneralService";
import { HelperConstants } from "../../../Common/Misc/HelperConstants";
import { LogSeverity } from "../../../Common/Misc/LogSeverity";
import { PropertyType } from "../../../Common/Misc/PropertyType";
import { ScriptPropertiesKeyVault } from "../../../Common/Misc/ScriptPropertiesKeyVault";
import { ConverterService } from "../../../Common/Services/ConverterService";
import { GenericLogger } from "../../../Common/Services/GenericLogger";
import { PropertyService } from "../../../Common/Services/PropertyService";

export class YoutubeService implements ILogable {
    private readonly _channelUrlTemplate!: string;

    constructor() {
        this._channelUrlTemplate = PropertyService.getProperty(ScriptPropertiesKeyVault.youtubeChannelUrlTemplate, "string", PropertyType.Script);
    }

    log(severity: LogSeverity, message: string): void {
        GenericLogger.addLog(this.constructor.name, message, severity);
    }
    
    public getVideoStats(videoIds: string[]) : IYoutubeVideoStatistics[] {
        const chunks = GeneralService.chunkArray(videoIds, HelperConstants.youtubeVideoStatListBatchLimit);
        let videoStatistics: IYoutubeVideoStatistics[] = [];

        for (const videoIdchunk of chunks) {
            const response = YouTube?.Videos.list("statistics", { 
                id: videoIdchunk.join(",") 
            });

            if (!response?.items || response.items.length === 0) {
                this.log(LogSeverity.Warn, "No video statistics found!");
                continue;
            }

            if (response.items.length !== videoIdchunk.length) {
                this.log(LogSeverity.Warn, "The number of returned items does not match the number of input IDs!");
            }

            const videoStatChunk = response.items.map(videoStat => {
                return {
                    videoId: videoStat.id,
                    likeCount: parseInt(videoStat.statistics?.likeCount ?? "0"),
                    viewCount: parseInt(videoStat.statistics?.viewCount ?? "0"),
                    commentCount: parseInt(videoStat.statistics?.commentCount ?? "0")
                } as IYoutubeVideoStatistics
            });

            videoStatistics = [...videoStatistics, ...videoStatChunk];
        }

        return videoStatistics;
    }

    public getSubscribedChannels(): IYoutubeChannel[] {
        let channels: IYoutubeChannel[] = [];
        let pageToken: string | null = null;

        do {
            const response: any = YouTube?.Subscriptions.list("snippet", {
                mine: true,
                maxResults: HelperConstants.youtubeSubscriptionListBatchLimit,
                pageToken: pageToken
            });

            const mapped = response.items.map((item: any) => ({
                id: item.snippet.resourceId.channelId,
                name: item.snippet.title
            })) as IYoutubeChannel[];

            channels = [...channels, ...mapped];

            pageToken = response.nextPageToken ?? null;
        } while (pageToken);

        this.log(LogSeverity.Info, `Found ${channels.length} subscribed channels.`);

        return channels;
    }

    public getChannelUrl(channelId: string) : string {
        return this._channelUrlTemplate.replace(HelperConstants.toBeReplaced, channelId);
    }

    public fetchYoutubeChannelImageData(channelId: string) : IYoutubeChannelImageData {
        const url = this.getChannelUrl(channelId);
        const response = UrlFetchApp.fetch(url, {
            muteHttpExceptions: true,
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const rawHtml = response.getContentText();
        const html = ConverterService.decodeEscaped(rawHtml);
        const avatarMatch = html.match(/"avatar":\{"thumbnails":\[\{"url":"(.*?)"/);
        const bannerMatch = html.match(/"imageBannerViewModel":\{"image":\{"sources":\[\{"url":"([^"]+)"/);

        return {
            channelId: channelId,
            avatarUrl: avatarMatch ? ConverterService.fixUrl(avatarMatch[1]) : "",
            bannerUrl: bannerMatch ? ConverterService.fixUrl(bannerMatch[1]) : ""
        } satisfies IYoutubeChannelImageData;
    }
}