// import {MapRoom} from '../../playerData/DungeonMap.js';
import {MapRoom, MapRoomOption} from '../../playerData/DungeonMap.js';
import {DragHandler} from '../../ui/DragHandler.js';
import {HoverTextBox} from '../../ui/HoverTextBox.js';
import {ImageUi2} from '../../ui/ImageUi2.js';
import {Rect2} from '../../ui/Rect2.js';
import {Ui} from '../../ui/Ui.js';
import {Picked} from '../../util/RandomPicker.js';
import {Vector} from '../../util/Vector.js';
import {Item} from '../Item.js';
import {Color} from './constants.js';

export class HoverImageUiData {
  readonly texturePath: string;
  readonly hoverLines: string[];

  constructor(texturePath: string, hoverLines: string[]) {
    this.texturePath = texturePath;
    this.hoverLines = hoverLines;
  }

  static createFromItem(item?: Item): HoverImageUiData {
    if (!item)
      return new HoverImageUiData('', []);

    let hoverLines = [
      `${item.name} ${item.icon}, level ${item.level}`,
      '',
      ...HoverImageUiData.textsWithValue(item.pickedTitledDiceSides),
      '',
      ...HoverImageUiData.textsWithValue(item.pickedTitledStats),
    ];

    return new HoverImageUiData('../resources/item.png', hoverLines);
  }

  static createFromMapRoom(mapRoom: MapRoom): HoverImageUiData {
    if (mapRoom.isComplete)
      return new HoverImageUiData('../resources/map/completeDungeon.png', HoverImageUiData.textsWithValue(mapRoom.options[0].pickedTitledStats));

    if (mapRoom.isOpen)
      return new HoverImageUiData('../resources/map/openDungeon.png', ['Pick a curse']);

    return new HoverImageUiData('../resources/map/lockedDungeon.png', ['Complete the previous rooms to unlock']);
  }

  static createFromMapRoomOption(mapRoomOption: MapRoomOption): HoverImageUiData {
    let hoverLines = HoverImageUiData.textsWithValue(mapRoomOption.pickedTitledStats);
    return new HoverImageUiData('../resources/map/roomOption.png', hoverLines);
  }

  static textsWithValue<T extends { text: string }>(pickeds: Picked<T>[]): string[] {
    return pickeds.map(picked => HoverImageUiData.textWithValue(picked.core.text, picked.value));
  }

  static textWithValue(text: string, value: number): string {
    return text.replace(/N/, String(value));
  }
}

// todo allow disabling dragging
export class HoverImageUi extends Ui {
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
      if (target instanceof HoverImageUi)
        this.emit('receive-drag', target);
    });
  }

  set data(data: HoverImageUiData) {
    this.image.texturePath = data.texturePath;
    this.hoverLines = data.hoverLines;
  }
}
