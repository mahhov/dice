// import {MapRoom} from '../../playerData/DungeonMap.js';
import {MapRoom} from '../../playerData/DungeonMap.js';
import {DragHandler} from '../../ui/DragHandler.js';
import {HoverTextBox} from '../../ui/HoverTextBox.js';
import {ImageUi2} from '../../ui/ImageUi2.js';
import {Rect2} from '../../ui/Rect2.js';
import {Ui} from '../../ui/Ui.js';
import {Vector} from '../../util/Vector.js';
import {Item} from '../Item.js';
import {Color} from './constants.js';

export class ItemUiData {
  readonly texturePath: string;
  readonly hoverLines: string[];

  constructor(texturePath: string, hoverLines: string[]) {
    this.texturePath = texturePath;
    this.hoverLines = hoverLines;
  }

  static createFromItem(item?: Item): ItemUiData {
    if (!item)
      return new ItemUiData('', []);

    let hoverLines = [
      `${item.name} ${item.icon}, level ${item.level}`,
      '',
      ...item.pickedTitledDiceSides.map(picked => ItemUiData.textWithValue(picked.core.text, picked.value)),
      '',
      ...item.pickedTitledStats.map(picked => ItemUiData.textWithValue(picked.core.text, picked.value)),
    ];

    return new ItemUiData('../resources/item.png', hoverLines);
  }

  static createFromMapRoom(mapRoom: MapRoom): ItemUiData {
    if (mapRoom.isComplete)
      return new ItemUiData('../resources/completeDungeon.png', mapRoom.pickedTitledStats[0].map(picked =>
          ItemUiData.textWithValue(picked.core.text, picked.value)));


    if (mapRoom.isPrepared)
      return new ItemUiData('../resources/openDungeon.png', []);

    return new ItemUiData('../resources/lockedDungeon.png', []);
  }

  static textWithValue(text: string, value: number) {
    return text.replace(/N/, String(value));
  }
}

// todo rename to HoverImageUi
export class ItemUi extends Ui {
  private readonly image: ImageUi2;
  private hoverLines: string[] = [];

  constructor(size: Vector) {
    super();
    this.container.addChild(new Rect2(size, .003, Color.LIGHT_BLUE_HSL, .004).container);
    this.image = new ImageUi2(size);
    this.container.addChild(this.image.container);

    this.container.eventMode = 'static';
    this.container.on('pointermove', () => HoverTextBox.singleton.show(this.hoverLines));
    this.container.on('pointerout', () => HoverTextBox.singleton.hide());

    DragHandler.singleton.addDraggable(this);
    DragHandler.singleton.addDropArea(this, target => {
      if (target instanceof ItemUi)
        this.emit('receive-drag', target);
    });
  }

  set data(data: ItemUiData) {
    this.image.texturePath = data.texturePath;
    this.hoverLines = data.hoverLines;
  }
}
