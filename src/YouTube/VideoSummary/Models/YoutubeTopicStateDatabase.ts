import { ILogable } from "../../../Common/Interfaces/ILogable";
import { IYoutubeTopicStateDatabase } from "../Interfaces/IYoutubeTopicStateDatabase";
import { LogSeverity } from "../../../Common/Misc/LogSeverity";
import { ConverterService } from "../../../Common/Services/ConverterService";
import { GenericLogger } from "../../../Common/Services/GenericLogger";

export class YoutubeTopicStateDatabase implements IYoutubeTopicStateDatabase, ILogable {
    [topic: string]: string | any;

    constructor(db: IYoutubeTopicStateDatabase) {
        if (!db) return;

        Object.assign(this, db);
    }

    log(severity: LogSeverity, message: string): void {
        GenericLogger.addLog(this.constructor.name, message, severity);
    }

    public add(topic: string) : void {
        const dateStr = ConverterService.getFormattedDateStr(new Date(), "yyyy-MM-dd");
        this.log(LogSeverity.Info, `State db has been updated with topic '${topic}' - ${dateStr}`);
        this[topic] = dateStr;
    }

    public get(topic: string) : Date | null {
        const dateStr = this[topic];

        if (!dateStr) {
            this.add(topic);
            return null;
        }

        return new Date(this[topic]);
    }

    public normalize(topicsInUse: string[]) : void {
        Object.keys(this)
            .filter(topic => topicsInUse.indexOf(topic) === -1)
            .forEach(topic => this._remove(topic));
    }

    private _remove(topic: string) : void {
        delete this[topic];
        this.log(LogSeverity.Info, `Topic ${topic} has been removed from state db!`);
    }
}