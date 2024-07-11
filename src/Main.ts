import * as PIXI from 'pixi.js';
import {CharacterFrame} from './frame/CharacterFrame.js';
import {Frame} from './frame/Frame.js';
import {GameFrame} from './frame/GameFrame.js';
import {PlayerData} from './frame/PlayerData.js';
import {Input} from './input/Input.js';
import {DragHandler} from './ui/DragHandler.js';
import {HoverTextBox} from './ui/HoverTextBox.js';
import {Vector} from './util/Vector.js';

class Main {
  private readonly app = new PIXI.Application();
  private activeFrame?: Frame;

  constructor() {
    this.init();
  }

  async init() {
    // Init app
    await this.app.init({
      width: 1200,
      height: 1200,
      eventMode: 'passive',
      background: '#091d14',
    });
    document.body.appendChild(this.app.canvas);
    this.app.stage.scale = new Vector(1200);
    this.app.stage.hitArea = this.app.screen;

    // Init frames
    let input = new Input(this.app.canvas);
    let playerData = new PlayerData();

    let gameFrame = new GameFrame(playerData);
    gameFrame.addListener('leave-dungeon', () => this.activateFrame(characterFrame));

    let characterFrame = new CharacterFrame(playerData);
    characterFrame.addListener('start-dungeon', () => this.activateFrame(gameFrame));

    // Start UI
    HoverTextBox.initSingleton(this.app.stage, input);
    DragHandler.initSingleton(this.app.stage);
    this.activateFrame(characterFrame);

    // this.app.ticker.add(delta => input.update());
  }

  private activateFrame(frame: Frame) {
    if (this.activeFrame)
      this.app.stage.removeChild(this.activeFrame.ui.container);
    this.activeFrame = frame;
    frame.init();
    this.app.stage.addChild(frame.ui.container);
  }
}

new Main();
