import { ISelfConstructible } from "../../../Interfaces/ISelfConstructible";
import { IYoutubeChannelInactivityCheckerSettings } from "../Interface/IYoutubeChannelInactivityCheckerSettings";

export class YoutubeChannelInactivityCheckerSettings implements IYoutubeChannelInactivityCheckerSettings, ISelfConstructible<IYoutubeChannelInactivityCheckerSettings> {
    triggerMonthIndex!: number;
    yearsToCheck!: number;

    constructor(settings?: IYoutubeChannelInactivityCheckerSettings) {
        if (!settings) return;

        Object.assign(this, settings);
    }

    createDefault() {
        return {
            triggerMonthIndex: 1,
            yearsToCheck: 5
        };
    }
}