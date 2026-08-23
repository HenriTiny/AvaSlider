/**
 * AvaSlider
 * Panel class
 */

export default class Panel {

    constructor(element) {

        this.element = element;
        this.id = element.id;
        this.title = element.dataset.title ?? "";

        this.cell = null;
    }

}