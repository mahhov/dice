import {buttonSize, Color, heroSmallRectSize, margin, teamRectSize} from '../../dungeon/ui/constants.js';
import {DungeonUi} from '../../dungeon/ui/DungeonUi.js';
import {ItemUi, ItemUiData} from '../../dungeon/ui/ItemUi.js';
import {TeamUi} from '../../dungeon/ui/TeamUi.js';
import {FlowGrid} from '../../ui/FlowGrid.js';
import {Rect2} from '../../ui/Rect2.js';
import {SelectableButton2} from '../../ui/SelectableButton2.js';
import {Ui} from '../../ui/Ui.js';
import {Vector} from '../../util/Vector.js';
import {ItemPosition} from '../PlayerData.js';

export class CharacterFrameUi extends Ui {
  private readonly startDungeonButton: SelectableButton2;
  private readonly items: ItemUi[] = [];
  private teamUi?: TeamUi;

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
        let itemUi = new ItemUi(heroSmallRectSize);
        let itemI = this.items.length;
        itemUi.addListener('receive-drag', (target: ItemUi) => this.emit('move-item', this.getItemPosition(target), new ItemPosition(-1, itemI)));
        this.items.push(itemUi);
        itemGrid.addUi(itemUi, heroSmallRectSize);
      }
      itemGrid.addRow();
    }
    itemGrid.generate();
  }

  setTeamUi(teamUi: TeamUi) {
    this.teamUi = teamUi;
    teamUi.container.position = DungeonUi.panelPosition(false);
    this.container.addChild(teamUi.container);
    teamUi.addListener('move-item', (target: ItemUi, position: ItemPosition) => this.emit('move-item', this.getItemPosition(target), position));
  }

  setItems(datas: ItemUiData[]) {
    datas.forEach((data, i) => this.items[i].data = data);
  }

  private getItemPosition(itemUi: ItemUi) {
    let tuples: [number, ItemUi[]][] = [
      [-1, this.items],
      ...this.teamUi!.heroUis.map((heroUi, i): [number, ItemUi[]] => [i, heroUi.items]),
    ];

    for (let tuple of tuples) {
      let index = tuple[1].indexOf(itemUi);
      if (index !== -1)
        return new ItemPosition(tuple[0], index);
    }
  }
}
