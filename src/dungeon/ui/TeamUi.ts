import {FlowGrid} from '../../ui/FlowGrid.js';
import {Rect2} from '../../ui/Rect2.js';
import {Vector} from '../../util/Vector.js';
import {Color, margin, teamRectSize} from './constants.js';
import {HeroUi} from './HeroUi.js';

export class TeamUi extends FlowGrid {
  readonly heroUis: HeroUi[] = [];

  constructor() {
    super();
    this.addUi(new Rect2(teamRectSize, .003, Color.LIGHT_BLUE_HSL, .004), new Vector());
    this.generate();
  }

  addHeroUi(heroUi: HeroUi) {
    let index = this.heroUis.length;
    heroUi.addListener('hover', () => this.emit('hover-hero', index));
    heroUi.addListener('hover-end', () => this.emit('hover-end-hero', index));
    heroUi.addListener('click', () => this.emit('click-hero', index));
    this.heroUis.push(heroUi);
    this.addRow(margin.y);
    this.addUi(heroUi, heroUi.flowGrid.size, margin.x);
    this.generate();
  }
}
