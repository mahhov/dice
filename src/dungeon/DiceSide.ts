import {Effect} from './Effect.js';
import {TargetType} from './Target.js';

export class DiceSide {
  readonly effects: Effect[];
  readonly targetType: TargetType;

  constructor(effects: Effect[], targetType: TargetType) {
    this.effects = effects;
    this.targetType = targetType;
  }
}

// todo
//  +2 to all attack
//  +1 poison to all attack
//  x3 all attack; x2 all team attacks
//  +3 health
//  uniques:
//  damage bypasses shields; damage hurts yourself
//  damage vampires; can't heal otherwise
//  x2 health; can't cause damage
//  x4 2 all effects, only 1 ability item
//  all attacks cleave; 1 self damage per turn
//  +1 to fire effects

// todo ability granting equipment

// todo randomly generated heroes, enemies, equipment
