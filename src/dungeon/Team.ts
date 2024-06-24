import {Hero} from './Hero.js';
import {TeamUi} from './ui/TeamUi.js';

export class Team {
  readonly heroes: Hero[] = [];
  readonly teamUi: TeamUi;

  constructor() {
    this.teamUi = new TeamUi();
  }

  addHero(hero: Hero) {
    this.heroes.push(hero);
    this.teamUi.addHeroUi(hero.heroUi);
  }

  updateUi() {
    this.heroes.forEach(hero => hero.updateUi());
  }
}
