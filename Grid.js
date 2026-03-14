import { GridObject } from "./GridObject.js";

const arr = ["🌳", "🌳", "🌳", "🌳", "🌳", "🌳"];

class Grid {
  //Grid => down|-right
  constructor(
    width,
    height,
    playerXPosition = 0,
    playerYPosition = height - 1,
  ) {
    this.width = width;
    this.height = height;

    this.playerX = playerXPosition;
    this.playerY = playerYPosition;

    this.grid = [];
    for (let row = 0; row < height; row++) {
      let thisRaw = [];
      for (let col = 0; col < width; col++) {
        thisRaw.push(new GridObject());
      }
      this.grid.push(thisRaw);
    }

    //Player
    this.grid[height - 1][0] = new GridObject("🧔", "player");

    //Goal
    this.grid[0][width - 1] = new GridObject("👱‍♀️", "win");

    this.renderGrid();

    console.log("---------------");
    this.renderGrid();
  }

  renderGrid() {
    for (let row of this.grid) {
      let thisRow = "";
      for (let col of row) {
        thisRow = thisRow + "\t" + col.sprit;
      }
      console.log(thisRow);
    }
  }

  moveRight() {
    if (this.playerX === this.width - 1) {
      console.log("You can't go to right!");
      return;
    }

    //Setting previous position as discoverd
    this.grid[this.playerY][this.playerX] = new GridObject("👣");
    //Updating player position
    this.playerX += 1;

    //Checking the selected position already discoverd or not
    if (this.grid[this.playerY][this.playerX].type === "discoverd") {
      //Setting player icon to the new position without checking what was(will) there
      this.grid[this.playerY][this.playerX] = new GridObject("🧔");
      return;
    }

    this.grid[this.playerY][this.playerX] = new GridObject("🧔");

    //If new position is a new position got to render somthing dynamically
  }

  moveLeft() {
    if (this.playerX === 0) {
      console.log("You can't go to left!");
      return;
    }

    //Setting previous position as discoverd
    this.grid[this.playerY][this.playerX] = new GridObject("👣");
    //Updating player position
    this.playerX -= 1;

    //Checking the selected position already discoverd or not
    if (this.grid[this.playerY][this.playerX].type === "discoverd") {
      //Setting player icon to the new position without checking what was(will) there
      this.grid[this.playerY][this.playerX] = new GridObject("🧔");
      return;
    }

    this.grid[this.playerY][this.playerX] = new GridObject("🧔");

    //If new position is a new position got to render somthing dynamically
  }

  moveUp() {
    if (this.playerY === 0) {
      console.log("You can't go up!");
      return;
    }

    //Setting previous position as discoverd
    this.grid[this.playerY][this.playerX] = new GridObject("👣");
    //Updating player position
    this.playerY -= 1;

    //Checking the selected position already discoverd or not
    if (this.grid[this.playerY][this.playerX].type === "discoverd") {
      //Setting player icon to the new position without checking what was(will) there
      this.grid[this.playerY][this.playerX] = new GridObject("🧔");
      return;
    }

    this.grid[this.playerY][this.playerX] = new GridObject("🧔");

    //If new position is a new position got to render somthing dynamically
  }

  moveDown() {
    if (this.playerY === this.height-1) {
      console.log("You can't go down!");
      return;
    }

    //Setting previous position as discoverd
    this.grid[this.playerY][this.playerX] = new GridObject("👣");
    //Updating player position
    this.playerY += 1;

    //Checking the selected position already discoverd or not
    if (this.grid[this.playerY][this.playerX].type === "discoverd") {
      //Setting player icon to the new position without checking what was(will) there
      this.grid[this.playerY][this.playerX] = new GridObject("🧔");
      return;
    }

    this.grid[this.playerY][this.playerX] = new GridObject("🧔");

    //If new position is a new position got to render somthing dynamically
  }
}

new Grid(5, 5);
