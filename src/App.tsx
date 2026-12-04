import React, { useState, useEffect } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { GitBranch, ExternalLink } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { CitizenPortal } from './components/CitizenPortal';
import { DispatchDashboard } from './components/DispatchDashboard';
import { GitHubReleaseModal, DEFAULT_GITHUB_REPO_URL } from './components/GitHubReleaseModal';
import { INITIAL_CLUSTERS, INITIAL_REPORTS } from './data/initialData';
import { CitizenReport, IncidentCluster } from './types';
import { findMatchingCluster, generateDispatchBrief, calculateClusterUrgency } from './utils/clustering';
import { SAMPLE_SEVERE_CRATER } from './utils/sampleImages';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

export default function App() {
  const [activeView, setActiveView] = useState<'citizen' | 'admin'>('admin');
  const [clusters, setClusters] = useState<IncidentCluster[]>(INITIAL_CLUSTERS);
  const [reports, setReports] = useState<CitizenReport[]>(INITIAL_REPORTS);
  const [quotaExceeded, setQuotaExceeded] = useState<boolean>(false);
  const [isReleaseModalOpen, setIsReleaseModalOpen] = useState<boolean>(false);
  const [githubRepoUrl, setGithubRepoUrl] = useState<string>(DEFAULT_GITHUB_REPO_URL);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  // Submit brand new citizen report
  const handleSubmitNewReport = (
    newReportData: Omit<CitizenReport, 'id' | 'timestamp' | 'relativeTime'>
  ) => {
    const reportId = `REP-${Math.floor(4200 + Math.random() * 800)}`;
    const newReport: CitizenReport = {
      ...newReportData,
      id: reportId,
      timestamp: new Date().toISOString(),
      relativeTime: 'Just now',
    };

    // Check if matching cluster already exists
    const matchingCluster = findMatchingCluster(newReport.location, newReport.category, clusters);

    if (matchingCluster) {
      newReport.clusterId = matchingCluster.id;
      const updatedReports = [newReport, ...reports];
      const allClusterReports = updatedReports.filter(
        r => matchingCluster.reportIds.includes(r.id) || r.id === newReport.id
      );

      const brief = generateDispatchBrief(
        matchingCluster.location,
        matchingCluster.category,
        allClusterReports
      );

      setClusters(prev =>
        prev.map(c =>
          c.id === matchingCluster.id
            ? {
                ...c,
                reportIds: [newReport.id, ...c.reportIds],
                urgencyScore: brief.urgencyScore,
                isSpike: brief.burstSpike,
                dispatchBrief: brief,
                updatedAt: new Date().toISOString(),
              }
            : c
        )
      );
      setReports(updatedReports);
    } else {
      // Create new cluster
      const newClusterId = `CLUSTER-${Math.floor(100 + Math.random() * 900)}`;
      newReport.clusterId = newClusterId;
      const updatedReports = [newReport, ...reports];

      const brief = generateDispatchBrief(newReport.location, newReport.category, [newReport]);

      const newCluster: IncidentCluster = {
        id: newClusterId,
        location: newReport.location,
        category: newReport.category,
        coordinates: newReport.coordinates,
        reportIds: [newReport.id],
        status: 'active',
        urgencyScore: brief.urgencyScore,
        isSpike: false,
        dispatchBrief: brief,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setClusters(prev => [newCluster, ...prev]);
      setReports(updatedReports);
    }
  };

  // Confirm / +1 existing cluster
  const handleConfirmExistingCluster = (
    clusterId: string,
    additionalNote: string,
    reporterName: string
  ) => {
    const cluster = clusters.find(c => c.id === clusterId);
    if (!cluster) return;

    const reportId = `REP-CONFIRM-${Math.floor(100 + Math.random() * 900)}`;
    const confirmReport: CitizenReport = {
      id: reportId,
      category: cluster.category,
      location: cluster.location,
      crossStreet: cluster.location,
      coordinates: cluster.coordinates,
      description: additionalNote || 'Corroborating citizen report (+1 confirmed active hazard).',
      imageUrl: SAMPLE_SEVERE_CRATER,
      imageType: 'severe_crater',
      timestamp: new Date().toISOString(),
      relativeTime: 'Just now',
      reporterName: reporterName || 'Area Resident (+1)',
      reporterVehicleImpact: 'Vehicular hazard corroborated',
      moderationStatus: 'verified',
      severityInitial: 8,
      clusterId: cluster.id,
    };

    const updatedReports = [confirmReport, ...reports];
    const clusterReports = updatedReports.filter(
      r => cluster.reportIds.includes(r.id) || r.id === reportId
    );

    const brief = generateDispatchBrief(cluster.location, cluster.category, clusterReports);

    setClusters(prev =>
      prev.map(c =>
        c.id === clusterId
          ? {
              ...c,
              reportIds: [reportId, ...c.reportIds],
              urgencyScore: brief.urgencyScore,
              isSpike: brief.burstSpike,
              dispatchBrief: brief,
              updatedAt: new Date().toISOString(),
            }
          : c
      )
    );
    setReports(updatedReports);
  };

  // Dispatch Crew to Cluster
  const handleDispatchCrew = (clusterId: string, crewName: string, priority: string) => {
    setClusters(prev =>
      prev.map(c =>
        c.id === clusterId
          ? {
              ...c,
              status: 'crew_dispatched',
              dispatchedCrew: `${crewName} (${priority})`,
              updatedAt: new Date().toISOString(),
            }
          : c
      )
    );
  };

  // Mark Cluster Resolved
  const handleResolveCluster = (clusterId: string) => {
    setClusters(prev =>
      prev.map(c =>
        c.id === clusterId
          ? {
              ...c,
              status: 'resolved',
              updatedAt: new Date().toISOString(),
            }
          : c
      )
    );
  };

  // Simulate an additional rapid citizen report to trigger spike formula
  const handleSimulateSpike = (clusterId: string) => {
    const cluster = clusters.find(c => c.id === clusterId);
    if (!cluster) return;

    const reportId = `REP-SPIKE-${Math.floor(100 + Math.random() * 900)}`;
    const spikeReport: CitizenReport = {
      id: reportId,
      category: cluster.category,
      location: cluster.location,
      crossStreet: cluster.location,
      coordinates: cluster.coordinates,
      description: `Rapid burst report: Another motorist hit defect on ${cluster.location}. Vehicle shuddered heavily, passenger tire rim dented.`,
      imageUrl: SAMPLE_SEVERE_CRATER,
      imageType: 'severe_crater',
      timestamp: new Date().toISOString(),
      relativeTime: 'Just now',
      reporterName: `Citizen Alert #${cluster.reportIds.length + 1}`,
      reporterVehicleImpact: 'Secondary rim strike reported',
      moderationStatus: 'verified',
      severityInitial: 9,
      clusterId: cluster.id,
    };

    const updatedReports = [spikeReport, ...reports];
    const clusterReports = updatedReports.filter(
      r => cluster.reportIds.includes(r.id) || r.id === reportId
    );

    const brief = generateDispatchBrief(cluster.location, cluster.category, clusterReports);

    setClusters(prev =>
      prev.map(c =>
        c.id === clusterId
          ? {
              ...c,
              reportIds: [reportId, ...c.reportIds],
              urgencyScore: brief.urgencyScore,
              isSpike: brief.burstSpike,
              dispatchBrief: brief,
              updatedAt: new Date().toISOString(),
            }
          : c
      )
    );
    setReports(updatedReports);
  };

  // Reset to initial pre-loaded state
  const handleResetData = () => {
    setClusters(INITIAL_CLUSTERS);
    setReports(INITIAL_REPORTS);
  };

  const criticalSpikeCount = clusters.filter(
    c => c.status !== 'resolved' && (c.isSpike || c.urgencyScore > 70)
  ).length;

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
      <div className="min-h-screen bg-[#FAFAFA] flex flex-col text-[#1B1212]">
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        {/* Navigation Header */}
        <Navbar
          activeView={activeView}
          onViewChange={setActiveView}
          activeClusterCount={clusters.filter(c => c.status !== 'resolved').length}
          criticalSpikeCount={criticalSpikeCount}
          onResetData={handleResetData}
        />

        {/* Main View Area */}
        <main className="flex-1">
          {activeView === 'citizen' ? (
            <CitizenPortal
              clusters={clusters}
              onSubmitNewReport={handleSubmitNewReport}
              onConfirmExistingCluster={handleConfirmExistingCluster}
              onNavigateToDashboard={() => setActiveView('admin')}
            />
          ) : (
            <DispatchDashboard
              clusters={clusters}
              reports={reports}
              onDispatchCrew={handleDispatchCrew}
              onResolveCluster={handleResolveCluster}
              onSimulateSpike={handleSimulateSpike}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-[#1B1212]/10 bg-white py-4 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-[#1B1212]/60 gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-[#1B1212]">CivicFix</span>
              <span>·</span>
              <span className="font-mono-tabular font-semibold text-[#1B1212]">v1.0.0</span>
              <span>·</span>
              <span>Municipal Works Emergency Dispatch & Cluster Synthesis</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-[11px]">
              <a
                href={githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans font-semibold text-[#1B1212] hover:text-[#A51C30] flex items-center gap-1 transition-colors"
              >
                <span>Kazuh1rosh1/CIVICFIX</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span>·</span>
              <button
                type="button"
                onClick={() => setIsReleaseModalOpen(true)}
                className="font-sans font-bold text-[#A51C30] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>GitHub Release & Deploy</span>
              </button>
            </div>
          </div>
        </footer>

        {/* GitHub Release & Deployment Helper Modal */}
        <GitHubReleaseModal
          isOpen={isReleaseModalOpen}
          onClose={() => setIsReleaseModalOpen(false)}
          repoUrl={githubRepoUrl}
          onUpdateRepoUrl={setGithubRepoUrl}
        />
      </div>
    </APIProvider>
  );
}
