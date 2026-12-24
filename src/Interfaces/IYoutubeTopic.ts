import { IYoutubeTopicAiSettings } from "./IYoutubeTopicAiSettings";

export interface IYoutubeTopic {
    name: string;
    intervalDays: number;
    needShorts: boolean;
    aiSettings: IYoutubeTopicAiSettings;
    skipIfContains: string[];
    ignoredChannelIds: string[];
}