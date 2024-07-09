import {buttonSize, Color, margin} from '../../dungeon/ui/constants.js';
import {SelectableButton2} from '../../ui/SelectableButton2.js';
import {Ui} from '../../ui/Ui.js';
import {Vector} from '../../util/Vector.js';

export class CharacterFrameUi extends Ui {
  private readonly startDungeonButton: SelectableButton2;

  constructor() {
    super();
    this.startDungeonButton = new SelectableButton2('Start', buttonSize, Color.CYAN);
    this.startDungeonButton.addListener('click', () => this.emit('start-dungeon'));
    this.startDungeonButton.container.position = new Vector(1, 0).subtract(buttonSize.setY(0)).add(margin.multiply(new Vector(-1, 1)));
    this.container.addChild(this.startDungeonButton.container);
  }
}
