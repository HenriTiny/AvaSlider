/**
 * AvaSlider
 * BrowserHistory class
 */

export default class BrowserHistory {

    constructor(slider) {
        this.slider = slider;

        this.handlePopState = this.handlePopState.bind(this);

        window.addEventListener("popstate", this.handlePopState);

        this.applyInitialHash();
    }

    getPanelIdFromHash() {
        const hash = window.location.hash;

        if (!hash || hash === "#") {
            return null;
        }

        try {
            return decodeURIComponent(hash.slice(1));
        } catch {
            return null;
        }
    }

    applyInitialHash() {
        const panelId = this.getPanelIdFromHash();

        if (panelId) {
            const panelExists = this.slider.panels.some(
                panel => panel.id === panelId
            );

            if (panelExists) {
                this.slider.goTo(panelId, false, false);
            }
        }
    }

    push(panel) {
        if (!panel.id) {
            return;
        }

        const url = new URL(window.location.href);
        url.hash = encodeURIComponent(panel.id);

        window.history.pushState(null, "", url);
    }

    handlePopState() {
        const panelId = this.getPanelIdFromHash();

        // Un fragment vide correspond au retour à l'URL sans panel.
        if (!panelId) {
            const startPanel = this.slider.panels.find(
                panel => panel.cell.start
            );

            if (startPanel) {
                this.slider.goTo(startPanel.id, false, false);
            }

            return;
        }

        const panelExists = this.slider.panels.some(
            panel => panel.id === panelId
        );

        // Un fragment qui ne correspond pas à un panel est ignoré.
        if (panelExists) {
            this.slider.goTo(panelId, false, false);
        }
    }

    destroy() {
        window.removeEventListener("popstate", this.handlePopState);
    }
}