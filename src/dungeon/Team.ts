import {TeamUi} from './DungeonUi.js';
import {Hero} from './Hero.js';

export class Team {
  heroes: Hero[] = [];

  teamUi: TeamUi = new TeamUi();

  addHero(hero: Hero) {
    this.heroes.push(hero);
    this.teamUi.addHeroUi(hero.heroUi);
  }
}
