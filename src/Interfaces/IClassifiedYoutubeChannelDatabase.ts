import { IClassifiedYoutubeChannelInfo } from "./IClassifiedYoutubeChannelInfo";

export interface IClassifiedYoutubeChannelDatabase {
    [channelId: string]: IClassifiedYoutubeChannelInfo;
}