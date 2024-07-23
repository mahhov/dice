import * as PIXI from 'pixi.js';
import {FlowGrid} from '../../ui/FlowGrid.js';
import {ImageUi2} from '../../ui/ImageUi2.js';
import {Rect2} from '../../ui/Rect2.js';
import {SelectableButton2} from '../../ui/SelectableButton2.js';
import {Vector} from '../../util/Vector.js';
import {Color, heartSize, heroLargeRectSize, heroSize, heroSmallRectSize, margin} from './constants.js';
import {DiceSideUi, DiceSideUiData} from './DiceSideUi.js';
import {HoverImageUiData, InteractiveImageUi} from './InteractiveImageUi.js';

export class HeroUi extends SelectableButton2 {
  readonly flowGrid: FlowGrid;
  private readonly portraitImageButton: ImageUi2;
  private readonly heartGrid = new FlowGrid();
  private readonly smallDiceSides: DiceSideUi[] = [];
  private readonly bigDiceSide: DiceSideUi;
  readonly items: InteractiveImageUi[] = [];

  constructor() {
    super('', heroSize, Color.CYAN);

    this.flowGrid = new FlowGrid(margin);
    this.container.addChild(this.flowGrid.container);

    // portrait
    this.portraitImageButton = new ImageUi2(heroLargeRectSize);
    this.flowGrid.addUi(this.portraitImageButton, new Vector());

    // portrait outline
    this.flowGrid.addUi(new Rect2(heroLargeRectSize, .003, Color.RED, .004), heroLargeRectSize, 0);

    // hearts
    this.setHearts([[25, Color.NONE, Color.NONE]]);
    this.flowGrid.addUi(this.heartGrid, this.heartGrid.size);
    this.setHearts([[0, Color.NONE, Color.NONE]]);

    // small dice
    let diceSideGrid = new FlowGrid();
    diceSideGrid.addWhitespace(heroSmallRectSize);
    this.addSmallDiceSide(diceSideGrid);
    diceSideGrid.addRow();
    this.addSmallDiceSide(diceSideGrid);
    this.addSmallDiceSide(diceSideGrid);
    this.addSmallDiceSide(diceSideGrid);
    this.addSmallDiceSide(diceSideGrid);
    diceSideGrid.addRow();
    diceSideGrid.addWhitespace(heroSmallRectSize);
    this.addSmallDiceSide(diceSideGrid);
    diceSideGrid.generate();
    this.flowGrid.addUi(diceSideGrid, diceSideGrid.size, margin.x * 4);

    // big dice
    this.bigDiceSide = new DiceSideUi(heroLargeRectSize);
    this.flowGrid.addUi(this.bigDiceSide, heroLargeRectSize);

    // end padding
    this.flowGrid.addWhitespace(margin.setY(0));

    // items
    this.flowGrid.addRow();
    for (let i = 0; i < 6; i++) {
      let item = InteractiveImageUi.createDraggable(heroSmallRectSize);
      item.addListener('receive-drag', (target: InteractiveImageUi) => this.emit('move-item', target, i));
      this.items.push(item);
      this.flowGrid.addUi(item, heroSmallRectSize);
    }

    this.flowGrid.generate();
  }

  private addSmallDiceSide(grid: FlowGrid) {
    let diceSide = new DiceSideUi(heroSmallRectSize);
    this.smallDiceSides.push(diceSide);
    grid.addUi(diceSide, heroSmallRectSize);
  }

  setPortrait(texturePath: string) {
    this.portraitImageButton.texturePath = texturePath;
  }

  setHearts(colorCountTuples: [number, PIXI.ColorSource, PIXI.ColorSource][]) {
    this.heartGrid.reset();
    let i = 0;
    colorCountTuples.forEach(([count, outlineColor, fillColor]) => {
      for (let j = 0; j < count; j++, i++) {
        let x = i % 5;
        this.heartGrid.addUi(new Rect2(heartSize, .003, outlineColor, .004, fillColor), heartSize, x ? margin.x : 0);
        if (x === 4 && j !== 24)
          this.heartGrid.addRow(margin.y);
      }
    });
    this.heartGrid.generate();
  }


  setSmallDiceSides(datas: DiceSideUiData[]) {
    datas.forEach((data, i) => this.smallDiceSides[i].data = data);
  }

  setBigDiceSide(data: DiceSideUiData) {
    this.bigDiceSide.data = data;
  }

  setItems(datas: HoverImageUiData[]) {
    datas.forEach((data, i) => this.items[i].data = data);
  }
}
