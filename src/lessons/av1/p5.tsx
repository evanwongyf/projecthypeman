import type { AvPack } from './build'
import { DATA } from './data-p5'
import { FIGS } from './figs-p5'
import { TEACH } from './teach-p5'

export const P5: AvPack = {
  data: DATA,
  figs: FIGS,
  teach: TEACH,
  covers: {
    1: ['class', ['star', 'trophy']],
    2: ['kitchen', ['tart', 'bread']],
    3: ['market', ['coin', 'bag']],
    4: ['toyshop', ['sticker', 'bag']],
    5: ['rail', ['tram', 'bus']],
    6: ['paper', ['crayon', 'paintbrush']],
    7: ['beach', ['cube', 'juice']],
    8: ['park', ['kite', 'ball']],
    9: ['field', ['kite', 'star']],
    10: ['garden', ['gem', 'leaf']],
  },
}
