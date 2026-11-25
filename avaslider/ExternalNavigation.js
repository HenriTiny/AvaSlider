
/**
 * AvaSlider
 * ExternalNavigation class
 */

export default class ExternalNavigation {

    static instances = new Map();

    static listenerInstalled = false;

    static handleClick(event) {
        const trigger = event.target.closest("[data-ava-target]");

        if (!trigger) {
            return;
        }

        const targetId = trigger.dataset.avaTarget;

        if (!targetId) {
            return;
        }

        const sliderId = trigger.dataset.avaSlider;

        let slider = null;

        if (sliderId) {
            slider = ExternalNavigation.instances.get(sliderId);
        } else {
            const root = trigger.closest(".ava-slider");

            if (root) {
                slider = [...ExternalNavigation.instances.values()]
                    .find(instance => instance.root === root);
            }
        }

        if (slider) {
            slider.goTo(targetId);
        }
    }

    constructor(slider) {
        this.slider = slider;
        this.id = slider.root.id;

        if (!this.id) {
            console.warn(
                "AvaSlider: The slider root must have an id " +
                "to use external navigation."
            );
            return;
        }

        if (ExternalNavigation.instances.has(this.id)) {
            console.warn(
                `AvaSlider: An instance with id "${this.id}" already exists.`
            );
            this.id = null;
            return;
        }

        ExternalNavigation.instances.set(this.id, slider);

        if (!ExternalNavigation.listenerInstalled) {
            document.addEventListener(
                "click",
                ExternalNavigation.handleClick
            );

            ExternalNavigation.listenerInstalled = true;
        }
    }

    destroy() {
        if (!this.id) {
            return;
        }

        if (
            ExternalNavigation.instances.get(this.id) === this.slider
        ) {
            ExternalNavigation.instances.delete(this.id);
        }

        if (ExternalNavigation.instances.size === 0) {
            document.removeEventListener(
                "click",
                ExternalNavigation.handleClick
            );

            ExternalNavigation.listenerInstalled = false;
        }

        this.id = null;
    }
}
