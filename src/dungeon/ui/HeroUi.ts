import * as PIXI from 'pixi.js';
import {FlowGrid} from '../../ui/FlowGrid.js';
import {ImageButton} from '../../ui/ImageButton.js';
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
import {DiceValueUi} from './DiceValueUi.js';

export class HeroUi extends FlowGrid {
  private readonly outlineButton: SelectableButton2;
  private readonly portraitImageButton: ImageUi2;
  private readonly heartGrid = new FlowGrid();
  private readonly diceSideImageButtons: ImageButton[] = [];
  private readonly diceSideValues: DiceValueUi[] = [];
  private readonly diceImageButton: ImageUi2;
  private readonly diceTargetImageButton2: ImageUi2;
  private readonly diceValue: DiceValueUi;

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


    // dice sides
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

    // dice
    this.diceImageButton = new ImageUi2(heroLargeRectSize);
    this.addUi(this.diceImageButton, new Vector());
    this.diceValue = new DiceValueUi();
    this.addUi(this.diceValue, new Vector(), 0);
    this.addUi(new Rect(new Vector(), heroLargeRectSize, Color.ORANGE, Color.NONE), new Vector(), 0);
    this.diceTargetImageButton2 = new ImageUi2(heroLargeRectSize.scale(.4));
    this.addUi(this.diceTargetImageButton2, heroLargeRectSize.scale(.4), heroLargeRectSize.scale(.6).x);

    // end padding
    this.addWhitespace(margin.setY(0));

    this.generate();
  }

  set selectable(selectable: boolean) {
    this.outlineButton.enabled = selectable;
  }

  set selected(selected: boolean) {
    this.outlineButton.selected = selected;
  }

  private addDiceSideUi(grid: FlowGrid) {
    let imageButton = new ImageButton(new Vector(), diceSideSize, new Vector());
    this.diceSideImageButtons.push(imageButton);
    grid.addUi(imageButton, new Vector(), 0);

    let diceValue = new DiceValueUi();
    this.diceSideValues.push(diceValue);
    grid.addUi(diceValue, new Vector(), 0);

    grid.addUi(new Rect(new Vector(), diceSideSize, Color.ORANGE, Color.NONE), diceSideSize);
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

  setDiceSides(texturePathValueTuples: [string, string, number][]) {
    texturePathValueTuples.forEach((tuple, i) => {
      this.diceSideImageButtons[i].texturePath = tuple[0];
      this.diceSideValues[i].value = tuple[2];
    });
  }

  setDice(texturePathValueTuple: [string, string, number]) {
    this.diceImageButton.texturePath = texturePathValueTuple[0];
    this.diceTargetImageButton2.texturePath = texturePathValueTuple[1];
    this.diceValue.value = texturePathValueTuple[2];
  }
}
