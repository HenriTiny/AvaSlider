/*
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
░░░░░░░██░░░░██░░░░██░░░░██░░░░███████░██░░░░░██░█████░░███████░█████░░░░░
░░░░░░████░░░██░░░░██░░░████░░░██░░░░░░██░░░░░██░██░░██░██░░░░░░██░░██░░░░
░░░░░██░░██░░░██░░██░░░██░░██░░███████░██░░░░░██░██░░██░████░░░░█████░░░░░
░░░░████████░░░████░░░████████░░░░░░██░██░░░░░██░██░░██░██░░░░░░██░░██░░░░
░░░░██░░░░██░░░░██░░░░██░░░░██░███████░██████░██░█████░░███████░██░░██░░░░
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
	Version: 1.0.0
	Author: Henri Issoufou
	Website: https://henri-issoufou.dev
	Docs: 
	Repo: 
	Issues: 

 */
import Loader from "./Loader.js";
import defaults from "./defaults.js";
import Panel from "./Panel.js";
import Grid from "./Grid.js";
import Viewport from "./Viewport.js";
import Animator from "./Animator.js";
import Navigation from "./Navigation.js";
import MiniMap from "./MiniMap.js";
import ExternalNavigation from "./ExternalNavigation.js";
import BrowserHistory from "./BrowserHistory.js";

export default class AvaSlider {
	constructor(element, options = {}) {
		this.root = this.resolveElement(element);
		this.root.classList.add("ava-slider");
		this.options = {
			...defaults,
			...options
		};
		this.container = this.root.parentNode;
		this.grid = new Grid(this.options.layout);
		this.size = this.getContainerSize();
		this.panels = this.createPanels();
		this.loader = this.options.loader
			? new Loader(this)
			: null;
		this.viewport = new Viewport(this);
		this.animator = new Animator(this.viewport, this.options);
		if (this.options.navigation) {
			this.navigation = new Navigation(this);
		}
		this.current = null;

		this.init();
		this.externalNavigation = new ExternalNavigation(this);
		this.browserHistory = this.options.history
			? new BrowserHistory(this)
			: null;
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

	addPanelsToViewport() {
		this.panels.forEach(panel => {
			this.viewport.append(panel);
		});
	}

	positionPanels() {
		this.panels.forEach(panel => {
			const x = panel.cell.column * this.viewport.size.width;
			const y = panel.cell.row * this.viewport.size.height;

			panel.element.style.width = `${this.viewport.size.width}px`;
			panel.element.style.height = `${this.viewport.size.height}px`;

			panel.element.style.left = `${x}px`;
			panel.element.style.top = `${y}px`;
		});
	}


	goTo(id, animate = true, updateHistory = true) {
		const panel = this.panels.find(panel => panel.id === id);

		if (!panel) {
			console.warn(`AvaSlider: No panel found with id "${id}".`);
			return this;
		}

		this.goToPanel(panel, animate, updateHistory);

		return this;
	}

	goToPanel(panel, animate = true, updateHistory = true) {
		const x = panel.cell.column * this.viewport.size.width;
		const y = panel.cell.row * this.viewport.size.height;

		this.animator.move(x, y, animate);
		this.current = panel;

		if (this.navigation) {
			this.navigation.setActive(panel);
		}

		if (this.map) {
			this.map.setActive(panel);
		}

		if (updateHistory && this.browserHistory) {
			this.browserHistory.push(panel);
		}
	}

	goToStartPanel() {
		for (const panel of this.panels) {
			if (panel.cell.start) {
				this.goToPanel(panel, false);
				break;
			}
		}
	}

	handleResize() {
		const size = this.getContainerSize();
		this.viewport.resize(size);
		this.positionPanels()
		if (this.current) {
			this.goToPanel(this.current, false, false);
		}
	}


	destroy() {
		if (this.externalNavigation) {
			this.externalNavigation.destroy();
		}

		if (this.resizeObserver) {
			this.resizeObserver.disconnect();
		}

		if (this.browserHistory) {
			this.browserHistory.destroy();
		}

		return this;
	}


	init() {

		this.assignPanels();
		this.addPanelsToViewport();
		this.positionPanels();

		if (this.options.minimap) {
			this.map = new MiniMap(this);
		}

		this.goToStartPanel();

		if (this.loader) {
			setTimeout(() => {
				this.loader.hide();
			}, 1000)
		}
		this.root.classList.add("is-ready");


		this.resizeObserver = new ResizeObserver(() => {
			this.handleResize();
		});
		this.resizeObserver.observe(this.container);

		return this;
	}

}