export type InputMode = 'message' | 'email' | 'url' | 'image';
export interface InvestigationInput { mode: InputMode; content?: string; file?: File }
export interface ThreatEvidence { observation: string; rationale: string }
export interface RiskAssessment { level: 'low' | 'medium' | 'high' | 'unknown'; summary: string }
export interface AlternativeExplanation { explanation: string; evidenceNeeded: string }
export interface DecisionBranch { id: string; label: string; consequence: string; guidance: string }
export interface SafetyAction { label: string; guidance: string }
export interface AnalysisResult { evidence: ThreatEvidence[]; assessment: RiskAssessment; alternatives: AlternativeExplanation[]; actions: SafetyAction[] }
export const branches: DecisionBranch[] = [
 { id:'pay', label:'Pay the registration fee', consequence:'You could lose the fee and expose payment details to a stranger. The promised job may never materialize.', guidance:'Pause payment. Contact the employer using details you find independently.' },
 { id:'verify', label:'Verify the employer independently', consequence:'You have a chance to discover whether the role and recruiter are genuine before sharing money or information.', guidance:'Find the company’s official website yourself and contact its published recruitment team.' },
 { id:'report', label:'Ignore and report the offer', consequence:'You avoid engaging with the request and can help the platform review the suspicious account.', guidance:'Use the platform’s reporting tools, then block the sender if appropriate.' }
];
export const actions: SafetyAction[] = [
 {label:'Sending money',guidance:'Pause before paying. Verify the request through a trusted, independently sourced contact. Job offers that require an upfront fee deserve particular scrutiny.'},
 {label:'Sharing an OTP',guidance:'Do not share one-time codes. A legitimate sign-in code can give someone access to your account.'},
 {label:'Opening a link',guidance:'Avoid the link for now. Navigate to the organization’s official site yourself or use a saved bookmark.'},
 {label:'Installing an application',guidance:'Do not install software at a stranger’s request. Check the publisher and use an official app store or website.'},
 {label:'Sharing personal documents',guidance:'Pause before sending identity documents. Verify who needs them, why, and how they will protect them.'},
 {label:'Scanning a QR code',guidance:'Treat a QR code like an unfamiliar link. Check the destination before opening it and never enter credentials on an unexpected page.'}
];
export function validateInput(mode: InputMode, content: string, file?: File): string | null {
 if (mode === 'image') { if (!file) return 'Choose an image to continue.'; if (!['image/png','image/jpeg','image/webp'].includes(file.type)) return 'Choose a PNG, JPEG or WebP image.'; if (file.size > 5 * 1024 * 1024) return 'Choose an image smaller than 5 MB.'; return null; }
 if (!content.trim()) return 'Enter the suspicious content to continue.';
 if (content.length > 5000) return 'Keep the content under 5,000 characters.';
 if (mode === 'url') { try { const url = new URL(content.trim()); if (!['http:','https:'].includes(url.protocol)) throw Error(); } catch { return 'Enter a complete HTTP or HTTPS URL.'; } }
 return null;
}
