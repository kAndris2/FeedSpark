import { LogSeverity } from "../Misc/LogSeverity";

export interface ILogEntry {
    date: Date;
    severity: LogSeverity;
    source: string;
    message: string;

    toString() : string;
}