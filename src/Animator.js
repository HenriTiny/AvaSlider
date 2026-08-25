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

    move(x, y) {

        this.viewport.element.style.transition = `transform ${this.duration}ms ${this.easing}`;

        this.viewport.element.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;

    }

}