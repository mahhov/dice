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
    let heroI = this.heroUis.length;

    heroUi.addListener('hover', () => this.emit('hover-hero', heroI));
    heroUi.addListener('hover-end', () => this.emit('hover-end-hero', heroI));
    heroUi.addListener('click', () => this.emit('click-hero', heroI));

    heroUi.addListener('hover-small-dice-side', (diceI: number) => this.emit('hover-small-dice-side', heroI, diceI));
    heroUi.addListener('hover-small-dice-side-end', (diceI: number) => this.emit('hover-small-dice-side-end', heroI, diceI));
    heroUi.addListener('hover-big-dice-side', () => this.emit('hover-big-dice-side', heroI));
    heroUi.addListener('hover-big-dice-side-end', () => this.emit('hover-big-dice-side-end', heroI));

    heroUi.addListener('hover-item', (itemI: number) => this.emit('hover-item', heroI, itemI));
    heroUi.addListener('hover-item-end', (itemI: number) => this.emit('hover-item-end', heroI, itemI));

    this.heroUis.push(heroUi);
    this.addRow(margin.y);
    this.addUi(heroUi, heroUi.flowGrid.size, margin.x);
    this.generate();
  }
}
