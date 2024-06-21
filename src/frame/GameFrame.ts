import {DungeonStarter} from '../dungeon/DungeonStarter.js';
import {Game} from '../game/Game.js';
import {controls} from '../input/Control.js';
import {Input} from '../input/Input.js';
import {Frame} from './Frame.js';

export class GameFrame extends Frame {
  game?: Game;

  init(input: Input, dungeonStarter: DungeonStarter) {
    this.container.removeChildren();
    this.game = new Game(input, this.container, dungeonStarter);
  }

  override update(input: Input) {
    if (controls.pause.get(input))
      this.emit('pause');
    else
      this.game!.update();
  }
}
