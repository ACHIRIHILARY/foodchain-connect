// You must provide a Google Maps API key for this component to work.
// Add `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="YOUR_API_KEY"` to your .env.local file.
// Make sure to enable the "Maps JavaScript API" in your Google Cloud console.

'use client';

import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';

export default function DonationMap() {
  const position = { lat: 53.54, lng: 10 };
  
  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-muted">
        <p className="text-center text-muted-foreground p-4">
          Google Maps API key is missing. Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your environment.
        </p>
      </div>
    )
  }

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
      <Map
        defaultCenter={position}
        defaultZoom={10}
        mapId="a7624c893b8605c6"
      >
        {/* Example marker */}
        <AdvancedMarker position={{ lat: 53.55, lng: 10.0 }}>
          <div className="w-6 h-6 bg-accent rounded-full border-2 border-white shadow-md" />
        </AdvancedMarker>
        <AdvancedMarker position={{ lat: 53.54, lng: 9.98 }}>
          <div className="w-6 h-6 bg-accent rounded-full border-2 border-white shadow-md" />
        </AdvancedMarker>
      </Map>
    </APIProvider>
  );
}
