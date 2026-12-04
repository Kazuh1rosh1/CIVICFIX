import React from 'react';
import { ShieldAlert, AlertTriangle, Radio, RotateCcw } from 'lucide-react';

interface NavbarProps {
  activeView: 'citizen' | 'admin';
  onViewChange: (view: 'citizen' | 'admin') => void;
  activeClusterCount: number;
  criticalSpikeCount: number;
  onResetData: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onViewChange,
  activeClusterCount,
  criticalSpikeCount,
  onResetData,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FFFFFF] border-b border-[#1B1212]/10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Zone */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-md bg-[#A51C30] flex items-center justify-center text-white shadow-xs">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-[#1B1212] whitespace-nowrap">
              CivicFix
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs font-medium text-[#1B1212]/60 border-l border-[#1B1212]/20 pl-2">
              Public Works Dispatch & Synthesis
            </span>
          </div>
        </div>

        {/* View Switcher Controls */}
        <div className="flex items-center gap-1.5 p-1 bg-[#FAFAFA] border border-[#1B1212]/10 rounded-lg">
          <button
            onClick={() => onViewChange('citizen')}
            className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-all whitespace-nowrap ${
              activeView === 'citizen'
                ? 'bg-[#FFFFFF] text-[#1B1212] shadow-xs'
                : 'text-[#1B1212]/70 hover:text-[#1B1212]'
            }`}
          >
            Report a Hazard
          </button>
          <button
            onClick={() => onViewChange('admin')}
            className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-all flex items-center gap-2 whitespace-nowrap ${
              activeView === 'admin'
                ? 'bg-[#1B1212] text-white shadow-xs'
                : 'text-[#1B1212]/70 hover:text-[#1B1212]'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>City Dispatch Dashboard</span>
            {criticalSpikeCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#A51C30] text-white">
                {criticalSpikeCount}
              </span>
            )}
          </button>
        </div>

        {/* Actions Zone */}
        <div className="flex items-center gap-3 shrink-0">
          {criticalSpikeCount > 0 && (
            <div className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-[#A51C30] bg-[#A51C30]/10 px-2.5 py-1 rounded-md border border-[#A51C30]/20">
              <AlertTriangle className="w-3.5 h-3.5 text-[#A51C30]" />
              <span>{criticalSpikeCount} Critical Spike Active</span>
            </div>
          )}

          <button
            onClick={onResetData}
            title="Reset to default initial data"
            className="p-2 text-[#1B1212]/60 hover:text-[#1B1212] hover:bg-[#FAFAFA] rounded-md transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
