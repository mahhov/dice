import {buttonSize, Color, heroSmallRectSize, margin, teamRectSize} from '../../dungeon/ui/constants.js';
import {DragHoverImageUi, HoverImageUiData} from '../../dungeon/ui/DragHoverImageUi.js';
import {DungeonUi} from '../../dungeon/ui/DungeonUi.js';
import {TeamUi} from '../../dungeon/ui/TeamUi.js';
import {ItemPosition} from '../../playerData/PlayerData.js';
import {FlowGrid} from '../../ui/FlowGrid.js';
import {Rect2} from '../../ui/Rect2.js';
import {SelectableButton2} from '../../ui/SelectableButton2.js';
import {Ui} from '../../ui/Ui.js';
import {Vector} from '../../util/Vector.js';

export class CharacterFrameUi extends Ui {
  private readonly items: DragHoverImageUi[] = [];
  private teamUi?: TeamUi;

  constructor() {
    super();

    let startDungeonMapButton = new SelectableButton2('Ready', buttonSize, Color.CYAN);
    startDungeonMapButton.addListener('click', () => this.emit('start-dungeon-map'));
    startDungeonMapButton.container.position = new Vector(1, 0).subtract(buttonSize.setY(0)).add(margin.multiply(new Vector(-1, 1)));
    this.container.addChild(startDungeonMapButton.container);

    let rect = new Rect2(teamRectSize, .003, Color.CYAN, .004);
    rect.container.position = DungeonUi.panelPosition(true);
    this.container.addChild(rect.container);

    let itemGrid = new FlowGrid(margin);
    itemGrid.container.position = rect.container.position;
    this.container.addChild(itemGrid.container);
    for (let y = 0; y < 23; y++) {
      for (let x = 0; x < 11; x++) {
        let ui = new DragHoverImageUi(heroSmallRectSize);
        let itemI = this.items.length;
        ui.addListener('receive-drag', (target: DragHoverImageUi) => this.emit('move-item', this.getItemPosition(target), new ItemPosition(-1, itemI)));
        this.items.push(ui);
        itemGrid.addUi(ui, heroSmallRectSize);
      }
      itemGrid.addRow();
    }
    itemGrid.generate();
  }

  setTeamUi(teamUi: TeamUi) {
    this.teamUi = teamUi;
    teamUi.container.position = DungeonUi.panelPosition(false);
    this.container.addChild(teamUi.container);
    teamUi.addListener('move-item', (target: DragHoverImageUi, position: ItemPosition) => this.emit('move-item', this.getItemPosition(target), position));
  }

  setItems(datas: HoverImageUiData[]) {
    datas.forEach((data, i) => this.items[i].data = data);
  }

  private getItemPosition(itemUi: DragHoverImageUi) {
    let tuples: [number, DragHoverImageUi[]][] = [
      [-1, this.items],
      ...this.teamUi!.heroUis.map((heroUi, i): [number, DragHoverImageUi[]] => [i, heroUi.items]),
    ];

    for (let tuple of tuples) {
      let index = tuple[1].indexOf(itemUi);
      if (index !== -1)
        return new ItemPosition(tuple[0], index);
    }
  }
}
