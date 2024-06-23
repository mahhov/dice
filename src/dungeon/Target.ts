export enum TargetType {
  NONE,
  SELF,
  SAME_TEAM,
  OTHER_TEAM,
}

export class Target {
  team: number;
  hero: number;

  constructor(team: number, hero: number) {
    this.team = team;
    this.hero = hero;
  }
}
