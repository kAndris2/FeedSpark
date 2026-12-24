import { ICatalogItemMap } from "../Interfaces/ICatalogItemMap";

export type CatalogItemUnion = {
    [K in keyof ICatalogItemMap]:
        ICatalogItemMap[K] & { $type: K }
}[keyof ICatalogItemMap];