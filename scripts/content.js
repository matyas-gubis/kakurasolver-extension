const cells = document.querySelectorAll('.cell');
const values = document.querySelectorAll('.sc2');
const numbers = Array.from(values).map((v) => Number(v.innerHTML));
const gridSize = numbers.length / 2;
const structure = mapEverything();
console.log(structure);

function simulateRealClick(el) {
    const rect = el.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    ['mousemove', 'mousedown', 'mouseup', 'click'].forEach((type) => {
        const evt = new MouseEvent(type, {
            bubbles: true,
            cancelable: true,
            clientX: x,
            clientY: y,
            view: window,
        });
        el.dispatchEvent(evt);
    });
}

function getSums(boardSize) {
    const sums = {};
    for (let i = 0; i < Math.pow(2, boardSize); i++) {
        const numAsBinary = i.toString(2).split('').reverse().join('');
        let nums = [];
        for (let j = 0; j < numAsBinary.length; j++) {
            if (numAsBinary[j] === '1') {
                nums.push(j + 1);
            }
        }
        const sum = nums.reduce((a, b) => a + b, 0);
        sums[sum] ? sums[sum].push(nums) : (sums[sum] = [nums]);
    }
    return sums;
}

function getCellsByRowsAndColumns() {
    // visszatér a egy tömbbel amiben a cellák gridsize méretű tömbökre vannak osztva
    // a tömbök első fele a sorokat, a második fele az oszlopokat tartalmazza
    const cellsArr = Array.from(cells);

    const mappedRows = [];
    const mappedCols = [];
    for (let i = 0; i < gridSize; i++) {
        const cellsInRow = [];
        const cellsInCol = [];
        for (let j = 0; j < gridSize; j++) {
            cellsInRow.push(cellsArr[i * gridSize + j]);
            cellsInCol.push(cellsArr[j * gridSize + i]);
        }
        mappedRows.push(cellsInRow);
        mappedCols.push(cellsInCol);
    }
    return [...mappedRows, ...mappedCols];
}

function mapEverything() {
    const sums = getSums(gridSize);
    const orderedCells = getCellsByRowsAndColumns();

    const mappedValues = { rows: [], cols: [] };
    for (let i = 0; i < gridSize; i++) {
        mappedValues.rows.push({
            value: numbers[i],
            cells: orderedCells[i],
            isDone: false,
            potentialSums: sums[numbers[i]],
        });
        mappedValues.cols.push({
            value: numbers[i + gridSize],
            cells: orderedCells[i + gridSize],
            isDone: false,
            potentialSums: sums[numbers[i + gridSize]],
        });
    }
    return mappedValues;
}

/* {
    rows: [
        { value: 2, cells: [], isDone: false, potentialSums: [[2]] },
        { value: 4, cells: [], isDone: false, potentialSums: [[1, 3], [4]] },
    ];
}
 */
