import { HazardCategory } from '../types';

export interface VerificationResult {
  isValid: boolean;
  status: 'verified' | 'rejected_spam';
  rejectionTitle?: string;
  rejectionMessage?: string;
  detectedSubject: string;
  confidenceScore: number; // 0 - 100%
  extractedCategory: HazardCategory;
  suggestedSeverity: number; // 1 - 10
  defectTags: string[];
  inspectionNotes: string;
}

/**
 * Multimodal Spam / Quality Verification Engine
 * Simulates in-browser computer vision & NLP content evaluation.
 */
export function verifyReportContent(
  category: HazardCategory,
  description: string,
  imageType: string,
  imageUrl: string
): VerificationResult {
  const descLower = description.toLowerCase().trim();

  // Explicit spam test detection
  const isSpamAsset = imageType === 'spam' || imageUrl.includes('TEST+ASSET%3A+NON-HAZARD');
  const isSpamText =
    descLower.includes('selfie') ||
    descLower.includes('just testing') ||
    descLower.includes('nice day') ||
    descLower.includes('coffee') ||
    descLower.includes('my dog') ||
    descLower.includes('cute photo') ||
    (descLower.length < 5 && !isSpamAsset);

  if (isSpamAsset || isSpamText) {
    return {
      isValid: false,
      status: 'rejected_spam',
      rejectionTitle: 'AI Moderation Rejection',
      rejectionMessage:
        'The uploaded photo does not show a valid road defect. Please upload a clear photo of the hazard.',
      detectedSubject: 'Indoor Portrait / Non-Infrastructure Media',
      confidenceScore: 3.2,
      extractedCategory: category,
      suggestedSeverity: 1,
      defectTags: ['Non-Municipal', 'No Pavement Fault', 'Zero Road Damage'],
      inspectionNotes:
        'Subject matches indoor living environment or personal portrait. Zero structural asphalt, concrete curb, or road fixture anomalies identified. Rejected per Municipal Public Works Reporting Standards (Code § 412.A).',
    };
  }

  // Valid defect evaluation
  let severity = 6;
  const tags: string[] = [];

  if (category === 'Pothole') {
    tags.push('Asphalt Cavity');
    if (descLower.includes('rim') || descLower.includes('tire') || descLower.includes('wheel') || descLower.includes('blew')) {
      severity += 3;
      tags.push('Vehicular Tire Impact');
    }
    if (descLower.includes('deep') || descLower.includes('crater') || descLower.includes('inches') || imageType === 'severe_crater') {
      severity += 1;
      tags.push('Severe Sub-base Erosion');
    }
    if (descLower.includes('water') || descLower.includes('puddle') || descLower.includes('submerged') || imageType === 'severe_crater') {
      tags.push('Pavement Flooding Mask');
    }
  } else if (category === 'Broken Streetlight') {
    tags.push('Electrical Fixture');
    if (descLower.includes('wire') || descLower.includes('hanging') || descLower.includes('bent') || descLower.includes('dark')) {
      severity = 7;
      tags.push('Pedestrian Safety Hazard');
    }
  } else if (category === 'Fallen Debris') {
    tags.push('Obstruction');
    if (descLower.includes('lane') || descLower.includes('traffic') || descLower.includes('tree') || descLower.includes('branch')) {
      severity = 7;
      tags.push('Travel Lane Blockage');
    }
  } else if (category === 'Drainage/Flooding') {
    tags.push('Stormwater Inundation');
    if (descLower.includes('crosswalk') || descLower.includes('curb') || descLower.includes('standing')) {
      severity = 8;
      tags.push('Grate Occlusion');
    }
  }

  // Clamp severity 1 - 10
  severity = Math.max(1, Math.min(10, severity));

  return {
    isValid: true,
    status: 'verified',
    detectedSubject: `Municipal ${category} Infrastructure Defect`,
    confidenceScore: 96.8,
    extractedCategory: category,
    suggestedSeverity: severity,
    defectTags: tags,
    inspectionNotes: `Visual feature extraction confirmed legitimate ${category.toLowerCase()} on asphalt surface. Edge degradation and geometry verified against municipal GIS street standards.`,
  };
}
