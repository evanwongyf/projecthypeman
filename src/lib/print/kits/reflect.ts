/** Reflection Sheets: 50 A4 sheets for after an incident, 25 plain Arial and 25 pixel. */
import type { Kit } from '../kit'
import { ARIAL_SHEETS } from './reflect-arial'
import { PIXEL_SHEETS, REFLECT_THEME } from './reflect-pixel'

export const REFLECT: Kit = {
  key: 'reflect',
  name: 'Reflection Sheets',
  blurb:
    'Fifty sheets for after an incident or a poor choice. The Arial sheets follow reflection frameworks and restorative practice (restorative questions, Gibbs, What? So what? Now what?, ABC chains, the five whys, amends plans, agreements and report cards). The pixel sheets turn reflection into activities for younger pupils: thermometers, zones, comic strips, traffic lights, icebergs and quests.',
  theme: REFLECT_THEME,
  motif: 'bulb',
  askName: true,
  templates: [...ARIAL_SHEETS, ...PIXEL_SHEETS],
}
