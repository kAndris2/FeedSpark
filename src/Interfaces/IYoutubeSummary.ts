import { YoutubeVideoData } from "../Models/YoutubeVideoData";

export interface IYoutubeSummary {
    channels: IYoutubeChannelData[];
    periodStartStr: string;
    periodEndStr: string;
    topic: string;
}

export interface IYoutubeVideoData {
    id: string;
    title: string;
    description: string;
    url: string;
    thumbnailUrl: string;
    views: number;
    publishedDateStr: string;
    rating?: number;
}

export interface IYoutubeChannelData {
    name: string;
    url: string;
    avatarUrl: string;
    bannerUrl: string;
    videos: YoutubeVideoData[];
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