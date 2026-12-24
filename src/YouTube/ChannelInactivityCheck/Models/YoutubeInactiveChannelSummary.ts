import { ISummary } from "../../../Common/Interfaces/ISummary";
import { IYoutubeInactiveChannelData } from "../Interfaces/IYoutubeInactiveChannelData";

export class YoutubeInactiveChannelSummary implements ISummary {
    channels!: IYoutubeInactiveChannelData[];

    constructor(channels: IYoutubeInactiveChannelData[]) {
        this.channels = channels;
    }

    count(): number {
        return this.channels.length;
    }
}