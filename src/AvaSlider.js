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
import Viewport from "./Viewport.js";

export default class AvaSlider {
	constructor(element, options = {}) {
		this.root = this.resolveElement(element);
		this.options = options;
		this.container = this.root.parentNode;
		this.grid = new Grid(this.options.layout);
		this.size = this.getContainerSize();
		this.panels = this.createPanels();
		this.viewport = new Viewport(this);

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

	assignPanels() {
		const activeCells = this.grid.cells.filter(cell => cell.active);
		for (let i = 0; i < this.panels.length; i++) {
			this.panels[i].cell = activeCells[i];
		}
	}
	getContainerSize() {
		const rect = this.container.getBoundingClientRect();
		return {
			width: rect.width,
			height: rect.height
		};
	}


	init() {

		this.assignPanels();
		//console.log(this.root)
		//console.log(this.options)
		console.log(this.viewport)

		return this;
	}

}