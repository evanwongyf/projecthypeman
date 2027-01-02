import { Suspense, lazy, type ReactNode } from 'react'
import { Navigate, Route } from 'react-router-dom'
import { StudentsPage } from './pages/StudentsPage'
import { StudentSectionPage } from './pages/StudentSectionPage'
import { ClassesPage } from './pages/ClassesPage'
import { ClassDetailPage } from './pages/ClassDetailPage'
import { ClassHomeworkPage } from './pages/ClassHomeworkPage'
import { PointsPage } from './pages/PointsPage'
import { WorksheetStudioPage } from './pages/WorksheetStudioPage'
import { DrivePage } from './pages/DrivePage'
import { ReferencesPage } from './pages/ReferencesPage'
import { AdditionalsPage } from './pages/AdditionalsPage'
import { SeatingPage } from './pages/SeatingPage'
import { SociogramPage } from './pages/SociogramPage'
import { HomeworkPage } from './pages/HomeworkPage'
import { HomeworkDetailPage } from './pages/HomeworkDetailPage'
import { SettingsPage } from './pages/SettingsPage'
import { DocumentsPage } from './pages/DocumentsPage'
import { DocumentLabPage } from './pages/DocumentLabPage'
import { NotFound } from './pages/NotFound'
import { RunningPage } from './pages/RunningPage'
import { RaceLabPage } from './pages/RaceLabPage'
import { UsersPage } from './pages/UsersPage'
import { ResponsibilitiesPage } from './pages/ResponsibilitiesPage'
import { RemarksPage } from './pages/RemarksPage'
import { RemarksStudioPage } from './pages/RemarksStudioPage'
import { ContactLogPage } from './pages/ContactLogPage'
import { MessageWizardPage } from './pages/MessageWizardPage'
import { TimetablePage } from './pages/TimetablePage'

// Lessons carry their own pixel art, stage styles and activities, so they load on demand.
const LessonsPage = lazy(() => import('./pages/LessonsPage').then((m) => ({ default: m.LessonsPage })))

// The Archive carries large data sets (shoes, theory, charts), so it loads on demand.
const ArchivePage = lazy(() => import('./pages/ArchivePage').then((m) => ({ default: m.ArchivePage })))
// The personal archive is ~1,400 guides plus 3D, maths and audio engines; every guide loads on its own.
const PersonalArchivePage = lazy(() => import('./pages/PersonalArchivePage').then((m) => ({ default: m.PersonalArchivePage })))
// Teaching's own shelf of the same archive: learning theory, facilitation, e-pedagogy, gamification.
const TeachingArchivePage = lazy(() => import('./pages/TeachingArchivePage').then((m) => ({ default: m.TeachingArchivePage })))

// Time capsules bring three.js with them; the typewriter brings its fonts and paper.
const CapsuleVaultPage = lazy(() => import('./pages/CapsuleVaultPage').then((m) => ({ default: m.CapsuleVaultPage })))
const CapsulePage = lazy(() => import('./pages/CapsulePage').then((m) => ({ default: m.CapsulePage })))
const ReflectionsPage = lazy(() => import('./pages/ReflectionsPage').then((m) => ({ default: m.ReflectionsPage })))
const ReflectionPage = lazy(() => import('./pages/ReflectionPage').then((m) => ({ default: m.ReflectionPage })))
/** A page fetched the first time it is opened. */
const later = (page: ReactNode) => <Suspense fallback={<p className="label p-8">loading…</p>}>{page}</Suspense>
const FinanceTrackerPage = lazy(() => import('./pages/finance/FinanceTrackerPage').then((m) => ({ default: m.FinanceTrackerPage })))
const FinanceSpendingPage = lazy(() => import('./pages/finance/FinanceLedgerPages').then((m) => ({ default: m.FinanceSpendingPage })))
const FinanceIncomePage = lazy(() => import('./pages/finance/FinanceLedgerPages').then((m) => ({ default: m.FinanceIncomePage })))
const FinanceSubscriptionsPage = lazy(() => import('./pages/finance/FinanceSubscriptionsPage').then((m) => ({ default: m.FinanceSubscriptionsPage })))
const FinanceArchivePage = lazy(() => import('./pages/finance/FinanceArchivePage').then((m) => ({ default: m.FinanceArchivePage })))
// The navigation instruments carry the drawn map sheet and its relief model.
const NavigationCompassPage = lazy(() => import('./pages/navigation/NavigationCompassPage').then((m) => ({ default: m.NavigationCompassPage })))
const NavigationProtractorPage = lazy(() => import('./pages/navigation/NavigationProtractorPage').then((m) => ({ default: m.NavigationProtractorPage })))
const NavigationPacingPage = lazy(() => import('./pages/navigation/NavigationPacingPage').then((m) => ({ default: m.NavigationPacingPage })))
const NavigationDrillsPage = lazy(() => import('./pages/navigation/NavigationDrillsPage').then((m) => ({ default: m.NavigationDrillsPage })))
const NavigationSheetsPage = lazy(() => import('./pages/navigation/NavigationSheetPages').then((m) => ({ default: m.NavigationSheetsPage })))
const NavigationSheetPage = lazy(() => import('./pages/navigation/NavigationSheetPages').then((m) => ({ default: m.NavigationSheetPage })))
// The cooking game brings three.js and its kitchen with it.
const CulinaryStudioPage = lazy(() => import('./pages/CulinaryStudioPage').then((m) => ({ default: m.CulinaryStudioPage })))

/**
 * Every page inside the terminal. Each tab renders these against its own
 * address (`<Routes location={tab.path}>`), so several pages can stay mounted
 * at once, one per tab, and keep their state while hidden.
 */
export const pageRoutes = (
  <>
    <Route path="/" element={null} />
    <Route path="/students" element={<StudentsPage />} />
    <Route path="/students/:studentId" element={<StudentSectionPage />} />
    <Route path="/students/:studentId/:section" element={<StudentSectionPage />} />
    <Route path="/classes" element={<ClassesPage />} />
    <Route path="/classes/:classId" element={<ClassDetailPage />} />
    <Route path="/classes/:classId/homework" element={<ClassHomeworkPage />} />
    <Route path="/classes/:classId/points" element={<PointsPage />} />
    <Route path="/classes/:classId/seating" element={<SeatingPage />} />
    <Route path="/classes/:classId/seating/:planId" element={<SeatingPage />} />
    <Route path="/classes/:classId/sociogram" element={<SociogramPage />} />
    <Route path="/classes/:classId/responsibilities" element={<ResponsibilitiesPage />} />
    <Route path="/classes/:classId/responsibilities/:sub" element={<ResponsibilitiesPage />} />
    <Route path="/classes/:classId/remarks" element={<RemarksPage />} />
    <Route path="/worksheets" element={<Navigate to="/worksheets/generator" replace />} />
    <Route path="/worksheets/:section" element={<WorksheetStudioPage />} />
    <Route path="/worksheets/:section/:projectId" element={<WorksheetStudioPage />} />
    <Route path="/drive" element={<DrivePage />} />
    <Route path="/drive/:folderId" element={<DrivePage />} />
    <Route path="/references" element={<ReferencesPage />} />
    <Route path="/additionals" element={<AdditionalsPage />} />
    <Route path="/documents" element={<DocumentsPage />} />
    <Route path="/documents/:documentId" element={<DocumentLabPage />} />
    <Route
      path="/lessons/*"
      element={
        <Suspense fallback={<p className="label p-8">loading lessons…</p>}>
          <LessonsPage />
        </Suspense>
      }
    />
    <Route
      path="/archive/*"
      element={
        <Suspense fallback={<p className="label p-8">loading archive…</p>}>
          <TeachingArchivePage />
        </Suspense>
      }
    />
    <Route path="/homework" element={<HomeworkPage />} />
    <Route path="/homework/:homeworkId" element={<HomeworkDetailPage />} />
    <Route path="/running" element={<RunningPage />} />
    <Route path="/running/race-lab" element={<RaceLabPage />} />
    <Route
      path="/running/archive"
      element={
        <Suspense fallback={<p className="label p-8">loading archive…</p>}>
          <ArchivePage />
        </Suspense>
      }
    />
    <Route
      path="/personal/archive/*"
      element={
        <Suspense fallback={<p className="label p-8">loading archive…</p>}>
          <PersonalArchivePage />
        </Suspense>
      }
    />
    <Route path="/personal/time-capsule" element={later(<CapsuleVaultPage />)} />
    <Route path="/personal/time-capsule/:capsuleId" element={later(<CapsulePage />)} />
    <Route path="/personal/reflections" element={later(<ReflectionsPage />)} />
    <Route path="/personal/reflections/:reflectionId" element={later(<ReflectionPage />)} />
    <Route path="/finance" element={later(<FinanceTrackerPage />)} />
    <Route path="/finance/spending" element={later(<FinanceSpendingPage />)} />
    <Route path="/finance/income" element={later(<FinanceIncomePage />)} />
    <Route path="/finance/subscriptions" element={later(<FinanceSubscriptionsPage />)} />
    <Route path="/finance/archive" element={later(<FinanceArchivePage />)} />
    <Route path="/navigation" element={later(<NavigationCompassPage />)} />
    <Route path="/navigation/protractor" element={later(<NavigationProtractorPage />)} />
    <Route path="/navigation/pacing" element={later(<NavigationPacingPage />)} />
    <Route path="/navigation/drills" element={later(<NavigationDrillsPage />)} />
    <Route path="/navigation/data-sheets" element={later(<NavigationSheetsPage />)} />
    <Route path="/navigation/data-sheets/:sheetId" element={later(<NavigationSheetPage />)} />
    <Route path="/play" element={<Navigate to="/play/culinary-studio" replace />} />
    <Route
      path="/play/culinary-studio"
      element={
        <Suspense fallback={<p className="label p-8">opening the kitchen…</p>}>
          <CulinaryStudioPage />
        </Suspense>
      }
    />
    <Route path="/settings" element={<SettingsPage />} />
    <Route path="/admin/users" element={<UsersPage />} />
    <Route path="/admin/remarks" element={<RemarksStudioPage />} />
    <Route path="/admin/contact-log" element={<ContactLogPage />} />
    <Route path="/admin/message-wizard" element={<MessageWizardPage />} />
    <Route path="/admin/timetable" element={<TimetablePage />} />
    <Route path="*" element={<NotFound />} />
  </>
)
