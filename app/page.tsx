'use client';

import { useState } from 'react';
import Calculator from '@/components/Calculator';

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-8 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800">
      <Calculator />
    </main>
  );
}

