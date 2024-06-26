import * as PIXI from 'pixi.js';
import {Color} from '../dungeon/ui/constants.js';
import {Vector} from '../util/Vector.js';
import {Ui} from './Ui.js';

export class Rect2 extends Ui {
  private size_: Vector;
  private corner_: number;
  private outlineColor_: PIXI.ColorSource;
  private outlineThickness_: number;
  private fillColor_: PIXI.ColorSource;
  private readonly graphics: PIXI.Graphics;

  constructor(size: Vector, corner: number = 0, outlineColor: PIXI.ColorSource = Color.NONE, outlineThickness = 0, fillColor: PIXI.ColorSource = Color.NONE) {
    super();
    this.size_ = size;
    this.corner_ = corner;
    this.outlineColor_ = outlineColor;
    this.outlineThickness_ = outlineThickness;
    this.fillColor_ = fillColor;
    this.graphics = new PIXI.Graphics();
    this.container.addChild(this.graphics);
    this.refresh();
  }

  set size(size: Vector) {
    this.size_ = size;
    this.refresh();
  }

  set corner(corner: number) {
    this.corner_ = corner;
    this.refresh();
  }

  set outlineColor(outlineColor: PIXI.ColorSource) {
    this.outlineColor_ = outlineColor;
    this.refresh();
  }

  set outlineThickness(outlineThickness: number) {
    this.outlineThickness_ = outlineThickness;
    this.refresh();
  }

  set fillColor(fillColor: PIXI.ColorSource) {
    this.fillColor_ = fillColor;
    this.refresh();
  }

  private refresh() {
    this.graphics
        .clear()
        .roundRect(0, 0, ...this.size_.array, this.corner_)
        .fill(this.fillColor_)
        .stroke({color: this.outlineColor_, width: this.outlineThickness_});
  }
}
