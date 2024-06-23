import {FlowGrid} from '../../ui/FlowGrid.js';
import {Rect} from '../../ui/Rect.js';
import {Vector} from '../../util/Vector.js';
import {colors, margin, teamRectSize} from './constants.js';
import {HeroUi} from './HeroUi.js';

export class TeamUi extends FlowGrid {
  private readonly heroUis: HeroUi[] = [];

  constructor() {
    super();
    this.addUi(new Rect(new Vector(), teamRectSize, colors.blue, colors.none), new Vector());
    this.generate();
  }

  addHeroUi(heroUi: HeroUi) {
    this.heroUis.push(heroUi);
    this.addRow(margin.y);
    this.addUi(heroUi, heroUi.size, margin.x);
    this.generate();
  }
}
