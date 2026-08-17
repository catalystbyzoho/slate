import { Lyte } from "@slyte/core";
import  {SlyteTestAppDb} from "./data-store/db";
import {SlyteTestAppRouter}  from "./router/router";
import  {SlyteTestAppComponentRegistry}  from "./components/component";

class SlyteTestAppApp extends Lyte{
    constructor() {
        super(...arguments);
    }
    lookups(){
        return [{registry : SlyteTestAppComponentRegistry}, {router : SlyteTestAppRouter} , {db : SlyteTestAppDb}];
    }
}

var app = new SlyteTestAppApp({
    performance : false,
    debug : false
});

export {SlyteTestAppApp, app};
