// src/contexts/GoogleMapsProvider2.tsx
import React, { createContext, useContext, type ReactNode } from 'react';
import { APIProvider, useApiIsLoaded } from '@vis.gl/react-google-maps';

interface Props {
  children: ReactNode;
}

const GoogleMapsContext = createContext<{ isLoaded: boolean } | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useGoogleMaps2 = () => {
  const ctx = useContext(GoogleMapsContext);
  if (!ctx) throw new Error('useGoogleMaps2 must be used within GoogleMapsProvider2');
  return ctx;
};

const GoogleMapsStatusProvider = ({ children }: Props) => {
  // Reflect the real Google Maps JavaScript API state. Do not mark the API as
  // loaded on mount: Places and map components depend on the script being ready.
  const isLoaded = useApiIsLoaded();

  return (
    <GoogleMapsContext.Provider value={{ isLoaded }}>
      {children}
    </GoogleMapsContext.Provider>
  );
};

export const GoogleMapsProvider2 = ({ children }: Props) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_KEY?.trim();

  if (!apiKey) {
    console.error(
      '[GoogleMaps] VITE_GOOGLE_MAPS_KEY is missing. Configure it in the frontend deployment environment.'
    );
    return (
      <GoogleMapsContext.Provider value={{ isLoaded: false }}>
        {children}
      </GoogleMapsContext.Provider>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['places']}
      region="IN"
      language="en"
    >
      <GoogleMapsStatusProvider>{children}</GoogleMapsStatusProvider>
    </APIProvider>
  );
};
