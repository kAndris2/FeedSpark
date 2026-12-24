import { ISelfConstructible } from "../../../Common/Interfaces/ISelfConstructible";
import { IYoutubeSettings } from "../Interfaces/IYoutubeSettings";
import { IYoutubeTopicSettings } from "../Interfaces/IYoutubeTopicSettings";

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