import { MODE_LIST, MODULE_LIST, type ModeKey, type ModuleKey, type Permissions } from '../../lib/permissions'

/** An on/off switch. */
export function Switch({ on, onChange, label, disabled }: { on: boolean; onChange: (on: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className="um-switch" data-on={on} disabled={disabled} onClick={() => onChange(!on)}>
      <span className="um-switch-knob" />
    </button>
  )
}

/**
 * Which modes an account may open, and the modules inside each. A module only
 * counts while its mode is on; its switch is greyed out until then.
 */
export function PermissionsEditor({ value, onChange, disabled }: { value: Permissions; onChange: (p: Permissions) => void; disabled?: boolean }) {
  const setMode = (id: ModeKey, on: boolean) => onChange({ ...value, modes: { ...value.modes, [id]: on } })
  const setModule = (id: ModuleKey, on: boolean) => onChange({ ...value, modules: { ...value.modules, [id]: on } })
  return (
    <div className="um-perms">
      {MODE_LIST.map((mode) => {
        const modeOn = value.modes[mode.id]
        return (
          <div key={mode.id} className="um-perm-mode" data-on={modeOn}>
            <div className="um-perm-row um-perm-head">
              <span className="font-mono text-[11px] font-semibold tracking-[0.1em] uppercase">{mode.label}</span>
              <Switch on={modeOn} onChange={(on) => setMode(mode.id, on)} label={`${mode.label} mode`} disabled={disabled} />
            </div>
            {MODULE_LIST.filter((m) => m.mode === mode.id).map((m) => (
              <div key={m.id} className="um-perm-row">
                <span className="text-sm" style={{ color: modeOn ? 'var(--ink)' : 'var(--ink-faint)' }}>
                  {m.label}
                </span>
                <Switch on={value.modules[m.id]} onChange={(on) => setModule(m.id, on)} label={m.label} disabled={disabled || !modeOn} />
              </div>
            ))}
          </div>
        )
      })}
    </div>
  )
}

/** A one-line summary: "Teaching (6/6) · Running off · Personal off". */
export function permissionSummary(p: Permissions): string {
  return MODE_LIST.map((mode) => {
    if (!p.modes[mode.id]) return `${mode.label} off`
    const mods = MODULE_LIST.filter((m) => m.mode === mode.id)
    const on = mods.filter((m) => p.modules[m.id]).length
    return on === mods.length ? mode.label : `${mode.label} (${on}/${mods.length})`
  }).join(' · ')
}
