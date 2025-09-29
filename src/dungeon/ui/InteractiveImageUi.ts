// import {MapRoom} from '../../playerData/DungeonMap.js';
import {MapRoom, MapRoomOption} from '../../playerData/DungeonMap.js';
import {ImageUi} from '../../ui/ImageUi.js';
import {InteractiveUi, InteractiveUiProperties} from '../../ui/InteractiveUi.js';
import {Picked} from '../../util/RandomPicker.js';
import {Vector} from '../../util/Vector.js';
import {Item} from '../Item.js';
import {Stat} from '../Stat.js';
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

  static createFromStats(stats: Stat[]){
    let hoverLines = [
      ...HoverImageUiData.textsWithValuev(item.pickedTitledDiceSides),
    ];

    return new HoverImageUiData('../resources/item.png', hoverLines);
  }

  static createFromMapRoom(previousMapRooms: MapRoom[], mapRoom: MapRoom): HoverImageUiData {
    if (mapRoom.isComplete) {
      let hoverLines = HoverImageUiData.getHoverLinesForMapRoomOptions([...previousMapRooms, mapRoom]
          .map(mapRoom => mapRoom.options[0]));
      return new HoverImageUiData('../resources/map/completeDungeon.png', hoverLines);
    }

    if (mapRoom.isOpen)
      return new HoverImageUiData('../resources/map/openDungeon.png', ['Pick a curse']);

    return new HoverImageUiData('../resources/map/lockedDungeon.png', ['Complete the previous rooms to unlock']);
  }

  static createFromMapRoomOption(previousMapRooms: MapRoom[], mapRoomOption: MapRoomOption): HoverImageUiData {
    let hoverLines = HoverImageUiData.getHoverLinesForMapRoomOptions(previousMapRooms
        .map(mapRoom => mapRoom.options[0])
        .concat(mapRoomOption));
    return new HoverImageUiData('../resources/map/roomOption.png', hoverLines);
  }

  static getHoverLinesForMapRoomOptions(mapRoomOptions: MapRoomOption[]): string[] {
    return mapRoomOptions
        .map(mapRoomOption => HoverImageUiData.textsWithValue(mapRoomOption.pickedTitledStats))
        .reduce((aggregatedHoverLines: string[], hoverLines: string[]) => [...aggregatedHoverLines, '', ...hoverLines]);
  }

  static textsWithValue<T extends { text: string }>(pickeds: Picked<T>[]): string[] {
    return pickeds.map(picked => HoverImageUiData.textWithValue(picked.core.text, picked.value));
  }

  static textWithValue(text: string, value: number): string {
    return text.replace(/N/, String(value));
  }
}

interface InteractiveUiPropertiesWithSize extends InteractiveUiProperties {
  size: Vector;
}

export class InteractiveImageUi extends InteractiveUi {
  private readonly image: ImageUi;

  constructor(interactiveUiProperties: InteractiveUiPropertiesWithSize) {
    super(interactiveUiProperties);
    this.image = new ImageUi(interactiveUiProperties.size);
    this.container.addChild(this.image.container);
  }

  static createHoverable(size: Vector) {
    return new InteractiveImageUi({
      outlineColor: Color.LIGHT_BLUE_HSL,
      size,
      hoverLines: [],
    });
  }

  static createDraggable(size: Vector) {
    return new InteractiveImageUi({
      outlineColor: Color.LIGHT_BLUE_HSL,
      size,
      hoverLines: [],
      draggable: true,
      dropTargetClasses: [InteractiveImageUi],
    });
  }

  static createClickable(size: Vector) {
    return new InteractiveImageUi({
      outlineColor: Color.LIGHT_BLUE_HSL,
      size,
      clickable: true,
      hoverLines: [],
    });
  }

  set data(data: HoverImageUiData) {
    this.image.texturePath = data.texturePath;
    this.hoverLines = data.hoverLines;
  }
}
