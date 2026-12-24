import { ISummary } from "../../../Interfaces/ISummary";
import { IYoutubeInactiveChannelData } from "../Interface/IYoutubeInactiveChannelData";

export class YoutubeInactiveChannelSummary implements ISummary {
    channels!: IYoutubeInactiveChannelData[];

    constructor(channels: IYoutubeInactiveChannelData[]) {
        this.channels = channels;
    }

    count(): number {
        return this.channels.length;
    }
}