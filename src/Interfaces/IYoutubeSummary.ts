import { IYoutubeChannelData } from "./IYoutubeChannelData";

export interface IYoutubeSummary {
    channels: IYoutubeChannelData[];
    periodStartStr: string;
    periodEndStr: string;
    topic: string;
}