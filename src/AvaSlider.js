/*

	Name: AvaSlider
	Version: 1.0.0
	Author: Henri Issoufou
	Website: https://henri-issoufou.dev
	Docs: 
	Repo: 
	Issues: 

 */
import Panel from "./Panel.js";
import Grid from "./Grid.js";

export default class AvaSlider {
	constructor(element, options = {}) {
		this.root = this.resolveElement(element);
		this.options = options;
		this.panels = this.createPanels();
		this.grid = new Grid(this.options.layout);
		this.init();
	}

	resolveElement(element) {

		return typeof element === "string"
			? document.querySelector(element)
			: element;

	}
	createPanels() {

		const elements = this.root.querySelectorAll(".ava-panel");
		const panels = [];
		elements.forEach(element => {
			const panel = new Panel(element);
			panels.push(panel);
		});
		return panels;
	}


	init() {

		//console.log(this.root)
		//console.log(this.options)
		console.log(this.grid)

		return this;
	}

}