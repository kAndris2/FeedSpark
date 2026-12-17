export interface IYoutubeSettings {
    rssVersion: string;
    daysToCheck: number;
    topicSettings: IYoutubeTopicSettings;
}

export interface IYoutubeTopicSettings {
    topics: IYoutubeTopic[];
}

export interface IYoutubeTopic {
    name: string;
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