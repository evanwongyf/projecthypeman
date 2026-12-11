import type { Homework } from './types.js'

/** Links a Worksheet Studio worksheet to a homework (an id and its name), or unlinks it with null. */
export function linkWorksheet(hw: Homework, body: { worksheetId?: string | null; worksheetName?: string }) {
  if (body.worksheetId === undefined) return
  if (body.worksheetId && /^[\w-]{1,64}$/.test(body.worksheetId)) {
    hw.worksheetId = body.worksheetId
    hw.worksheetName = (body.worksheetName ?? '').trim().slice(0, 120) || undefined
  } else {
    delete hw.worksheetId
    delete hw.worksheetName
  }
}
