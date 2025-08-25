'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

export interface UrlParams {
  page?: string;
  types?: string;
  limit?: string;
}

export function useUrlParams() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getParams = useCallback((): UrlParams => {
    const params: UrlParams = {};
    
    searchParams.forEach((value, key) => {
      params[key as keyof UrlParams] = value;
    });

    return params;
  }, [searchParams]);

  const getParam = useCallback((key: keyof UrlParams): string | null => {
    return searchParams.get(key) || null;
  }, [searchParams]);

  const setParam = useCallback((key: keyof UrlParams, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value === null || value === '' || value === undefined) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    if (key === 'types' && value !== null && value !== '') {
      params.set('page', '1');
    }

    router.push(`${pathname}?${params.toString()}`);
  }, [searchParams, pathname, router]);

  const setParams = useCallback((newParams: Partial<UrlParams>) => {
    const params = new URLSearchParams(searchParams.toString());
    
    Object.entries(newParams).forEach(([key, value]) => {
      if (value === null || value === '' || value === undefined) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    router.push(`${pathname}?${params.toString()}`);
  }, [searchParams, pathname, router]);

  const clearParams = useCallback(() => {
    router.push(pathname);
  }, [pathname, router]);

  const clearParam = useCallback((key: keyof UrlParams) => {
    setParam(key, null);
  }, [setParam]);

  return {
    getParams,
    getParam,
    setParam,
    setParams,
    clearParam,
    clearParams,
  };
}
