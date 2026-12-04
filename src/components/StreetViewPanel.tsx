import React, { useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { Compass, RotateCw, Eye, MapPin, AlertCircle } from 'lucide-react';

interface StreetViewPanelProps {
  lat: number;
  lng: number;
  locationName: string;
  heightClass?: string;
  initialHeading?: number;
  initialPitch?: number;
}

export const StreetViewPanel: React.FC<StreetViewPanelProps> = ({
  lat,
  lng,
  locationName,
  heightClass = 'h-64',
  initialHeading = 35,
  initialPitch = -5,
}) => {
  const streetViewLib = useMapsLibrary('streetView');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const panoramaRef = useRef<InstanceType<NonNullable<typeof streetViewLib>['StreetViewPanorama']> | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<any> } | null>(null);
  const lastFetchedKeyRef = useRef<string>('');

  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [panoAddress, setPanoAddress] = useState<string>(locationName);
  const [heading, setHeading] = useState<number>(initialHeading);

  useEffect(() => {
    if (!streetViewLib || !containerRef.current) return;

    const requestKey = `${lat.toFixed(5)},${lng.toFixed(5)}`;

    // Initialize StreetViewPanorama instance once per container mount
    if (!panoramaRef.current) {
      panoramaRef.current = new streetViewLib.StreetViewPanorama(containerRef.current, {
        position: { lat, lng },
        pov: { heading: initialHeading, pitch: initialPitch },
        zoom: 1,
        addressControl: true,
        linksControl: true,
        panControl: true,
        zoomControl: true,
        fullscreenControl: true,
        enableCloseButton: false,
        motionTracking: false,
        motionTrackingControl: false,
      });

      panoramaRef.current.addListener('pov_changed', () => {
        if (panoramaRef.current) {
          const currentPov = panoramaRef.current.getPov();
          setHeading(Math.round(currentPov.heading || 0));
        }
      });
    }

    if (lastFetchedKeyRef.current === requestKey) {
      return;
    }

    let cancelled = false;
    setStatus('loading');

    const svService = new streetViewLib.StreetViewService();

    let lookupPromise: Promise<any>;
    if (inFlightRef.current && inFlightRef.current.key === requestKey) {
      lookupPromise = inFlightRef.current.promise;
    } else {
      lookupPromise = svService.getPanorama({
        location: { lat, lng },
        radius: 100,
        preference: streetViewLib.StreetViewPreference.NEAREST,
        source: streetViewLib.StreetViewSource.OUTDOOR,
      });
      inFlightRef.current = { key: requestKey, promise: lookupPromise };
    }

    lookupPromise
      .then(({ data }) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (data.location && data.location.pano && panoramaRef.current) {
          panoramaRef.current.setPano(data.location.pano);
          panoramaRef.current.setPov({ heading: initialHeading, pitch: initialPitch });
          panoramaRef.current.setVisible(true);
          setPanoAddress(data.location.description || locationName);
          setStatus('ready');
        } else {
          setStatus('unavailable');
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        const msg = String(err);
        if (
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setStatus('unavailable');
      });

    return () => {
      cancelled = true;
    };
  }, [streetViewLib, lat, lng, initialHeading, initialPitch, locationName]);

  const handleRotateCamera = () => {
    if (!panoramaRef.current) return;
    const currentPov = panoramaRef.current.getPov();
    const nextHeading = ((currentPov.heading || 0) + 90) % 360;
    panoramaRef.current.setPov({
      heading: nextHeading,
      pitch: currentPov.pitch,
    });
  };

  return (
    <div className="border border-[#1B1212]/15 rounded-lg overflow-hidden bg-white shadow-2xs flex flex-col">
      {/* Top Status & Controls Header */}
      <div className="px-3 py-2 bg-[#1B1212] text-white flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 truncate">
          <Eye className="w-3.5 h-3.5 text-[#F4BB44] shrink-0" />
          <span className="font-bold tracking-tight truncate">
            360° Live Street View: {panoAddress || locationName}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-mono-tabular text-white/75 hidden sm:inline">
            HDG {heading}°
          </span>
          <button
            type="button"
            onClick={handleRotateCamera}
            title="Rotate Street View Camera 90°"
            className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RotateCw className="w-3 h-3" />
            <span>Rotate 90°</span>
          </button>
        </div>
      </div>

      {/* Street View Panorama Container (explicit height required per CF2) */}
      <div className={`relative w-full ${heightClass} min-h-[220px] bg-neutral-900`}>
        <div ref={containerRef} className="w-full h-full" />

        {status === 'loading' && (
          <div className="absolute inset-0 bg-neutral-900/80 flex flex-col items-center justify-center text-white text-xs gap-2 z-10">
            <Compass className="w-6 h-6 text-[#F4BB44] animate-spin" />
            <span className="font-semibold">Loading 360° Street View Imagery...</span>
          </div>
        )}

        {status === 'unavailable' && (
          <div className="absolute inset-0 bg-neutral-900/95 flex flex-col items-center justify-center text-white p-4 text-center z-10">
            <AlertCircle className="w-6 h-6 text-[#F4BB44] mb-1.5" />
            <p className="text-xs font-bold">Street View Panorama Unavailable at Exact Pin</p>
            <p className="text-[11px] text-white/70 mt-0.5 max-w-xs">
              Coordinates ({lat.toFixed(4)}, {lng.toFixed(4)}) do not have outdoor panorama coverage or quota was reached.
            </p>
          </div>
        )}
      </div>

      {/* Footer Coordinate Bar */}
      <div className="px-3 py-1.5 bg-[#FAFAFA] border-t border-[#1B1212]/10 flex items-center justify-between text-[11px] text-[#1B1212]/70">
        <span className="flex items-center gap-1 font-medium">
          <MapPin className="w-3 h-3 text-[#A51C30]" />
          <span>Drag inside panorama to inspect road surface & curb landmarks</span>
        </span>
        <span className="font-mono-tabular">
          {lat.toFixed(4)}, {lng.toFixed(4)}
        </span>
      </div>
    </div>
  );
};
