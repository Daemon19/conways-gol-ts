const FIELD_WIDTH = process.stdout.columns;
const FIELD_HEIGHT = process.stdout.rows - 2;
const FPS = 20;
const FRAME_TIME = 1000 / FPS;

main();

async function main(): Promise<void> {
  let mainField: Field = createEmptyField(FIELD_WIDTH, FIELD_HEIGHT);
  randomFillField(mainField);
  let auxField: Field = createEmptyField(FIELD_WIDTH, FIELD_HEIGHT);

  let frames: number = 1;

  (async () => {
    while (true) {
      clearScreen();
      console.log(`Frame: ${frames}`);
      printField(mainField);

      let tmp = mainField;
      mainField = auxField;
      auxField = tmp;

      updateField(mainField, auxField);
      await sleep(FRAME_TIME);
      frames++;
    }
  })();
}

type Field = boolean[][];

function createEmptyField(width: number, height: number): Field {
  const field: Field = [];
  for (let i = 0; i < height; i++) {
    field.push([]);
    for (let j = 0; j < width; j++) {
      field[i].push(false);
    }
  }
  return field;
}

function randomFillField(field: Field): void {
  for (let i = 0; i < field.length; i++) {
    for (let j = 0; j < field[i].length; j++) {
      field[i][j] = Math.random() > 0.5;
    }
  }
}

function updateField(destination: Field, source: Field): void {
  for (let i = 0; i < destination.length; i++) {
    for (let j = 0; j < destination[i].length; j++) {
      destination[i][j] = getNextState(
        source[i][j],
        countNeighbours(source, i, j),
      );
    }
  }
}

function getNextState(isAlive: boolean, neighbours: number): boolean {
  if (isAlive) return neighbours === 2 || neighbours === 3;
  return neighbours === 3;
}

function countNeighbours(field: Field, row: number, col: number): number {
  const offsets = [-1, 0, 1];
  let neighbours = 0;
  for (const roff of offsets) {
    for (const coff of offsets) {
      if (roff === 0 && coff === 0) continue;

      const i = roundIndex(row + roff, field.length);
      const j = roundIndex(col + coff, field[i].length);
      neighbours += Number(field[i][j]);
    }
  }
  return neighbours;
}

function roundIndex(index: number, end: number): number {
  return (index % end) + end * Number(index < 0);
}

function clearScreen(): void {
  console.clear();
}

function printField(field: Field): void {
  for (const f of field) {
    let line: string = "";
    for (const b of f) {
      line += b ? "█" : " ";
    }
    console.log(line);
  }
}

function sleep(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}
