import { ISelfConstructible } from "../Interfaces/ISelfConstructible";
import { IYoutubeSettings, IYoutubeTopicSettings } from "../Interfaces/IYoutubeSettings";

export class YoutubeSettings implements IYoutubeSettings, ISelfConstructible<IYoutubeSettings> {
    rssVersion!: string;
    daysToCheck!: number;
    topicSettings!: IYoutubeTopicSettings;
    
    constructor(settings?: IYoutubeSettings) {
        if (!settings) return;

        Object.assign(this, settings);
    }

    createDefault(): IYoutubeSettings {
        return {
            rssVersion: "Atom",
            daysToCheck: 0,
            topicSettings: {
                topics: []
            }
        };
    }
}