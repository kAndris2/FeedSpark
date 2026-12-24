import { CatalogSummary } from "../Models/CatalogSummary";
import { MailServiceBase } from "../../Common/Services/MailServiceBase";

export class CatalogMailService extends MailServiceBase<CatalogSummary> {
    public sendSummary(summary: CatalogSummary): void {
        this.send(summary, "Catalog", "Catalog summary");
    }
}