import { Navigate, Route, Routes } from 'react-router-dom';

import PageLayout from './components/common/page-layout';
import HomePage from './pages/home-page';
import { ProjectDetailPage } from './pages/lazy-pages';

export default function App() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route path="/" element={<HomePage />} />
        {/* 홈의 About Me 섹션으로 스크롤 */}
        <Route path="/about" element={<HomePage />} />
        {/* 홈의 Skills 섹션으로 스크롤 */}
        <Route path="/skills" element={<HomePage />} />
        {/* 홈의 Projects 섹션으로 스크롤 */}
        <Route path="/projects" element={<HomePage />} />
        {/* 홈의 Contact 섹션으로 스크롤 */}
        <Route path="/contact" element={<HomePage />} />
        <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
