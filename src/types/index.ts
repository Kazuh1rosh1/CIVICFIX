export type HazardCategory =
  | 'Pothole'
  | 'Broken Streetlight'
  | 'Fallen Debris'
  | 'Drainage/Flooding';

export type ModerationStatus = 'verified' | 'rejected_spam' | 'pending';

export interface CitizenReport {
  id: string;
  category: HazardCategory;
  location: string;
  crossStreet: string;
  coordinates: { lat: number; lng: number };
  description: string;
  imageUrl: string;
  imageType: 'pothole' | 'severe_crater' | 'debris' | 'streetlight' | 'flooding' | 'spam' | 'custom';
  timestamp: string;
  relativeTime: string;
  reporterName: string;
  reporterVehicleImpact?: string;
  moderationStatus: ModerationStatus;
  moderationReason?: string;
  severityInitial: number; // 1 - 10
  clusterId?: string;
}

export interface CrewRecommendation {
  crewType: string;
  equipment: string[];
  estimatedHours: number;
  immediateMitigation: string;
}

export interface DispatchBrief {
  headline: string;
  locationLandmarks: string;
  progressionNotes: string;
  urgencyScore: number;
  burstSpike: boolean;
  crewRecommendations: CrewRecommendation;
  generatedAt: string;
}

export interface IncidentCluster {
  id: string;
  location: string;
  category: HazardCategory;
  coordinates: { lat: number; lng: number };
  reportIds: string[];
  status: 'active' | 'crew_dispatched' | 'resolved';
  dispatchedCrew?: string;
  urgencyScore: number; // 1 - 100
  isSpike: boolean;
  dispatchBrief: DispatchBrief;
  createdAt: string;
  updatedAt: string;
}

export interface CityMetricStats {
  totalReports: number;
  activeClusters: number;
  criticalPriorityCount: number;
  resolvedToday: number;
}
