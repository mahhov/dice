import {buttonSize, Color, diceSideSize, margin, teamRectSize} from '../../dungeon/ui/constants.js';
import {DungeonUi} from '../../dungeon/ui/DungeonUi.js';
import {ItemUi, ItemUiData} from '../../dungeon/ui/ItemUi.js';
import {TeamUi} from '../../dungeon/ui/TeamUi.js';
import {FlowGrid} from '../../ui/FlowGrid.js';
import {Rect2} from '../../ui/Rect2.js';
import {SelectableButton2} from '../../ui/SelectableButton2.js';
import {Ui} from '../../ui/Ui.js';
import {Vector} from '../../util/Vector.js';

export class CharacterFrameUi extends Ui {
  private readonly startDungeonButton: SelectableButton2;
  private readonly items: ItemUi[] = [];

  constructor() {
    super();
    this.startDungeonButton = new SelectableButton2('Start', buttonSize, Color.CYAN);
    this.startDungeonButton.addListener('click', () => this.emit('start-dungeon'));
    this.startDungeonButton.container.position = new Vector(1, 0).subtract(buttonSize.setY(0)).add(margin.multiply(new Vector(-1, 1)));
    this.container.addChild(this.startDungeonButton.container);

    let rect = new Rect2(teamRectSize, .003, Color.CYAN, .004);
    rect.container.position = DungeonUi.panelPosition(true);
    this.container.addChild(rect.container);

    let itemGrid = new FlowGrid(margin);
    itemGrid.container.position = rect.container.position;
    this.container.addChild(itemGrid.container);
    for (let y = 0; y < 23; y++) {
      for (let x = 0; x < 11; x++) {
        let itemUi = new ItemUi(diceSideSize);
        this.items.push(itemUi);
        itemGrid.addUi(itemUi, diceSideSize);
      }
      itemGrid.addRow();
    }
    itemGrid.generate();
  }

  setTeamUi(teamUi: TeamUi) {
    teamUi.container.position = DungeonUi.panelPosition(false);
    this.container.addChild(teamUi.container);
  }

  setItems(datas: ItemUiData[]) {
    datas.forEach((data, i) => this.items[i].data = data);
  }
}
