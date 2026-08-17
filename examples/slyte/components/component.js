import { ComponentRegistry } from "@slyte/component";

class SlyteTestAppComponentRegistry extends ComponentRegistry{
    constructor(){
        super(...arguments);
    }
    lookups(){
        return []
    }
}

export {SlyteTestAppComponentRegistry}; 

