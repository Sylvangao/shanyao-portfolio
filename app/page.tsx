'use client';

import { useEffect } from 'react';

const workPath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/work/`;

export default function Home() {
  useEffect(() => {
    const { search, hash } = window.location;
    window.location.replace(`${workPath}${search}${hash}`);
  }, []);

  return (
    <main>
      <a href={workPath}>Shanyao — Work</a>
    </main>
  );
}
