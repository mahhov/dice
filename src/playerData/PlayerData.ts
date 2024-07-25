import {Hero} from '../dungeon/Hero.js';
import {Item} from '../dungeon/Item.js';
import {Team} from '../dungeon/Team.js';
import {DungeonMap} from './DungeonMap.js';

export class ItemPosition {
  readonly heroI: number; // -1 for inventory
  readonly itemI: number;

  constructor(heroI: number, itemI: number) {
    this.heroI = heroI;
    this.itemI = itemI;
  }
}

export class PlayerData {
  readonly heroes: Hero[] = [];
  readonly inventory: (Item | undefined)[] = [];
  readonly dungeonMap: DungeonMap = new DungeonMap();

  constructor() {
    for (let i = 0; i < 4; i++)
      this.heroes.push(new Hero('../resources/hero/peasant.png', 5, [], []));
    for (let i = 0; i < 10; i++)
      this.inventory.push(Item.generateItem(5));
  }

  createPlayerTeam(includeMapStats: boolean) {
    let team = new Team();
    this.heroes.forEach(hero => {
      hero.mapStats = includeMapStats ?
          this.dungeonMap.allStats
              .filter(stat => stat.isAllyTarget)
              .map(stat => stat.flattenTargetToSelf()) : [];
      team.addHero(hero);
    });
    return team;
  }

  createOpponentTeam(includeMapStats: boolean) {
    let team = new Team();
    for (let i = 0; i < 4; i++) {
      let hero = Hero.Peasant;
      hero.mapStats = includeMapStats ?
          this.dungeonMap.allStats
              .filter(stat => !stat.isAllyTarget)
              .map(stat => stat.flattenTargetToSelf()) : [];
      team.addHero(hero);
    }
    return team;
  }

  createDungeonTeams(): [Team, Team] {
    return [this.createPlayerTeam(true), this.createOpponentTeam(true)];
  }

  swapItems(position1: ItemPosition, position2: ItemPosition) {
    let item1 = this.getItem(position1);
    let item2 = this.getItem(position2);
    this.setItem(position1, item2);
    this.setItem(position2, item1);
  }

  private getItem(position: ItemPosition) {
    if (position.heroI >= 0)
      return this.heroes[position.heroI].items[position.itemI];
    else
      return this.inventory[position.itemI];
  }

  private setItem(position: ItemPosition, item?: Item) {
    if (position.heroI >= 0)
      this.heroes[position.heroI].items[position.itemI] = item;
    else
      this.inventory[position.itemI] = item;
  }

  reward() {
    let itemI = this.inventory.indexOf(undefined);
    if (itemI === -1)
      itemI = this.inventory.length;
    this.inventory[itemI] = Item.generateItem(5);
  }
}

// todo select dungeon type (e.g. onslaught, raid, cursed)
// todo save/load/reset progress
