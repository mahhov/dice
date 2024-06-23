import {DungeonUi} from './ui/DungeonUi.js';
import {Hero} from './Hero.js';
import {Team} from './Team.js';

export enum Stage {
  TURN_START,
  OPPONENT_ROLLING,
  OPPONENT_TARGETING,
  PLAYER_ROLLING,
  PLAYER_TARGETING,
  APPLYING_TURN_END,
}

export class Dungeon {
  private readonly teams: Team[] = [];
  private stage: Stage = Stage.TURN_START;
  readonly dungeonUi = new DungeonUi();

  constructor() {
    let playerTeam = new Team();
    playerTeam.addHero(Hero.createPeasant());
    playerTeam.addHero(Hero.createPeasant());
    this.addTeam(playerTeam);

    let opponentTeam = new Team();
    opponentTeam.addHero(Hero.createPeasant());
    this.addTeam(opponentTeam);
  }

  addTeam(team: Team) {
    this.teams.push(team);
    this.dungeonUi.addTeamUi(team.teamUi);
  }

  nextStage() {
    this.stage = (this.stage + 1) % (Stage.APPLYING_TURN_END + 1);
    switch (this.stage) {
      case Stage.TURN_START:
        break;
      case Stage.OPPONENT_ROLLING:
        this.teams[1].heroes.forEach(hero => hero.roll());
        break;
      case Stage.OPPONENT_TARGETING:
        this.teams[1].heroes.forEach(hero => hero.targetRandom(this.teams, 1));
        break;
      case Stage.PLAYER_ROLLING:
        this.teams[0].heroes.forEach(hero => hero.roll());
        break;
      case Stage.PLAYER_TARGETING:
        // todo
        this.teams[0].heroes.forEach(hero => hero.targetRandom(this.teams, 0));
        break;
      case Stage.APPLYING_TURN_END:
        this.teams.forEach(team => team.heroes.forEach(hero => hero.onTurnEnd()));
        break;
    }
  }

  updateUi() {
    this.teams.forEach(team => team.updateUi());
  }
}
