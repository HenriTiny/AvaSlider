/**
 * AvaSlider
 * Navigation class
 */

export default class Navigation {

	constructor(slider) {
		this.slider = slider;
		this.links = [];
		this.element = this.create();
	}

	create() {
		const navigation = document.createElement("nav");
		navigation.className = "ava-navigation";
		for (const panel of this.slider.panels) {
			const link = document.createElement("a");

			link.id = `ava-link-${panel.id}`;
			link.href = `#${panel.id}`;
			link.textContent = panel.title;

			this.links.push(link);

			link.href = `#${panel.id}`;
			link.textContent = (panel.title) ? panel.title : panel.id;

			link.addEventListener(
				"click",
				this.handleClick.bind(this)
			);

			navigation.appendChild(link);
		}

		this.slider.root.appendChild(navigation);

		return navigation;
	}

	handleClick(event) {
		event.preventDefault();
		const link = event.currentTarget;
		const id = link.getAttribute("href").substring(1);
		const panel = this.slider.panels.find(
			panel => panel.id === id
		);

		if (!panel) {
			return;
		}

		this.slider.goToPanel(panel);
	}

	setActive(panel) {
		for (const link of this.links) {
			link.classList.remove("active");
			if (link.getAttribute("href") === `#${panel.id}`) {
				link.classList.add("active");
			}
		}
	}
}