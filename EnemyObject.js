import { GridObject } from "./GridObject.js";

class EnemyObject extends GridObject {
  #stats = {
    name: null,
    attack: 0,
    defence: 0,
    hp: 0,
  };

  constructor(sprite, stats) {
    super(sprite);
    this.type = "item";
    this.#stats = stats;
  }

  itemName() {
    console.log(this.#stats);
    return this.#stats.name;
  }

  getStats() {
    return {
      ...this.#stats,
    };
  }

  describe() {
    const stats = this.#stats;

    console.log(`${this.sprit} You found a ${stats.name}`);

    console.log(
      `${stats.name}'s Stats: HP: ${stats.hp} ATK: ${stats.attack} DEF: ${stats.defence}`,
    );
  }
}

export { EnemyObject };
