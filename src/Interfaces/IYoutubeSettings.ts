import { IYoutubeTopicSettings } from "./IYoutubeTopicSettings";

export interface IYoutubeSettings {
    rssVersion: string;
    topicSettings: IYoutubeTopicSettings;
}

export interface IYoutubeTopicAiSettings {
    aiFilter: boolean;
    requirements: string;
    exclusions: string;
}