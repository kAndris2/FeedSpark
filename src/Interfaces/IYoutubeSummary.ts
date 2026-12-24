import { IYoutubeChannelData } from "./IYoutubeChannelData";

export interface IYoutubeSummary {
    channels: IYoutubeChannelData[];
    periodStartStr: string;
    periodEndStr: string;
    topic: string;
}

export interface IYoutubeChannelImageData {
    channelId: string;
    avatarUrl: string;
    bannerUrl: string;
}

export interface IYoutubeInactiveChannelData {
    name: string;
    url: string;
    avatarUrl: string;
    bannerUrl: string;
}

export interface IYoutubeVideoStatistics {
    videoId: string;
    likeCount: number;
    viewCount: number;
    commentCount: number;
}