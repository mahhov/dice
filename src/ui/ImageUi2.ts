import * as PIXI from 'pixi.js';
import {Vector} from '../util/Vector.js';
import {Ui} from './Ui.js';

export class ImageUi2 extends Ui {
  private readonly size: Vector;
  private texturePath_: string = '';
  private sprite?: PIXI.Sprite;

  constructor(size: Vector) {
    super();
    this.size = size;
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
        [this.sprite.width, this.sprite.height] = this.size.array;
        this.container.addChild(this.sprite);
      });

    this.container.eventMode = 'static';
    this.container.on('pointermove', () => this.emit('hover'));
    this.container.on('pointerout', () => this.emit('hover-end'));
  }
}
