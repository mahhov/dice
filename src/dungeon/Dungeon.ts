import {enumEntries} from '../util/util.js';
import {Hero} from './Hero.js';
import {Target, TargetType} from './Target.js';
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
  private selectedHero: Target = new Target(TargetType.NONE, 0, 0);
  readonly dungeonUi = new DungeonUi();

  constructor() {
    let playerTeam = new Team();
    playerTeam.addHero(Hero.createPeasant());
    playerTeam.addHero(Hero.createPeasant());
    this.addTeam(playerTeam);

    let opponentTeam = new Team();
    opponentTeam.addHero(Hero.createPeasant());
    opponentTeam.addHero(Hero.createPeasant());
    opponentTeam.addHero(Hero.createPeasant());
    this.addTeam(opponentTeam);

    this.dungeonUi.addListener('next-stage', () => this.nextStage());
    this.dungeonUi.addListener('click-hero', (teamI: number, heroI: number) => {
      if (this.selectedHero.targetType === TargetType.NONE && !teamI)
        this.selectedHero = new Target(TargetType.SAME_TEAM, 0, heroI);
      else if (this.selectedHero.targetType === TargetType.SAME_TEAM) {
        let selectedHero = this.teams[0].heroes[this.selectedHero.hero];
        let targetType = teamI ? TargetType.OTHER_TEAM : TargetType.SAME_TEAM;
        if (targetType === selectedHero.dice[selectedHero.rolled].targetType)
          selectedHero.target = new Target(targetType, teamI, heroI);
        this.selectedHero = new Target(TargetType.NONE, 0, 0);
        this.checkDonePlayerTargeting();
      }
      this.updateUi();
    });
    this.heroesSelectable = false;
    this.updateUi();
  }

  set heroesSelectable(selectable: boolean) {
    this.teams.forEach(team => team.heroes.forEach(hero => hero.heroUi.selectable = selectable));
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
    this.heroesSelectable = false;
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
        this.heroesSelectable = true;
        this.checkDonePlayerTargeting();
        break;
      case Stage.APPLYING_TURN_END:
        this.teams.forEach(team => team.heroes.forEach(hero => {
          let effects = hero.dice[hero.rolled].effects;
          switch (hero.target.targetType) {
            case TargetType.NONE:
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

  checkDonePlayerTargeting() {
    this.dungeonUi.enableNextStageButton(this.teams[0].heroes.every(hero => hero.target.targetType === hero.dice[hero.rolled].targetType));
  }

  updateUi() {
    this.dungeonUi.setStageText(Dungeon.stageToTurnText(this.stage));
    this.teams.forEach(team => team.updateUi());

    this.dungeonUi.clearTargetLines();
    this.teams.forEach((team, teamI) => team.heroes.forEach((hero, heroI) => {
      if (hero.target.targetType === TargetType.OTHER_TEAM)
        this.dungeonUi.addTargetLine(teamI, heroI, hero.target.team, hero.target.hero);

      hero.heroUi.selected = this.selectedHero.targetType !== TargetType.NONE && teamI === this.selectedHero.team && heroI === this.selectedHero.hero;
    }));
  }
}
