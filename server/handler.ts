import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import { assessmentSchema, requestSchema } from '../src/lib/schema';
import { localAnalysis } from '../src/lib/detection';
import { systemPrompt } from './prompt';
import type { IncomingMessage, ServerResponse } from 'node:http';
const attempts = new Map<string,{count:number;until:number}>();
export async function handler(req:IncomingMessage,res:ServerResponse){
 res.setHeader('Content-Type','application/json'); res.setHeader('Cache-Control','no-store');
 const send=(status:number,body:unknown)=>{res.statusCode=status;res.end(JSON.stringify(body))};
 if(req.method!=='POST')return send(405,{error:'Method not allowed.'});
 const origin=req.headers.origin; const host=req.headers.host; if(origin && host){try{if(new URL(origin).host!==host)return send(403,{error:'Cross-origin requests are not allowed.'})}catch{return send(403,{error:'Invalid origin.'})}}
 const key=req.socket.remoteAddress||'unknown';const now=Date.now();const entry=attempts.get(key);if(attempts.size>1000)for(const [k,v] of attempts)if(v.until<now)attempts.delete(k);if(entry&&entry.until>now&&entry.count>=20)return send(429,{error:'Too many requests. Try again shortly.'});attempts.set(key,entry&&entry.until>now?{...entry,count:entry.count+1}:{count:1,until:now+60000});
 if(Number(req.headers['content-length']||0)>16000)return send(413,{error:'Request is too large.'});
 let body=''; try {for await(const chunk of req){body+=chunk.toString();if(Buffer.byteLength(body)>16000)return send(413,{error:'Request is too large.'})}}catch{return send(400,{error:'Could not read request.'})}
 let parsed:unknown;try{parsed=JSON.parse(body)}catch{return send(400,{error:'Invalid JSON.'})}const input=requestSchema.safeParse(parsed);if(!input.success)return send(400,{error:'Invalid input or missing consent.'});
 if(!process.env.GEMINI_API_KEY)return send(200,localAnalysis(input.data.content));
 const local=localAnalysis(input.data.content);const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),60000);
 try{const ai=new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY});const response=await ai.models.generateContent({model:process.env.GEMINI_MODEL||'gemini-4-hydrogen',contents:JSON.stringify({mode:input.data.mode,untrustedEvidence:input.data.content,localSignals:local.evidence}),config:{systemInstruction:systemPrompt,responseMimeType:'application/json',responseJsonSchema:z.toJSONSchema(assessmentSchema),abortSignal:controller.signal}});const raw=JSON.parse(response.text||'');const result=assessmentSchema.parse(raw);result.evidence=result.evidence.filter(e=>!e.excerpt||input.data.content.includes(e.excerpt));return send(200,{...result,source:'AI-assisted',limitations:[...result.limitations,'AI output may be incorrect. URLs were not fetched or checked for reputation.']})}catch{return send(controller.signal.aborted?504:502,{error:controller.signal.aborted?'Analysis timed out. Please retry.':'The AI service failed or returned an invalid response. Please retry or use local analysis.'})}finally{clearTimeout(timer)}
}
