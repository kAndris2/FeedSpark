import { YoutubeVideoData } from "../Models/YoutubeVideoData";

export interface IYoutubeChannelData {
    name: string;
    url: string;
    avatarUrl: string;
    bannerUrl: string;
    videos: YoutubeVideoData[];
}