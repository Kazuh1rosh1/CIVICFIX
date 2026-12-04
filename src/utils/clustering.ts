import { CitizenReport, DispatchBrief, IncidentCluster, HazardCategory } from '../types';

/**
 * Calculates dynamic Urgency Score:
 * Urgency = Math.min(100, Math.round(BaseScore * (1 + Math.log2(ReportCount)) + BurstBonus))
 *
 * 3+ reports within short timeframe triggers Critical Hazard Spike tag.
 */
export function calculateClusterUrgency(
  reports: CitizenReport[],
  category: HazardCategory
): { score: number; isSpike: boolean } {
  const count = Math.max(1, reports.length);

  // Baseline calibrated by hazard category and verified damage severity
  let baseScore = 26;
  if (category === 'Pothole') baseScore = 28;
  if (category === 'Drainage/Flooding') baseScore = 32;
  if (category === 'Fallen Debris') baseScore = 26;
  if (category === 'Broken Streetlight') baseScore = 22;

  // Additional modifier from reported vehicular damage or danger
  const hasVehicleDamage = reports.some(
    r =>
      r.reporterVehicleImpact ||
      r.description.toLowerCase().includes('tire') ||
      r.description.toLowerCase().includes('rim') ||
      r.description.toLowerCase().includes('blowout')
  );
  if (hasVehicleDamage) baseScore += 6;

  const hasFloodingMask = reports.some(
    r =>
      r.description.toLowerCase().includes('water') ||
      r.description.toLowerCase().includes('puddle') ||
      r.description.toLowerCase().includes('submerged')
  );
  if (hasFloodingMask) baseScore += 4;

  const isSpike = count >= 3;
  const burstBonus = isSpike ? 15 : 0;

  // Formula requested: Math.min(100, Math.round(BaseScore * (1 + Math.log2(ReportCount)) + BurstBonus))
  const calculated = Math.round(baseScore * (1 + Math.log2(count)) + burstBonus);
  const score = Math.min(100, Math.max(1, calculated));

  return { score, isSpike };
}

/**
 * Senior Municipal Public Works Dispatcher Brief Generator
 * Synthesizes grouped citizen reports into an actionable operational brief.
 */
export function generateDispatchBrief(
  location: string,
  category: HazardCategory,
  reports: CitizenReport[]
): DispatchBrief {
  const count = reports.length;
  const { score: urgencyScore, isSpike } = calculateClusterUrgency(reports, category);

  // Directional context and landmarks extraction
  let directionalContext = 'Northbound travel lane approaching intersection';
  let landmarks = 'Adjacent to storm drain and pedestrian crosswalk';

  if (location.includes('5th Ave')) {
    directionalContext = 'Northbound right lane on 5th Ave approaching Elm St curb cut';
    landmarks = 'Northeast corner adjacent to municipal storm drain grate and Elm Market Deli';
  } else if (location.includes('Market')) {
    directionalContext = 'Mid-block on Market St near transit stop 12th';
    landmarks = 'North sidewalk standard pole #419 outside Metro Transit shelter';
  } else if (location.includes('Broadway')) {
    directionalContext = 'Westbound curb lane and designated bicycle corridor on Broadway & Pine';
    landmarks = 'Curb boundary fronting Pine Square greenbelt canopy';
  } else if (location.includes('Oak')) {
    directionalContext = 'Southbound through-lane on Oak St crossing 7th Ave';
    landmarks = 'Intersection apron near school zone crosswalk beacon';
  }

  // Progression & worsening synthesis
  let progressionNotes = '';
  if (count === 1) {
    progressionNotes = `Single citizen notice logged. Initial surface defect observed: ${reports[0].description}. No prior structural escalation recorded.`;
  } else if (count === 2) {
    progressionNotes = `Two corroborating citizen logs within 2 hours. Defect expanding with increased traffic volume; second report indicates noticeable vehicle shudder on impact.`;
  } else {
    // 3 or more reports
    const vehicleDamages = reports.filter(r => r.reporterVehicleImpact || r.description.toLowerCase().includes('tire')).length;
    progressionNotes = `CRITICAL PROGRESSION: Defect has escalated through ${count} sequential citizen reports. Progressive water ingress has masked depth from ~3 inches to >6 inches. ${
      vehicleDamages > 0 ? `${vehicleDamages} motorists report blown passenger tires and rim fractures. ` : ''
    }Traffic observed swerving abruptly across centerline into opposing traffic.`;
  }

  // Actionable crew recommendations based on category and urgency
  let crewType = 'Road Maintenance Squad 4 (Asphalt Patching Unit)';
  let equipment = [
    'Hot-mix asphalt patch truck (2.5-ton capacity)',
    'Pneumatic vibratory plate compactor',
    'High-intensity mobile LED arrow board',
    'Class 2 traffic cones (x12) and steel road trench plate',
  ];
  let estimatedHours = 1.5;
  let immediateMitigation = 'Deploy advance warning cones 100ft prior to hazard; position attenuator truck in right lane.';

  if (category === 'Broken Streetlight') {
    crewType = 'Bureau of Street Lighting Squad 12 (High-Reach Electrical)';
    equipment = [
      '50-foot bucket crane utility truck',
      'Replacement 150W LED luminaire fixture & ballast kit',
      'Insulated lineman hot-stick & multimeter tester',
      'Ground fault protection isolator',
    ];
    estimatedHours = 2.0;
    immediateMitigation = 'De-energize circuit loop 4-B remotely and cordon off sidewalk base to prevent shock hazard.';
  } else if (category === 'Fallen Debris') {
    crewType = 'Urban Forestry Emergency Squad 7 (Heavy Arborist Crew)';
    equipment = [
      'Industrial wood chipper & tow rig',
      'Stihl professional heavy-duty gas chainsaws (24")',
      'Hydraulic log grapple hoist',
      'Rotary street sweeper attachment',
    ];
    estimatedHours = 1.0;
    immediateMitigation = 'Divert bicycle lane traffic into protected vehicular buffer zone until limb is cut.';
  } else if (category === 'Drainage/Flooding') {
    crewType = 'Stormwater Utility Squad 9 (Hydro-Vacuum & Grate Unit)';
    equipment = [
      'Vactor high-pressure jet-vacuum truck',
      'Submersible trash pump (3-inch discharge hose)',
      'Heavy-duty catch basin rake & silt baffle',
      'Temporary flood barrier sandbags (x20)',
    ];
    estimatedHours = 2.5;
    immediateMitigation = 'Erect "ROAD FLOODED" caution signs; clear leaf mat from curb inlet immediately.';
  }

  // Synthesis Headline
  let headline = `${category} on ${location}: ${count} citizen reports aggregated.`;
  if (category === 'Pothole' && count >= 3) {
    headline = `Hazard Cluster: Deep water-submerged pothole damaging tires on ${location}`;
  } else if (category === 'Drainage/Flooding' && count >= 2) {
    headline = `Drainage Failure: Catch basin blocked, roadway inundation on ${location}`;
  } else if (category === 'Broken Streetlight') {
    headline = `Fixture Failure: Damaged street luminaire on ${location}`;
  } else if (category === 'Fallen Debris') {
    headline = `Roadway Obstruction: Heavy fallen branch blocking lane on ${location}`;
  }

  return {
    headline,
    locationLandmarks: `${directionalContext} (${landmarks})`,
    progressionNotes,
    urgencyScore,
    burstSpike: isSpike,
    crewRecommendations: {
      crewType,
      equipment,
      estimatedHours,
      immediateMitigation,
    },
    generatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

/**
 * Normalizes street names for duplicate clustering
 */
export function normalizeLocation(loc: string): string {
  return loc
    .toLowerCase()
    .replace(/avenue/g, 'ave')
    .replace(/street/g, 'st')
    .replace(/boulevard/g, 'blvd')
    .replace(/road/g, 'rd')
    .replace(/[^a-z0-9&]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Finds an active cluster matching location and category
 */
export function findMatchingCluster(
  location: string,
  category: HazardCategory,
  clusters: IncidentCluster[]
): IncidentCluster | undefined {
  const target = normalizeLocation(location);
  return clusters.find(
    c => c.status !== 'resolved' && c.category === category && normalizeLocation(c.location) === target
  );
}
