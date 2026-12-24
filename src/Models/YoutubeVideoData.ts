import { IYoutubeVideoData } from "../Interfaces/IYoutubeVideoData";

export class YoutubeVideoData implements IYoutubeVideoData {
    id!: string;
    title!: string;
    description!: string;
    url!: string;
    thumbnailUrl!: string;
    views!: number;
    publishedDateStr!: string;
    rating?: number | undefined;
    
    constructor(data: IYoutubeVideoData) {
        Object.assign(this, data);
    }

    public getViewsShortForm() : string {
        const units: [number, string][] = [
            [1_000_000_000, "B"],
            [1_000_000, "M"],
            [1000, "K"]
        ];

        for (const [limit, suffix] of units) {
            if (this.views >= limit) {
                const n = this.views / limit;
                return (n % 1 === 0 ? n.toFixed(0) : n.toFixed(1)) + suffix;
            }
        }

        return this.views.toString();
    }
}