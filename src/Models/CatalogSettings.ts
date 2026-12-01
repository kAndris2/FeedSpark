import { ICatalogSettings } from "../Interfaces/ICatalogSettings";
import { ISelfConstructible } from "../Interfaces/ISelfConstructible";

export class CatalogSettings implements ICatalogSettings, ISelfConstructible<ICatalogSettings> {
    genreBlackList!: string[];
    preferredLanguage!: string;
    minimumMovieReleaseYearFilter!: number;

    constructor(settings?: ICatalogSettings) {
        if (!settings) return;

        Object.assign(this, settings);
    }

    createDefault(): ICatalogSettings {
        return {
            genreBlackList: [],
            preferredLanguage: "*",
            minimumMovieReleaseYearFilter: 0
        };
    }
}