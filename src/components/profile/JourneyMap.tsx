import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { RouteLeg } from '../../lib/types'
import { decodePolyline, formatDistance, formatDuration, legColour, legGlyph, legTitle } from '../../lib/transit'

/**
 * A OneMap basemap with journeys drawn on it the way a transit map draws them:
 * every line has a pale casing under it so it lifts off the roads, walks are
 * dotted, rides take their line's colour, and every change of mode (walk to
 * train, train to walk, walk to bus) gets a marker saying what comes next.
 *
 * The first route passed is the one being read; any others are drawn faint
 * underneath, so alternatives can be compared at a glance.
 */

type Pt = { lat: number; lng: number; label?: string }

const STYLES = [
  { id: 'Default', label: 'Map' },
  { id: 'Grey', label: 'Grey' },
  { id: 'Night', label: 'Night' },
  { id: 'Original', label: 'Classic' },
] as const
type Style = (typeof STYLES)[number]['id']

const ATTRIBUTION =
  '<img src="https://www.onemap.gov.sg/web-assets/images/logo/om_logo.png" style="height:20px;width:20px;display:inline;vertical-align:middle" alt=""/>&nbsp;<a href="https://www.onemap.gov.sg/" target="_blank" rel="noopener noreferrer">OneMap</a>&nbsp;&copy;&nbsp;contributors&nbsp;&#124;&nbsp;<a href="https://www.sla.gov.sg/" target="_blank" rel="noopener noreferrer">Singapore Land Authority</a>'

/** Singapore, with a little sea around it; OneMap has no tiles past this. */
const SG_BOUNDS = L.latLngBounds([1.144, 103.535], [1.494, 104.502])
const SG_CENTRE: [number, number] = [1.3521, 103.8198]

function pin(kind: 'home' | 'origin', label?: string) {
  const glyph =
    kind === 'home'
      ? '<svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 3 2.5 11h2.8v9h5.2v-5.6h3v5.6h5.2v-9h2.8z" fill="currentColor"/></svg>'
      : '<svg viewBox="0 0 24 24" width="12" height="12"><circle cx="12" cy="12" r="6" fill="currentColor"/></svg>'
  return L.divIcon({
    className: `jm-pin jm-pin-${kind}`,
    html: `<span class="jm-pin-head">${glyph}</span>${label ? `<span class="jm-pin-label">${escape(label)}</span>` : ''}`,
    iconSize: [30, 38],
    iconAnchor: [15, 36],
  })
}

function change(next: RouteLeg) {
  const colour = legColour(next)
  return L.divIcon({
    className: 'jm-change',
    html: `<span style="--c:${colour}">${legGlyph(next.mode)}</span>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  })
}

function escape(s: string) {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
}

export function JourneyMap({
  home,
  origin,
  routes,
  height = 360,
  compact,
}: {
  home?: Pt
  origin?: Pt
  /** Legs of each route to draw; the first is the active one. */
  routes: RouteLeg[][]
  height?: number | string
  /** A preview: no style switcher, no scroll zoom. */
  compact?: boolean
}) {
  const el = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const tiles = useRef<L.TileLayer | null>(null)
  const layer = useRef<L.LayerGroup | null>(null)
  /** What the view was last fitted to, so a resize can fit it again. */
  const fit = useRef<{ bounds: L.LatLngBounds; pad: number } | null>(null)
  const [style, setStyle] = useState<Style>('Default')

  // The map is made once; everything after only swaps layers on it.
  useEffect(() => {
    if (!el.current || map.current) return
    const m = L.map(el.current, {
      center: SG_CENTRE,
      zoom: 12,
      minZoom: 11,
      maxZoom: 19,
      maxBounds: SG_BOUNDS.pad(0.1),
      zoomControl: !compact,
      scrollWheelZoom: !compact,
      attributionControl: true,
    })
    m.attributionControl.setPrefix(false)
    layer.current = L.layerGroup().addTo(m)
    map.current = m
    // A map laid out while its panel was still sizing draws grey strips.
    const refit = () => {
      const f = fit.current
      if (!f) return
      const single = f.bounds.getNorthEast().equals(f.bounds.getSouthWest())
      if (single) m.setView(f.bounds.getCenter(), 16, { animate: false })
      else m.fitBounds(f.bounds, { padding: [f.pad, f.pad], maxZoom: 17, animate: false })
    }
    const ro = new ResizeObserver(() => {
      m.invalidateSize()
      refit()
    })
    ro.observe(el.current)
    return () => {
      ro.disconnect()
      m.remove()
      map.current = null
      tiles.current = null
    }
  }, [compact])

  useEffect(() => {
    const m = map.current
    if (!m) return
    tiles.current?.remove()
    tiles.current = L.tileLayer(`https://www.onemap.gov.sg/maps/tiles/${style}/{z}/{x}/{y}.png`, {
      detectRetina: true,
      maxZoom: 19,
      minZoom: 11,
      attribution: ATTRIBUTION,
    }).addTo(m)
  }, [style])

  useEffect(() => {
    const m = map.current
    const g = layer.current
    if (!m || !g) return
    g.clearLayers()
    const bounds = L.latLngBounds([])

    // Alternatives first and faint, so the active route sits on top of them.
    routes.forEach((legs, ri) => {
      const active = ri === 0
      for (const leg of legs) {
        const pts = decodePolyline(leg.path)
        if (pts.length < 2) continue
        pts.forEach((p) => bounds.extend(p))
        const walk = leg.mode === 'WALK'
        const colour = active ? legColour(leg) : '#8b93a1'
        const weight = active ? (walk ? 4 : 6) : 3
        if (active) {
          // The casing: a wider pale stroke under the line, as road maps do.
          L.polyline(pts, { color: '#ffffff', weight: weight + 4, opacity: 0.95, lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(g)
        }
        L.polyline(pts, {
          color: colour,
          weight,
          opacity: active ? 1 : 0.55,
          dashArray: walk ? (active ? '1 8' : '1 6') : undefined,
          lineCap: 'round',
          lineJoin: 'round',
        })
          .bindTooltip(`${legTitle(leg)} · ${formatDuration(leg.durationS)} · ${formatDistance(leg.distanceM)}`, { sticky: true, className: 'jm-tip' })
          .addTo(g)
      }
    })

    // Where the active route changes mode: a stop, a station, a gate.
    const active = routes[0] ?? []
    active.forEach((leg, i) => {
      if (i === 0) return
      const prev = active[i - 1]
      if (prev.mode === leg.mode && prev.line === leg.line) return
      const pts = decodePolyline(leg.path)
      if (!pts.length) return
      const where = leg.mode === 'WALK' ? prev.to : leg.from
      const code = leg.mode === 'WALK' ? prev.toCode : leg.fromCode
      L.marker(pts[0], { icon: change(leg), keyboard: false })
        .bindTooltip(`<b>${escape(where || 'Change')}</b>${code ? ` <span class="jm-code">${escape(code)}</span>` : ''}<br/>then ${escape(legTitle(leg))}`, {
          direction: 'top',
          offset: [0, -10],
          className: 'jm-tip',
        })
        .addTo(g)
    })

    if (origin) {
      L.marker([origin.lat, origin.lng], { icon: pin('origin', compact ? undefined : origin.label), zIndexOffset: 500 }).addTo(g)
      bounds.extend([origin.lat, origin.lng])
    }
    if (home) {
      L.marker([home.lat, home.lng], { icon: pin('home', compact ? undefined : 'Home'), zIndexOffset: 600 })
        .bindTooltip(escape(home.label ?? 'Home'), { direction: 'top', offset: [0, -34], className: 'jm-tip' })
        .addTo(g)
      bounds.extend([home.lat, home.lng])
    }

    if (bounds.isValid()) {
      const pad = compact ? 22 : 40
      fit.current = { bounds, pad }
      const single = bounds.getNorthEast().equals(bounds.getSouthWest())
      if (single) m.setView(bounds.getCenter(), 16)
      else m.fitBounds(bounds, { padding: [pad, pad], maxZoom: 17 })
    }
  }, [routes, home, origin, compact])

  return (
    <div className="jm" style={{ height }}>
      <div ref={el} className="jm-canvas" />
      {!compact && (
        <div className="jm-styles" role="radiogroup" aria-label="Map style">
          {STYLES.map((s) => (
            <button key={s.id} type="button" role="radio" aria-checked={style === s.id} onClick={() => setStyle(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
      )}
      {!compact && routes[0]?.length ? <Legend legs={routes[0]} /> : null}
    </div>
  )
}

/** The modes on the active route, once each, in the order they come. */
function Legend({ legs }: { legs: RouteLeg[] }) {
  const seen = new Map<string, RouteLeg>()
  for (const l of legs) {
    const key = `${l.mode}:${l.mode === 'WALK' ? '' : (l.line ?? '')}`
    if (!seen.has(key)) seen.set(key, l)
  }
  return (
    <div className="jm-legend">
      {[...seen.values()].map((l, i) => (
        <span key={i}>
          <i className={l.mode === 'WALK' ? 'is-walk' : ''} style={{ ['--c' as string]: legColour(l) }} />
          {legTitle(l)}
        </span>
      ))}
    </div>
  )
}
