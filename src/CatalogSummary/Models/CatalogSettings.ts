import { ICatalogSettings } from "../Interfaces/ICatalogSettings";
import { ISelfConstructible } from "../../Common/Interfaces/ISelfConstructible";

export class CatalogSettings implements ICatalogSettings, ISelfConstructible<ICatalogSettings> {
    genreBlackList!: string[];
    typeFilter!: string[];
    preferredLanguage!: string;
    minimumMovieReleaseYearFilter!: number;

    constructor(settings?: ICatalogSettings) {
        if (!settings) return;

        Object.assign(this, settings);
    }

    createDefault(): ICatalogSettings {
        return {
            typeFilter: [ 
                "movie",
                "series"
            ],
            genreBlackList: [],
            preferredLanguage: "*",
            minimumMovieReleaseYearFilter: 0
        };
    }
}