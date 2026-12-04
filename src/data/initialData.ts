import { CitizenReport, IncidentCluster } from '../types';
import {
  SAMPLE_REAL_POTHOLE,
  SAMPLE_SEVERE_CRATER,
  SAMPLE_BROKEN_STREETLIGHT,
  SAMPLE_FALLEN_DEBRIS,
} from '../utils/sampleImages';
import { generateDispatchBrief } from '../utils/clustering';

export const INITIAL_LOCATIONS = [
  { name: '5th Ave & Elm St', lat: 37.7749, lng: -122.4194, zone: 'District 4 - Central Core' },
  { name: 'Market St & 12th', lat: 37.7738, lng: -122.4172, zone: 'District 2 - Downtown Transit' },
  { name: 'Broadway & Pine', lat: 37.7915, lng: -122.4089, zone: 'District 1 - North Corridor' },
  { name: 'Oak St & 7th Ave', lat: 37.7698, lng: -122.4467, zone: 'District 5 - West End' },
  { name: 'Maple Blvd & 3rd St', lat: 37.7812, lng: -122.4281, zone: 'District 3 - Civic Plaza' },
];

// Initial individual citizen reports
export const INITIAL_REPORTS: CitizenReport[] = [
  // 4 reports on "5th Ave & Elm St" (pothole cluster)
  {
    id: 'REP-4091',
    category: 'Pothole',
    location: '5th Ave & Elm St',
    crossStreet: '5th Ave & Elm St',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    description: 'Noticeable asphalt depression opening up near the northeast storm drain curb. Cars jarring slightly.',
    imageUrl: SAMPLE_REAL_POTHOLE,
    imageType: 'pothole',
    timestamp: new Date(Date.now() - 3.5 * 3600000).toISOString(),
    relativeTime: '3 hours ago',
    reporterName: 'Alice Chen',
    reporterVehicleImpact: 'Minor jolt',
    moderationStatus: 'verified',
    severityInitial: 6,
    clusterId: 'CLUSTER-ELM-01',
  },
  {
    id: 'REP-4098',
    category: 'Pothole',
    location: '5th Ave & Elm St',
    crossStreet: '5th Ave & Elm St',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    description: 'Pothole has deepened significantly after morning rain. Water pooled inside makes it impossible to see how deep it is until you hit it.',
    imageUrl: SAMPLE_SEVERE_CRATER,
    imageType: 'severe_crater',
    timestamp: new Date(Date.now() - 2.1 * 3600000).toISOString(),
    relativeTime: '2 hours ago',
    reporterName: 'Marcus Vance',
    reporterVehicleImpact: 'Harsh suspension clunk',
    moderationStatus: 'verified',
    severityInitial: 7,
    clusterId: 'CLUSTER-ELM-01',
  },
  {
    id: 'REP-4105',
    category: 'Pothole',
    location: '5th Ave & Elm St',
    crossStreet: '5th Ave & Elm St',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    description: 'Blew out front right tire on 5th Ave approaching Elm St. Pulled over with bent alloy rim. Saw two other hubcaps lying by the curb.',
    imageUrl: SAMPLE_SEVERE_CRATER,
    imageType: 'severe_crater',
    timestamp: new Date(Date.now() - 48 * 60000).toISOString(),
    relativeTime: '48 mins ago',
    reporterName: 'David K.',
    reporterVehicleImpact: 'Blown tire & cracked wheel rim ($450 towing)',
    moderationStatus: 'verified',
    severityInitial: 9,
    clusterId: 'CLUSTER-ELM-01',
  },
  {
    id: 'REP-4112',
    category: 'Pothole',
    location: '5th Ave & Elm St',
    crossStreet: '5th Ave & Elm St',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    description: 'Severe traffic hazard in right northbound travel lane. Commuter buses and cars are swerving aggressively into oncoming traffic to avoid the crater.',
    imageUrl: SAMPLE_SEVERE_CRATER,
    imageType: 'severe_crater',
    timestamp: new Date(Date.now() - 14 * 60000).toISOString(),
    relativeTime: '14 mins ago',
    reporterName: 'Priya Sharma (Transit Rider)',
    reporterVehicleImpact: 'Traffic near-miss collision observed',
    moderationStatus: 'verified',
    severityInitial: 9,
    clusterId: 'CLUSTER-ELM-01',
  },

  // Standalone report 1: Broken streetlight
  {
    id: 'REP-4078',
    category: 'Broken Streetlight',
    location: 'Market St & 12th',
    crossStreet: 'Market St & 12th',
    coordinates: { lat: 37.7738, lng: -122.4172 },
    description: 'Metal streetlight pole bent at an angle with cracked lamp fixture dangling. No illumination at night, sidewalk is in total darkness.',
    imageUrl: SAMPLE_BROKEN_STREETLIGHT,
    imageType: 'streetlight',
    timestamp: new Date(Date.now() - 5.2 * 3600000).toISOString(),
    relativeTime: '5 hours ago',
    reporterName: 'Elena Rostova',
    reporterVehicleImpact: 'None (Pedestrian safety concern)',
    moderationStatus: 'verified',
    severityInitial: 6,
    clusterId: 'CLUSTER-MKT-01',
  },

  // Standalone report 2: Road debris
  {
    id: 'REP-4084',
    category: 'Fallen Debris',
    location: 'Broadway & Pine',
    crossStreet: 'Broadway & Pine',
    coordinates: { lat: 37.7915, lng: -122.4089 },
    description: 'Large broken tree branch blocking bike lane and encroaching into right turn lane after wind gust.',
    imageUrl: SAMPLE_FALLEN_DEBRIS,
    imageType: 'debris',
    timestamp: new Date(Date.now() - 4.1 * 3600000).toISOString(),
    relativeTime: '4 hours ago',
    reporterName: 'Carlos Mendez (Cyclist)',
    reporterVehicleImpact: 'Bicycles forced into vehicle traffic',
    moderationStatus: 'verified',
    severityInitial: 5,
    clusterId: 'CLUSTER-BDW-01',
  },
];

// Initial Clusters
const elmReports = INITIAL_REPORTS.filter(r => r.clusterId === 'CLUSTER-ELM-01');
const mktReports = INITIAL_REPORTS.filter(r => r.clusterId === 'CLUSTER-MKT-01');
const bdwReports = INITIAL_REPORTS.filter(r => r.clusterId === 'CLUSTER-BDW-01');

export const INITIAL_CLUSTERS: IncidentCluster[] = [
  {
    id: 'CLUSTER-ELM-01',
    location: '5th Ave & Elm St',
    category: 'Pothole',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    reportIds: elmReports.map(r => r.id),
    status: 'active',
    urgencyScore: 88, // Pre-loaded high urgency
    isSpike: true,
    dispatchBrief: {
      ...generateDispatchBrief('5th Ave & Elm St', 'Pothole', elmReports),
      urgencyScore: 88, // Ensure 88 score as requested
    },
    createdAt: new Date(Date.now() - 3.5 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 14 * 60000).toISOString(),
  },
  {
    id: 'CLUSTER-MKT-01',
    location: 'Market St & 12th',
    category: 'Broken Streetlight',
    coordinates: { lat: 37.7738, lng: -122.4172 },
    reportIds: mktReports.map(r => r.id),
    status: 'active',
    urgencyScore: 42,
    isSpike: false,
    dispatchBrief: generateDispatchBrief('Market St & 12th', 'Broken Streetlight', mktReports),
    createdAt: new Date(Date.now() - 5.2 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 5.2 * 3600000).toISOString(),
  },
  {
    id: 'CLUSTER-BDW-01',
    location: 'Broadway & Pine',
    category: 'Fallen Debris',
    coordinates: { lat: 37.7915, lng: -122.4089 },
    reportIds: bdwReports.map(r => r.id),
    status: 'active',
    urgencyScore: 35,
    isSpike: false,
    dispatchBrief: generateDispatchBrief('Broadway & Pine', 'Fallen Debris', bdwReports),
    createdAt: new Date(Date.now() - 4.1 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 4.1 * 3600000).toISOString(),
  },
];
