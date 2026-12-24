import { IYoutubeTopicStateDatabase } from "../../VideoSummary/Interfaces/IYoutubeTopicStateDatabase";
import { LogSeverity } from "../../../Common/Misc/LogSeverity";
import { ClassifiedYoutubeChannelDatabase } from "../../ChannelDatabase/Models/ClassifiedYoutubeChannelDatabase";
import { YoutubeTopicStateDatabase } from "../../VideoSummary/Models/YoutubeTopicStateDatabase";
import { DriveServiceBase } from "../../../Common/Services/DriveServiceBase";
import { GenericLogger } from "../../../Common/Services/GenericLogger";
import { IClassifiedYoutubeChannelDatabase } from "../../ChannelDatabase/Interfaces/IClassifiedYoutubeChannelDatabase";

export class YoutubeDriveService extends DriveServiceBase {
    private readonly _classifiedChannelsFilename: string = "youtube_channels";
    private readonly _topicStateFilename: string = "youtube_topic_state";

    override log(severity: LogSeverity, message: string): void {
        GenericLogger.addLog(this.constructor.name, message, severity);
    }

    public getClassifiedChannelDataBase() : ClassifiedYoutubeChannelDatabase {
        const db = this._getDatabase<IClassifiedYoutubeChannelDatabase>(this._classifiedChannelsFilename);
        return new ClassifiedYoutubeChannelDatabase(db);
    }

    public getTopicStateDataBase() : YoutubeTopicStateDatabase {
        const db = this._getDatabase<IYoutubeTopicStateDatabase>(this._topicStateFilename);
        return new YoutubeTopicStateDatabase(db);
    }

    public updateClassifiedChannelList(classifiedChannelDatabase: IClassifiedYoutubeChannelDatabase) : void {
        const fileName = super.createFileName(this._classifiedChannelsFilename, "json");
        super.setFileContent(fileName, classifiedChannelDatabase);
    }

    public updateTopicStateDataBase(topicStateDatabase: IYoutubeTopicStateDatabase) : void {
        const fileName = super.createFileName(this._topicStateFilename, "json");
        super.setFileContent(fileName, topicStateDatabase);
    }

    private _getDatabase<T>(fileNamePart: string) : T {
        const fileName = super.createFileName(fileNamePart, "json");
        const db = super.get<T>(fileName);

        if (!db) {
            this.moveFileToFolder(this.scriptFile, this.scriptFolder);
            this.scriptFolder.createFile(fileName, "", "text/plain");
            this.log(LogSeverity.Info, `Database created! - ${fileName}`);
        }
        else {
            this.log(LogSeverity.Info, `Database inicialized! - ${fileName}`);
        }

        return db as T;
    }
}