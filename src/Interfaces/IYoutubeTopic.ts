import { IYoutubeTopicAiSettings } from "./IYoutubeSettings";

export interface IYoutubeTopic {
    name: string;
    intervalDays: number;
    needShorts: boolean;
    aiSettings: IYoutubeTopicAiSettings;
    skipIfContains: string[];
    ignoredChannelIds: string[];
}