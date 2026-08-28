/**
 * AvaSlider
 * Viewport class
 */

export default class Viewport {

    constructor(slider) {
        this.slider = slider;
        this.element = this.create();
        this.size = slider.getContainerSize();
        this.width = slider.grid.columns * this.size.width;
        this.height = slider.grid.rows * this.size.height;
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
        this.element.style.width = `${this.width}px`;
        this.element.style.height = `${this.height}px`;
    }

    append(panel) {
        this.element.appendChild(panel.element);
    }

    resize(size) {
        this.size = size;
        const width = this.slider.grid.columns * size.width;
        const height = this.slider.grid.rows * size.height;
        this.setSize(width, height);
    }

}