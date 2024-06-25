export enum TargetType {
  NONE,
  SAME_TEAM,
  OTHER_TEAM,
}

export class Target {
  targetType: TargetType;
  team: number;
  hero: number;

  constructor(targetType: TargetType, team: number, hero: number) {
    this.targetType = targetType;
    this.team = team;
    this.hero = hero;
  }
}

export enum DiceTargetType {
  NONE,
  SAME_TEAM,
  OTHER_TEAM,
}

export enum EffectTargetType {
  NONE,
  ALL_TEAM,
  SINGLE,
  CLEAVE,
}


// todo distinguish targeting target and applying target
