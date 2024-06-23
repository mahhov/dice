import * as PIXI from 'pixi.js';
import {Dungeon} from '../dungeon/Dungeon.js';
import {DungeonStarter} from '../dungeon/DungeonStarter.js';
import {Input} from '../input/Input.js';
import {Emitter} from '../util/Emitter.js';
import {sleep} from '../util/util.js';

export class Game extends Emitter {
  readonly input: Input; // not owned
  private dungeon: Dungeon;

  constructor(input: Input, container: PIXI.Container, dungeonStarter: DungeonStarter) {
    super();
    this.input = input;
    this.dungeon = new Dungeon();
    container.addChild(this.dungeon.dungeonUi.container);
    this.loop();
  }

  async loop() {
    while (true) {
      this.dungeon.updateUi();
      await sleep(2000);
      this.dungeon.nextStage();
    }
  }
}
