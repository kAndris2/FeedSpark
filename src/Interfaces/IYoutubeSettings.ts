import { IYoutubeTopicSettings } from "./IYoutubeTopicSettings";

export interface IYoutubeSettings {
    rssVersion: string;
    topicSettings: IYoutubeTopicSettings;
}

export interface IYoutubeTopic {
    name: string;
    intervalDays: number;
    needShorts: boolean;
    aiSettings: IYoutubeTopicAiSettings;
    skipIfContains: string[];
    ignoredChannelIds: string[];
}

export interface IYoutubeTopicAiSettings {
    aiFilter: boolean;
    requirements: string;
    exclusions: string;
}