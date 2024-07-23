import {ItemPosition} from '../../playerData/PlayerData.js';
import {FlowGrid} from '../../ui/FlowGrid.js';
import {Rect2} from '../../ui/Rect2.js';
import {Vector} from '../../util/Vector.js';
import {Color, heroSize, margin, teamRectSize} from './constants.js';
import {HeroUi} from './HeroUi.js';
import {InteractiveImageUi} from './InteractiveImageUi.js';

export class TeamUi extends FlowGrid {
  readonly heroUis: HeroUi[] = [];

  constructor() {
    super();
    this.addUi(new Rect2(teamRectSize, .003, Color.LIGHT_BLUE_HSL, .004), new Vector());
    this.generate();
  }

  addHeroUi(heroUi: HeroUi) {
    let heroI = this.heroUis.length;

    heroUi.addListener('hover', () => this.emit('hover-hero', heroI));
    heroUi.addListener('hover-end', () => this.emit('hover-end-hero', heroI));
    heroUi.addListener('click', () => this.emit('click-hero', heroI));
    heroUi.addListener('move-item', (target: InteractiveImageUi, itemI: number) => this.emit('move-item', target, new ItemPosition(heroI, itemI)));

    this.heroUis.push(heroUi);
    this.addRow(margin.y);
    this.addUi(heroUi, heroSize, margin.x);
    this.generate();
  }
}
