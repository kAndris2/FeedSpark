import { ISummary } from "../Interfaces/ISummary";
import { IYoutubeInactiveChannelImageData } from "../Interfaces/IYoutubeSummary";

export class YoutubeInactiveChannelSummary implements ISummary {
    channels!: IYoutubeInactiveChannelImageData[];

    constructor(channels: IYoutubeInactiveChannelImageData[]) {
        Object.assign(this, channels);
    }

    count(): number {
        return this.channels.length;
    }
}