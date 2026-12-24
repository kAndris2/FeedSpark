import { IAiStudioSettings } from "../../../Common/Interfaces/IAiStudioSettings";
import { IYoutubeTopicAiSettings } from "../../VideoSummary/Interfaces/IYoutubeTopicAiSettings";
import { LogSeverity } from "../../../Common/Misc/LogSeverity";
import { PropertyType } from "../../../Common/Misc/PropertyType";
import { ScriptPropertiesKeyVault } from "../../../Common/Misc/ScriptPropertiesKeyVault";
import { IClassifiedYoutubeChannelDatabase } from "../../ChannelDatabase/Interfaces/IClassifiedYoutubeChannelDatabase";
import { ClassifiedYoutubeChannelDatabase } from "../../ChannelDatabase/Models/ClassifiedYoutubeChannelDatabase";
import { AiStudioServiceBase } from "../../../Common/Services/AiStudioServiceBase";
import { GenericLogger } from "../../../Common/Services/GenericLogger";
import { PropertyService } from "../../../Common/Services/PropertyService";

export class YoutubeAiService extends AiStudioServiceBase {
    private readonly _channelClassifierPrompt: string;

    constructor(settings: IAiStudioSettings) {
        super(settings);

        this._channelClassifierPrompt = PropertyService.getProperty(ScriptPropertiesKeyVault.youtubeChannelClassifierPrompt, 'string', PropertyType.Script);
    }

    override log(severity: LogSeverity, message: string): void {
        GenericLogger.addLog(this.constructor.name, message, severity);
    }

    public classifyChannels(channels: string[], topics: string[]) : IClassifiedYoutubeChannelDatabase {
        const batchSize = 30;
        const dbs: IClassifiedYoutubeChannelDatabase[] = []; 

        this.log(LogSeverity.Info, `Beginning classification for ${channels.length} channels over ${topics.length} topics.`);

        for (let i = 0; i < channels.length; i += batchSize) {
            const channelBatch = channels.slice(i, i + batchSize);

            try {
                const extendedPrompt = this._channelClassifierPrompt + `
                    Channels:
                    ${JSON.stringify(channelBatch, null, 2)}
                    Topics:
                    ${JSON.stringify(topics, null, 2)}
                `;

                const response = super.send<IClassifiedYoutubeChannelDatabase>(extendedPrompt);
                const result = new ClassifiedYoutubeChannelDatabase(response);
                const count = result.count();

                if (count !== channelBatch.length) {
                    throw new Error(`The length of the response (${count}) does not match the number of items (${channelBatch.length}).`);
                }

                dbs.push(result);
            }
            catch (e: any) {
                this.log(LogSeverity.Error, `Channel classification failed for the current batch of channels. These channels will be skipped. - Ex.: ${e.message} | Channel count: ${channelBatch.length} | Channels: ${channelBatch.join(', ')}`);
                continue;
            }
        }

        const mergedDb = new ClassifiedYoutubeChannelDatabase(null);
        dbs.forEach(db => mergedDb.addRange(db));

        this.log(LogSeverity.Info, `Channel classification successfully completed. Processed ${mergedDb.count()} out of ${channels.length} channels.`);

        return mergedDb;
    }

    public classifyMusicTitles(aiSettings: IYoutubeTopicAiSettings, titles: string[]) : boolean[] {
        try {
            const extendedPrompt = `
                Classify YouTube titles. Output: JSON boolean array in same order.
                TRUE: ${aiSettings.requirements}.
                FALSE: ${aiSettings.exclusions}.
                Titles: ${JSON.stringify(titles, null, 2)}
            `;
            
            const response = super.send<boolean[]>(extendedPrompt);

            if (!Array.isArray(response) || !response.every(v => typeof v === 'boolean')) {
                throw new Error(`The response is not a boolean array! - '${JSON.stringify(response)}'`);
            }

            if (response.length !== titles.length) {
                throw new Error(`The length of the response (${response.length}) does not match the number of items (${titles.length}).`);
            }

            return response;
        }
        catch (e: any) {
            this.log(LogSeverity.Error, `Music title classification failed! - Ex.: ${e.message} | Affected titles: ${titles.join(', ')}`);
            throw e;
        }
    }
}