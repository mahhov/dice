import {ImageUi2} from '../../ui/ImageUi2.js';
import {Rect} from '../../ui/Rect.js';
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
    this.container.addChild(new Rect(new Vector(), size, Color.ORANGE, Color.NONE).container);
    this.targetImage = new ImageUi2(size.scale(.4));
    this.targetImage.container.position = size.scale(.6).setY(0);
    this.container.addChild(this.targetImage.container);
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
