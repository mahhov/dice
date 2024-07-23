import {PlayerData} from '../playerData/PlayerData.js';
import {Emitter} from '../util/Emitter.js';
import {enumEntries} from '../util/util.js';
import {EffectKeyword} from './Effect.js';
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
  END_VICTORY,
  END_DEFEAT,
}

export class Dungeon extends Emitter {
  private readonly teams: Team[] = [];
  private stage: Stage = Stage.TURN_START;
  private selectedHero: Target = new Target();
  readonly dungeonUi;

  // todo make dumb, and not rely on player data
  // todo support dungeon map mods
  constructor(playerData: PlayerData) {
    super();
    this.dungeonUi = new DungeonUi();
    this.dungeonUi.addListener('leave-dungeon', () => this.emit('leave-dungeon', this.stage === Stage.END_VICTORY));

    this.addTeam(playerData.createPlayerTeam());
    this.addTeam(playerData.createOpponentTeam());

    this.dungeonUi.addListener('next-stage', () => this.nextStage());

    this.dungeonUi.addListener('hover-hero', (teamI: number, heroI: number) => {
      let hero = this.teams[teamI].heroes[heroI];
      if (hero.target.targetType !== TargetType.NONE)
        this.dungeonUi.showTargetIndicator(hero.target.team, hero.target.hero, hero.target.targetType !== TargetType.ENEMY);
    });
    this.dungeonUi.addListener('hover-end-hero', (teamI: number, heroI: number) => this.dungeonUi.hideTargetIndicator());
    this.dungeonUi.addListener('click-hero', (teamI: number, heroI: number) => {
      if (this.stage !== Stage.PLAYER_TARGETING)
        return;
      if (this.selectedHero.targetType === TargetType.NONE && !teamI && !this.teams[0].heroes[heroI].isDead)
        this.selectedHero = new Target(TargetType.ALLY, 0, heroI);
      else if (this.selectedHero.targetType === TargetType.ALLY) {
        let selectedHero = this.teams[0].heroes[this.selectedHero.hero];
        let targetType = teamI ?
            TargetType.ENEMY :
            heroI === this.selectedHero.hero && selectedHero.rolled.targetType == TargetType.SELF ?
                TargetType.SELF :
                TargetType.ALLY;
        selectedHero.target = targetType === selectedHero.rolled.targetType && !this.teams[teamI].heroes[heroI].isDead ?
            new Target(targetType, teamI, heroI) :
            new Target();
        this.setPendingDiceEffects();
        this.selectedHero = new Target();
      }
      this.updateUi();
    });

    this.dungeonUi.enableNextStageButton(0);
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
    this.dungeonUi.enableNextStageButton(0);
    this.stage = (this.stage + 1) % (Stage.APPLYING_TURN_END + 1);
    switch (this.stage) {
      case Stage.TURN_START:
        this.teams.forEach(team => team.heroes.forEach(hero => hero.onTurnStart()));
        break;
      case Stage.OPPONENT_ROLLING:
        this.teams[1].heroes.forEach(hero => hero.roll());
        break;
      case Stage.OPPONENT_TARGETING:
        this.teams[1].heroes
            .filter(hero => !hero.isDead)
            .forEach((hero, i) => {
              let cleave = hero.rolled.effects.some(effect => effect.keywords.includes(EffectKeyword.TARGET_CLEAVE));
              hero.targetRandom(this.teams, 1, i, cleave);
            });
        this.setPendingDiceEffects();
        break;
      case Stage.PLAYER_ROLLING:
        this.teams[0].heroes.forEach(hero => hero.roll());
        break;
      case Stage.PLAYER_TARGETING:
        this.dungeonUi.enableNextStageButton(1);
        break;
      case Stage.APPLYING_TURN_END:
        this.teams.forEach(team => team.heroes.forEach(hero => hero.onTurnEnd()));
        [Stage.END_DEFEAT, Stage.END_VICTORY].forEach((stage, i) => {
          if (this.teams[i].heroes.every(hero => hero.isDead)) {
            this.stage = stage;
            this.dungeonUi.enableNextStageButton(-1);
          }
        });
        break;
    }
    this.updateUi();
  }

  private setPendingDiceEffects() {
    this.teams.forEach(team => team.heroes.forEach(hero => hero.clearPendingDiceEffects()));
    this.teams.forEach((team, teamI) => team.heroes.forEach(hero => {
      hero.rolledWithPendingDiceEffects.effects.forEach(effect => {
        if (hero.target.targetType === TargetType.NONE)
          return;
        if (effect.keywords.includes(EffectKeyword.TARGET_SELF))
          hero.addPendingDiceEffects(effect);
        else if (effect.keywords.includes(EffectKeyword.TARGET_CLEAVE))
          for (let i = -1; i <= 1; i++)
            this.teams[hero.target.team].heroes[hero.target.hero + i]?.addPendingDiceEffects(effect);
        else if (effect.keywords.includes(EffectKeyword.TARGET_ALL_ALLIES))
          team.heroes
              .forEach(allyHero => allyHero.addPendingDiceEffects(effect));
        else if (effect.keywords.includes(EffectKeyword.TARGET_ALL_ENEMIES))
          this.teams[1 - teamI].heroes
              .forEach(enemyHero => enemyHero.addPendingDiceEffects(effect));
        else if (effect.keywords.includes(EffectKeyword.TARGET_ALL))
          this.teams
              .flatMap(team => team.heroes)
              .forEach(anyHero => anyHero.addPendingDiceEffects(effect));
        else
          this.teams[hero.target.team].heroes[hero.target.hero].addPendingDiceEffects(effect);
      });
    }));
  }

  updateUi() {
    this.dungeonUi.setStageText(Dungeon.stageToTurnText(this.stage));
    this.teams.forEach(team => team.updateUi());

    this.dungeonUi.clearTargetLines();
    this.teams.forEach((team, teamI) => team.heroes.forEach((hero, heroI) => {
      if (hero.target.targetType === TargetType.ENEMY)
        this.dungeonUi.addTargetLine(teamI, heroI, hero.target.team, hero.target.hero);

      hero.heroUi.selected =
          this.selectedHero.targetType !== TargetType.NONE &&
          teamI === this.selectedHero.team &&
          heroI === this.selectedHero.hero;
    }));
  }
}
