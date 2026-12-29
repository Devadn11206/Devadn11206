import React, { useEffect, useState } from 'react';

const OWNER_KEY = 'dev_owner_exclude';
const SESSION_KEY = 'dev_visit_counted';
const NAMESPACE = 'devadn11206-portfolio';
const KEY_NAME = 'visits';

export const VisitorCounter: React.FC = () => {
  const [count, setCount] = useState<number | null>(null);
  const [isOwner, setIsOwner] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    if (params.get('owner') === 'true' || params.get('me') === '1') {
      window.localStorage.setItem(OWNER_KEY, '1');
      params.delete('owner');
      params.delete('me');
      const nextSearch = params.toString();
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    } else if (params.get('owner') === 'false') {
      window.localStorage.removeItem(OWNER_KEY);
      params.delete('owner');
      const nextSearch = params.toString();
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }

    const ownerFlag = window.localStorage.getItem(OWNER_KEY) === '1';
    setIsOwner(ownerFlag);

    const isLocal =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';
    const alreadyCounted = window.sessionStorage.getItem(SESSION_KEY) === '1';

    const shouldIncrement = !ownerFlag && !alreadyCounted && !isLocal;
    const endpoint = shouldIncrement
      ? `https://abacus.jasoncameron.dev/hit/${NAMESPACE}/${KEY_NAME}`
      : `https://abacus.jasoncameron.dev/get/${NAMESPACE}/${KEY_NAME}`;

    let cancelled = false;
    fetch(endpoint)
      .then(async (res) => {
        if (res.status === 404) return { value: 0 };
        if (!res.ok) throw new Error('Counter unavailable');
        return res.json() as Promise<{ value?: number }>;
      })
      .then((data) => {
        if (cancelled) return;
        if (typeof data.value === 'number') {
          setCount(data.value);
          if (shouldIncrement) {
            window.sessionStorage.setItem(SESSION_KEY, '1');
          }
        }
      })
      .catch(() => {
        if (!cancelled) setCount(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (count === null) return null;

  return (
    <span
      className="footer-visitor-pill"
      title={
        isOwner
          ? 'Owner mode active: your visits are excluded from this counter.'
          : 'Live portfolio visitor counter'
      }
    >
      <span className="footer-visitor-dot" />
      <span>VISITORS · {String(count).padStart(4, '0')}</span>
      {isOwner && <span className="footer-owner-tag">OWNER</span>}
    </span>
  );
};
