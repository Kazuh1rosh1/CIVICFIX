import React, { useState } from 'react';
import {
  AlertCircle,
  Truck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  Radio,
  Clock,
  MapPin,
  ShieldAlert,
  Search,
  Filter,
  Users,
  Wrench,
  Sparkles,
  ExternalLink,
  PlusCircle,
  Eye,
  Compass,
} from 'lucide-react';
import { CitizenReport, IncidentCluster, HazardCategory } from '../types';
import { CrewDispatchModal } from './CrewDispatchModal';
import { StreetViewPanel } from './StreetViewPanel';

interface DispatchDashboardProps {
  clusters: IncidentCluster[];
  reports: CitizenReport[];
  onDispatchCrew: (clusterId: string, crewName: string, priority: string) => void;
  onResolveCluster: (clusterId: string) => void;
  onSimulateSpike: (clusterId: string) => void;
}

export const DispatchDashboard: React.FC<DispatchDashboardProps> = ({
  clusters,
  reports,
  onDispatchCrew,
  onResolveCluster,
  onSimulateSpike,
}) => {
  // View mode toggle
  const [activeTab, setActiveTab] = useState<'grouped' | 'raw'>('grouped');

  // Expanded cluster trays
  const [expandedClusterIds, setExpandedClusterIds] = useState<Record<string, boolean>>({
    'CLUSTER-ELM-01': true, // Keep 5th Ave & Elm St open by default
  });

  // Expanded live Street View panoramas per cluster
  const [expandedStreetViewIds, setExpandedStreetViewIds] = useState<Record<string, boolean>>({
    'CLUSTER-ELM-01': true, // Show live Street View on primary cluster by default
  });

  // Modal State
  const [activeDispatchCluster, setActiveDispatchCluster] = useState<IncidentCluster | null>(null);

  // Raw Feed Filters
  const [feedFilterCategory, setFeedFilterCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selected photo preview modal
  const [zoomedPhoto, setZoomedPhoto] = useState<string | null>(null);

  // Toggle Cluster Tray
  const toggleClusterTray = (id: string) => {
    setExpandedClusterIds(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Toggle Live Street View
  const toggleStreetView = (id: string) => {
    setExpandedStreetViewIds(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Metrics computation
  const totalReportsCount = reports.length;
  const activeClustersCount = clusters.filter(c => c.status !== 'resolved').length;
  const criticalCount = clusters.filter(c => c.status !== 'resolved' && c.urgencyScore > 70).length;
  const resolvedCount = clusters.filter(c => c.status === 'resolved').length;

  // Filtered raw reports
  const filteredReports = reports.filter(r => {
    const matchesCategory =
      feedFilterCategory === 'All' || r.category === feedFilterCategory;
    const matchesSearch =
      r.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.reporterName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Page Title & Status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-[#1B1212]">
              City Dispatch & Operations Command
            </h1>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
              Live Feed Active
            </span>
          </div>
          <p className="mt-1 text-xs text-[#1B1212]/70">
            Automated cluster synthesis, dynamic urgency calculation, and municipal crew dispatch routing.
          </p>
        </div>

        {/* View Switcher: Grouped Clusters vs Raw Feed */}
        <div className="flex items-center gap-1 p-1 bg-white border border-[#1B1212]/15 rounded-lg shadow-2xs self-start">
          <button
            onClick={() => setActiveTab('grouped')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors ${
              activeTab === 'grouped'
                ? 'bg-[#1B1212] text-white shadow-xs'
                : 'text-[#1B1212]/70 hover:text-[#1B1212]'
            }`}
          >
            Grouped Clusters View (Recommended)
          </button>
          <button
            onClick={() => setActiveTab('raw')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors ${
              activeTab === 'raw'
                ? 'bg-[#1B1212] text-white shadow-xs'
                : 'text-[#1B1212]/70 hover:text-[#1B1212]'
            }`}
          >
            Raw Feed View ({reports.length})
          </button>
        </div>
      </div>

      {/* METRICS BAR (Tabular figures, clean card architecture) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-[#1B1212]/10 rounded-xl p-4 shadow-xs">
          <div className="text-xs font-semibold text-[#1B1212]/60 uppercase tracking-wide">
            Total Citizen Reports
          </div>
          <div className="mt-2 text-3xl font-extrabold text-[#1B1212] font-mono-tabular">
            {totalReportsCount}
          </div>
          <div className="mt-1 text-[11px] text-[#1B1212]/60">
            Across 5 municipal GIS sectors
          </div>
        </div>

        <div className="bg-white border border-[#1B1212]/10 rounded-xl p-4 shadow-xs">
          <div className="text-xs font-semibold text-[#1B1212]/60 uppercase tracking-wide">
            Active Hazard Clusters
          </div>
          <div className="mt-2 text-3xl font-extrabold text-[#1B1212] font-mono-tabular">
            {activeClustersCount}
          </div>
          <div className="mt-1 text-[11px] text-amber-700 font-semibold">
            Synthesized from duplicate reports
          </div>
        </div>

        <div className="bg-white border border-[#1B1212]/10 rounded-xl p-4 shadow-xs">
          <div className="text-xs font-semibold text-[#A51C30] uppercase tracking-wide flex items-center justify-between">
            <span>Critical Priority</span>
            <Flame className="w-3.5 h-3.5 text-[#A51C30]" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-[#A51C30] font-mono-tabular">
            {criticalCount}
          </div>
          <div className="mt-1 text-[11px] text-[#A51C30] font-semibold">
            Urgency Score &gt; 70
          </div>
        </div>

        <div className="bg-white border border-[#1B1212]/10 rounded-xl p-4 shadow-xs">
          <div className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">
            Resolved Today
          </div>
          <div className="mt-2 text-3xl font-extrabold text-emerald-800 font-mono-tabular">
            {resolvedCount}
          </div>
          <div className="mt-1 text-[11px] text-emerald-700">
            Field work completed
          </div>
        </div>
      </div>

      {/* VIEW A: GROUPED CLUSTERS VIEW */}
      {activeTab === 'grouped' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between text-xs text-[#1B1212]/70 px-1">
            <span className="font-semibold text-[#1B1212]">
              Showing {clusters.length} Incident Clusters (Ranked by Dynamic Urgency)
            </span>
            <span>Formula: BaseScore × (1 + log₂(N)) + BurstBonus</span>
          </div>

          <div className="space-y-4">
            {clusters.map(cluster => {
              const clusterReports = reports.filter(r => cluster.reportIds.includes(r.id));
              const isExpanded = !!expandedClusterIds[cluster.id];
              const isResolved = cluster.status === 'resolved';
              const isDispatched = cluster.status === 'crew_dispatched';

              // Urgency Badge Color
              let scoreColor = 'bg-[#1B1212] text-white';
              if (cluster.urgencyScore > 70) {
                scoreColor = 'bg-[#A51C30] text-white';
              } else if (cluster.urgencyScore >= 40) {
                scoreColor = 'bg-[#F4BB44] text-[#1B1212] font-black';
              }

              return (
                <div
                  key={cluster.id}
                  className={`bg-white border rounded-xl overflow-hidden shadow-xs transition-all ${
                    cluster.urgencyScore > 70
                      ? 'border-[#A51C30]/40 ring-1 ring-[#A51C30]/20'
                      : 'border-[#1B1212]/10'
                  }`}
                >
                  {/* Cluster Card Header Bar */}
                  <div className="p-5 sm:p-6 bg-white border-b border-[#1B1212]/10">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      {/* Left Header Info */}
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {/* Urgency Badge */}
                          <div
                            className={`px-3 py-1 rounded-md text-xs font-bold font-mono-tabular flex items-center gap-1.5 shadow-2xs ${scoreColor}`}
                          >
                            <span>URGENCY {cluster.urgencyScore}/100</span>
                          </div>

                          {/* Critical Spike Tag */}
                          {cluster.isSpike && (
                            <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-[#A51C30]/10 text-[#A51C30] border border-[#A51C30]/20 flex items-center gap-1">
                              <Flame className="w-3.5 h-3.5" />
                              <span>Critical Hazard Spike</span>
                            </span>
                          )}

                          {/* Status Tag */}
                          <span
                            className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                              isResolved
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : isDispatched
                                ? 'bg-blue-50 text-blue-800 border border-blue-200'
                                : 'bg-[#FAFAFA] text-[#1B1212]/80 border border-[#1B1212]/15'
                            }`}
                          >
                            {isResolved
                              ? '✓ Resolved'
                              : isDispatched
                              ? `Truck Dispatched: ${cluster.dispatchedCrew || 'Squad En Route'}`
                              : 'Open for Dispatch'}
                          </span>

                          <span className="text-xs text-[#1B1212]/50 font-mono-tabular">
                            ID: {cluster.id}
                          </span>
                        </div>

                        {/* Location Title */}
                        <div className="flex items-center gap-2 pt-1">
                          <MapPin className="w-4 h-4 text-[#A51C30] shrink-0" />
                          <h2 className="text-lg font-bold text-[#1B1212] tracking-tight">
                            {cluster.location}
                          </h2>
                          <span className="text-xs font-semibold text-[#1B1212]/60">
                            · {cluster.category}
                          </span>
                          <span className="text-xs font-bold text-[#1B1212] bg-[#FAFAFA] px-2 py-0.5 rounded border border-[#1B1212]/10">
                            {cluster.reportIds.length} citizen report{cluster.reportIds.length > 1 ? 's' : ''} aggregated
                          </span>
                        </div>
                      </div>

                      {/* Right Action Buttons */}
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {/* Toggle Live 360 Street View Button */}
                        <button
                          type="button"
                          onClick={() => toggleStreetView(cluster.id)}
                          className={`px-3 py-1.5 text-xs font-bold rounded-md border transition-colors flex items-center gap-1.5 cursor-pointer ${
                            expandedStreetViewIds[cluster.id]
                              ? 'bg-[#1B1212] text-white border-[#1B1212]'
                              : 'bg-white text-[#1B1212] border-[#1B1212]/25 hover:bg-[#FAFAFA]'
                          }`}
                        >
                          <Compass className="w-3.5 h-3.5 text-[#F4BB44]" />
                          <span>
                            {expandedStreetViewIds[cluster.id] ? 'Hide Street View' : '360° Street View'}
                          </span>
                        </button>

                        {/* Simulation button to test burst spike formula */}
                        {!isResolved && (
                          <button
                            type="button"
                            onClick={() => onSimulateSpike(cluster.id)}
                            title="Simulate an additional citizen report to trigger dynamic severity escalation"
                            className="px-3 py-1.5 text-xs font-semibold text-[#1B1212] bg-[#FAFAFA] hover:bg-[#F4BB44]/20 border border-[#1B1212]/20 rounded-md transition-colors flex items-center gap-1.5"
                          >
                            <PlusCircle className="w-3.5 h-3.5 text-[#B45309]" />
                            <span>Simulate Citizen Spike (+1)</span>
                          </button>
                        )}

                        {!isResolved && (
                          <button
                            type="button"
                            onClick={() => setActiveDispatchCluster(cluster)}
                            className="px-4 py-1.5 text-xs font-bold text-white bg-[#A51C30] hover:bg-[#8B1728] rounded-md transition-colors flex items-center gap-1.5 shadow-2xs"
                          >
                            <Truck className="w-3.5 h-3.5" />
                            <span>{isDispatched ? 'Update Crew' : 'Dispatch Crew'}</span>
                          </button>
                        )}

                        {!isResolved ? (
                          <button
                            type="button"
                            onClick={() => onResolveCluster(cluster.id)}
                            className="px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-md transition-colors"
                          >
                            Mark Resolved
                          </button>
                        ) : (
                          <span className="px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 rounded-md">
                            Archived
                          </span>
                        )}
                      </div>
                    </div>

                    {/* AI EXECUTIVE DISPATCH SUMMARY (The Municipal Dispatcher Brief) */}
                    <div className="mt-4 p-4 rounded-lg bg-[#FAFAFA] border border-[#1B1212]/10 space-y-3">
                      <div className="flex items-center justify-between border-b border-[#1B1212]/10 pb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#1B1212] flex items-center gap-1.5">
                          <Radio className="w-3.5 h-3.5 text-[#A51C30]" />
                          AI Municipal Dispatch Synthesis Brief
                        </span>
                        <span className="text-[11px] text-[#1B1212]/60 font-mono-tabular">
                          Generated {cluster.dispatchBrief.generatedAt}
                        </span>
                      </div>

                      {/* Brief Headline */}
                      <p className="text-sm font-bold text-[#1B1212] leading-snug">
                        {cluster.dispatchBrief.headline}
                      </p>

                      {/* Structured Dispatch Elements */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        {/* 1. Landmarks & Directional Context */}
                        <div className="p-2.5 rounded bg-white border border-[#1B1212]/10">
                          <span className="font-bold text-[#1B1212] block mb-0.5">
                            📍 Directional Context & Landmarks:
                          </span>
                          <span className="text-[#1B1212]/80 leading-relaxed">
                            {cluster.dispatchBrief.locationLandmarks}
                          </span>
                        </div>

                        {/* 2. Progression & Worsening Notes */}
                        <div className="p-2.5 rounded bg-white border border-[#1B1212]/10">
                          <span className="font-bold text-[#A51C30] block mb-0.5">
                            📈 Progression & Incident Escalation:
                          </span>
                          <span className="text-[#1B1212]/80 leading-relaxed">
                            {cluster.dispatchBrief.progressionNotes}
                          </span>
                        </div>
                      </div>

                      {/* Actionable Crew Recommendation */}
                      <div className="p-3 rounded bg-white border border-[#1B1212]/10 text-xs">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-[#1B1212] flex items-center gap-1.5">
                            <Wrench className="w-3.5 h-3.5 text-[#A51C30]" />
                            Recommended Crew & Equipment Package:
                          </span>
                          <span className="font-mono-tabular font-semibold text-[#1B1212]/70">
                            Est. Work: {cluster.dispatchBrief.crewRecommendations.estimatedHours} Hours
                          </span>
                        </div>
                        <div className="font-semibold text-[#1B1212]">
                          {cluster.dispatchBrief.crewRecommendations.crewType}
                        </div>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {cluster.dispatchBrief.crewRecommendations.equipment.map(eq => (
                            <span
                              key={eq}
                              className="px-2 py-0.5 rounded bg-[#FAFAFA] border border-[#1B1212]/10 text-[11px] text-[#1B1212]/80"
                            >
                              • {eq}
                            </span>
                          ))}
                        </div>
                        <div className="mt-2 text-[11px] text-[#A51C30] font-semibold bg-[#A51C30]/5 p-2 rounded border border-[#A51C30]/15">
                          ⚠️ Immediate Safety Mitigation: {cluster.dispatchBrief.crewRecommendations.immediateMitigation}
                        </div>
                      </div>
                    </div>

                    {/* EMBEDDED 360° LIVE GOOGLE STREET VIEW FOR DISPATCH VERIFICATION */}
                    {expandedStreetViewIds[cluster.id] && (
                      <div className="mt-4 animate-in fade-in duration-150">
                        <StreetViewPanel
                          lat={cluster.coordinates.lat}
                          lng={cluster.coordinates.lng}
                          locationName={cluster.location}
                          heightClass="h-72"
                        />
                      </div>
                    )}
                  </div>

                  {/* Expandable Tray Header / Toggle */}
                  <div className="px-5 py-2.5 bg-[#FAFAFA] border-t border-[#1B1212]/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => toggleClusterTray(cluster.id)}
                      className="text-xs font-bold text-[#1B1212] hover:text-[#A51C30] flex items-center gap-1.5 transition-colors"
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>
                        {isExpanded ? 'Hide' : 'View'} All {clusterReports.length} Individual Citizen Reports & Photos
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 ml-1" />
                      ) : (
                        <ChevronDown className="w-4 h-4 ml-1" />
                      )}
                    </button>
                    <span className="text-[11px] text-[#1B1212]/60 font-mono-tabular">
                      Cluster Updated: {new Date(cluster.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  {/* EXPANDABLE TRAY: All individual citizen reports and photos tied to cluster */}
                  {isExpanded && (
                    <div className="p-5 bg-neutral-50/70 border-t border-[#1B1212]/10 space-y-3 animate-in fade-in duration-150">
                      <div className="text-xs font-bold text-[#1B1212]/70 uppercase tracking-wide">
                        Citizen Evidence Feed ({clusterReports.length} reports)
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {clusterReports.map((report, idx) => (
                          <div
                            key={report.id}
                            className="bg-white border border-[#1B1212]/10 rounded-lg p-3.5 shadow-2xs space-y-2.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="font-bold text-xs text-[#1B1212]">
                                  {report.reporterName}
                                </span>
                                <span className="text-[11px] text-[#1B1212]/50 ml-2 font-mono-tabular">
                                  {report.relativeTime}
                                </span>
                              </div>
                              <span className="text-[10px] font-mono-tabular px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                                Verified Defect
                              </span>
                            </div>

                            {/* Photo thumbnail */}
                            <div className="relative aspect-16/9 rounded-md overflow-hidden bg-neutral-900 border border-[#1B1212]/10 group cursor-pointer"
                              onClick={() => setZoomedPhoto(report.imageUrl)}
                            >
                              <img
                                src={report.imageUrl}
                                alt="Report visual evidence"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold gap-1">
                                <Eye className="w-4 h-4" />
                                <span>Click to inspect</span>
                              </div>
                              <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-[10px] text-white font-mono-tabular">
                                Report #{idx + 1}
                              </span>
                            </div>

                            {/* Citizen Note */}
                            <p className="text-xs text-[#1B1212]/85 italic leading-relaxed">
                              "{report.description}"
                            </p>

                            {/* Vehicle Impact Warning */}
                            {report.reporterVehicleImpact && (
                              <div className="text-[11px] font-semibold text-[#A51C30] bg-[#A51C30]/5 px-2 py-1 rounded border border-[#A51C30]/15">
                                Impact: {report.reporterVehicleImpact}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW B: RAW FEED VIEW */}
      {activeTab === 'raw' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="bg-white border border-[#1B1212]/10 rounded-xl p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#1B1212]/40 absolute left-3 top-2.5 pointer-events-none" />
              <input
                type="text"
                placeholder="Search street, reporter, keyword..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-[#1B1212]/20 rounded-md text-[#1B1212] focus:outline-none focus:border-[#A51C30]"
              />
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
              {['All', 'Pothole', 'Broken Streetlight', 'Fallen Debris', 'Drainage/Flooding'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setFeedFilterCategory(cat)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                    feedFilterCategory === cat
                      ? 'bg-[#1B1212] text-white'
                      : 'bg-[#FAFAFA] text-[#1B1212]/70 hover:text-[#1B1212] border border-[#1B1212]/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Raw Feed List */}
          <div className="bg-white border border-[#1B1212]/10 rounded-xl overflow-hidden shadow-xs divide-y divide-[#1B1212]/10">
            {filteredReports.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#1B1212]/60">
                No reports match your search criteria.
              </div>
            ) : (
              filteredReports.map(report => (
                <div key={report.id} className="p-4 sm:p-5 flex flex-col sm:flex-row items-start gap-4 hover:bg-[#FAFAFA] transition-colors">
                  {/* Photo Thumbnail */}
                  <div
                    onClick={() => setZoomedPhoto(report.imageUrl)}
                    className="w-24 h-20 rounded-md overflow-hidden bg-neutral-900 shrink-0 cursor-pointer border border-[#1B1212]/10 hover:opacity-90 relative group"
                  >
                    <img
                      src={report.imageUrl}
                      alt={report.category}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-[10px] font-bold">
                      View
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tabular font-bold text-xs text-[#1B1212]">
                        {report.id}
                      </span>
                      <span className="text-xs font-bold text-[#A51C30]">
                        {report.category}
                      </span>
                      <span className="text-xs text-[#1B1212]/60">
                        at <span className="font-semibold text-[#1B1212]">{report.location}</span>
                      </span>
                      <span className="text-[11px] text-[#1B1212]/50 font-mono-tabular">
                        · {report.relativeTime}
                      </span>
                    </div>

                    <p className="text-xs text-[#1B1212]/80 leading-relaxed">
                      {report.description}
                    </p>

                    <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="text-[#1B1212]/60">
                        Reporter: <span className="font-semibold text-[#1B1212]">{report.reporterName}</span>
                      </span>
                      {report.reporterVehicleImpact && (
                        <span className="text-[#A51C30] font-semibold">
                          · {report.reporterVehicleImpact}
                        </span>
                      )}
                      {report.clusterId && (
                        <span className="text-blue-700 font-mono-tabular">
                          · Grouped into {report.clusterId}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Verification Status Badge */}
                  <div className="shrink-0">
                    <span
                      className={`px-2.5 py-1 rounded text-xs font-bold font-mono-tabular ${
                        report.moderationStatus === 'verified'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-rose-50 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {report.moderationStatus === 'verified' ? 'Verified Defect' : 'Flagged Spam'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* CREW DISPATCH MODAL */}
      <CrewDispatchModal
        cluster={activeDispatchCluster}
        onClose={() => setActiveDispatchCluster(null)}
        onConfirmDispatch={onDispatchCrew}
      />

      {/* PHOTO ZOOM MODAL */}
      {zoomedPhoto && (
        <div
          onClick={() => setZoomedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs cursor-pointer animate-in fade-in"
        >
          <div className="max-w-2xl w-full bg-white rounded-xl overflow-hidden shadow-2xl p-2" onClick={e => e.stopPropagation()}>
            <img
              src={zoomedPhoto}
              alt="Hazard Full View"
              className="w-full h-auto rounded-lg"
              referrerPolicy="no-referrer"
            />
            <div className="p-3 flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1B1212]">Hazard Inspection Snapshot</span>
              <button
                onClick={() => setZoomedPhoto(null)}
                className="px-3 py-1 font-bold text-[#1B1212] bg-neutral-100 hover:bg-neutral-200 rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
