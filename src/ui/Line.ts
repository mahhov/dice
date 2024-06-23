import * as PIXI from 'pixi.js';
import {Vector} from '../util/Vector.js';
import {Ui} from './Ui.js';

export class Line extends Ui {
  private start_: Vector;
  private end_: Vector;
  private readonly outlineColor: PIXI.ColorSource;
  private readonly graphics: PIXI.Graphics;

  constructor(start: Vector, end: Vector, outlineColor: PIXI.ColorSource) {
    super();
    this.start_ = start;
    this.end_ = end;
    this.outlineColor = outlineColor;
    this.graphics = new PIXI.Graphics();
    this.container.addChild(this.graphics);
    this.refresh();
  }

  set start(start: Vector) {
    this.start_ = start;
    this.refresh();
  }

  set end(end: Vector) {
    this.end_ = end;
    this.refresh();
  }

  private refresh() {
    this.graphics
        .clear()
        .moveTo(...this.start_.array)
        .lineTo(...this.end_.array)
        .fill(this.outlineColor)
        .stroke({color: this.outlineColor, width: .004});
  }
}
