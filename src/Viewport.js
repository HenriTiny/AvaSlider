/**
 * AvaSlider
 * Viewport class
 */

export default class Viewport {

    constructor(slider) {
        this.slider = slider;
        this.element = this.create();
        this.size = slider.getContainerSize();
        this.setSize();
    }

    create() {
        const viewport = document.createElement("div");
        viewport.className = "ava-viewport";
        this.slider.root.innerHTML = "";
        this.slider.root.appendChild(viewport);
        return viewport;
    }

    setSize() {
        const width = this.slider.grid.columns * this.size.width;
        const height = this.slider.grid.rows * this.size.height;

        this.element.style.width = `${width}px`;
        this.element.style.height = `${height}px`;
    }

    append(panel) {
        this.element.appendChild(panel.element);
    }

    resize(size) {
        this.size = size;
        this.setSize();
    }

}