import { YoutubeInactiveChannelSummary } from "../Models/YoutubeInactiveChannelSummary";
import { MailServiceBase } from "../../../Common/Services/MailServiceBase";

export class YoutubeInactiveChannelCollectorMailService extends MailServiceBase<YoutubeInactiveChannelSummary> {
    public sendSummary(summary: YoutubeInactiveChannelSummary): void {
        this.send(summary, "YoutubeInactiveChannels", `YouTube inactive channels`);
    }
}