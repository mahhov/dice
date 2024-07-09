import {Ui} from '../ui/Ui.js';
import {Emitter} from '../util/Emitter.js';

export abstract class Frame extends Emitter {
  abstract get ui(): Ui ;

  abstract init(): void;
}
