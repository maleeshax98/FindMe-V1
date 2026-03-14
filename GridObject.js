class GridObject {
  #backgroundObjects = ["🌳", "🌲", "🪾", "🌵"];

  constructor(sprit, type = "undiscoverd") {
    if (sprit) {
      this.sprit = sprit;
    } else {
      const randomIndex = Math.floor(
        Math.random() * this.#backgroundObjects.length,
      );
      this.sprit = this.#backgroundObjects[randomIndex];
    }

    this.type = type;
  }

  describe() {
    const random = Math.random();
    if (random < 0.33) {
      console.log("Coast is cleard");
    } else if (random < 0.66) {
      console.log("These surrounding look familliar");
    } else {
      console.log("There's not much here.");
    }
  }
}

export { GridObject };
