
/**
 * AvaSlider
 * Loader class
 */

export default class Loader {
    constructor(slider) {
        this.slider = slider;
        this.element = this.create();
    }

    create() {
        const loader = document.createElement("div");
        loader.className = "ava-loader";
        loader.setAttribute("role", "status");
        loader.setAttribute("aria-label", "Loading");

        const spinner = document.createElement("div");
        spinner.className = "ava-loader-spinner";
        spinner.setAttribute("aria-hidden", "true");

        loader.appendChild(spinner);
        this.slider.root.appendChild(loader);

        return loader;
    }

    hide() {
        this.element.remove();
    }
}
