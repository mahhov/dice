import {Entity} from '../game/Entity.js';
import {createDungeonUi} from './DungeonUi.js';
import {Hero} from './Hero.js';
import {Team} from './Team.js';

export class Dungeon extends Entity {
  playerTeam: Team;
  opponentTeam: Team;

  constructor() {
    super(true, false);

    this.playerTeam = new Team();
    this.playerTeam.addHero(Hero.createPeasant());
    this.playerTeam.addHero(Hero.createPeasant());

    this.opponentTeam = new Team();
    this.opponentTeam.addHero(Hero.createPeasant());

    this.container!.addChild(createDungeonUi(this));
  }
}
