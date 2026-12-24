import { ILogable } from "../../../Common/Interfaces/ILogable";
import { IRssFeedParser } from "../../../Common/Interfaces/IRssFeedParser";
import { IYoutubeChannelData } from "../Interfaces/IYoutubeChannelData";
import { IYoutubeTopic } from "../Interfaces/IYoutubeTopic";
import { IYoutubeVideoStatistics } from "../Interfaces/IYoutubeVideoStatistics";
import { HelperConstants } from "../../../Common/Misc/HelperConstants";
import { LogSeverity } from "../../../Common/Misc/LogSeverity";
import { PropertyType } from "../../../Common/Misc/PropertyType";
import { RssNamespaceProvider } from "../../../Common/Misc/RssNamespaceProvider";
import { ScriptPropertiesKeyVault } from "../../../Common/Misc/ScriptPropertiesKeyVault";
import { ClassifiedYoutubeChannelDatabase } from "../../ChannelDatabase/Models/ClassifiedYoutubeChannelDatabase";
import { XmlElement } from "../../../Common/Models/XmlElement";
import { YoutubeSettings } from "../Models/YoutubeSettings";
import { YoutubeSummary } from "../Models/YoutubeSummary";
import { YoutubeTopicStateDatabase } from "../Models/YoutubeTopicStateDatabase";
import { YoutubeVideoData } from "../Models/YoutubeVideoData";
import { ConverterService } from "../../../Common/Services/ConverterService";
import { GenericLogger } from "../../../Common/Services/GenericLogger";
import { PropertyService } from "../../../Common/Services/PropertyService";
import { RssFeedParserFactory } from "../../../Common/Services/RssFeedParserFactory";
import { YoutubeAiService } from "../../Common/Services/YoutubeAiService";
import { YoutubeDriveService } from "../../Common/Services/YoutubeDriveService";
import { YoutubeService } from "../../Common/Services/YoutubeService";

export class YoutubeRssProcessor implements ILogable {
    private readonly _youtubeService: YoutubeService;
    private readonly _aiService: YoutubeAiService;
    private readonly _rssFeedParser: IRssFeedParser;
    private readonly _config: YoutubeSettings;
    private readonly _videoDescriptionMaxLength: number;
    private readonly _feedUrlTemplate: string;

    constructor(config: YoutubeSettings, aiService: YoutubeAiService) {
        this._aiService = aiService;
        this._youtubeService = new YoutubeService();
        this._rssFeedParser = new RssFeedParserFactory().create(config.rssVersion, [
            RssNamespaceProvider.find("Media-RSS"),
            RssNamespaceProvider.find("YouTube")
        ]);
        this._config = config;
        this._videoDescriptionMaxLength = PropertyService.getProperty(ScriptPropertiesKeyVault.youtubeVideoDescriptionMaxLength, 'number', PropertyType.Script);
        this._feedUrlTemplate = PropertyService.getProperty(ScriptPropertiesKeyVault.youtubeFeedUrlTemplate, "string", PropertyType.Script);
    }

    log(severity: LogSeverity, message: string): void {
        GenericLogger.addLog(this.constructor.name, message, severity);
    }

    public getSummaries() : YoutubeSummary[] {
        const driveService = new YoutubeDriveService();
        const channelDb = driveService.getClassifiedChannelDataBase();
        const topicDb = driveService.getTopicStateDataBase();

        const summaries = this._config.topicSettings.topics
            .filter(topic => this._isTopicScheduled(topicDb, topic))
            .map(topic => {
                const summary = this._createSummary(channelDb, topic);
                topicDb.add(topic.name);
                return summary;
            })
            .filter(summary => summary.channels.length >= 1);
        const channelCount = summaries.reduce((sum, summary) => sum + summary.channels.length, 0);
        const videoCount = summaries.reduce((sum, summary) => sum + summary.count(), 0);
        
        summaries.forEach(s => s.logRandomChannelImageDataUrl());
        this._setRatingOnSummaryVideos(summaries);

        const topicsInUse = channelDb.getTopics();
        topicDb.normalize(topicsInUse);
        driveService.updateTopicStateDataBase(topicDb);

        this.log(LogSeverity.Info, `Summary processing finished! - Total summaries: ${summaries.length} | Total channels: ${channelCount} | Total videos across all channels: ${videoCount}`);
        return summaries;
    }

    private _isTopicScheduled(topicDb: YoutubeTopicStateDatabase, topic: IYoutubeTopic) : boolean {
        const lastRunDate = topicDb.get(topic.name);

        if (!lastRunDate) return false;

        const diffInDays = Math.floor(
            Math.abs(lastRunDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
        );

        return diffInDays >= topic.intervalDays;
    }

    private _createSummary(channelDb: ClassifiedYoutubeChannelDatabase, topic: IYoutubeTopic) : YoutubeSummary {
        const periodEnd = new Date();
        const periodStart = new Date(periodEnd.getTime() - topic.intervalDays * 24 * 60 * 60 * 1000);

        this.log(LogSeverity.Info, `Summary creation started for topic '${topic.name}'. From: ${ConverterService.getFormattedDateStr(periodStart)} | To: ${ConverterService.getFormattedDateStr(periodEnd)}`);
        
        const ignoredChannelIds = new Set(topic.ignoredChannelIds ?? []);
        const channelIds = channelDb.getChannelIdsByTopic(topic.name)
            .filter(channelId => !ignoredChannelIds.has(channelId));

        this.log(LogSeverity.Info, `Found ${channelIds.length} relevant channels.`);
        
        const feedUrls = channelIds.map(channelId => this._feedUrlTemplate.replace(HelperConstants.toBeReplaced, channelId));
        const rootEls = this._rssFeedParser.getAllRootElementsParallel(feedUrls);
        const periodDateFormat = "MM.dd";
        const summary = new YoutubeSummary({
            channels: rootEls
                .map(r => this._createChannelData(r, periodStart, topic))
                .filter(c => c !== null),
            periodEndStr: ConverterService.getFormattedDateStr(periodEnd, periodDateFormat),
            periodStartStr: ConverterService.getFormattedDateStr(periodStart, periodDateFormat),
            topic: topic.name
        });

        this.log(LogSeverity.Info, `Summary creation finished for topic '${topic.name}'. - Channels: ${summary.channels.length} | Videos: ${summary.count()}`);
        return summary;
    }

    private _createChannelData(rootEl: XmlElement, periodStart: Date, topic: IYoutubeTopic) : IYoutubeChannelData | null {
        const channelId = "UC" + rootEl.getTextFromChildEl("yt:channelId");
        const authorEl = rootEl.getChild("author");
        const entries = this._getRelevantEntries(rootEl, periodStart, topic);

        if (entries.length == 0) return null;

        const videos = entries
            .map(e => this._createVideoData(e))
            .filter(v => v.views != 0);
        
        if (videos.length === 0) return null;

        const channelImgs = this._youtubeService.fetchYoutubeChannelImageData(channelId);

        return {
            name: authorEl.getTextFromChildEl("name") ?? "",
            url: authorEl.getTextFromChildEl("uri") ?? "",
            avatarUrl: channelImgs.avatarUrl,
            bannerUrl: channelImgs.bannerUrl,
            videos: videos
        };
    }

    private _collectShortElements(entries: XmlElement[]) : XmlElement[] {
        return entries.filter(e => {
            const videoUrl = this._rssFeedParser.getLinkFromElement(e).toLowerCase();
            return videoUrl.includes("shorts");
        });
    }

    private _hasBannedWord(entry: XmlElement, bannedWords: string[]) : boolean {
        bannedWords = bannedWords ?? [];
        const title = this._rssFeedParser.getTitleFromElement(entry).toLowerCase();

        return bannedWords.some(word => title.includes(word));
    }

    private _getRelevantEntries(rootEl: XmlElement, periodStart: Date, topic: IYoutubeTopic) : XmlElement[] {
        let entries = this._rssFeedParser.collectElements(rootEl)
            .filter(e => {
                const publishedDate = this._rssFeedParser.getDateFromElement(e);
                return publishedDate && publishedDate >= periodStart;
            });
        
        if (entries.length >= 1) {
            const shorts = this._collectShortElements(entries);
            const shortIds = shorts.map(s => s.id);

            entries = entries
                .filter(e => !shortIds.some(id => id === e.id))
                .filter(e => !this._hasBannedWord(e, topic.skipIfContains));

            if (topic.needShorts) {
                entries = [...entries, ...shorts];
            }
        }
        
        if (entries.length == 0) {
            return [];
        }
        else if (topic.aiSettings.aiFilter) {
            try {
                const titles = entries.map(e => this._rssFeedParser.getTitleFromElement(e));
                const results = this._aiService.classifyMusicTitles(topic.aiSettings, titles);

                return entries.filter((_, i) => results[i] === true);
            }
            catch (ex) {
                this.log(LogSeverity.Warn, `AI filtering failed! Unfiltered videos are being processed for channel "${rootEl.getTextFromChildEl("title")}"`);
                return entries;
            }
        }

        return entries;
    }

    private _createVideoData(entryEl: XmlElement) : YoutubeVideoData {
        const mediaEl = entryEl.getChild("media:group");
        const description = mediaEl.getTextFromChildEl("media:description") ?? "";
        const views = parseInt(
            mediaEl
                .getChild("media:community")
                .getValueFromChildEl("media:statistics", "views") ?? "0"
        );

        return new YoutubeVideoData({
            id: entryEl.getChild("yt:videoId").getText(),
            title: this._rssFeedParser.getTitleFromElement(entryEl),
            description: this._shortenText(description, this._videoDescriptionMaxLength),
            url: this._rssFeedParser.getLinkFromElement(entryEl),
            thumbnailUrl: mediaEl.getValueFromChildEl("media:thumbnail", "url") ?? "",
            views: views,
            publishedDateStr: ConverterService.getFormattedDateStr(
                this._rssFeedParser.getDateFromElement(entryEl),
                "MM.dd"
            )
        });
    }

    private _setRatingOnSummaryVideos(summaries: YoutubeSummary[]) : void {
        const allVideos = summaries
            .map(s => s.channels.map(c => c.videos))
            .reduce((acc, nested) => acc.concat.apply(acc, nested), [])
            .reduce((acc, vids) => acc.concat(vids), []);

        const videoIds = allVideos.map(v => v.id);
        const videoStats = this._youtubeService.getVideoStats(videoIds);
        const statsMap = new Map(videoStats.map(stat => [stat.videoId, stat]));

        for (const video of allVideos) {
            const stat = statsMap.get(video.id);

            if (!stat || !stat.viewCount) {
                video.rating = 0;
                continue;
            }

            video.rating = this._computeStarRating(stat);
        }
    }

    private _shortenText(text: string, maxLength: number) : string {
        if (text.length <= maxLength) 
            return text;

        return text.substring(0, maxLength - 3) + "...";
    }

    private _computeStarRating(videoStatistics: IYoutubeVideoStatistics): number {
        const ratio = (videoStatistics.likeCount / videoStatistics.viewCount) * 100;
        const likeBoost = videoStatistics.likeCount / 50000;
        const commentBoost = videoStatistics.commentCount / 2000;
        const score = ratio + likeBoost + commentBoost;

        const clamped = Math.min(5, Math.max(0, score));
        return Math.round(clamped * 10) / 10;
    }
}