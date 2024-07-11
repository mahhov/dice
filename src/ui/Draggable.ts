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
    target.container.alpha = .5;
  }

  static endDrag() {
    if (Draggable.target) {
      Draggable.target.container.position = Draggable.origin!;
      Draggable.target.container.alpha = 1;
      Draggable.target = undefined;
      Draggable.origin = undefined;
    }
  }

  static drag(event: PIXI.FederatedPointerEvent) {
    if (Draggable.target)
      Draggable.target.container.position = Vector.fromPixiPosition(Draggable.target.container.parent.toLocal(event.global)).subtract(Draggable.offset);
  }
}

// todo
//   non static fields
//   dragged target should be in foreground
