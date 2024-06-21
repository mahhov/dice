import * as PIXI from 'pixi.js';
import {Geometry} from '../util/Geometry.js';
import {Vector} from '../util/Vector.js';
import {Game} from './Game.js';

export abstract class Entity {
  readonly container?: PIXI.Container;
  readonly tooltipContainer?: PIXI.Container;
  geometry?: Geometry;
  removed: boolean = false;

  constructor(hasGraphic: boolean = false, hasTooltipGraphic: boolean = false, geometry?: Geometry) {
    if (hasGraphic)
      this.container = new PIXI.Container();
    if (hasTooltipGraphic)
      this.tooltipContainer = new PIXI.Container();
    this.geometry = geometry;
  }

  protected async addSpriteAndAdjustSize(texturePath: string, centerAnchor: boolean = true) {
    let texture = await PIXI.Assets.load(texturePath);
    let sprite = new PIXI.Sprite(texture);
    if (centerAnchor)
      sprite.anchor.set(.5);
    this.container!.addChild(sprite);
    this.container!.visible = false;
  }

  update(game: Game) {
    if (!this.geometry)
      return;

    if (this.container) {
      this.container.position = this.geometry.position;
      [this.container.width, this.container.height] = this.geometry.size.array;
      this.container.visible = true;
    }

    if (this.tooltipContainer)
      this.tooltipContainer.position = this.geometry.position
          .subtract(this.geometry.size.multiply(new Vector(0, .5)))
          .subtract(new Vector(this.tooltipContainer.width, this.tooltipContainer.height).multiply(new Vector(.5, 1)))
          .subtract(new Vector(0, .04));
  }
}
