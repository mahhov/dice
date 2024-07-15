import {Hero} from './Hero.js';
import {TeamUi} from './ui/TeamUi.js';

export class Team {
  readonly heroes: Hero[] = [];
  readonly teamUi: TeamUi = new TeamUi();

  addHero(hero: Hero) {
    hero.reset();
    this.heroes.push(hero);
    this.teamUi.addHeroUi(hero.heroUi);
  }

  updateUi() {
    this.heroes.forEach(hero => hero.updateUi());
  }
}
