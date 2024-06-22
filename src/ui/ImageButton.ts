import * as PIXI from 'pixi.js';
import {Vector} from '../util/Vector.js';
import {Button} from './Button.js';

export class ImageButton extends Button {
  private texturePath_: string = '';
  private sprite?: PIXI.Sprite;
  private margin: Vector;

  constructor(position: Vector, size: Vector, margin = new Vector(.01)) {
    super('', position, size);
    this.margin = margin;
  }

  set texturePath(texturePath: string) {
    this.texturePath_ = texturePath;
    if (this.sprite) {
      this.container.removeChild(this.sprite);
      this.sprite = undefined;
    }
    if (texturePath)
      PIXI.Assets.load(texturePath).then(texture => {
        if (this.texturePath_ !== texturePath)
          return;
        if (this.sprite)
          this.container.removeChild(this.sprite);
        this.sprite = new PIXI.Sprite(texture);
        this.sprite.position = this.position.add(this.margin);
        [this.sprite.width, this.sprite.height] = this.size.subtract(this.margin.scale(2)).array;
        this.container.addChild(this.sprite);
      });
  }
}
