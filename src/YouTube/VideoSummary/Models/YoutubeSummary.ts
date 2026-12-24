import { ILogable } from "../../../Common/Interfaces/ILogable";
import { ISummary } from "../../../Common/Interfaces/ISummary";
import { IYoutubeChannelData } from "../Interfaces/IYoutubeChannelData";
import { IYoutubeSummary } from "../Interfaces/IYoutubeSummary";
import { LogSeverity } from "../../../Common/Misc/LogSeverity";
import { GenericLogger } from "../../../Common/Services/GenericLogger";

export class YoutubeSummary implements ISummary, IYoutubeSummary, ILogable {
    channels!: IYoutubeChannelData[];
    periodStartStr!: string;
    periodEndStr!: string;
    topic!: string;
    
    constructor(summary: IYoutubeSummary) {
        Object.assign(this, summary);
    }

    count(): number {
        return this.channels.reduce((sum, channel) => sum + channel.videos.length, 0);
    }

    log(severity: LogSeverity, message: string): void {
        GenericLogger.addLog(this.constructor.name, message, severity);
    }

    public logRandomChannelImageDataUrl() : void {
        const randomChannelIndex = Math.floor(Math.random() * this.channels.length);
        const randomChannel = this.channels[randomChannelIndex];

        const randomVideoIndex = Math.floor(Math.random() * randomChannel.videos.length);
        const randomVideo = randomChannel.videos[randomVideoIndex];

        this.log(LogSeverity.Debug, `Avatar url: ${randomChannel.avatarUrl} | Banner url: ${randomChannel.bannerUrl} | Thumbnail url: ${randomVideo.thumbnailUrl}`);
    }
}