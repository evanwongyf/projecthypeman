import type { AvPack } from './build'
import { DATA } from './data-p1'
import { FIGS } from './figs-p1'
import { TEACH } from './teach-p1'

export const P1: AvPack = {
  data: DATA,
  figs: FIGS,
  teach: TEACH,
  covers: {
    1: ['pond', ['duck', 'egg']],
    2: ['garden', ['ladybug', 'flower']],
    3: ['kitchen', ['cupcake', 'apple']],
    4: ['rail', ['car', 'butterfly']],
    5: ['field', ['ball', 'marble']],
    6: ['toyshop', ['kite', 'teddy']],
    7: ['farm', ['chick', 'mango']],
    8: ['market', ['coin', 'bag']],
    9: ['class', ['crayon', 'pencil']],
    10: ['park', ['sun', 'bell']],
    11: ['paper', ['kite', 'cube']],
    12: ['sky', ['balloon', 'star']],
  },
}
