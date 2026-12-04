import React, { useState } from 'react';
import { Map as GoogleMap, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { MapPin, Layers, Eye, Map as MapIcon } from 'lucide-react';
import { INITIAL_LOCATIONS } from '../data/initialData';
import { IncidentCluster } from '../types';
import { StreetViewPanel } from './StreetViewPanel';

interface InteractiveMapPickerProps {
  selectedLocation: string;
  onSelectLocation: (loc: string) => void;
  clusters: IncidentCluster[];
}

export const InteractiveMapPicker: React.FC<InteractiveMapPickerProps> = ({
  selectedLocation,
  onSelectLocation,
  clusters,
}) => {
  const [viewMode, setViewMode] = useState<'split' | 'streetview' | 'map'>('split');

  const activeLocationObj =
    INITIAL_LOCATIONS.find(l => l.name === selectedLocation) || INITIAL_LOCATIONS[0];

  return (
    <div className="border border-[#1B1212]/15 rounded-xl overflow-hidden bg-white shadow-xs space-y-0">
      {/* Top Bar with Intersection Pills & View Mode Toggle */}
      <div className="px-3.5 py-2.5 bg-[#FAFAFA] border-b border-[#1B1212]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold text-[#1B1212] flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-[#A51C30]" />
          Interactive Cross-Street Map & 360° Street View
        </span>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1 bg-white p-0.5 rounded-md border border-[#1B1212]/15">
          <button
            type="button"
            onClick={() => setViewMode('split')}
            className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors cursor-pointer ${
              viewMode === 'split'
                ? 'bg-[#1B1212] text-white'
                : 'text-[#1B1212]/70 hover:text-[#1B1212]'
            }`}
          >
            Split Map + Street View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('streetview')}
            className={`px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer ${
              viewMode === 'streetview'
                ? 'bg-[#A51C30] text-white'
                : 'text-[#1B1212]/70 hover:text-[#1B1212]'
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>Street View Only</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('map')}
            className={`px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer ${
              viewMode === 'map'
                ? 'bg-[#1B1212] text-white'
                : 'text-[#1B1212]/70 hover:text-[#1B1212]'
            }`}
          >
            <MapIcon className="w-3 h-3" />
            <span>2D Map Only</span>
          </button>
        </div>
      </div>

      {/* Quick Cross-Street Selector Buttons */}
      <div className="p-3 bg-white border-b border-[#1B1212]/10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
        {INITIAL_LOCATIONS.map(loc => {
          const isSelected = selectedLocation === loc.name;
          const cluster = clusters.find(
            c => c.status !== 'resolved' && c.location === loc.name
          );
          const hasReports = cluster && cluster.reportIds.length > 0;

          return (
            <button
              key={loc.name}
              type="button"
              onClick={() => onSelectLocation(loc.name)}
              className={`p-2 rounded-md text-left transition-all border flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'border-[#A51C30] bg-[#A51C30]/5 ring-1 ring-[#A51C30]'
                  : hasReports
                  ? 'border-[#F4BB44] bg-[#FFFBEB] hover:bg-[#FEF3C7]'
                  : 'border-[#1B1212]/10 bg-white hover:border-[#1B1212]/30'
              }`}
            >
              <div className="flex items-start justify-between gap-1 mb-1">
                <div className="flex items-center gap-1">
                  <MapPin
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isSelected
                        ? 'text-[#A51C30]'
                        : hasReports
                        ? 'text-[#B45309]'
                        : 'text-[#1B1212]/60'
                    }`}
                  />
                  <span className="text-xs font-bold text-[#1B1212] leading-tight truncate">
                    {loc.name}
                  </span>
                </div>
                {hasReports && (
                  <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-[#F4BB44] text-[#1B1212] shrink-0">
                    {cluster.reportIds.length}
                  </span>
                )}
              </div>
              <div className="text-[10px] text-[#1B1212]/60 truncate">{loc.zone}</div>
            </button>
          );
        })}
      </div>

      {/* Interactive Google Map + Live 360 Street View Split Panel */}
      <div
        className={`p-3 bg-[#FAFAFA] grid gap-3 ${
          viewMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {/* 2D Vector Map with AdvancedMarkers */}
        {(viewMode === 'split' || viewMode === 'map') && (
          <div className="border border-[#1B1212]/15 rounded-lg overflow-hidden bg-white shadow-2xs flex flex-col">
            <div className="px-3 py-2 bg-[#1B1212] text-white flex items-center justify-between text-xs">
              <span className="font-bold flex items-center gap-1.5">
                <MapIcon className="w-3.5 h-3.5 text-[#F4BB44]" />
                GIS Map: Click Any Pin to Inspect Intersection
              </span>
              <span className="text-[11px] text-white/75 font-mono-tabular">
                {activeLocationObj.zone}
              </span>
            </div>
            <div className="w-full h-64 min-h-[220px] relative">
              <GoogleMap
                mapId="DEMO_MAP_ID"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                center={{ lat: activeLocationObj.lat, lng: activeLocationObj.lng }}
                defaultZoom={14}
                gestureHandling="cooperative"
                disableDefaultUI={false}
                streetViewControl={true}
              >
                {INITIAL_LOCATIONS.map(loc => {
                  const isSelected = selectedLocation === loc.name;
                  const cluster = clusters.find(
                    c => c.status !== 'resolved' && c.location === loc.name
                  );
                  const hasReports = cluster && cluster.reportIds.length > 0;

                  return (
                    <AdvancedMarker
                      key={loc.name}
                      position={{ lat: loc.lat, lng: loc.lng }}
                      title={`${loc.name} (${loc.zone})`}
                      onClick={() => onSelectLocation(loc.name)}
                    >
                      <Pin
                        background={
                          isSelected ? '#A51C30' : hasReports ? '#F4BB44' : '#1B1212'
                        }
                        borderColor="#1B1212"
                        glyphColor={hasReports && !isSelected ? '#1B1212' : '#FFFFFF'}
                        scale={isSelected ? 1.25 : 1.0}
                      />
                    </AdvancedMarker>
                  );
                })}
              </GoogleMap>
            </div>
            <div className="px-3 py-1.5 bg-[#FAFAFA] border-t border-[#1B1212]/10 flex items-center justify-between text-[11px] text-[#1B1212]/70">
              <span>Selected: <strong className="text-[#1B1212]">{activeLocationObj.name}</strong></span>
              <span className="text-[#A51C30] font-semibold">Synchronized with Street View →</span>
            </div>
          </div>
        )}

        {/* Live 360° Google Street View Panorama */}
        {(viewMode === 'split' || viewMode === 'streetview') && (
          <StreetViewPanel
            lat={activeLocationObj.lat}
            lng={activeLocationObj.lng}
            locationName={activeLocationObj.name}
            heightClass="h-64"
          />
        )}
      </div>
    </div>
  );
};
