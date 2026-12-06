import { z } from 'zod';
export const evidenceSchema = z.object({ excerpt:z.string().max(500), indicator:z.string().max(200), explanation:z.string().max(1000) });
export const tribunalSchema = z.object({ observed:z.string().max(1000), concern:z.string().max(1000), counterpoint:z.string().max(1000), conclusion:z.string().max(1000) });
export const futureBranchSchema = z.object({ action:z.string().min(1).max(150), immediate:z.string().min(1).max(600), later:z.string().min(1).max(600), nextStep:z.string().min(1).max(600) });
export const assessmentSchema = z.object({ tribunal:tribunalSchema, futures:z.array(futureBranchSchema).min(2).max(3), risk:z.enum(['low','moderate','high','critical','inconclusive']), summary:z.string().max(1500), categories:z.array(z.string().max(200)).max(12), evidence:z.array(evidenceSchema).max(20), techniques:z.array(z.string().max(300)).max(12), alternatives:z.array(z.string().max(500)).max(10), missing:z.array(z.string().max(500)).max(10), recommendations:z.array(z.string().max(500)).max(12), limitations:z.array(z.string().max(500)).max(10) });
export type Assessment = z.infer<typeof assessmentSchema> & { source:'local heuristic'|'local OCR'|'local QR'|'AI-assisted'|'Groq-enhanced'|'Gemini-enhanced' };
export const textRequestSchema = z.object({ mode:z.enum(['message','email','url']), content:z.string().trim().min(1).max(5000), consent:z.literal(true) }).strict().superRefine((value,ctx)=>{if(value.mode==='url'){try{const u=new URL(value.content);if(!['http:','https:'].includes(u.protocol))throw Error()}catch{ctx.addIssue({code:'custom',message:'Enter a complete HTTP or HTTPS URL.'})}}});

export const imageRequestSchema = z.object({mode:z.literal('image'),mimeType:z.enum(['image/png','image/jpeg','image/webp']),data:z.string().min(4).max(2400000).regex(/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/),consent:z.literal(true)}).strict();
export const requestSchema = z.union([textRequestSchema,imageRequestSchema]);
