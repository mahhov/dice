import {enumEntries} from '../util/util.js';
import {Hero} from './Hero.js';
import {TargetType} from './Target.js';
import {Team} from './Team.js';
import {DungeonUi} from './ui/DungeonUi.js';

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

    this.dungeonUi.addListener('next-stage', () => this.nextStage());
    this.updateUi();
  }

  static stageToTurnText(stage: Stage) {
    let text = enumEntries(Stage)[stage][0].replaceAll('_', ' ').toLowerCase();
    return text[0].toUpperCase() + text.slice(1);
  }

  addTeam(team: Team) {
    this.teams.push(team);
    this.dungeonUi.addTeamUi(team.teamUi);
  }

  nextStage() {
    this.dungeonUi.enableNextStageButton(true);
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
        this.dungeonUi.enableNextStageButton(false);
        break;
      case Stage.APPLYING_TURN_END:
        this.teams.forEach(team => team.heroes.forEach(hero => {
          let effects = hero.dice[hero.rolled].effects;
          switch (hero.target.targetType) {
            case TargetType.NONE:
              // todo
              break;
            case TargetType.SELF:
              // todo
              break;
            case TargetType.SAME_TEAM:
            case TargetType.OTHER_TEAM:
              this.teams[hero.target.team].heroes[hero.target.hero].addDiceEffects(effects);
              break;
          }
        }));
        this.teams.forEach(team => team.heroes.forEach(hero => hero.onTurnEnd()));
        // todo death
        break;
    }
    this.updateUi();
  }

  updateUi() {
    this.dungeonUi.setStageText(Dungeon.stageToTurnText(this.stage));
    this.teams.forEach(team => team.updateUi());

    this.dungeonUi.clearTargetLines();
    this.teams.forEach((team, teamI) => team.heroes.forEach((hero, heroI) => {
      if (hero.target.targetType === TargetType.OTHER_TEAM)
        this.dungeonUi.addTargetLine(teamI, heroI, hero.target.team, hero.target.hero);
    }));
  }
}
