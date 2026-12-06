import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { handler } from './server/handler';
export default defineConfig(({mode})=>{Object.assign(process.env,loadEnv(mode,process.cwd(),'GEMINI_'),loadEnv(mode,process.cwd(),'GROQ_'));return {plugins:[react(),{name:'local-analysis-api',configureServer(server){server.middlewares.use('/api/analyze',(req,res)=>{void handler(req,res)})}}]}});
