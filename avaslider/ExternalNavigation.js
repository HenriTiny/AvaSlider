/**
 * AvaSlider
 * ExternalNavigation class
 */

export default class ExternalNavigation {
    constructor(slider) {
        this.slider = slider;
        this.handleClick = this.handleClick.bind(this);

        document.addEventListener("click", this.handleClick);
    }

    handleClick(event) {
        const trigger = event.target.closest("[data-ava-target]");

        if (!trigger) {
            return;
        }

        const id = trigger.dataset.avaTarget;

        if (!id) {
            return;
        }

        this.slider.goTo(id);
    }

    destroy() {
        document.removeEventListener("click", this.handleClick);
    }
}
