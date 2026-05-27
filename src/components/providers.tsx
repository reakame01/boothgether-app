'use client';

import type { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';

interface AppProvidersProps {
  readonly children: ReactNode;
}

export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <>
      {children}
      <Toaster position="top-right" />
    </>
  );
};
