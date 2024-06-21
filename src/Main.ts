import * as PIXI from 'pixi.js';
import {DungeonStarter} from './dungeon/DungeonStarter.js';
import {Frame} from './frame/Frame.js';
import {GameFrame} from './frame/GameFrame.js';
import {Input} from './input/Input.js';
import {Vector} from './util/Vector.js';

class Main {
  private readonly app = new PIXI.Application();
  private activeFrame!: Frame;

  constructor() {
    this.init();
  }

  async init() {
    await this.app.init({
      width: 1200,
      height: 1200,
      eventMode: 'passive',
      background: '#091d14',
    });
    document.body.appendChild(this.app.canvas);
    this.app.stage.scale = new Vector(1200);

    let input = new Input(this.app.canvas);
    let gameFrame = new GameFrame();
    gameFrame.init(input, new DungeonStarter());
    this.activateFrame(gameFrame);

    this.app.ticker.add(delta => {
      this.activeFrame.update(input);
      input.update();
    });
  }

  private activateFrame(frame: Frame) {
    this.activeFrame = frame;
    frame.onActivate();
    this.app.stage.removeChildren();
    this.app.stage.addChild(frame.container);
  }
}

new Main();
