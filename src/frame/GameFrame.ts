import {Dungeon} from '../game/Dungeon.js';
import {DungeonStarter} from '../game/DungeonStarter.js';
import {controls} from '../input/Control.js';
import {Input} from '../input/Input.js';
import {Frame} from './Frame.js';

export class GameFrame extends Frame {
  dungeon?: Dungeon;

  init(input: Input, dungeonStarter: DungeonStarter) {
    this.container.removeChildren();
    this.dungeon = new Dungeon(/*input, this.container, dungeonStarter*/);
  }

  override update(input: Input) {
    if (controls.pause.get(input))
      this.emit('pause');
    else
      this.dungeon!.update();
  }
}
