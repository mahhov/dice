import {Effect} from './Effect.js';

export enum TargetType {
  NONE,
  SELF,
  SAME_TEAM,
  OTHER_TEAM,
}

export class DiceSide {
  readonly effects: Effect[];
  readonly targetType: TargetType;

  constructor(effects: Effect[], targetType: TargetType) {
    this.effects = effects;
    this.targetType = targetType;
  }
}
