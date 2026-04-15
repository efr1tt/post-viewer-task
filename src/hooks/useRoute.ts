import { useCallback, useEffect, useState } from 'react';
import { parseRoute } from '../routing/route';
import type { Route } from '../routing/route';

interface UseRouteResult {
  route: Route;
  navigate: (url: string, replace?: boolean) => void;
}

export const useRoute = (): UseRouteResult => {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location));

  useEffect(() => {
    const onPopState = (): void => {
      setRoute(parseRoute(window.location));
    };

    window.addEventListener('popstate', onPopState);

    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  const navigate = useCallback((url: string, replace = false): void => {
    if (replace) {
      window.history.replaceState(null, '', url);
    } else {
      window.history.pushState(null, '', url);
    }

    setRoute(parseRoute(window.location));
  }, []);

  return {
    route,
    navigate,
  };
};
