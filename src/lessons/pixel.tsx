import { memo, type CSSProperties } from 'react'

/**
 * Pixel art drawn from text grids. Each character is one pixel; '.' is
 * transparent. Rows are padded to the widest row, so a short row never breaks
 * a sprite. Rendered as SVG with crisp edges, so it scales to any size.
 */
type Palette = Record<string, string>

const BASE: Palette = {
  O: '#1d2238', // outline
  K: '#111111',
  W: '#ffffff',
  G: '#4fc35a',
  g: '#2e8a3c',
  L: '#b9f28a',
  R: '#e8423f',
  r: '#9e1f22',
  P: '#ff8fb8',
  Y: '#ffd23f',
  y: '#e0a400',
  B: '#3d7be0',
  b: '#1f4fa8',
  N: '#24305e',
  S: '#f2c39b',
  H: '#4a2c1a',
  C: '#7ff3ff',
  D: '#14213d',
  A: '#9aa3b5',
  E: '#d7dbe5',
  F: '#ff9a2e',
  T: '#8a5a32',
  V: '#a565f0',
}

export type SpriteDef = { rows: string[]; pal?: Palette }

export const SPRITES = {
  pip: {
    rows: [
      '..OOOO....OOOO..',
      '.OWWWWO..OWWWWO.',
      '.OWWKKO..OWWKKO.',
      '.OWWKKOOOOWWKKO.',
      'OGOOOOGGGGOOOOGO',
      'OGGGGGGGGGGGGGGO',
      'OGPPGGGGGGGGPPGO',
      'OGGGRGGGGGGRGGGO',
      'OGGGGRRRRRRGGGGO',
      '.OGGGGGGGGGGGGO.',
      '.OGLLLLLLLLLLGO.',
      'OGOLLLLLLLLLLOGO',
      'OGGOOOOOOOOOOGGO',
      '.OO..........OO.',
    ],
  },
  bolt: {
    rows: [
      '.......Y......',
      '.......O......',
      '..OOOOOOOOOO..',
      '.OBBBBBBBBBBO.',
      '.OBDDDDDDDDBO.',
      '.OBDCCDDCCDBO.',
      '.OBDCCDDCCDBO.',
      '.OBDDDDDDDDBO.',
      '.OBDDCCCCDDBO.',
      '.OBBBBBBBBBBO.',
      '..OOOOOOOOOO..',
      '...OEEEEEEO...',
      '.OOEEYEEREEOO.',
      'OEOEEEEEEEEOEO',
      'OO.OEEEEEEO.OO',
      '...OEEOOEEO...',
      '...OOO..OOO...',
    ],
  },
  jessie: {
    rows: [
      '...HHHHHH...',
      '..HHHHHHHH..',
      '.HHSSSSSSHH.',
      '.HSSSSSSSSH.',
      '.HSKSSSSKSH.',
      '.HSSSSSSSSH.',
      '.HSPSRRSPSH.',
      '..SSSSSSSS..',
      '...BBWWBB...',
      '..BBBWWBBB..',
      '.SBBBBBBBBS.',
      '.SBBBBBBBBS.',
      '..BBBBBBBB..',
      '...NN..NN...',
      '...SS..SS...',
      '..KKK..KKK..',
    ],
  },
  ravi: {
    rows: [
      '...KKKKKK...',
      '..KKKKKKKK..',
      '.KKTTTTTTKK.',
      '.KTTTTTTTTK.',
      '.KTKTTTTKTK.',
      '..TTTTTTTT..',
      '..TTTRRTTT..',
      '...TTTTTT...',
      '...WWWWWW...',
      '..WWWWWWWW..',
      '.TWWWWWWWWT.',
      '.TWWWWWWWWT.',
      '..NNNNNNNN..',
      '...NN..NN...',
      '...TT..TT...',
      '..KKK..KKK..',
    ],
  },
  apple: {
    rows: ['....Og..', '...Ogg..', '.RRORRR.', 'RRRRRRWR', 'RRRRRRRR', 'RRRRRRRR', '.RRRRRR.', '..RR.RR.'],
  },
  duck: {
    rows: ['...YYY....', '..YYKYFF..', '..YYYYFF..', '...YY.....', 'YYYYYYYY..', 'YyYYYYYYY.', '.YyyyyyYY.', '..YYYYYY..'],
  },
  star: {
    rows: ['....Y....', '....Y....', '...YYY...', 'YYYYYYYYY', '.YYYYYYY.', '..YYYYY..', '..YY.YY..', '.YY...YY.'],
  },
  fish: {
    rows: ['..FFFF..F.', '.FFFFFF.FF', 'FFWKFFFFFF', 'FFFFFFFFFF', '.FFFFFF.FF', '..FFFF..F.'],
  },
  flower: {
    rows: ['..PP.PP..', '.PPPPPPP.', 'PPPYYYPPP', '.PPYYYPP.', 'PPPYYYPPP', '.PPPPPPP.', '..PP.PP..', '....g....', '..g.g....', '...gg....'],
  },
  ladybug: {
    rows: ['..KKKK..', '.RRKKRR.', 'RKRKKRKR', 'RRRKKRRR', 'RKRKKRKR', '.RRKKRR.', '..K..K..'],
  },
  carrot: {
    rows: ['..g.g.', '...gg.', '.FFFF.', '.FFFF.', 'FFFFF.', '.FFFF.', '.FFF..', '..FF..', '..F...'],
  },
  rabbit: {
    rows: [
      '.AA..AA...',
      '.AP..PA...',
      '.AP..PA...',
      'AWWWWWWA..',
      'AWKWWKWA..',
      'AWWPPWWA..',
      '.AWWWWA...',
      'AWWWWWWWA.',
      'AWWWWWWWWA',
      '.AWWAAWWA.',
    ],
    pal: { A: '#6f7890' },
  },
  butterfly: {
    rows: ['..K...K..', '...K.K...', '.VV.K.VV.', 'VPPVKVPPV', 'VPPVKVPPV', '.VVVKVVV.', '..VPKPV..', '.VPPKPPV.', '.VVV.VVV.'],
  },
  sun: {
    rows: ['....Y....', '.Y..Y..Y.', '..YYYYY..', '..YYYYY..', 'YYYYYYYYY', '..YYYYY..', '..YYYYY..', '.Y..Y..Y.', '....Y....'],
  },
  bus: {
    rows: [
      '.GGGGGGGGGGGG.',
      'GWWGWWGWWGWWGG',
      'GWWGWWGWWGWWCG',
      'GGGGGGGGGGGGCG',
      'GGGGGGGGGGGGYG',
      'gggggggggggggg',
      '.OO.......OO..',
    ],
  },
  block: {
    rows: ['EEEEEEEEEE', 'ECCECCECCE', 'EEEEEEEEEE', 'ECCECCECCE', 'EEEEEEEEEE', 'ECCECCECCE', 'EEEEEEEEEE', 'ECCECCECCE', 'EEEEEEEEEE', 'ECCETTECCE', 'EEEETTEEEE'],
    pal: { E: '#e9e3d0', C: '#6fb6e8', T: '#8a5a32' },
  },
  crayon: { rows: ['.R.', 'RRR', 'rRr', 'RRR', 'RRR', 'RRR', 'rRr', 'RRR'] },
  shirt: {
    rows: ['.BBB..BBB.', 'BBBBWWBBBB', 'BBBBBBBBBB', '.BBBBBBBB.', '..BBBBBB..', '..BBBBBB..', '..BBBBBB..', '..BBBBBB..'],
  },
  cupcake: {
    rows: ['....R....', '..PPPPP..', '.PPWPPPP.', 'PPPPPPWPP', '.TyTyTyT.', '.TyTyTyT.', '..TyTyT..'],
  },
  melon: {
    rows: ['...GGGG...', '.GGgGGgGG.', 'GGgGGgGGgG', 'GgGGgGGgGG', 'GGgGGgGGgG', '.GGgGGgGG.', '...GGGG...'],
  },
  cherry: { rows: ['...g.', '..g.g', '.g..g', 'RR.RR', 'RRrRR', '.R..R'] },
  choc: { rows: ['TTTTTTTT', 'TyTTyTTy', 'TTTTTTTT', 'TyTTyTTy', 'TTTTTTTT'], pal: { T: '#6b3e1f', y: '#8f5a32' } },
  lily: { rows: ['..GGGGGG..', '.GGGGGGGG.', 'GGGGGGGGGG', 'GGGG..GGGG', '.GGG..GGG.'], pal: { G: '#3fae55' } },
  tree: {
    rows: [
      '...gggg...',
      '.ggGGGGgg.',
      'gGGGGLGGGg',
      'gGLGGGGGGg',
      'gGGGGGGLGg',
      '.gGGGGGGg.',
      '..ggTTgg..',
      '....TT....',
      '....TT....',
      '...TTTT...',
    ],
  },
  heart: { rows: ['.RR.RR.', 'RRRRRRR', 'RWRRRRR', 'RRRRRRR', '.RRRRR.', '..RRR..', '...R...'] },
  trophy: { rows: ['YYYYYYYY', 'YWYYYYYY', '.YYYYYY.', '..YYYY..', '...YY...', '...YY...', '..yyyy..', '.yyyyyy.'] },
  counterRed: { rows: ['.RRRR.', 'RRWRRR', 'RRRRRR', 'RRRRRR', 'rRRRRr', '.rrrr.'] },
  cube: { rows: ['..RR..', 'OOOOOO', 'ORRRRO', 'ORWRRO', 'ORRRRO', 'OrrrrO', 'OOOOOO'] },
  tomato: { rows: ['..gGg...', '.RRgRR..', 'RRRRRRR.', 'RWRRRRR.', 'RRRRRRR.', '.rRRRr..', '..rrr...'] },
  shell: { rows: ['...FF...', '.FyFFyF.', 'FyFFyFFy', 'FyFFyFFy', '.FyFyFy.', '..FFFF..', '...FF...'], pal: { F: '#ffb38a', y: '#e07a4f' } },
  coin: { rows: ['.yyyy.', 'yYYYYy', 'yYWYYy', 'yYYYYy', 'yYYYYy', '.yyyy.'] },
  beanbag: { rows: ['.BBBB.', 'BBWBBB', 'BBBBBB', 'BbBBbB', '.bbbb.'] },
  bun: { rows: ['..TTTT..', '.TyyyyT.', 'TyWyyyyT', 'TyyyyyyT', 'TTTTTTTT'], pal: { T: '#a8622a', y: '#e8a85a' } },
  cap: { rows: ['..RRRR..', '.RRRRRR.', 'RRWRRRRR', 'RRRRRRRR', 'rrrrrrrrrr'] },
  balloon: { rows: ['.RRRR.', 'RRWRRR', 'RWRRRR', 'RRRRRR', 'RRRRRR', '.RRRR.', '..rr..', '...K..', '..K...', '...K..', '..K...'] },
  mango: { rows: ['....g.', '..YYF.', '.YYYFF', 'YYWYFF', 'YYYFFF', 'YYFFFF', '.YFFF.', '..FF..'] },
  swan: { rows: ['...YYY....', '..YYKYFF..', '..YYYYFF..', '...YY.....', 'YYYYYYYY..', 'YyYYYYYYY.', '.YyyyyyYY.', '..YYYYYY..'], pal: { Y: '#ffffff', y: '#c9d1e0' } },
  dino: { rows: ['......GGGG..', '.....GGKGGG.', '.....GGGGGG.', '.....GGGW...', '....GGGGG...', 'GG.GGGGGGg..', '.GGGGGGGG.g.', '..GGGGGGG...', '...gG..gG...', '...gg..gg...'] },
  penguin: { rows: ['..KKKK..', '.KKKKKK.', '.KWKKWK.', '.KWWWWK.', 'KKWFFWKK', 'KKWWWWKK', 'KKWWWWKK', '.KWWWWK.', '..WWWW..', '.FF..FF.'] },
  cat: { rows: ['F......F', 'FF....FF', 'FFFFFFFF', 'FKFFFFKF', 'FFFPPFFF', '.FFFFFF.', '.FFWWFF.', 'FFFWWFFF', 'FFFFFFFF', '.FF..FF.'] },
  hamster: { rows: ['.TT..TT.', 'TyyyyyyT', 'yKyyyyKy', 'yyyPPyyy', 'yWWWWWWy', '.yyyyyy.'], pal: { y: '#e8b06a', T: '#c07a3a' } },
  cup: { rows: ['OOOOOO..', 'OCCCCO..', 'OCCCCOOO', 'OCCCCO.O', 'OCCCCOOO', 'OCCCCO..', '.OOOO...'], pal: { C: '#ff8fb8' } },
  desk: { rows: ['TTTTTTTTTT', 'yyyyyyyyyy', '.T......T.', '.T......T.', '.T......T.', '.T......T.'], pal: { T: '#8a5a32', y: '#c98d55' } },
  pear: { rows: ['...T..', '...g..', '..LL..', '..LLL.', '.LLLL.', 'LLLLLL', 'LLLLLL', '.LLLL.'], pal: { L: '#b5d334' } },
  brick: { rows: ['.B..B.', 'BBBBBB', 'BbBBbB', 'BBBBBB', 'bbbbbb'] },
  starfish: { rows: ['...F...', '..FFF..', 'FFFFFFF', '.FFFFF.', '.FF.FF.', 'FF...FF'], pal: { F: '#ff8a5c' } },
  coconut: { rows: ['.TTT.', 'TTTTT', 'TKTKT', 'TTTTT', '.TTT.'], pal: { T: '#6b3e1f' } },
  jellyfish: { rows: ['.CCCC.', 'CCCCCC', 'CWCCCC', 'CCCCCC', 'C.C.C.', '.C.C.C', 'C.C.C.'], pal: { C: '#6fb6e8' } },
  turtle: { rows: ['..gggg....', '.gGLGLg...', 'gGLGLGLgGG', 'gLGLGLGgGK', '.gggggg.GG', '.G..G.....'] },
  seahorse: { rows: ['.yyy.', 'yyKy.', '.yyyy', '.yy..', '.yyy.', '..yy.', '.yy..', '.yyy.', '..y..'], pal: { y: '#e0a03a' } },
  crab: { rows: ['..FFFF..', '.FyFFyF.', 'FyFFyFFy', 'RRFFFFRR', 'R.RRRR.R'], pal: { F: '#ffb38a', y: '#e07a4f' } },
  kite: { rows: ['...R...', '..RRR..', '.RRRRR.', 'RRRRRRR', '.RRRRR.', '..RRR..', '...R...', '...K...', '....K..', '...K...'] },
  bee: { rows: ['.CC.CC..', '.CC.CC..', '..YKYKY.', 'KYKYKYKK', '.YKYKY..'], pal: { C: '#dff4ff' } },
  donut: { rows: ['.PPPP.', 'PPWPPP', 'PP..PP', 'PP..PP', 'TPPPPT', '.TTTT.'], pal: { T: '#c98d55' } },
  tart: { rows: ['TTTTTT', 'TYYYYT', 'TYWYYT', '.TTTT.'], pal: { T: '#c98d55' } },
  sandwich: { rows: ['..WWWW..', '.WTTTTW.', 'WGGGGGGW', 'WRRRRRRW', 'WWWWWWWW'], pal: { W: '#f5deb3', T: '#e8c08a' } },
  juice: { rows: ['.KK..', 'OOOOO', 'OYYYO', 'OYWYO', 'OYYYO', 'OYYYO', 'OOOOO'] },
  biscuit: { rows: ['.TTTT.', 'TyTyTT', 'TTTTyT', 'TyTTTT', '.TTTT.'], pal: { T: '#d9a05b', y: '#8a5a32' } },
  dog: { rows: ['TT....TT..', 'TyT..TyT..', '.TTTTTT...', '.TKTTKT...', '.TTKKTT...', '..TTTT...T', '.TTTTTTTT.', '.TTTTTTTT.', '.T.T..T.T.'], pal: { T: '#a8622a', y: '#e8b06a' } },
  chick: { rows: ['..YYY...', '.YYKYF..', '.YYYYFF.', 'YYYYYY..', 'YYyYYYY.', '.YYYYY..', '..F.F...'] },
  pig: { rows: ['.P....P.', 'PPPPPPPP', 'PKPPPPKP', 'PPPRRPPP', 'PPPPPPPP', '.PPPPPP.', '.P.PP.P.'], pal: { P: '#ffb3c8', R: '#e86a8a' } },
  sheep: { rows: ['.WWWWW...', 'WWWWWWWKK', 'WWWWWWKWK', 'WWWWWWKKK', '.WWWWWW..', '.K.K.K.K.'], pal: { W: '#f4f4f8' } },
  banana: { rows: ['.......T', '......YY', '.....YYY', '....YYY.', 'YYYYYYY.', '.YYYYY..', '..yyy...'] },
  orange: { rows: ['...g..', '.FFFF.', 'FFWFFF', 'FFFFFF', 'FFFFFF', '.FFFF.'] },
  grapes: { rows: ['...g..', '..g...', '.VVVV.', 'VVWVVV', '.VVVV.', '.VVV..', '..V...'] },
  pencil: { rows: ['.P.', '.E.', 'YYY', 'YyY', 'YYY', 'YyY', 'YYY', '.T.', '.K.'], pal: { E: '#9aa3b5', T: '#e8c08a' } },
  book: { rows: ['BBBBBBB.', 'BWWWWWBb', 'BWBBBWBb', 'BWWWWWBb', 'BWBBBWBb', 'BWWWWWBb', 'BBBBBBBb'] },
  ball: { rows: ['..RRRR..', '.RWRRRR.', 'RWRRRRRR', 'WWWWWWWW', 'BBBBBBBB', 'BBBBBBBB', '.BBBBBB.', '..BBBB..'] },
  car: { rows: ['...RRRR....', '..RCCRCR...', '.RRRRRRRRR.', 'RRRRRRRRRRY', 'RRRRRRRRRRR', '.KK....KK..'] },
  boat: { rows: ['....W.....', '....WW....', '....WWW...', '....WWWW..', '....K.....', 'BBBBBBBBBB', '.BbBbBbBB.', '..BBBBBB..'] },
  teddy: { rows: ['TT....TT', 'TyTTTTyT', '.TTTTTT.', '.TKTTKT.', '.TTyyTT.', '..TKKT..', '.TTTTTT.', 'TTyyyyTT', '.TTTTTT.', '.TT..TT.'], pal: { T: '#c07a3a', y: '#e8b06a' } },
  lollipop: { rows: ['.PPPP.', 'PWPPVP', 'PPVPPP', 'PVPPWP', '.PPPP.', '..E...', '..E...', '..E...'], pal: { E: '#9aa3b5' } },
  icecream: { rows: ['..PP..', '.PPPP.', 'PWPPPP', 'PPPPPP', 'TTTTTT', '.TyTy.', '.yTyT.', '..TT..', '..T...'], pal: { T: '#d9a05b', y: '#a86a2a' } },
  leaf: { rows: ['....g.', '..GGG.', '.GGLGG', 'GGLGG.', 'GLGG..', 'gGG...', 'g.....'] },
  mushroom: { rows: ['.RRRR.', 'RWRRWR', 'RRRRRR', '..EE..', '..EE..', '.EEEE.'], pal: { E: '#f2e6d0' } },
  egg: { rows: ['.EE.', 'EEEE', 'EWEE', 'EEEE', '.EE.'], pal: { E: '#fff3dc' } },
  umbrella: { rows: ['...R...', '.RRRRR.', 'RRRRRRR', 'R.R.R.R', '...K...', '...K...', '.K.K...', '..K....'] },
  counterYellow: { rows: ['.YYYY.', 'YYWYYY', 'YYYYYY', 'YYYYYY', 'yYYYYy', '.yyyy.'] },
} satisfies Record<string, SpriteDef>

export type SpriteName = keyof typeof SPRITES

/** Every object a counting activity can use, with its plural label. */
export const THINGS: { sprite: SpriteName; one: string; many: string }[] = [
  { sprite: 'duck', one: 'duck', many: 'ducks' },
  { sprite: 'fish', one: 'fish', many: 'fish' },
  { sprite: 'flower', one: 'flower', many: 'flowers' },
  { sprite: 'ladybug', one: 'ladybird', many: 'ladybirds' },
  { sprite: 'apple', one: 'apple', many: 'apples' },
  { sprite: 'star', one: 'star', many: 'stars' },
  { sprite: 'butterfly', one: 'butterfly', many: 'butterflies' },
  { sprite: 'cupcake', one: 'cupcake', many: 'cupcakes' },
  { sprite: 'carrot', one: 'carrot', many: 'carrots' },
  { sprite: 'rabbit', one: 'rabbit', many: 'rabbits' },
  { sprite: 'tomato', one: 'tomato', many: 'tomatoes' },
  { sprite: 'shell', one: 'shell', many: 'shells' },
  { sprite: 'bun', one: 'bun', many: 'buns' },
  { sprite: 'cube', one: 'cube', many: 'cubes' },
  { sprite: 'cherry', one: 'strawberry', many: 'strawberries' },
  { sprite: 'coin', one: 'coin', many: 'coins' },
  { sprite: 'balloon', one: 'balloon', many: 'balloons' },
  { sprite: 'mango', one: 'mango', many: 'mangoes' },
  { sprite: 'swan', one: 'swan', many: 'swans' },
  { sprite: 'lily', one: 'water lily', many: 'water lilies' },
  { sprite: 'dino', one: 'dinosaur', many: 'dinosaurs' },
  { sprite: 'bolt', one: 'robot', many: 'robots' },
  { sprite: 'penguin', one: 'penguin', many: 'penguins' },
  { sprite: 'cat', one: 'kitten', many: 'kittens' },
  { sprite: 'hamster', one: 'hamster', many: 'hamsters' },
  { sprite: 'ravi', one: 'child', many: 'children' },
  { sprite: 'jessie', one: 'child', many: 'children' },
  { sprite: 'pip', one: 'frog', many: 'frogs' },
  { sprite: 'cup', one: 'cup', many: 'cups' },
  { sprite: 'desk', one: 'desk', many: 'desks' },
  { sprite: 'pear', one: 'pear', many: 'pears' },
  { sprite: 'brick', one: 'brick', many: 'bricks' },
  { sprite: 'starfish', one: 'starfish', many: 'starfish' },
  { sprite: 'melon', one: 'watermelon', many: 'watermelons' },
  { sprite: 'coconut', one: 'coconut', many: 'coconuts' },
  { sprite: 'jellyfish', one: 'jellyfish', many: 'jellyfish' },
  { sprite: 'turtle', one: 'turtle', many: 'turtles' },
  { sprite: 'seahorse', one: 'seahorse', many: 'seahorses' },
  { sprite: 'crab', one: 'hermit crab', many: 'hermit crabs' },
  { sprite: 'kite', one: 'kite', many: 'kites' },
  { sprite: 'bee', one: 'bee', many: 'bees' },
  { sprite: 'donut', one: 'doughnut', many: 'doughnuts' },
  { sprite: 'tart', one: 'tart', many: 'tarts' },
  { sprite: 'sandwich', one: 'sandwich', many: 'sandwiches' },
  { sprite: 'juice', one: 'packet of juice', many: 'packets of juice' },
  { sprite: 'biscuit', one: 'biscuit', many: 'biscuits' },
  { sprite: 'cap', one: 'cap', many: 'caps' },
  { sprite: 'dog', one: 'dog', many: 'dogs' },
  { sprite: 'chick', one: 'chick', many: 'chicks' },
  { sprite: 'pig', one: 'pig', many: 'pigs' },
  { sprite: 'sheep', one: 'sheep', many: 'sheep' },
  { sprite: 'banana', one: 'banana', many: 'bananas' },
  { sprite: 'orange', one: 'orange', many: 'oranges' },
  { sprite: 'grapes', one: 'bunch of grapes', many: 'bunches of grapes' },
  { sprite: 'pencil', one: 'pencil', many: 'pencils' },
  { sprite: 'book', one: 'book', many: 'books' },
  { sprite: 'ball', one: 'ball', many: 'balls' },
  { sprite: 'car', one: 'toy car', many: 'toy cars' },
  { sprite: 'boat', one: 'boat', many: 'boats' },
  { sprite: 'teddy', one: 'teddy bear', many: 'teddy bears' },
  { sprite: 'lollipop', one: 'lollipop', many: 'lollipops' },
  { sprite: 'icecream', one: 'ice cream', many: 'ice creams' },
  { sprite: 'leaf', one: 'leaf', many: 'leaves' },
  { sprite: 'mushroom', one: 'mushroom', many: 'mushrooms' },
  { sprite: 'egg', one: 'egg', many: 'eggs' },
  { sprite: 'umbrella', one: 'umbrella', many: 'umbrellas' },
]

/** Things that make good sets to count and compare, for random activities. */
export const COUNTABLE: SpriteName[] = ['duck', 'fish', 'flower', 'ladybug', 'apple', 'star', 'cupcake', 'carrot', 'dog', 'chick', 'pig', 'banana', 'orange', 'pencil', 'book', 'ball', 'car', 'boat', 'teddy', 'lollipop', 'icecream', 'leaf', 'mushroom', 'egg', 'umbrella', 'shell', 'balloon', 'kite', 'bee', 'pear']

export function thing(sprite: SpriteName) {
  return THINGS.find((t) => t.sprite === sprite) ?? { sprite, one: sprite, many: `${sprite}s` }
}

function build(def: SpriteDef, pal?: Palette) {
  const p = { ...BASE, ...def.pal, ...pal }
  const w = Math.max(...def.rows.map((r) => r.length))
  const rects: { x: number; y: number; w: number; c: string }[] = []
  def.rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      const c = p[ch]
      if (!c) {
        x++
        continue
      }
      let run = 1
      while (row[x + run] === ch) run++
      rects.push({ x, y, w: run, c })
      x += run
    }
  })
  return { w, h: def.rows.length, rects }
}

const cache = new Map<string, ReturnType<typeof build>>()

export const Sprite = memo(function Sprite({
  name,
  size = 3,
  pal,
  flip,
  className,
  style,
  title,
}: {
  name: SpriteName
  /** Height in em. */
  size?: number
  pal?: Palette
  flip?: boolean
  className?: string
  style?: CSSProperties
  title?: string
}) {
  const key = pal ? `${name}:${JSON.stringify(pal)}` : name
  let art = cache.get(key)
  if (!art) {
    art = build(SPRITES[name], pal)
    cache.set(key, art)
  }
  return (
    <svg
      viewBox={`0 0 ${art.w} ${art.h}`}
      shapeRendering="crispEdges"
      className={className}
      style={{ height: `${size}em`, width: `${(size * art.w) / art.h}em`, transform: flip ? 'scaleX(-1)' : undefined, display: 'block', ...style }}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {art.rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.c} />
      ))}
    </svg>
  )
})

export const CAST = {
  pip: { name: 'Pip', sprite: 'pip' as SpriteName, colour: '#4fc35a' },
  bolt: { name: 'Bolt', sprite: 'bolt' as SpriteName, colour: '#3d7be0' },
  jessie: { name: 'Jessie', sprite: 'jessie' as SpriteName, colour: '#ff8fb8' },
  ravi: { name: 'Ravi', sprite: 'ravi' as SpriteName, colour: '#ffb03f' },
}
export type CastId = keyof typeof CAST
