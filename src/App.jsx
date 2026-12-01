import { Navigate, Route, Routes } from 'react-router-dom';

import PageLayout from './components/common/page-layout';
import AboutPage from './pages/about-page';
import HomePage from './pages/home-page';
import { ProjectDetailPage } from './pages/lazy-pages';

export default function App() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* 홈의 Projects 섹션으로 스크롤 */}
        <Route path="/projects" element={<HomePage />} />
        <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
