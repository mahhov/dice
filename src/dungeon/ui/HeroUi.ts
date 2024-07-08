import * as PIXI from 'pixi.js';
import {FlowGrid} from '../../ui/FlowGrid.js';
import {ImageUi2} from '../../ui/ImageUi2.js';
import {Rect} from '../../ui/Rect.js';
import {SelectableButton2} from '../../ui/SelectableButton2.js';
import {Vector} from '../../util/Vector.js';
import {Color, diceSideSize, heartSize, heroLargeRectSize, heroSize, margin} from './constants.js';
import {DiceSideUi} from './DiceSideUi.js';

export class HeroUi extends SelectableButton2 {
  readonly flowGrid: FlowGrid;
  private readonly portraitImageButton: ImageUi2;
  private readonly heartGrid = new FlowGrid();
  private readonly smallDiceSides: DiceSideUi[] = [];
  private readonly bigDiceSide: DiceSideUi;
  private readonly itemImages: ImageUi2[] = [];

  constructor() {
    super('', heroSize, Color.CYAN);

    this.flowGrid = new FlowGrid(margin);
    this.container.addChild(this.flowGrid.container);

    // portrait
    this.portraitImageButton = new ImageUi2(heroLargeRectSize);
    this.flowGrid.addUi(this.portraitImageButton, new Vector());

    // portrait outline
    this.flowGrid.addUi(new Rect(new Vector(), heroLargeRectSize, Color.RED, Color.NONE), heroLargeRectSize, 0);

    // hearts
    this.setHearts([[25, Color.NONE, Color.NONE]]);
    this.flowGrid.addUi(this.heartGrid, this.heartGrid.size);
    this.setHearts([[0, Color.NONE, Color.NONE]]);

    // small dice
    let diceSideGrid = new FlowGrid();
    diceSideGrid.addWhitespace(diceSideSize);
    this.addSmallDiceSide(diceSideGrid);
    diceSideGrid.addRow();
    this.addSmallDiceSide(diceSideGrid);
    this.addSmallDiceSide(diceSideGrid);
    this.addSmallDiceSide(diceSideGrid);
    this.addSmallDiceSide(diceSideGrid);
    diceSideGrid.addRow();
    diceSideGrid.addWhitespace(diceSideSize);
    this.addSmallDiceSide(diceSideGrid);
    diceSideGrid.generate();
    this.flowGrid.addUi(diceSideGrid, diceSideGrid.size, margin.x * 4);

    // big dice
    this.bigDiceSide = new DiceSideUi(heroLargeRectSize);
    this.bigDiceSide.addListener('hover', () => this.emit('hover-big-dice-side'));
    this.bigDiceSide.addListener('hover-end', () => this.emit('hover-big-dice-side-end'));
    this.flowGrid.addUi(this.bigDiceSide, heroLargeRectSize);

    // end padding
    this.flowGrid.addWhitespace(margin.setY(0));

    // items
    this.flowGrid.addRow();
    for (let i = 0; i < 6; i++) {
      // icon
      let image = new ImageUi2(diceSideSize);
      this.itemImages.push(image);
      image.addListener('hover', () => this.emit('hover-item', i));
      image.addListener('hover-end', () => this.emit('hover-item-end', i));
      this.flowGrid.addUi(image, new Vector());
      // outline
      this.flowGrid.addUi(new Rect(new Vector(), diceSideSize, Color.LIGHT_BLUE_HSL, Color.NONE), diceSideSize, 0);
    }

    this.flowGrid.generate();
  }

  private addSmallDiceSide(grid: FlowGrid) {
    let diceSide = new DiceSideUi(diceSideSize);
    let index = this.smallDiceSides.length;
    diceSide.addListener('hover', () => this.emit('hover-small-dice-side', index));
    diceSide.addListener('hover-end', () => this.emit('hover-small-dice-side-end', index));
    this.smallDiceSides.push(diceSide);
    grid.addUi(diceSide, diceSideSize);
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
        this.heartGrid.addUi(new Rect(new Vector(), heartSize, outlineColor, fillColor), heartSize, x ? margin.x : 0);
        if (x === 4 && j !== 24)
          this.heartGrid.addRow(margin.y);
      }
    });
    this.heartGrid.generate();
  }

  setSmallDiceSides(texturePathValueTuples: [string, string, number][]) {
    texturePathValueTuples.forEach((tuple, i) => {
      this.smallDiceSides[i].texturePath = tuple[0];
      this.smallDiceSides[i].value = tuple[2];
      this.smallDiceSides[i].targetTexturePath = tuple[1];
    });
  }

  setBigDiceSide(texturePathValueTuple: [string, string, number]) {
    this.bigDiceSide.texturePath = texturePathValueTuple[0];
    this.bigDiceSide.value = texturePathValueTuple[2];
    this.bigDiceSide.targetTexturePath = texturePathValueTuple[1];
  }

  setItemCount(count: number) {
    this.itemImages.forEach((image, i) =>
        image.texturePath = i < count ? '../resources/item.png' : '');
  }
}
