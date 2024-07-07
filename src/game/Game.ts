import * as PIXI from 'pixi.js';
import {Dungeon} from '../dungeon/Dungeon.js';
import {DungeonStarter} from '../dungeon/DungeonStarter.js';
import {Input} from '../input/Input.js';
import {Emitter} from '../util/Emitter.js';

export class Game extends Emitter {
  readonly input: Input; // not owned
  private dungeon: Dungeon;

  constructor(input: Input, container: PIXI.Container, dungeonStarter: DungeonStarter) {
    super();
    this.input = input;
    this.dungeon = new Dungeon(input);
    container.addChild(this.dungeon.dungeonUi.container);
  }
}
