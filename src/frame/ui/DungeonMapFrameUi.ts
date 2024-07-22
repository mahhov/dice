import {Item} from '../../dungeon/Item.js';
import {buttonSize, Color, heroSmallRectSize, margin} from '../../dungeon/ui/constants.js';
import {HoverImageUi, HoverImageUiData} from '../../dungeon/ui/HoverImageUi.js';
import {DungeonMap} from '../../playerData/DungeonMap.js';
import {Line} from '../../ui/Line.js';
import {SelectableButton2} from '../../ui/SelectableButton2.js';
import {Ui} from '../../ui/Ui.js';
import {Vector} from '../../util/Vector.js';

export class DungeonMapFrameUi extends Ui {
  private dungeonRooms: HoverImageUi[];

  constructor() {
    super();

    let backCharacter = new SelectableButton2('Back', buttonSize, Color.CYAN);
    backCharacter.addListener('click', () => this.emit('back-character'));
    backCharacter.container.position = new Vector(1, 0).subtract(buttonSize.setY(0)).add(margin.multiply(new Vector(-1, 1)));
    this.container.addChild(backCharacter.container);

    let lineStart = new Vector(.3, .35);
    let lineEnd = lineStart.flipX(1);
    this.container.addChild(new Line(lineStart, lineEnd, Color.LIGHT_BLUE_HSL).container);
    this.dungeonRooms = [...Array(DungeonMap.size)].map((_, i) => {
      let ui = new HoverImageUi(heroSmallRectSize);
      ui.container.position = lineStart.add(lineEnd.subtract(lineStart).scale(i / (DungeonMap.size - 1))).subtract(heroSmallRectSize.scale(.5));
      this.container.addChild(ui.container);
      return ui;
    });

    let resetButtonSize = buttonSize.multiply(new Vector(2, 1));
    let resetButton = new SelectableButton2('Reset dungeon', resetButtonSize, Color.CYAN);
    resetButton.addListener('click', () => this.emit('reset-dungeon'));
    resetButton.container.position = new Vector(.5, .6).subtract(resetButtonSize.scale(.5));
    this.container.addChild(resetButton.container);
  }

  setDungeonRooms(datas: HoverImageUiData[]) {
    datas.forEach((data, i) => this.dungeonRooms[i].data = data);
  }

  setOpenDungeon(index: number, item: Item[]) {

  }
}
