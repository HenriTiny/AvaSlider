/**
 * AvaSlider
 * MiniMap class
 */

export default class MiniMap {

    constructor(slider) {
        this.slider = slider;
        this.links = [];
        this.size = 16;
        this.element = this.create();
        this.setSize();
    }

    create() {

        const miniMap = document.createElement("div");
        miniMap.className = "ava-minimap";

        for (const panel of this.slider.panels) {
            const link = document.createElement("a");
            link.href = `#${panel.id}`;
            link.textContent = panel.title || panel.id;
            this.positionLink(link, panel);
            this.links.push(link);
            link.addEventListener(
                "click",
                this.handleClick.bind(this)
            );
            miniMap.appendChild(link);
        }

        this.slider.root.appendChild(miniMap);
        return miniMap;
    }

    setSize() {
        const width = this.slider.grid.columns * this.size;
        const height = this.slider.grid.rows * this.size;

        this.element.style.width = `${width}px`;
        this.element.style.height = `${height}px`;
    }

    positionLink(link, panel) {
        link.style.width = `${this.size}px`;
        link.style.height = `${this.size}px`;

        link.style.top = `${panel.cell.row * this.size}px`;
        link.style.left = `${panel.cell.column * this.size}px`;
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