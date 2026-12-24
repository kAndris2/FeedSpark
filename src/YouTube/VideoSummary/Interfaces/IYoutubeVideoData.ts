export interface IYoutubeVideoData {
    id: string;
    title: string;
    description: string;
    url: string;
    thumbnailUrl: string;
    views: number;
    publishedDateStr: string;
    rating?: number;
}