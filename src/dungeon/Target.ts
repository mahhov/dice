export enum TargetType {
  NONE,
  SELF,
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

// todo distinguish targeting target and applying target
