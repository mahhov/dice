import {Hero} from '../dungeon/Hero.js';
import {Item} from '../dungeon/Item.js';
import {Team} from '../dungeon/Team.js';

export class PlayerData {
  readonly heroes: Hero[] = [];
  readonly items: Item[] = [];

  constructor() {
    for (let i = 0; i < 4; i++)
      this.heroes.push(Hero.Rand);
    for (let i = 0; i < 10; i++)
      this.items.push(Item.generateItem(20));
  }

  createTeam() {
    let team = new Team();
    this.heroes.forEach(hero => team.addHero(hero));
    return team;
  }
}
