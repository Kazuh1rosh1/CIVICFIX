import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  UploadCloud,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronDown,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Flame,
  FileCheck2,
} from 'lucide-react';
import { HazardCategory, IncidentCluster, CitizenReport } from '../types';
import { SAMPLE_PRESETS, SamplePreset, SAMPLE_REAL_POTHOLE, SAMPLE_SPAM_SELFIE } from '../utils/sampleImages';
import { verifyReportContent, VerificationResult } from '../utils/aiVerification';
import { findMatchingCluster } from '../utils/clustering';
import { InteractiveMapPicker } from './InteractiveMapPicker';
import { INITIAL_LOCATIONS } from '../data/initialData';

interface CitizenPortalProps {
  clusters: IncidentCluster[];
  onSubmitNewReport: (report: Omit<CitizenReport, 'id' | 'timestamp' | 'relativeTime'>) => void;
  onConfirmExistingCluster: (clusterId: string, additionalNote: string, reporterName: string) => void;
  onNavigateToDashboard: () => void;
}

export const CitizenPortal: React.FC<CitizenPortalProps> = ({
  clusters,
  onSubmitNewReport,
  onConfirmExistingCluster,
  onNavigateToDashboard,
}) => {
  // Form State
  const [category, setCategory] = useState<HazardCategory>('Pothole');
  const [location, setLocation] = useState<string>('5th Ave & Elm St');
  const [description, setDescription] = useState<string>('');
  const [reporterName, setReporterName] = useState<string>('Citizen Contributor');
  const [vehicleImpact, setVehicleImpact] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string>(SAMPLE_REAL_POTHOLE);
  const [imageType, setImageType] = useState<string>('pothole');

  // Interception & Moderation State
  const [activeDuplicateCluster, setActiveDuplicateCluster] = useState<IncidentCluster | undefined>(undefined);
  const [bypassedInterception, setBypassedInterception] = useState<boolean>(false);
  const [moderationRejection, setModerationRejection] = useState<VerificationResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<{
    mode: 'new' | 'plus_one';
    ticketId: string;
    clusterLocation: string;
    score: number;
  } | null>(null);

  // Check for duplicate cluster at selected location & category
  useEffect(() => {
    const match = findMatchingCluster(location, category, clusters);
    setActiveDuplicateCluster(match);
    setBypassedInterception(false);
  }, [location, category, clusters]);

  // Load a demo preset
  const handleLoadPreset = (preset: SamplePreset) => {
    setImageUrl(preset.url);
    setImageType(preset.imageType);
    setCategory(preset.category);
    setDescription(preset.defaultDescription);
    setSubmissionSuccess(null);

    // If it's the spam selfie, run real-time moderation detection feedback
    if (preset.isSpam) {
      const result = verifyReportContent(preset.category, preset.defaultDescription, preset.imageType, preset.url);
      setModerationRejection(result);
    } else {
      setModerationRejection(null);
    }
  };

  // Handle local file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
      if (typeof event.target?.result === 'string') {
        setImageUrl(event.target.result);
        setImageType('custom');
        setModerationRejection(null);
        setSubmissionSuccess(null);
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setModerationRejection(null);

    // Run Multimodal AI verification
    setTimeout(() => {
      const verification = verifyReportContent(category, description, imageType, imageUrl);
      setIsAnalyzing(false);

      if (!verification.isValid) {
        setModerationRejection(verification);
        return;
      }

      // Valid defect
      const coordinates =
        INITIAL_LOCATIONS.find(l => l.name === location) || { lat: 37.7749, lng: -122.4194 };

      onSubmitNewReport({
        category,
        location,
        crossStreet: location,
        coordinates: { lat: coordinates.lat, lng: coordinates.lng },
        description: description || `Reported ${category} hazard requiring city inspection.`,
        imageUrl,
        imageType: imageType as any,
        reporterName: reporterName || 'Anonymous Citizen',
        reporterVehicleImpact: vehicleImpact || undefined,
        moderationStatus: 'verified',
        severityInitial: verification.suggestedSeverity,
      });

      setSubmissionSuccess({
        mode: 'new',
        ticketId: `CF-${Math.floor(1000 + Math.random() * 9000)}`,
        clusterLocation: location,
        score: verification.suggestedSeverity * 10,
      });
    }, 450);
  };

  // Handle "+1 / Confirm This Issue"
  const handleConfirmPlusOne = () => {
    if (!activeDuplicateCluster) return;

    onConfirmExistingCluster(
      activeDuplicateCluster.id,
      description ? description : 'Citizen confirmed hazard active and worsening.',
      reporterName || 'Neighbor Contributor'
    );

    setSubmissionSuccess({
      mode: 'plus_one',
      ticketId: `CF-CONFIRM-${Math.floor(100 + Math.random() * 900)}`,
      clusterLocation: activeDuplicateCluster.location,
      score: activeDuplicateCluster.urgencyScore,
    });
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Page Title & Context */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-[#1B1212]">
          Report a Road or Infrastructure Hazard
        </h1>
        <p className="mt-1 text-sm text-[#1B1212]/70">
          City of San Francisco Public Works direct citizen intake with automated cluster duplicate synthesis.
        </p>
      </div>

      {/* Success Notification Banner */}
      {submissionSuccess && (
        <div className="mb-6 p-4 rounded-lg bg-white border border-emerald-300 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-[#1B1212]">
                {submissionSuccess.mode === 'plus_one'
                  ? 'Hazard Corroborated! Priority Escalated'
                  : 'Report Logged & Synthesized'}
              </h4>
              <p className="text-xs text-[#1B1212]/70 mt-0.5">
                Ticket Reference <span className="font-mono-tabular font-bold text-[#1B1212]">{submissionSuccess.ticketId}</span> for{' '}
                <span className="font-semibold text-[#1B1212]">{submissionSuccess.clusterLocation}</span>. Grouped into municipal dispatch cluster.
              </p>
            </div>
          </div>
          <button
            onClick={onNavigateToDashboard}
            className="px-4 py-2 text-xs font-bold text-white bg-[#1B1212] hover:bg-[#1B1212]/90 rounded-md transition-colors flex items-center gap-1.5 shrink-0"
          >
            <span>View in City Dispatch</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* LIVE DUPLICATE INTERCEPTION BANNER */}
      {activeDuplicateCluster && !bypassedInterception && !submissionSuccess && (
        <div className="mb-6 p-4 rounded-lg bg-[#F4BB44] text-[#1B1212] border border-[#F4BB44]/80 shadow-xs animate-in fade-in duration-200">
          <div className="flex items-start gap-3">
            <div className="p-1.5 bg-[#1B1212] text-[#F4BB44] rounded-md shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider bg-[#1B1212]/10 px-2 py-0.5 rounded">
                  Live Duplicate Interception
                </span>
                <span className="text-xs font-semibold text-[#1B1212]/80">
                  {activeDuplicateCluster.reportIds.length} open report{activeDuplicateCluster.reportIds.length > 1 ? 's' : ''} at this exact site
                </span>
              </div>
              <h3 className="text-sm font-bold mt-1 text-[#1B1212]">
                ⚠️ {activeDuplicateCluster.reportIds.length} similar reports logged at this location: {activeDuplicateCluster.dispatchBrief.headline}
              </h3>
              <p className="mt-1 text-xs text-[#1B1212]/90 leading-relaxed">
                {activeDuplicateCluster.dispatchBrief.progressionNotes}
              </p>

              {/* Two Interception Action Buttons */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleConfirmPlusOne}
                  className="px-4 py-2 text-xs font-bold text-white bg-[#1B1212] hover:bg-[#1B1212]/85 rounded-md transition-colors flex items-center gap-1.5 shadow-xs"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>Confirm / +1 This Issue</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBypassedInterception(true)}
                  className="px-3.5 py-2 text-xs font-semibold text-[#1B1212] bg-white/70 hover:bg-white rounded-md border border-[#1B1212]/20 transition-colors"
                >
                  Report as Different Issue
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Form Container */}
      <div className="bg-white border border-[#1B1212]/10 rounded-xl p-5 sm:p-7 shadow-xs">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category Dropdown */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[#1B1212] mb-1.5">
              Hazard Category <span className="text-[#A51C30]">*</span>
            </label>
            <div className="relative">
              <select
                value={category}
                onChange={e => setCategory(e.target.value as HazardCategory)}
                className="w-full px-3.5 py-2.5 text-sm font-medium bg-white border border-[#1B1212]/20 rounded-lg text-[#1B1212] appearance-none focus:outline-none focus:border-[#A51C30] focus:ring-1 focus:ring-[#A51C30]"
              >
                <option value="Pothole">Pothole / Road Surface Cavity</option>
                <option value="Broken Streetlight">Broken Streetlight / Dark Luminaire</option>
                <option value="Fallen Debris">Fallen Debris / Storm Tree Limb</option>
                <option value="Drainage/Flooding">Drainage / Street Flooding / Backed Up Grate</option>
              </select>
              <ChevronDown className="absolute right-3.5 top-3.5 w-4 h-4 text-[#1B1212]/50 pointer-events-none" />
            </div>
          </div>

          {/* Location Selector (Dropdown + Interactive Coordinate Grid) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold uppercase tracking-wide text-[#1B1212]">
                Location & Cross-Streets <span className="text-[#A51C30]">*</span>
              </label>
              <span className="text-xs text-[#1B1212]/60">City GIS Grid</span>
            </div>

            <div className="relative">
              <select
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-medium bg-white border border-[#1B1212]/20 rounded-lg text-[#1B1212] appearance-none focus:outline-none focus:border-[#A51C30] focus:ring-1 focus:ring-[#A51C30]"
              >
                {INITIAL_LOCATIONS.map(loc => (
                  <option key={loc.name} value={loc.name}>
                    {loc.name} ({loc.zone})
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3.5 top-3.5 w-4 h-4 text-[#1B1212]/50 pointer-events-none" />
            </div>

            {/* Interactive Grid Map Selector */}
            <div className="mt-2">
              <InteractiveMapPicker
                selectedLocation={location}
                onSelectLocation={loc => setLocation(loc)}
                clusters={clusters}
              />
            </div>
          </div>

          {/* Description Textarea */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold uppercase tracking-wide text-[#1B1212]">
                Incident Details & Observations
              </label>
              <span className="text-xs text-[#1B1212]/60">Mention depth, lane, or vehicle impacts</span>
            </div>
            <textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="e.g., Deep crater in northbound lane approaching Elm. Water pooled inside, blew out tire rim at 25mph."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#1B1212]/20 rounded-lg text-[#1B1212] focus:outline-none focus:border-[#A51C30] focus:ring-1 focus:ring-[#A51C30]"
            />

            {/* Quick helper tags */}
            <div className="mt-2 flex flex-wrap gap-1.5 text-xs text-[#1B1212]/70">
              <span className="font-semibold text-[11px] self-center mr-1">Quick Add:</span>
              {[
                'Blew passenger tire',
                'Rim dented / cracked',
                'Deep puddle hiding hole',
                'Traffic swerving into lane',
                'Total darkness at night',
              ].map(tag => (
                <button
                  key={tag}
                  type="button"
                  onClick={() =>
                    setDescription(prev => (prev ? `${prev}. ${tag}` : tag))
                  }
                  className="px-2 py-0.5 rounded text-[11px] bg-[#FAFAFA] border border-[#1B1212]/10 hover:border-[#1B1212]/30 hover:bg-[#FFFFFF] transition-colors"
                >
                  + {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Reporter & Vehicle Impact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-[#1B1212] mb-1.5">
                Reporter Name (Optional)
              </label>
              <input
                type="text"
                value={reporterName}
                onChange={e => setReporterName(e.target.value)}
                placeholder="e.g. Jane Doe (Resident)"
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#1B1212]/20 rounded-lg text-[#1B1212] focus:outline-none focus:border-[#A51C30]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-[#1B1212] mb-1.5">
                Vehicle Impact (if any)
              </label>
              <input
                type="text"
                value={vehicleImpact}
                onChange={e => setVehicleImpact(e.target.value)}
                placeholder="e.g. Blown tire, bent rim, none"
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#1B1212]/20 rounded-lg text-[#1B1212] focus:outline-none focus:border-[#A51C30]"
              />
            </div>
          </div>

          {/* Image Upload Zone & Sample Demo Buttons */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold uppercase tracking-wide text-[#1B1212]">
                Hazard Photo & Multimodal AI Verification <span className="text-[#A51C30]">*</span>
              </label>
              <span className="text-xs text-[#1B1212]/60">AI inspects road defect legitimacy</span>
            </div>

            {/* Quick Demo Pre-load buttons requested */}
            <div className="flex flex-wrap items-center gap-2 p-2 bg-[#FAFAFA] border border-[#1B1212]/10 rounded-lg">
              <span className="text-[11px] font-bold text-[#1B1212]/80 uppercase px-1">
                Quick Test Photos:
              </span>
              {SAMPLE_PRESETS.map(preset => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleLoadPreset(preset)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-all ${
                    preset.isSpam
                      ? 'bg-rose-50 text-[#A51C30] border-[#A51C30]/40 hover:bg-rose-100'
                      : 'bg-white text-[#1B1212] border-[#1B1212]/15 hover:border-[#1B1212]/40 shadow-2xs'
                  }`}
                >
                  {preset.isSpam ? '⚠️ ' : '📷 '}
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Preview Box & Upload Dropzone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              {/* Photo Preview */}
              <div className="relative border border-[#1B1212]/15 rounded-lg overflow-hidden bg-neutral-900 aspect-4/3 flex items-center justify-center">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt="Uploaded road hazard"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="text-neutral-400 text-xs flex flex-col items-center">
                    <UploadCloud className="w-8 h-8 mb-2" />
                    <span>No image uploaded</span>
                  </div>
                )}
                <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#1B1212]/85 text-white text-[10px] font-mono-tabular">
                  TYPE: {imageType.toUpperCase()}
                </div>
              </div>

              {/* Upload Input & Dropzone */}
              <div className="border-2 border-dashed border-[#1B1212]/20 hover:border-[#1B1212]/40 rounded-lg p-6 text-center bg-[#FAFAFA] transition-colors">
                <UploadCloud className="w-8 h-8 text-[#1B1212]/50 mx-auto mb-2" />
                <p className="text-xs font-bold text-[#1B1212]">
                  Drag and drop road photo or browse
                </p>
                <p className="text-[11px] text-[#1B1212]/60 mt-1">
                  Supports JPG, PNG, WEBP up to 10MB
                </p>
                <label className="mt-3 inline-block px-3.5 py-1.5 text-xs font-semibold bg-white border border-[#1B1212]/20 hover:border-[#1B1212]/40 rounded-md cursor-pointer transition-colors">
                  Choose Photo File
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* SUBMISSION MODERATION FEEDBACK (Inline Rejection Card) */}
          {moderationRejection && !moderationRejection.isValid && (
            <div className="p-4 rounded-lg bg-rose-50 border border-[#A51C30]/30 shadow-xs animate-in fade-in duration-200">
              <div className="flex items-start gap-3">
                <div className="p-1.5 bg-[#A51C30] text-white rounded-md shrink-0 mt-0.5">
                  <XCircle className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#A51C30]">
                      {moderationRejection.rejectionTitle}
                    </span>
                    <span className="text-[11px] font-semibold text-rose-800">
                      Defect Match: {moderationRejection.confidenceScore}% (Below 80% Threshold)
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-[#1B1212] mt-1">
                    {moderationRejection.rejectionMessage}
                  </h4>
                  <p className="text-xs text-[#1B1212]/80 mt-1 leading-relaxed">
                    {moderationRejection.inspectionNotes}
                  </p>
                  <div className="mt-2 text-[11px] text-rose-900 flex items-center gap-2">
                    <span className="font-semibold">Detected Subject:</span>
                    <span>{moderationRejection.detectedSubject}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Submit Action */}
          <div className="pt-3 border-t border-[#1B1212]/10 flex items-center justify-between">
            <div className="text-xs text-[#1B1212]/60">
              By submitting, report is ingested into municipal GIS routing engine.
            </div>
            <button
              type="submit"
              disabled={isAnalyzing}
              className="px-6 py-3 text-sm font-bold text-white bg-[#A51C30] hover:bg-[#8B1728] active:scale-[0.99] rounded-lg transition-all shadow-xs flex items-center gap-2 disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>AI Analyzing Defect...</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-4 h-4" />
                  <span>Submit Hazard Report</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
