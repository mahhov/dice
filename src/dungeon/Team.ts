import {Hero} from './Hero.js';

export class Team {
  heroes: Hero[] = [];

  addHero(hero: Hero) {
    this.heroes.push(hero);
  }
}
