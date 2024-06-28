import * as PIXI from 'pixi.js';
import {FlowGrid} from '../../ui/FlowGrid.js';
import {ImageUi2} from '../../ui/ImageUi2.js';
import {Rect} from '../../ui/Rect.js';
import {SelectableButton2} from '../../ui/SelectableButton2.js';
import {Vector} from '../../util/Vector.js';
import {
  Color,
  diceSideSize,
  heartSize,
  heroLargeRectSize,
  heroSize,
  margin,
} from './constants.js';
import {DiceSideUi} from './DiceSideUi.js';

export class HeroUi extends FlowGrid {
  private readonly outlineButton: SelectableButton2;
  private readonly portraitImageButton: ImageUi2;
  private readonly heartGrid = new FlowGrid();
  private readonly smallDiceSides: DiceSideUi[] = [];
  private readonly bigDiceSide: DiceSideUi;

  constructor() {
    super(margin.setY(0));

    // outline
    this.outlineButton = new SelectableButton2('', heroSize, Color.CYAN);
    this.outlineButton.addListener('hover', () => this.emit('hover'));
    this.outlineButton.addListener('hover-end', () => this.emit('hover-end'));
    this.outlineButton.addListener('click', () => this.emit('click'));
    this.addUi(this.outlineButton, new Vector(), 0);
    this.addRow(margin.y);

    // portrait
    this.portraitImageButton = new ImageUi2(heroLargeRectSize);
    this.addUi(this.portraitImageButton, new Vector());

    // portrait outline
    this.addUi(new Rect(new Vector(), heroLargeRectSize, Color.RED, Color.NONE), heroLargeRectSize, 0);

    // hearts
    this.setHearts([[25, Color.NONE, Color.NONE]]);
    this.addUi(this.heartGrid, this.heartGrid.size);
    this.setHearts([[0, Color.NONE, Color.NONE]]);


    // small dice
    let diceSideGrid = new FlowGrid();
    diceSideGrid.addWhitespace(diceSideSize);
    this.addDiceSideUi(diceSideGrid);
    diceSideGrid.addRow();
    this.addDiceSideUi(diceSideGrid);
    this.addDiceSideUi(diceSideGrid);
    this.addDiceSideUi(diceSideGrid);
    this.addDiceSideUi(diceSideGrid);
    diceSideGrid.addRow();
    diceSideGrid.addWhitespace(diceSideSize);
    this.addDiceSideUi(diceSideGrid);
    diceSideGrid.generate();
    this.addUi(diceSideGrid, diceSideGrid.size, margin.x * 4);

    // big dice
    this.bigDiceSide = new DiceSideUi(heroLargeRectSize);
    this.addUi(this.bigDiceSide, heroLargeRectSize);

    // end padding
    this.addWhitespace(margin.setY(0));

    this.generate();
  }

  set selected(selected: boolean) {
    this.outlineButton.selected = selected;
  }

  private addDiceSideUi(grid: FlowGrid) {
    let diceSide = new DiceSideUi(diceSideSize);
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
        if (x === 4)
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
}
