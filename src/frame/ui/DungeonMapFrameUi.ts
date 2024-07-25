import {buttonSize, Color, heroLargeRectSize, margin} from '../../dungeon/ui/constants.js';
import {HoverImageUiData, InteractiveImageUi} from '../../dungeon/ui/InteractiveImageUi.js';
import {DungeonMap} from '../../playerData/DungeonMap.js';
import {Line} from '../../ui/Line.js';
import {SelectableButton2} from '../../ui/SelectableButton2.js';
import {Ui} from '../../ui/Ui.js';
import {Vector} from '../../util/Vector.js';

export class DungeonMapFrameUi extends Ui {
  private readonly dungeonRooms: InteractiveImageUi[];
  private readonly dungeonRoomOptions: InteractiveImageUi[];

  constructor() {
    super();

    let backCharacter = new SelectableButton2('Back', buttonSize, Color.CYAN);
    backCharacter.addListener('click', () => this.emit('back-character'));
    backCharacter.container.position = new Vector(1, 0).subtract(buttonSize.setY(0)).add(margin.multiply(new Vector(-1, 1)));
    this.container.addChild(backCharacter.container);

    this.container.addChild(new Line(DungeonMapFrameUi.getLinePoint(0), DungeonMapFrameUi.getLinePoint(DungeonMap.numRooms - 1), Color.LIGHT_BLUE_HSL).container);
    this.dungeonRooms = [...Array(DungeonMap.numRooms)].map((_, i) => {
      let ui = InteractiveImageUi.createHoverable(heroLargeRectSize);
      ui.container.position = DungeonMapFrameUi.getLinePoint(i).subtract(heroLargeRectSize.scale(.5));
      this.container.addChild(ui.container);
      return ui;
    });

    this.dungeonRoomOptions = [...Array(DungeonMap.numOptions)].map((_, i) => {
      let ui = InteractiveImageUi.createClickable(heroLargeRectSize);
      ui.addListener('click', () => this.emit('start-dungeon', i));
      this.container.addChild(ui.container);
      return ui;
    });

    let resetButtonSize = buttonSize.multiply(new Vector(2, 1));
    let resetButton = new SelectableButton2('Reset dungeon', resetButtonSize, Color.CYAN);
    resetButton.addListener('click', () => this.emit('reset-dungeon-map'));
    resetButton.container.position = new Vector(.5, .6).subtract(resetButtonSize.scale(.5));
    this.container.addChild(resetButton.container);
  }

  static getLinePoint(roomI: number, optionI: number = 0) {
    let lineStart = new Vector(.2, .35);
    let lineEnd = lineStart.flipX(1);
    return lineStart.add(lineEnd.subtract(lineStart).scale(roomI / (DungeonMap.numRooms - 1))).add(heroLargeRectSize.add(margin).multiply(new Vector(optionI, 0)));
  }

  setDungeonRooms(datas: HoverImageUiData[]) {
    datas.forEach((data, i) => this.dungeonRooms[i].data = data);
  }

  setOpenRoomOptions(roomI: number, datas: HoverImageUiData[]) {
    this.dungeonRoomOptions.forEach((ui, optionI) => {
      ui.container.visible = optionI < datas.length;
      if (ui.container.visible) {
        ui.data = datas[optionI];
        ui.container.position = DungeonMapFrameUi.getLinePoint(roomI, optionI - (datas.length - 1) / 2).subtract(heroLargeRectSize.scale(.5)).subtract(heroLargeRectSize.add(margin).setX(0));
      }
    });
  }
}
