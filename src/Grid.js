/**
 * AvaSlider
 * Grid class
 */

export default class Grid {

    constructor(layout) {
        this.layout = layout;
        this.rows = layout.length;
        this.columns = layout[0].length;
        this.cells = this.createCells();
    }

    createCells() {
        const cells = [];
        for (let row = 0; row < this.rows; row++) {
            for (let column = 0; column < this.columns; column++) {
                const cell = this.layout[row][column];
                cells.push({
                    row: row,
                    column: column,
                    active: cell.active === 1,
                    start: cell.start === 1
                });
            }
        }
        return cells;
    }
}