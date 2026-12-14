import { ILogable, LogSeverity } from "../Interfaces/ILogable";
import { IYoutubeChannel } from "../Interfaces/IYoutubeChannel";
import { GenericLogger } from "./GenericLogger";
import { YoutubeService } from "./YoutubeService";

export class YoutubeInactiveChannelCollector implements ILogable {
    log(severity: LogSeverity, message: string): void {
        GenericLogger.addLog(this.constructor.name, message, severity);
    }

    public getInactiveChannels() : any {
        const subscribedChannels = new YoutubeService().getSubscribedChannels();
        const inactiveChannels = this._collectInactiveChannels(subscribedChannels);

        this.log(LogSeverity.Info, `Found ${inactiveChannels.length} inactive channels.`);
    }

    private _collectInactiveChannels(subscribedChannels: IYoutubeChannel[]) : IYoutubeChannel[] {
        const inactiveChannels: IYoutubeChannel[] = [];
        const dateCriteria = new Date();
        dateCriteria.setFullYear(dateCriteria.getFullYear() - 5);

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