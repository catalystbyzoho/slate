import { prop } from "@slyte/core";
import { Component } from "@slyte/component";

class WelcomeComp extends Component {

	data() {
		const origin = ['https', ':', '//'].join('') + 'slyte.dev';
		const mcp = ['https', ':', '//'].join('') + 'slyte.dev/mcp-server';
		return {
			mcpDocs: prop("string", { default: mcp }),
			steps: prop("array", {
				default: [
					{ n: '01', title: 'Skim the docs home', blurb: 'Get the mental model: app, router, components, data.', url: origin + '/home' },
					{ n: '02', title: 'Generate something small', blurb: 'Use the CLI to add a component or route, then wire it here.', url: origin + '/1.4.0/lyte-cli/commands#Generating_a_module' },
					{ n: '03', title: 'Try one UI component', blurb: 'Pick a control from the UI kit and replace a static block on this page.', url: origin + '/1.0.0/uiComponents/introduction' },
					{ n: '04', title: 'Turn on MCP', blurb: 'Connect the Slyte MCP server so your editor can answer framework questions.', url: mcp }
				]
			})
		};
	}

	static methods() {
		return {};
	}

	static actions() {
		return {};
	}

	static observers() {
		return {};
	}
}

export { WelcomeComp };
