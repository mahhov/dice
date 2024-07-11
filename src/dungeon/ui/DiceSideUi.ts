import {HoverTextBox} from '../../ui/HoverTextBox.js';
import {ImageUi2} from '../../ui/ImageUi2.js';
import {Rect2} from '../../ui/Rect2.js';
import {Ui} from '../../ui/Ui.js';
import {enumEntries} from '../../util/util.js';
import {Vector} from '../../util/Vector.js';
import {DiceSide} from '../DiceSide.js';
import {EffectKeyword} from '../Effect.js';
import {Color} from './constants.js';
import {DiceValueUi} from './DiceValueUi.js';

export class DiceSideUiData {
  readonly texturePath: string;
  readonly targetTexturePath: string;
  readonly value: number;
  readonly hoverLines: string[];

  constructor(texturePath: string, targetTexturePath: string, value: number, hoverLines: string[]) {
    this.texturePath = texturePath;
    this.targetTexturePath = targetTexturePath;
    this.value = value;
    this.hoverLines = hoverLines;
  }

  static createFromDiceSide(diceSide: DiceSide): DiceSideUiData {
    let effectKeywords = diceSide.effects.flatMap(effect => effect.keywords);
    let value = diceSide.effects[0]?.value || 0;

    let texturePath;
    if (effectKeywords.includes(EffectKeyword.DAMAGE) && effectKeywords.includes(EffectKeyword.SHIELD))
      texturePath = '../resources/dice/damageAndShield.png';
    else if (effectKeywords.includes(EffectKeyword.SHIELD) && effectKeywords.includes(EffectKeyword.HEAL))
      texturePath = '../resources/dice/shieldAndHeal.png';
    else if (effectKeywords.includes(EffectKeyword.MAX_HEALTH))
      texturePath = '../resources/dice/maxHealth.png';
    else if (effectKeywords.includes(EffectKeyword.HEALTH))
      texturePath = '../resources/dice/health.png';
    else if (effectKeywords.includes(EffectKeyword.DAMAGE))
      texturePath = '../resources/dice/damage.png';
    else if (effectKeywords.includes(EffectKeyword.SHIELD))
      texturePath = '../resources/dice/shield.png';
    else if (effectKeywords.includes(EffectKeyword.HEAL))
      texturePath = '../resources/dice/heal.png';
    else if (effectKeywords.includes(EffectKeyword.POISON))
      texturePath = '../resources/dice/poison.png';
    else if (effectKeywords.includes(EffectKeyword.STUN))
      texturePath = '../resources/dice/stun.png';
    else
      texturePath = '../resources/dice/x.png';

    let targetTexturePath = '';
    if (effectKeywords.includes(EffectKeyword.TARGET_CLEAVE))
      targetTexturePath = '../resources/dice/targetCleave.png';
    else if (effectKeywords.includes(EffectKeyword.TARGET_ALL_ENEMIES))
      targetTexturePath = '../resources/dice/targetAllEnemies.png';
    else if (effectKeywords.includes(EffectKeyword.TARGET_ALL_ALLIES))
      targetTexturePath = '../resources/dice/targetAllAllies.png';
    else if (effectKeywords.includes(EffectKeyword.TARGET_ALL))
      targetTexturePath = '../resources/dice/targetAll.png';

    let hoverLines = diceSide.effects[0]?.value ? [
      String(diceSide.effects[0].value),
      ...diceSide.effects.map(effect => effect.keywords.map(DiceSideUiData.string).join(', ')),
    ] : [];

    return new DiceSideUiData(texturePath, targetTexturePath, value, hoverLines);
  }

  static string(keyword: EffectKeyword): string {
    return enumEntries(EffectKeyword)[keyword][0]
        .replaceAll('_', ' ')
        .toLowerCase()
        .replace(/^(.)/, a => a.toUpperCase());
  }
}

export class DiceSideUi extends Ui {
  private readonly image: ImageUi2;
  private readonly valueUi: DiceValueUi;
  private readonly targetImage: ImageUi2;
  private hoverLines: string[] = [];

  constructor(size: Vector) {
    super();
    this.container.addChild(new Rect2(size, .003, Color.ORANGE_HSL, .004).container);
    this.image = new ImageUi2(size);
    this.container.addChild(this.image.container);
    this.valueUi = new DiceValueUi();
    this.container.addChild(this.valueUi.container);
    this.targetImage = new ImageUi2(size.scale(.4));
    this.targetImage.container.position = size.scale(.6).setY(0);
    this.container.addChild(this.targetImage.container);

    this.container.eventMode = 'static';
    this.container.on('pointermove', () => HoverTextBox.singleton.show(this.hoverLines));
    this.container.on('pointerout', () => HoverTextBox.singleton.hide());
  }

  set data(data: DiceSideUiData) {
    this.image.texturePath = data.texturePath;
    this.targetImage.texturePath = data.targetTexturePath;
    this.valueUi.value = data.value;
    this.hoverLines = data.hoverLines;
  }
}
