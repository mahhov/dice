import {ImageUi2} from '../../ui/ImageUi2.js';
import {Rect2} from '../../ui/Rect2.js';
import {Ui} from '../../ui/Ui.js';
import {Vector} from '../../util/Vector.js';
import {Color} from './constants.js';
import {DiceValueUi} from './DiceValueUi.js';

export class DiceSideUi extends Ui {
  private readonly image: ImageUi2;
  private readonly valueUi: DiceValueUi;
  private readonly targetImage: ImageUi2;

  constructor(size: Vector) {
    super();
    this.image = new ImageUi2(size);
    this.container.addChild(this.image.container);
    this.valueUi = new DiceValueUi();
    this.container.addChild(this.valueUi.container);
    this.container.addChild(new Rect2(size, .003, Color.ORANGE_HSL, .004).container);
    this.targetImage = new ImageUi2(size.scale(.4));
    this.targetImage.container.position = size.scale(.6).setY(0);
    this.container.addChild(this.targetImage.container);

    this.container.eventMode = 'static';
    this.container.on('pointermove', () => this.emit('hover'));
    this.container.on('pointerout', () => this.emit('hover-end'));
  }

  set texturePath(texturePath: string) {
    this.image.texturePath = texturePath;
  }

  set value(value: number) {
    this.valueUi.value = value;
  }

  set targetTexturePath(texturePath: string) {
    this.targetImage.texturePath = texturePath;
  }
}
