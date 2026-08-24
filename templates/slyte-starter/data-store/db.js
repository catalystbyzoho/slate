import { Db,RESTConnector,RESTSerializer } from "@slyte/data";

class SlyteTestAppDb extends Db{
    static Connector = RESTConnector;
    static Serializer = RESTSerializer;
    constructor() {
        super(...arguments);
    }
    lookups() {
        return [];
    }
}

export {SlyteTestAppDb};
