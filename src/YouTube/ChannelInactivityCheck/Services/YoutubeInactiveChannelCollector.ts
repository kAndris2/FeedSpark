import { ILogable } from "../../../Common/Interfaces/ILogable";
import { IYoutubeChannel } from "../../Common/Interfaces/IYoutubeChannel";
import { IYoutubeChannelInactivityCheckerSettings } from "../Interfaces/IYoutubeChannelInactivityCheckerSettings";
import { IYoutubeInactiveChannelData } from "../Interfaces/IYoutubeInactiveChannelData";
import { LogSeverity } from "../../../Common/Misc/LogSeverity";
import { YoutubeInactiveChannelSummary } from "../Models/YoutubeInactiveChannelSummary";
import { GenericLogger } from "../../../Common/Services/GenericLogger";
import { YoutubeService } from "../../Common/Services/YoutubeService";

export class YoutubeInactiveChannelCollector implements ILogable {
    private readonly _config: IYoutubeChannelInactivityCheckerSettings;

    constructor(config: IYoutubeChannelInactivityCheckerSettings) {
        this._config = config;
    }

    log(severity: LogSeverity, message: string): void {
        GenericLogger.addLog(this.constructor.name, message, severity);
    }

    public getInactiveChannels() : YoutubeInactiveChannelSummary | null {
        if (!this._isExecutionMonth()) {
            this.log(LogSeverity.Info, "Skipping execution because the current month does not match the configured execution month.");
            return null;
        }

        const youtubeService = new YoutubeService();
        const subscribedChannels = youtubeService.getSubscribedChannels();
        const inactiveChannels = this._collectInactiveChannels(subscribedChannels);

        this.log(LogSeverity.Info, `Found ${inactiveChannels.length} inactive channels.`);

        const channelImgData = inactiveChannels.map(c => youtubeService.fetchYoutubeChannelImageData(c.id));
        const invalidChannelImgData = channelImgData.map(c => {
            return {
                name: inactiveChannels.find(i => i.id === c.channelId)?.name,
                url: youtubeService.getChannelUrl(c.channelId),
                avatarUrl: c.avatarUrl,
                bannerUrl: c.bannerUrl
            } as IYoutubeInactiveChannelData
        });

        return new YoutubeInactiveChannelSummary(invalidChannelImgData);
    }

    private _isExecutionMonth(): boolean {
        return new Date().getMonth() === this._config.triggerMonthIndex;
    }

    private _collectInactiveChannels(subscribedChannels: IYoutubeChannel[]) : IYoutubeChannel[] {
        this.log(LogSeverity.Info, `Collecting inactive channels from the last ${this._config.yearsToCheck} year(s)...`);

        const inactiveChannels: IYoutubeChannel[] = [];
        const dateCriteria = new Date();
        dateCriteria.setFullYear(dateCriteria.getFullYear() - this._config.yearsToCheck);

        for (const channel of subscribedChannels) {
            const channelPlaylist = YouTube?.Channels.list("contentDetails", {
                id: channel.id
            });

            if (!channelPlaylist?.items || channelPlaylist.items.length === 0) {
                inactiveChannels.push(channel);
                continue;
            }

            const uploadsPlaylistId = channelPlaylist.items[0].contentDetails?.relatedPlaylists?.uploads;
            const uploads = YouTube?.PlaylistItems.list("snippet", {
                playlistId: uploadsPlaylistId,
                maxResults: 1
            });

            if (!uploads?.items || uploads.items.length === 0) {
                inactiveChannels.push(channel);
                continue;
            }

            const lastUpload = new Date(uploads.items[0].snippet?.publishedAt ?? "");

            if (lastUpload < dateCriteria) {
                inactiveChannels.push(channel);
            }
        }

        return inactiveChannels;
    }
}