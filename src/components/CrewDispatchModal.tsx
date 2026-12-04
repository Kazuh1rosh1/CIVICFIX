import React, { useState } from 'react';
import { X, Truck, CheckCircle2, ShieldCheck, Clock, AlertTriangle } from 'lucide-react';
import { IncidentCluster } from '../types';

interface CrewDispatchModalProps {
  cluster: IncidentCluster | null;
  onClose: () => void;
  onConfirmDispatch: (clusterId: string, crewName: string, priority: string) => void;
}

export const CrewDispatchModal: React.FC<CrewDispatchModalProps> = ({
  cluster,
  onClose,
  onConfirmDispatch,
}) => {
  if (!cluster) return null;

  const [selectedCrew, setSelectedCrew] = useState<string>(
    cluster.dispatchBrief.crewRecommendations.crewType
  );
  const [priorityLevel, setPriorityLevel] = useState<string>(
    cluster.urgencyScore >= 70 ? 'Priority 1 (Emergency - 30 Min Response)' : 'Priority 2 (Standard - 2 Hr Response)'
  );
  const [dispatchNotes, setDispatchNotes] = useState<string>(
    cluster.dispatchBrief.crewRecommendations.immediateMitigation
  );

  const availableSquads = [
    {
      name: 'Road Maintenance Squad 4 (Asphalt Patching Unit)',
      truck: 'Truck #204 - 2.5T Hot-Mix & Pneumatic Tamper',
      status: 'On Standby (Depot 3)',
      eta: '18 mins',
    },
    {
      name: 'Road Maintenance Squad 8 (Emergency Attenuator & Plate)',
      truck: 'Truck #188 - Steel Trench Plate & Traffic Diverter',
      status: 'Available',
      eta: '25 mins',
    },
    {
      name: 'Bureau of Street Lighting Squad 12 (High-Reach Electrical)',
      truck: 'Bucket Truck #512 - 50ft Boom & LED Fixtures',
      status: 'Available',
      eta: '30 mins',
    },
    {
      name: 'Urban Forestry Emergency Squad 7 (Heavy Arborist)',
      truck: 'Rig #701 - Industrial Wood Chipper & Chainsaws',
      status: 'En Route',
      eta: '22 mins',
    },
    {
      name: 'Stormwater Utility Squad 9 (Hydro-Vacuum Jet)',
      truck: 'Vactor Unit #902 - Catch Basin Cleaner & Pump',
      status: 'Available',
      eta: '20 mins',
    },
  ];

  const handleDispatch = () => {
    onConfirmDispatch(cluster.id, selectedCrew, priorityLevel);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-xl max-w-xl w-full border border-[#1B1212]/20 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-[#1B1212] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Truck className="w-5 h-5 text-[#F4BB44]" />
            <div>
              <h3 className="text-base font-bold">Public Works Crew Dispatch</h3>
              <p className="text-xs text-neutral-300">
                Authorizing immediate field response to {cluster.location}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white p-1 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Incident Summary */}
          <div className="p-3 bg-[#FAFAFA] border border-[#1B1212]/10 rounded-lg text-xs space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#1B1212]">Incident Target:</span>
              <span className="font-semibold text-[#A51C30]">
                Urgency Score: {cluster.urgencyScore}/100
              </span>
            </div>
            <p className="text-[#1B1212]/80">{cluster.dispatchBrief.headline}</p>
            <p className="text-[#1B1212]/60 italic">{cluster.dispatchBrief.locationLandmarks}</p>
          </div>

          {/* Squad Selection */}
          <div>
            <label className="block text-xs font-bold uppercase text-[#1B1212] mb-1.5">
              Select Field Response Unit
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {availableSquads.map(squad => (
                <label
                  key={squad.name}
                  className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedCrew === squad.name
                      ? 'border-[#A51C30] bg-[#A51C30]/5 ring-1 ring-[#A51C30]'
                      : 'border-[#1B1212]/10 hover:border-[#1B1212]/30 bg-white'
                  }`}
                >
                  <input
                    type="radio"
                    name="crew"
                    checked={selectedCrew === squad.name}
                    onChange={() => setSelectedCrew(squad.name)}
                    className="mt-0.5 text-[#A51C30] focus:ring-[#A51C30]"
                  />
                  <div className="flex-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#1B1212]">{squad.name}</span>
                      <span className="text-[11px] font-mono-tabular text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                        ETA: {squad.eta}
                      </span>
                    </div>
                    <p className="text-[#1B1212]/70 mt-0.5">{squad.truck}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Priority Level */}
          <div>
            <label className="block text-xs font-bold uppercase text-[#1B1212] mb-1.5">
              Response Priority Code
            </label>
            <select
              value={priorityLevel}
              onChange={e => setPriorityLevel(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold bg-white border border-[#1B1212]/20 rounded-lg text-[#1B1212]"
            >
              <option value="Priority 1 (Emergency - 30 Min Response)">
                Priority 1 (Emergency - 30 Min Response / Life-Safety)
              </option>
              <option value="Priority 2 (Standard - 2 Hr Response)">
                Priority 2 (Standard - 2 Hr Response / High Traffic)
              </option>
              <option value="Priority 3 (Routine Maintenance - 24 Hr)">
                Priority 3 (Routine Maintenance - 24 Hr)
              </option>
            </select>
          </div>

          {/* Mitigation Instruction */}
          <div>
            <label className="block text-xs font-bold uppercase text-[#1B1212] mb-1.5">
              Radio Dispatch Mitigation Directives
            </label>
            <textarea
              rows={2}
              value={dispatchNotes}
              onChange={e => setDispatchNotes(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-white border border-[#1B1212]/20 rounded-lg text-[#1B1212]"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-[#FAFAFA] border-t border-[#1B1212]/10 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#1B1212] hover:bg-neutral-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDispatch}
            className="px-5 py-2 text-xs font-bold text-white bg-[#A51C30] hover:bg-[#8B1728] rounded-lg transition-colors flex items-center gap-2 shadow-xs"
          >
            <Truck className="w-4 h-4" />
            <span>Confirm & Dispatch Crew</span>
          </button>
        </div>
      </div>
    </div>
  );
};
