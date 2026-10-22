
/**
 * AvaSlider
 * Animator class
 */

export default class Animator {
    constructor(viewport, options = {}) {
        this.viewport = viewport;
        this.duration = options.time ?? 800;
        this.easing = options.easing ?? "cubic-bezier(.4, 0, .2, 1)";
        this.transition = options.transition ?? null;

        this.x = 0;
        this.y = 0;
        this.animation = null;
        this.moveId = 0;

        this.viewport.element.style.left = "0px";
        this.viewport.element.style.top = "0px";
    }

    async animateTo(properties, duration, moveId) {
        if (moveId !== this.moveId) return;

        const element = this.viewport.element;
        const from = {};
        const to = {};

        for (const [property, value] of Object.entries(properties)) {
            from[property] = element.style[property];
            to[property] = `${value}px`;
        }

        const animation = element.animate(
            [from, to],
            {
                duration,
                easing: this.easing,
                fill: "forwards"
            }
        );

        this.animation = animation;

        try {
            await animation.finished;
        } catch {
            return;
        }

        if (moveId !== this.moveId) return;

        Object.assign(element.style, to);
        animation.cancel();

        if (this.animation === animation) {
            this.animation = null;
        }
    }

    async move(x, y, animate = true) {
        const moveId = ++this.moveId;

        if (this.animation) {
            this.animation.cancel();
            this.animation = null;
        }

        const element = this.viewport.element;
        const targetX = -x;
        const targetY = -y;

        if (!animate) {
            element.style.left = `${targetX}px`;
            element.style.top = `${targetY}px`;

            this.x = targetX;
            this.y = targetY;
            return;
        }

        const duration = this.transition
            ? this.duration / 2
            : this.duration;


        if (this.transition === "xy") {
            if (targetX !== this.x) {
                await this.animateTo({ left: targetX }, duration, moveId);
            }

            if (moveId !== this.moveId) return;

            if (targetY !== this.y) {
                await this.animateTo({ top: targetY }, duration, moveId);
            }
        } else if (this.transition === "yx") {
            if (targetY !== this.y) {
                await this.animateTo({ top: targetY }, duration, moveId);
            }

            if (moveId !== this.moveId) return;

            if (targetX !== this.x) {
                await this.animateTo({ left: targetX }, duration, moveId);
            }
        } else {
            await this.animateTo(
                { left: targetX, top: targetY },
                this.duration,
                moveId
            );
        }


        if (moveId !== this.moveId) return;

        this.x = targetX;
        this.y = targetY;
    }
}
