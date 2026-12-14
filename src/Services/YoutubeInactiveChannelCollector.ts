import { IYoutubeChannel } from "../Interfaces/IYoutubeChannel";
import { YoutubeService } from "./YoutubeService";

export class YoutubeInactiveChannelCollector {
    public getInactiveChannels() : any {
        const subscribedChannels = new YoutubeService().getSubscribedChannels();
        const inactiveChannels = this._collectInactiveChannels(subscribedChannels);
    }

    private _collectInactiveChannels(subscribedChannels: IYoutubeChannel[]) : IYoutubeChannel[] {
        const twoYearsAgo = new Date();
        twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2);

        const inactiveChannels: IYoutubeChannel[] = [];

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

            if (lastUpload < twoYearsAgo) {
                inactiveChannels.push(channel);
            }
        }

        return inactiveChannels;
    }
}