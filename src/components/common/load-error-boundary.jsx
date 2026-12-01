import { Component } from 'react';

import ProjectStatus from '../projects/project-status';

/**
 * LoadErrorBoundary 컴포넌트 - 페이지 코드를 받지 못했을 때(오프라인, 재배포 직후) 안내
 *
 * Example usage:
 * <LoadErrorBoundary><Outlet /></LoadErrorBoundary>
 */
export default class LoadErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <ProjectStatus message="화면을 불러오지 못했어요." onRetry={() => window.location.reload()} />
    );
  }
}
