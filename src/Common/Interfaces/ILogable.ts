import { LogSeverity } from "../Misc/LogSeverity";

export interface ILogable {
    log(severity: LogSeverity, message: string) : void;
}