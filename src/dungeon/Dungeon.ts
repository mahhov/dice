import {DungeonUi} from './DungeonUi.js';
import {Hero} from './Hero.js';
import {Team} from './Team.js';

export class Dungeon {
  private readonly teams: Team[] = [];

  readonly dungeonUi = new DungeonUi();

  constructor() {
    let playerTeam = new Team();
    playerTeam.addHero(Hero.createPeasant());
    playerTeam.addHero(Hero.createPeasant());
    this.teams.push(playerTeam);

    let opponentTeam = new Team();
    opponentTeam.addHero(Hero.createPeasant());
    this.teams.push(opponentTeam);

    this.teams.forEach(team => this.dungeonUi.addTeamUi(team.teamUi));
  }
}
