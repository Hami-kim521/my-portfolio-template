import { useCallback, useEffect, useState } from 'react';

import { supabase } from '../lib/supabase';

const SELECT_COLUMNS =
  'id, title, description, tech_stack, detail_url, thumbnail_url, contribution, updated_at';

/** 목록 <-> 상세 이동 시 다시 요청하지 않도록 결과를 보관한다. */
let cache = null;
let pending = null;

function fetchProjects() {
  pending ??= supabase
    .from('projects')
    .select(SELECT_COLUMNS)
    .eq('is_published', true)
    .order('sort_order')
    .order('id')
    .then(({ data, error }) => {
      pending = null;
      if (error) throw error;
      cache = data;
      return data;
    });
  return pending;
}

/**
 * 게시된 프로젝트 목록을 조회하는 커스텀 훅
 *
 * @returns {{ projects: Array, isLoading: boolean, hasError: boolean, retry: function }}
 */
export default function useProjects() {
  const [projects, setProjects] = useState(cache);
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cache) return undefined;
    let isCancelled = false;
    fetchProjects()
      .then((data) => {
        if (!isCancelled) setProjects(data);
      })
      .catch(() => {
        if (!isCancelled) setHasError(true);
      });
    return () => {
      isCancelled = true;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setHasError(false);
    setAttempt((count) => count + 1);
  }, []);

  return {
    projects: projects ?? [],
    isLoading: !projects && !hasError,
    hasError,
    retry,
  };
}
