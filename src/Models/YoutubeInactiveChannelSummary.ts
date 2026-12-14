import { ISummary } from "../Interfaces/ISummary";
import { IYoutubeInactiveChannelData } from "../Interfaces/IYoutubeSummary";

export class YoutubeInactiveChannelSummary implements ISummary {
    channels!: IYoutubeInactiveChannelData[];

    constructor(channels: IYoutubeInactiveChannelData[]) {
        Object.assign(this, channels);
    }

    count(): number {
        return this.channels.length;
    }
}