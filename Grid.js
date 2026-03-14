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

    this.renderGrid()
  }


  renderGrid(){
    for (let row of this.grid){
        let thisRow = ""
        for (let col of row){
            thisRow = thisRow + "\t" + col
        }
        console.log(thisRow)
    }

    
  }
}

new Grid(5, 5);

