import { CulinaryStudio } from '../play/culinary/CulinaryStudio'
import { useTabVisible } from '../lib/tabs-context'

export function CulinaryStudioPage() {
  return <CulinaryStudio visible={useTabVisible()} />
}
