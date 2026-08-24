import { Router } from "@slyte/router";
import  {SlyteTestAppMap}  from "./maps/map";

class SlyteTestAppRouter extends Router {
	constructor() {
        super(...arguments);
    }

    lookups(){
		return []
	}

	getConfig() {
		var config = {
			baseMap : SlyteTestAppMap	
		}
		return config;
	}
	
    beforeRouteNavigation = function(prev,current) { 
		
	}
	
    afterRouteNavigation = function(current) {

	}
}

export {SlyteTestAppRouter} ;

