import { ISelfConstructible } from "../Interfaces/ISelfConstructible";
import { IYoutubeSettings, IYoutubeTopicSettings } from "../Interfaces/IYoutubeSettings";

export class YoutubeSettings implements IYoutubeSettings, ISelfConstructible<IYoutubeSettings> {
    rssVersion!: string;
    topicSettings!: IYoutubeTopicSettings;
    
    constructor(settings?: IYoutubeSettings) {
        if (!settings) return;

        Object.assign(this, settings);
    }

    createDefault(): IYoutubeSettings {
        return {
            rssVersion: "Atom",
            topicSettings: {
                topics: []
            }
        };
    }
}