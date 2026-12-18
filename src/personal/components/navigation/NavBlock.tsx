import type { Block } from '../../lib/archive/guide'
import { ColourRule, Confusables, SymbolBrowser, SymbolDrill } from './Symbols'
import { BarScale, DistanceLab, GridRefDrill, GridRefLab, ScaleLab } from './Measure'
import { BearingConvert, Calibration, CompassDial, CompassHolds, ProtractorLab, SettingTheMap, ThreeNorths } from './Direction'
import { ContourIdea, LandformDrill, LandformLab, ProfileCutter, ReliefLayers, SlopeLab } from './Relief'
import { MapPrep, MarginDrill, MarginTour, OverlayLab, SheetCard } from './Prep'
import { DatumNote, NavAids, PaceLab, TimeDistance } from './Aids'
import { ErrorGrowth, Intersection, LostDrill, Resection, RouteCard, Techniques } from './Fixing'
import { GridAnatomy, GridCounting, GridMarginRead, GridPrecision } from './Grid'
import { MapIndicators } from './Indicators'
import { FoldLab, WeatherProof } from './Field'
import { LandmarkPairs, MapFamilies } from './Ground'
import { ShadowStick, SkyAtLatitude, StarFinder } from './Celestial'
import Terrain3D from './Terrain3D'
import { Card } from '../military/shared'

type NavVizBlock = Extract<Block, { t: 'nav-viz' }>

export default function NavBlock({ block, color }: { block: NavVizBlock; color: string }) {
  switch (block.viz) {
    // The sheet and its margin
    case 'sheet':
      return <SheetCard color={color} />
    case 'margin':
      return <MarginTour color={color} />
    case 'margin-drill':
      return <MarginDrill color={color} />
    case 'map-prep':
      return <MapPrep color={color} />
    case 'overlays':
      return <OverlayLab color={color} />

    // Symbols
    case 'colour-rule':
      return <ColourRule color={color} />
    case 'symbol-key':
      return <SymbolBrowser color={color} />
    case 'confusables':
      return <Confusables color={color} />
    case 'symbol-drill':
      return <SymbolDrill color={color} />

    // Grid, scale, distance
    case 'grid-ref':
      return <GridRefLab color={color} />
    case 'grid-ref-drill':
      return <GridRefDrill color={color} />
    case 'scale':
      return <ScaleLab color={color} />
    case 'distance':
      return <DistanceLab color={color} />
    case 'bar-scale':
      return (
        <Card title="The bar scale" color={color} note="Printed across the centre of the lower margin, in three or more units. Check which unit you are reading before you read anything off it.">
          <BarScale />
        </Card>
      )

    // Relief
    case 'contour-idea':
      return <ContourIdea color={color} />
    case 'landforms':
      return <LandformLab color={color} />
    case 'landform-drill':
      return <LandformDrill color={color} />
    case 'slope':
      return <SlopeLab color={color} />
    case 'profile':
      return <ProfileCutter color={color} />
    case 'relief-layers':
      return <ReliefLayers color={color} />

    // Direction
    case 'three-norths':
      return <ThreeNorths color={color} />
    case 'bearing-convert':
      return <BearingConvert color={color} />
    case 'compass-dial':
      return <CompassDial color={color} />
    case 'compass-holds':
      return <CompassHolds color={color} />
    case 'calibration':
      return <Calibration color={color} />
    case 'setting-map':
      return <SettingTheMap color={color} />
    case 'protractor':
      return <ProtractorLab color={color} />

    // Aids
    case 'nav-aids':
      return <NavAids color={color} />
    case 'pace':
      return <PaceLab color={color} />
    case 'time-distance':
      return <TimeDistance color={color} />
    case 'datum':
      return <DatumNote color={color} />

    // Fixing a position and getting there
    case 'resection':
      return <Resection color={color} />
    case 'intersection':
      return <Intersection color={color} />
    case 'techniques':
      return <Techniques color={color} />
    case 'error-growth':
      return <ErrorGrowth color={color} />
    case 'route-card':
      return <RouteCard color={color} />
    case 'lost-drill':
      return <LostDrill color={color} />

    // Beyond the syllabus
    case 'grid-anatomy':
      return <GridAnatomy color={color} />
    case 'grid-counting':
      return <GridCounting color={color} />
    case 'grid-precision':
      return <GridPrecision color={color} />
    case 'grid-margin':
      return <GridMarginRead color={color} />
    case 'indicators':
      return <MapIndicators color={color} />
    case 'fold':
      return <FoldLab color={color} />
    case 'weatherproof':
      return <WeatherProof color={color} />
    case 'terrain-3d':
      return <Terrain3D color={color} />
    case 'landmarks':
      return <LandmarkPairs color={color} />
    case 'map-families':
      return <MapFamilies color={color} />
    case 'star-finder':
      return <StarFinder color={color} />
    case 'sky-latitude':
      return <SkyAtLatitude color={color} />
    case 'shadow-stick':
      return <ShadowStick color={color} />
    default:
      return null
  }
}
