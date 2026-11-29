import { memo, type CSSProperties } from 'react'
import { useArtStyle } from './art'
import { CARTOON, CartoonSprite, tintDef } from './cartoon'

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

export type SpriteDef = { rows: string[]; pal?: Palette; outline?: boolean }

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
  lion: { rows: ['.FFFFFF...', 'FFyyyyFF..', 'FyKyyKyF..', 'FyyTTyyF..', 'FFyyyyFF..', '.FFFFFFyyy', '...yyyyyyy', '...yyyyyyT', '...y.y.y.y'], pal: { F: '#c0621a', y: '#f2b84b', T: '#7a3a10' } },
  croc: { rows: ['.......GKG..', 'GGGGGGGGGGGG', 'GgGgGgGGGWWW', 'GGGGGGGGGGGG', '.G..G...G..G'], pal: { G: '#4f9a3a', g: '#2e6a22' } },
  giraffe: { rows: ['....YY', '....YK', '....YY', '....Y.', '....T.', '....Y.', '.YYYY.', 'YTYTYY', 'YYYTYY', 'Y.Y.Y.'], pal: { Y: '#f2c14b', T: '#a8622a' } },
  elephant: { rows: ['..AAAA...', '.AAAAAA..', 'AAKAAAAAA', 'AAAAAAAAA', '.AA.AAAAA', '.A..AAAAA', '....A.A.A'], pal: { A: '#9aa3b5' } },
  hippo: { rows: ['.V..V.....', 'VVVVVVVVV.', 'VKVVVVVVVV', 'VVVVVVVVVV', 'PVVVVVVVVV', '.VV.VV.VV.'], pal: { V: '#8a7ca8' } },
  zebra: { rows: ['WK.......', 'KWK......', 'WKWWKWKWK', 'WKWKWKWKW', 'KWKWKWKWK', '.W.K..W.K'], pal: { W: '#f4f4f8' } },
  fox: { rows: ['F...F...', 'FF.FF...', 'FWFFWF..', 'FFKFKF.F', '.FFWF.FF', '..FFFFFW', '..F.F...'] },
  deer: { rows: ['T.T.....', '.T......', 'TTT.....', 'TKT.....', '.TTTTTT.', '.TWTTTT.', '.T.T.T.T'], pal: { T: '#b07a3a' } },
  skunk: { rows: ['......KK', '.....KWK', 'KK..KWK.', 'KWK.KWK.', 'KKKKWKK.', 'KKKKKK..', '.K..K...'] },
  tiger: { rows: ['F...F...', 'FFFFF...', 'FKFKF...', 'FFWFF..F', '.FKFKFKF', '.FFKFFKF', '.F.F.F.F'] },
  pumpkin: { rows: ['...g..', '.FFFF.', 'FyFFyF', 'FyFFyF', 'FyFFyF', '.FFFF.'], pal: { y: '#d9701a' } },
  chilli: { rows: ['....g', '...gR', '..RR.', '.RR..', 'RR...', 'R....'] },
  corn: { rows: ['..Y..', '.YYYg', 'YYYYg', 'YyYYg', 'YYYgg', '.YYg.', '..gg.'] },
  burger: { rows: ['.TTTT.', 'TyTyTT', 'GGGGGG', 'RRRRRR', 'TTTTTT'], pal: { T: '#d9a05b', y: '#fff3c0' } },
  bag: { rows: ['TTTTTT', 'TyyyyT', 'TyyyyT', 'TyyyyT', 'TyyyyT', 'TTTTTT'], pal: { T: '#8a5a2a', y: '#d9b27a' } },
  seat: { rows: ['.BB.', '.BB.', 'BBBB', 'B..B'], pal: { B: '#c98d55' } },
  shuttle: { rows: ['W.W.W', 'WWWWW', '.WWW.', '.WWW.', '..R..', '.RRR.'] },
  soccer: { rows: ['.KWWK.', 'KWWWWK', 'WWKKWW', 'WWKKWW', 'KWWWWK', '.KWWK.'] },
  basketball: { rows: ['.FKFF.', 'FFKFFF', 'KKKKKK', 'FFKFFF', 'FFKFFF', '.FKFF.'] },
  pingpong: { rows: ['.FF.', 'FWFF', 'FFFF', '.FF.'] },
  smiley: { rows: ['.YYYY.', 'YKYYKY', 'YYYYYY', 'YKYYKY', 'YYKKYY', '.YYYY.'] },
  sweet: { rows: ['g.......g', 'gg.YYY.gg', 'ggYYWYYgg', 'gg.YYY.gg', 'g.......g'], pal: { Y: '#8cd36a', g: '#3f8a2a' } },
  hen: { rows: ['..R.....', '.TTT....', 'TKTTF...', '.TTT..TT', '.TTTTTTT', '.TTTTTT.', '..TTTT..', '..F..F..'], pal: { T: '#a8622a' } },
  cow: { rows: ['K.......K', 'WWWWWWWWK', 'WKKWWWKKW', 'WKKWWWWWW', 'WWWWWKKWW', '.WW.WW.WW', '.KK.KK.KK'], pal: { W: '#f4f4f8' } },
  mangosteen: { rows: ['.ggg.', 'VVVVV', 'VWVVV', 'VVVVV', '.VVV.'], pal: { V: '#6a2a6a' } },
  peach: { rows: ['..g.', '.PPF', 'PPWFF', 'PPPFF', '.PFF.'], pal: { P: '#ffb38a', F: '#ff8a7a' } },
  candle: { rows: ['.Y.', '.F.', '.K.', 'BBB', 'BWB', 'BBB', 'BWB', 'BBB'] },
  candlesm: { rows: ['.Y.', '.K.', 'PPP', 'PWP', 'PPP'] },
  bread: { rows: ['.TTTTTT.', 'TyyyyyyT', 'TyyyyyyT', 'TyyyyyyT', 'TTTTTTTT'], pal: { T: '#c98d55', y: '#f5deb3' } },
  kiwi: { rows: ['.TTTT.', 'TGGGGT', 'TGKKGT', 'TGKKGT', 'TGGGGT', '.TTTT.'], pal: { G: '#8cc63f', T: '#8a5a2a' } },
  // Objects of our own, none of them in Textbook 1A.
  owl: { rows: ['T......T', 'TTTTTTTT', 'TWWTTWWT', 'TWKTTKWT', 'TTTFFTTT', 'TyTTTTyT', 'TyyTTyyT', '.TTTTTT.', '..F..F..'], pal: { T: '#8a5a32', y: '#e8b06a' } },
  snail: { rows: ['K.K.......', 'S.S..TTTT.', 'SSS.TyyyyT', 'SSS.TyTTyT', 'SSS.TyTyyT', 'SSSSSTyyTS', 'SSSSSSSSSS'], pal: { S: '#b7c98a', T: '#a8622a', y: '#f2b46a' } },
  octopus: { rows: ['..VVVV..', '.VVVVVV.', 'VWKVVWKV', 'VVVVVVVV', '.VVVVVV.', 'V.V..V.V', 'V.V..V.V', '.V.VV.V.'], pal: { V: '#ff7a4d' } },
  rocket: { rows: ['...R...', '..RRR..', '..WWW..', '..WBW..', '..WWW..', '..WWW..', '.RWWWR.', 'RRWWWRR', '..FYF..', '...F...'] },
  lemon: { rows: ['....g..', '..YYYg.', '.YYYYYY', 'YYWYYYY', 'YYYYYYY', '.YYYYYY', '..YYYY.'] },
  acorn: { rows: ['...T...', '.TTTTT.', 'TTTTTTT', '.yyyyy.', '.yWyyy.', '.yyyyy.', '..yyy..', '...y...'], pal: { T: '#6b3e1f', y: '#c98a3a' } },
  gem: { rows: ['.CCCCC.', 'CWCCCbC', 'CCCCCCC', '.CCCbC.', '..CCC..', '...C...'], pal: { C: '#4ec9ff', b: '#1f8fd0' } },
  bell: { rows: ['...y...', '..YYY..', '.YWYYY.', '.YYYYY.', '.YYYYY.', 'YYYYYYY', 'yyyyyyy', '...y...'] },
  plum: { rows: ['....g.', '...g..', '.VVVV.', 'VWVVVV', 'VVVVVV', 'VVVVVV', '.VVVV.'], pal: { V: '#8b3a9e' } },
  cactus: { rows: ['...G...', '..GGG..', 'G.GLG..', 'G.GGG.G', 'GGGGG.G', '..GGGGG', '..GLG..', '.FFFFF.', '.FFFFF.', '..FFF..'], pal: { F: '#e0763a' } },
  crown: { rows: ['Y..Y..Y', 'YY.Y.YY', 'YYYYYYY', 'YRYBYRY', 'YYYYYYY', 'yyyyyyy'] },
  drum: { rows: ['T.....T', '.T...T.', 'EEEEEEE', 'RWRWRWR', 'RWRWRWR', 'RWRWRWR', 'EEEEEEE'] },
  whale: { rows: ['.........B.B', '..........B.', '...BBBBB..B.', '.BBBBBBBBBB.', 'BBKBBBBBBB..', 'BWWWWWWWB...', '.WWWWWWW....'] },
  panda: { rows: ['K......K', 'KWWWWWWK', 'WWWWWWWW', 'WKKWWKKW', 'WKWWWWKW', 'WWWKKWWW', '.WWWWWW.', 'KKWWWWKK', '.KK..KK.'] },
  tulip: { rows: ['R.R.R', 'RRRRR', 'RWRRR', '.RRR.', '..G..', 'G.G.G', '.GGG.', '..G..'] },
  popcorn: { rows: ['.W.W.W.', 'WWWWWWW', 'WWYWWYW', 'RWRWRWR', 'RWRWRWR', 'RWRWRWR', '.RWRWR.'] },
  dumpling: { rows: ['..W.W.W..', '.WWWWWWW.', 'WWEWEWEWW', 'WWWWWWWWW', '.WWWWWWW.'] },
  dice: { rows: ['WWWWWWW', 'WKWWWKW', 'WWWWWWW', 'WWWKWWW', 'WWWWWWW', 'WKWWWKW', 'WWWWWWW'] },
  hat: { rows: ['..BBB..', '.BBBBB.', '.BBBBB.', '.RRRRR.', 'BBBBBBB'] },
  sock: { rows: ['.RRR...', '.WWW...', '.RRR...', '.WWW...', '.RRRR..', '.RRRRRR', '..RRRRR'] },
  marble: { rows: ['.BBBB.', 'BWWBBB', 'BWBBbB', 'BBBbBB', 'BbBBbB', '.bbbb.'] },
  lantern: { rows: ['..K..', '.YYY.', 'RRRRR', 'RWRRR', 'RRRRR', 'RWRRR', 'RRRRR', '.YYY.', '..Y..'] },
  lanternsm: { rows: ['.K.', 'yyy', 'YYY', 'YWY', 'YYY', 'yyy'] },
  tram: { rows: ['....K.K....', '...KKKKK...', 'RRRRRRRRRRR', 'RCCRCCRCCRR', 'RCCRCCRCCRR', 'RRRRRRRRRRR', 'YYYYYYYYYYY', '.KK.....KK.'] },
  cushion: { rows: ['P.PPPP.P', '.PPPPPP.', 'PPWPPPPP', 'PPPPPPPP', 'PPPPPPPP', '.PPPPPP.', 'P.PPPP.P'], pal: { P: '#ff7aa8' } },
  sticker: { rows: ['.PPPP.', 'PPWPPP', 'PPPPPP', 'PKPPKP', 'PPKKPP', '.PPPP.'] },
  // More of our own, in neither Textbook 1A nor 1B.
  pretzel: { rows: ['.TTT.TTT.', 'T..TTT..T', 'T.W.T.W.T', '.T.T.T.T.', '..T...T..', '..TT.TT..'], pal: { T: '#b5651d' } },
  popsicle: { rows: ['.RRRR.', 'RRWRRR', 'RRRRRR', 'RRRRRR', 'RRRRRR', '.RRRR.', '..TT..', '..TT..'], pal: { R: '#ff6fa0', T: '#d9a05b' } },
  jelly: { rows: ['.PPPP.', 'PWPPVP', 'PPPPPP', 'PPVPPP', 'EEEEEE', '.EEEE.'], pal: { E: '#d7dbe5' } },
  stamp: { rows: ['W.W.W.W', '.RRRRR.', 'WRYYYRW', '.RYBYR.', 'WRYYYRW', '.RRRRR.', 'W.W.W.W'] },
  stool: { rows: ['TTTTTT', 'yyyyyy', '.T..T.', '.TTTT.', '.T..T.', '.T..T.'], pal: { T: '#8a5a32', y: '#c98a3a' } },
  paintbrush: { rows: ['.......BB', '......BBB', '.....EB..', '....TT...', '...TT....', '..TT.....', '.TT......', 'TT.......'], pal: { T: '#a8622a' } },
  locker: { rows: ['AAAAAA', 'AEEEEA', 'AEKKEA', 'AEEEEA', 'AEEEKA', 'AEEEEA', 'AEKKEA', 'AEEEEA', 'AAAAAA'], pal: { A: '#5f6c84', E: '#b9c3d6' } },
  whistle: { rows: ['..YYYYY', '.YYYYYY', 'YYWYYY.', 'YYYKY..', '.YYY...'] },
  starfruit: { rows: ['...Y...', '..YYY..', 'YYYWYYY', '.YYYYY.', '.YY.YY.', '.Y...Y.'], pal: { Y: '#e8d23f' } },
  yoyo: { rows: ['...K...', '...K...', '.RRRRR.', 'RRWRRRR', 'RRRKRRR', 'RRRRRRR', '.RRRRR.'] },
  key: { rows: ['.YYY.......', 'Y...Y......', 'Y...YYYYYYY', 'Y...Y...Y.Y', '.YYY.......'], pal: { Y: '#e0a400' } },
  feather: { rows: ['.....CC', '....CCC', '...CCC.', '..CCC..', '.CCC...', 'K......'], pal: { C: '#4ec9ff' } },
  mitten: { rows: ['..RR...', '.RRRR..', '.RRRR.R', '.RRRRRR', '.RRRRR.', '.WWWW..'] },
  koala: { rows: ['AA....AA', 'AEA..AEA', '.AAAAAA.', '.AKAAKA.', '.AAKKAA.', '..AAAA..', '.AAAAAA.'], pal: { A: '#9aa3b5', E: '#f0c0c8' } },
  parrot: { rows: ['..GGG.', '.GKGGY', '.GGGYY', '.RRGG.', 'RRRGG.', '.RBBG.', '..BB..', '..YY..'] },
  dolphin: { rows: ['.....B....', '....BBB...', '..BBBBBBB.', '.BKBBBBBBB', 'BBWWWWBB.B', '.WWW....BB'] },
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
  { sprite: 'lion', one: 'lion', many: 'lions' },
  { sprite: 'croc', one: 'crocodile', many: 'crocodiles' },
  { sprite: 'giraffe', one: 'giraffe', many: 'giraffes' },
  { sprite: 'elephant', one: 'elephant', many: 'elephants' },
  { sprite: 'hippo', one: 'hippo', many: 'hippos' },
  { sprite: 'zebra', one: 'zebra', many: 'zebras' },
  { sprite: 'fox', one: 'fox', many: 'foxes' },
  { sprite: 'deer', one: 'deer', many: 'deer' },
  { sprite: 'skunk', one: 'skunk', many: 'skunks' },
  { sprite: 'tiger', one: 'tiger', many: 'tigers' },
  { sprite: 'pumpkin', one: 'pumpkin', many: 'pumpkins' },
  { sprite: 'chilli', one: 'red chilli', many: 'red chillies' },
  { sprite: 'corn', one: 'corn', many: 'corn' },
  { sprite: 'burger', one: 'burger', many: 'burgers' },
  { sprite: 'bag', one: 'bag', many: 'bags' },
  { sprite: 'seat', one: 'seat', many: 'seats' },
  { sprite: 'kiwi', one: 'kiwifruit', many: 'kiwifruits' },
  { sprite: 'hen', one: 'chicken', many: 'chickens' },
  { sprite: 'cow', one: 'cow', many: 'cows' },
  { sprite: 'mangosteen', one: 'mangosteen', many: 'mangosteens' },
  { sprite: 'peach', one: 'peach', many: 'peaches' },
  { sprite: 'sweet', one: 'sweet', many: 'sweets' },
  { sprite: 'bread', one: 'slice of bread', many: 'slices of bread' },
  { sprite: 'candle', one: 'big candle', many: 'big candles' },
  { sprite: 'candlesm', one: 'small candle', many: 'small candles' },
  { sprite: 'owl', one: 'owl', many: 'owls' },
  { sprite: 'snail', one: 'snail', many: 'snails' },
  { sprite: 'octopus', one: 'octopus', many: 'octopuses' },
  { sprite: 'rocket', one: 'toy rocket', many: 'toy rockets' },
  { sprite: 'lemon', one: 'lemon', many: 'lemons' },
  { sprite: 'acorn', one: 'acorn', many: 'acorns' },
  { sprite: 'gem', one: 'gem', many: 'gems' },
  { sprite: 'bell', one: 'bell', many: 'bells' },
  { sprite: 'plum', one: 'plum', many: 'plums' },
  { sprite: 'cactus', one: 'cactus', many: 'cactus plants' },
  { sprite: 'crown', one: 'crown', many: 'crowns' },
  { sprite: 'drum', one: 'drum', many: 'drums' },
  { sprite: 'whale', one: 'whale', many: 'whales' },
  { sprite: 'panda', one: 'panda', many: 'pandas' },
  { sprite: 'tulip', one: 'tulip', many: 'tulips' },
  { sprite: 'popcorn', one: 'tub of popcorn', many: 'tubs of popcorn' },
  { sprite: 'dumpling', one: 'dumpling', many: 'dumplings' },
  { sprite: 'dice', one: 'dice', many: 'dice' },
  { sprite: 'hat', one: 'hat', many: 'hats' },
  { sprite: 'sock', one: 'sock', many: 'socks' },
  { sprite: 'marble', one: 'marble', many: 'marbles' },
  { sprite: 'lantern', one: 'big lantern', many: 'big lanterns' },
  { sprite: 'lanternsm', one: 'small lantern', many: 'small lanterns' },
  { sprite: 'sticker', one: 'sticker', many: 'stickers' },
  { sprite: 'cushion', one: 'cushion', many: 'cushions' },
  { sprite: 'pretzel', one: 'pretzel', many: 'pretzels' },
  { sprite: 'popsicle', one: 'popsicle', many: 'popsicles' },
  { sprite: 'jelly', one: 'jelly', many: 'jellies' },
  { sprite: 'stamp', one: 'stamp', many: 'stamps' },
  { sprite: 'stool', one: 'stool', many: 'stools' },
  { sprite: 'paintbrush', one: 'paintbrush', many: 'paintbrushes' },
  { sprite: 'locker', one: 'locker', many: 'lockers' },
  { sprite: 'whistle', one: 'whistle', many: 'whistles' },
  { sprite: 'starfruit', one: 'starfruit', many: 'starfruits' },
  { sprite: 'yoyo', one: 'yo-yo', many: 'yo-yos' },
  { sprite: 'key', one: 'key', many: 'keys' },
  { sprite: 'feather', one: 'feather', many: 'feathers' },
  { sprite: 'mitten', one: 'mitten', many: 'mittens' },
  { sprite: 'koala', one: 'koala', many: 'koalas' },
  { sprite: 'parrot', one: 'parrot', many: 'parrots' },
  { sprite: 'dolphin', one: 'dolphin', many: 'dolphins' },
  { sprite: 'tram', one: 'tram', many: 'trams' },
]

/** Things that make good sets to count and compare, for random activities. */
export const COUNTABLE: SpriteName[] = ['duck', 'fish', 'flower', 'ladybug', 'apple', 'star', 'cupcake', 'carrot', 'dog', 'chick', 'pig', 'banana', 'orange', 'pencil', 'book', 'ball', 'car', 'boat', 'teddy', 'lollipop', 'icecream', 'leaf', 'mushroom', 'egg', 'umbrella', 'shell', 'balloon', 'kite', 'bee', 'pear']

/**
 * Things that appear nowhere in Textbook 1A or 1B, for the TB lessons' random
 * activities and stories. Our own objects, so the lessons never copy the book.
 */
export const FRESH: SpriteName[] = ['owl', 'snail', 'octopus', 'rocket', 'lemon', 'acorn', 'gem', 'whistle', 'plum', 'cactus', 'crown', 'drum', 'whale', 'panda', 'tulip', 'pretzel', 'dumpling', 'dice', 'hat', 'sock', 'marble', 'dog', 'chick', 'pig', 'sheep', 'starfruit', 'grapes', 'paintbrush', 'stool', 'jelly', 'popsicle', 'umbrella', 'kite', 'butterfly', 'yoyo', 'key', 'feather', 'mitten', 'koala', 'parrot', 'dolphin']

export function thing(sprite: SpriteName) {
  return THINGS.find((t) => t.sprite === sprite) ?? { sprite, one: sprite, many: `${sprite}s` }
}

/** Pale sprites get a one-pixel dark outline so they never vanish on white. */
const OUTLINED = new Set(['panda', 'dice', 'dumpling', 'popcorn', 'lemon', 'bell', 'crown', 'sock', 'rocket', 'whale', 'shuttle', 'soccer', 'smiley', 'cow', 'peach', 'bread', 'pingpong', 'zebra', 'corn', 'giraffe', 'egg', 'sheep', 'swan', 'chick', 'star', 'banana', 'sandwich', 'mushroom', 'shell', 'bee', 'hamster', 'duck', 'pear', 'tart', 'biscuit', 'starfish', 'lily', 'leaf', 'cupcake', 'juice', 'icecream'])

function withOutline(rows: string[]): string[] {
  const w = Math.max(...rows.map((r) => r.length))
  const grid = [Array(w + 2).fill('.'), ...rows.map((r) => ['.', ...r.padEnd(w, '.').split(''), '.']), Array(w + 2).fill('.')]
  const out = grid.map((r) => [...r])
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] !== '.') continue
      const near = [[0, 1], [0, -1], [1, 0], [-1, 0]].some(([dy, dx]) => {
        const c = grid[y + dy]?.[x + dx]
        return c !== undefined && c !== '.' && c !== 'O'
      })
      if (near) out[y][x] = 'O'
    }
  }
  return out.map((r) => r.join(''))
}

function build(def0: SpriteDef, pal?: Palette, name?: string) {
  const def = def0.outline || (name && OUTLINED.has(name)) ? { ...def0, rows: withOutline(def0.rows) } : def0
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

export type SpriteProps = {
  name: SpriteName
  /** Height in em. */
  size?: number
  pal?: Palette
  flip?: boolean
  className?: string
  style?: CSSProperties
  title?: string
}

/**
 * One lesson object, drawn in whichever asset set is on: the pixel grid above,
 * or the cartoon set's vector shapes. Every deck, cover and tool draws through
 * here, which is why the toggle needs no change anywhere else.
 *
 * A name the cartoon set has not been drawn for falls back to its pixel art
 * rather than disappearing, so adding a sprite never breaks cartoon mode.
 */
export const Sprite = memo(function Sprite(props: SpriteProps) {
  const art = useArtStyle()
  const def = art === 'cartoon' ? CARTOON[props.name] : undefined
  if (def) {
    const { name, size, pal, flip, className, style, title } = props
    const target = pal && recolour(name, pal)
    return <CartoonSprite def={target ? tintDef(name, def, target) : def} size={size} flip={flip} className={className} style={style} title={title} />
  }
  return <PixelSprite {...props} />
})

/**
 * Which colour a pixel-palette override was really asking for: the new colour
 * of whichever letter covers most of the pixel sprite. A set drawn
 * `pal={{ R: blue, r: darkblue }}` is a blue one, however many letters the
 * override happens to mention.
 */
function recolour(name: SpriteName, pal: Palette): string | undefined {
  const counts = new Map<string, number>()
  for (const row of SPRITES[name].rows) for (const ch of row) if (ch !== '.' && ch !== 'O') counts.set(ch, (counts.get(ch) ?? 0) + 1)
  let best: string | undefined
  let most = 0
  for (const [ch, colour] of Object.entries(pal)) {
    const n = counts.get(ch) ?? 0
    if (n > most) [best, most] = [colour, n]
  }
  return best
}

export const PixelSprite = memo(function PixelSprite({ name, size = 3, pal, flip, className, style, title }: SpriteProps) {
  const key = pal ? `${name}:${JSON.stringify(pal)}` : name
  let art = cache.get(key)
  if (!art) {
    art = build(SPRITES[name], pal, name)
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
