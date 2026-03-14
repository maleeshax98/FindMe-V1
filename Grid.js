// // // // // // //

// // // // // // //

// // // // // // //

// // // // // // //

const arr = ["🌳", "🌳", "🌳", "🌳", "🌳", "🌳"];

class Grid {
  constructor(width, height) {
    this.width = width;
    this.height = height;

    this.grid = [];
    for (let row = 0; row < height; row++) {
      let thisRaw = [];
      for (let col = 0; col < width; col++) {
        thisRaw.push("🌳");
      }
      this.grid.push(thisRaw);
    }

    //Player
    this.grid[height-1][0] = "🧔" 
    
    //Goal
    this.grid[0][width-1] = "👱‍♀️" 

    console.log(this.grid);
  }
}

new Grid(5, 5);
