import * as PIXI from 'pixi.js';
import {Vector} from '../util/Vector.js';
import {Ui} from './Ui.js';

export class Draggable extends Ui {
  static target?: Draggable;
  static origin?: Vector;
  static offset?: Vector;

  constructor() {
    super();
    this.container.on('pointerdown', event => Draggable.startDrag(this, event));
  }

  static initGlobalListener(container: PIXI.Container) {
    container.eventMode = 'static';
    container.on('pointerup', Draggable.endDrag);
    container.on('pointermove', Draggable.drag);
  }

  static startDrag(target: Draggable, event: PIXI.FederatedPointerEvent) {
    Draggable.target = target;
    Draggable.origin = Vector.fromPixiPosition(target.container.position);
    Draggable.offset = Vector.fromPixiPosition(Draggable.target.container.toLocal(event.global));
    Draggable.recurseZIndex(target.container, 1);
    target.container.alpha = .5;
  }

  static endDrag() {
    if (Draggable.target) {
      Draggable.target.container.position = Draggable.origin!;
      Draggable.recurseZIndex(Draggable.target.container, 0);
      Draggable.target.container.alpha = 1;
      Draggable.target = undefined;
      Draggable.origin = undefined;
    }
  }

  static drag(event: PIXI.FederatedPointerEvent) {
    if (Draggable.target)
      Draggable.target.container.position = Vector.fromPixiPosition(Draggable.target.container.parent.toLocal(event.global)).subtract(Draggable.offset);
  }

  static recurseZIndex(container: PIXI.Container, zIndex: number) {
    do {
      container.zIndex = zIndex;
      container = container.parent;
    } while (container);
  }
}

// todo
//   non static fields
