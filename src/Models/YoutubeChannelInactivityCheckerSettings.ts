import { ISelfConstructible } from "../Interfaces/ISelfConstructible";
import { IYoutubeChannelInactivityCheckerSettings } from "../Interfaces/IYoutubeChannelInactivityCheckerSettings";

export class YoutubeChannelInactivityCheckerSettings implements IYoutubeChannelInactivityCheckerSettings, ISelfConstructible<IYoutubeChannelInactivityCheckerSettings> {
    yearsToCheck!: number;

    constructor(settings?: IYoutubeChannelInactivityCheckerSettings) {
        if (!settings) return;

        Object.assign(this, settings);
    }

    createDefault() {
        return {
            yearsToCheck: 5
        };
    }
}