import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { LessonsPage } from './pages/LessonsPage'
import './index.css'

const r = document.documentElement
Object.assign(r.dataset, { theme: 'bone', mode: 'light', accent: 'cobalt', type: 'neue', density: 'compact', corners: 'square', borders: 'hairline', shadow: 'none', texture: 'none' })
try { localStorage.setItem('hypeman.lessons.art.v1', 'cartoon') } catch {}

const path = new URLSearchParams(location.search).get('p') ?? '/lessons/cce'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/lessons/*" element={<LessonsPage />} />
      </Routes>
    </MemoryRouter>
  </StrictMode>
)
