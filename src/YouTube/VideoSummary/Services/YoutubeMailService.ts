import { YoutubeSummary } from "../Models/YoutubeSummary";
import { MailServiceBase } from "../../../Common/Services/MailServiceBase";

export class YoutubeMailService extends MailServiceBase<YoutubeSummary> {
    public sendSummary(summary: YoutubeSummary) : void {
        this.send(summary, "Youtube", `YouTube summary (${summary.topic})`);
    }
}