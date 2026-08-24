import { Route } from "@slyte/router";
import  {WelcomeComp} from "../../components/javascript/welcome-comp";
class Index extends Route {

	fetch(paramsObject) {
		/* Initiate data request that are necessary for the current page. */
	}

	render() {
		return {outlet : "#outlet",component : WelcomeComp}
	}

	static actions(){
		return{
			
		}
	}
}

export {Index};

