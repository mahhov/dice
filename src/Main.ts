import * as PIXI from 'pixi.js';
import {CharacterFrame} from './frame/CharacterFrame.js';
import {DungeonMapFrame} from './frame/DungeonMapFrame.js';
import {Frame} from './frame/Frame.js';
import {GameFrame} from './frame/GameFrame.js';
import {Input} from './input/Input.js';
import {PlayerData} from './playerData/PlayerData.js';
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
    await this.app.init({
      width: 1200,
      height: 1200,
      eventMode: 'passive',
      background: '#091d14',
    });
    document.body.appendChild(this.app.canvas);
    this.app.stage.scale = new Vector(1200);
    this.app.stage.hitArea = this.app.screen;

    let input = new Input(this.app.canvas);
    HoverTextBox.initSingleton(this.app.stage, input);
    DragHandler.initSingleton(this.app.stage);
    let playerData = new PlayerData();

    let characterFrame = new CharacterFrame(playerData);
    characterFrame.addListener('start-dungeon-map', () => this.activateFrame(dungeonMapFrame));

    let dungeonMapFrame = new DungeonMapFrame(playerData);
    dungeonMapFrame.addListener('back-character', () => this.activateFrame(characterFrame));
    dungeonMapFrame.addListener('start-dungeon', () => this.activateFrame(gameFrame));

    let gameFrame = new GameFrame(playerData);
    gameFrame.addListener('leave-dungeon', () => this.activateFrame(characterFrame));

    this.activateFrame(characterFrame);

    // this.app.ticker.add(delta => input.update());
  }

  private activateFrame(frame: Frame) {
    if (this.activeFrame)
      this.app.stage.removeChild(this.activeFrame.ui.container);
    HoverTextBox.singleton.hide();
    this.activeFrame = frame;
    frame.init();
    this.app.stage.addChild(frame.ui.container);
  }
}

new Main();
