import { RouterMap } from "@slyte/router";

class SlyteTestAppMap extends RouterMap {
	static path='../routes'
	map() {
        this.route("index",{path:'/'}) 
	}
}
export {SlyteTestAppMap};
