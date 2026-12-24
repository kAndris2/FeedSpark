import { ISelfConstructible } from "../../../Common/Interfaces/ISelfConstructible";
import { IYoutubeChannelInactivityCheckerSettings } from "../Interfaces/IYoutubeChannelInactivityCheckerSettings";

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