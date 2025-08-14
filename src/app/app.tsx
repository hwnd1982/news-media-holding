import React from 'react';
import { RouterProvider } from './providers/router';
import { GlobalStyles } from './styles/global';

export const App: React.FC = () => (
  <>
    <RouterProvider>
      <GlobalStyles/>
    </RouterProvider>
  </>
);
