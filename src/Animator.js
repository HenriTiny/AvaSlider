/**
 * AvaSlider
 * Animator class
 */

export default class Animator {

    constructor(viewport) {
        this.viewport = viewport;
        this.duration = 800;
        this.easing = "cubic-bezier(.4, 0, .2, 1)";
    }

    move(x, y, animate = true) {

        if (animate) {
            this.viewport.element.style.transition = `transform ${this.duration}ms ${this.easing}`;
        } else {
            this.viewport.element.style.transition = "none";
        }

        this.viewport.element.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;

    }

}