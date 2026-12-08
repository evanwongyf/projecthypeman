import type { AvPack } from './build'
import { DATA } from './data-p3'
import { FIGS } from './figs-p3'
import { TEACH } from './teach-p3'

export const P3: AvPack = {
  data: DATA,
  figs: FIGS,
  teach: TEACH,
  covers: {
    1: ['class', ['star', 'block']],
    2: ['toyshop', ['marble', 'sticker']],
    3: ['farm', ['egg', 'hen']],
    4: ['kitchen', ['tart', 'melon']],
    5: ['market', ['coin', 'bag']],
    6: ['beach', ['juice', 'shell']],
    7: ['rail', ['tram', 'bus']],
    8: ['garden', ['flower', 'leaf']],
    9: ['park', ['kite', 'ball']],
    10: ['paper', ['pencil', 'crayon']],
    11: ['field', ['soccer', 'trophy']],
  },
}
