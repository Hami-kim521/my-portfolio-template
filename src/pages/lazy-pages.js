import { lazy } from 'react';

export const loadProjectDetailPage = () => import('./project-detail-page');

/** 필요할 때만 코드를 받아 첫 화면 로딩을 가볍게 한다. */
export const ProjectDetailPage = lazy(loadProjectDetailPage);
