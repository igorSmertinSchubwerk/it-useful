import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppLayout } from '../components/AppLayout'
import { DashboardPage } from '../pages/DashboardPage'
import { SettingsPage } from '../pages/SettingsPage'
import ElementListPage from '../pages/ElementListPage'
import { ElementEditorPage } from '../pages/ElementEditorPage'
import { ElementDetailPage } from '../pages/ElementDetailPage'
import { MdFileListPage } from '../pages/MdFileListPage'
import { MdFileReaderPage } from '../pages/MdFileReaderPage'
import { MdFileEditorPage } from '../pages/MdFileEditorPage'
import { HistoryListPage } from '../pages/HistoryListPage'
import { HistoryArticlePage } from '../pages/HistoryArticlePage'
import { HistoryEditorPage } from '../pages/HistoryEditorPage'
import { ArtListPage } from '../pages/ArtListPage'
import { ArtPicturePage } from '../pages/ArtPicturePage'
import { ArtEditorPage } from '../pages/ArtEditorPage'
import { BeerListPage } from '../pages/BeerListPage'
import { BeerPage } from '../pages/BeerPage'
import { BeerEditorPage } from '../pages/BeerEditorPage'
import {
  EnglishChapterPage,
  EnglishFreshPage,
} from '../pages/EnglishChapterPage'
import { EnglishLearnPage } from '../pages/EnglishLearnPage'
import { EnglishPage } from '../pages/EnglishPage'
import { PlantCalendarPage } from '../pages/PlantCalendarPage'
import { PlantEditorPage } from '../pages/PlantEditorPage'
import { PlantListPage } from '../pages/PlantListPage'
import { PlantPage } from '../pages/PlantPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { SignInPage } from '../pages/SignInPage'
import { AcceptInvitationPage } from '../pages/AcceptInvitationPage'
import { ResetPasswordPage } from '../pages/ResetPasswordPage'
import { LegalNoticePage } from '../pages/LegalNoticePage'
import { PrivacyPage } from '../pages/PrivacyPage'
import { AdminOnly } from '../features/auth/AdminOnly'
import { AuthenticationGate } from '../features/auth/AuthenticationGate'
import { definitionsPath } from '../utils/paths'

// Keeps links shared before the move from /elements working, query and anchor included.
function LegacyDefinitionsRedirect() {
  const { pathname, search, hash } = useLocation()
  const rest = pathname.slice('/elements'.length)
  return <Navigate to={`${definitionsPath}${rest}${search}${hash}`} replace />
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="sign-in" element={<SignInPage />} />
        <Route path="accept-invitation" element={<AcceptInvitationPage />} />
        <Route path="reset-password" element={<ResetPasswordPage />} />
        <Route path="legal-notice" element={<LegalNoticePage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        {[
          'admin/accounts',
          'account/password',
          'settings/accounts',
          'settings/password',
        ].map((path) => (
          <Route
            key={path}
            path={path}
            element={<Navigate to="/settings" replace />}
          />
        ))}
        <Route path="elements/*" element={<LegacyDefinitionsRedirect />} />
        <Route element={<AuthenticationGate />}>
          <Route index element={<DashboardPage />} />
          <Route path="it-definitions" element={<ElementListPage />} />
          <Route
            path="it-definitions/new"
            element={
              <AdminOnly>
                <ElementEditorPage mode="create" />
              </AdminOnly>
            }
          />
          <Route path="it-definitions/:id" element={<ElementDetailPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route
            path="it-definitions/:id/edit"
            element={
              <AdminOnly>
                <ElementEditorPage mode="edit" />
              </AdminOnly>
            }
          />
          <Route path="md-runner" element={<MdFileListPage />} />
          <Route
            path="md-runner/new"
            element={
              <AdminOnly>
                <MdFileEditorPage mode="create" />
              </AdminOnly>
            }
          />
          <Route path="md-runner/:id" element={<MdFileReaderPage />} />
          <Route
            path="md-runner/:id/edit"
            element={
              <AdminOnly>
                <MdFileEditorPage mode="edit" />
              </AdminOnly>
            }
          />
          <Route path="history" element={<HistoryListPage />} />
          <Route
            path="history/new"
            element={
              <AdminOnly>
                <HistoryEditorPage mode="create" />
              </AdminOnly>
            }
          />
          <Route path="history/:id" element={<HistoryArticlePage />} />
          <Route
            path="history/:id/edit"
            element={
              <AdminOnly>
                <HistoryEditorPage mode="edit" />
              </AdminOnly>
            }
          />
          <Route path="art" element={<ArtListPage />} />
          <Route
            path="art/new"
            element={
              <AdminOnly>
                <ArtEditorPage mode="create" />
              </AdminOnly>
            }
          />
          <Route path="art/:id" element={<ArtPicturePage />} />
          <Route
            path="art/:id/edit"
            element={
              <AdminOnly>
                <ArtEditorPage mode="edit" />
              </AdminOnly>
            }
          />
          <Route path="beerjoy" element={<BeerListPage />} />
          <Route
            path="beerjoy/new"
            element={
              <AdminOnly>
                <BeerEditorPage mode="create" />
              </AdminOnly>
            }
          />
          <Route path="beerjoy/:id" element={<BeerPage />} />
          <Route
            path="beerjoy/:id/edit"
            element={
              <AdminOnly>
                <BeerEditorPage mode="edit" />
              </AdminOnly>
            }
          />
          <Route path="plants" element={<PlantListPage />} />
          <Route path="plants/calendar" element={<PlantCalendarPage />} />
          <Route
            path="plants/new"
            element={
              <AdminOnly>
                <PlantEditorPage mode="create" />
              </AdminOnly>
            }
          />
          <Route path="plants/:id" element={<PlantPage />} />
          <Route
            path="plants/:id/edit"
            element={
              <AdminOnly>
                <PlantEditorPage mode="edit" />
              </AdminOnly>
            }
          />
          <Route path="english" element={<EnglishPage />} />
          <Route path="english/learn" element={<EnglishLearnPage />} />
          <Route path="english/fresh" element={<EnglishFreshPage />} />
          <Route path="english/:chapter" element={<EnglishChapterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
