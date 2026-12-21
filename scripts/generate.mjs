import fs from 'node:fs/promises';
const base='http://127.0.0.1:8787';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ready=false;
for(let i=0;i<30;i++){try{const r=await fetch(base+'/models');if(r.ok){ready=true;break}}catch{}await sleep(2000)}
if(!ready)throw Error('Local server unavailable');
const r=await fetch(base+'/jobs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:process.env.BRIEF,brand:process.env.BRAND,format:process.env.FORMAT,duration:Number(process.env.DURATION),color:process.env.COLOR,model:'qwen2.5-coder:3b'})});
const job=await r.json();if(!r.ok)throw Error(job.error);
for(let i=0;i<800;i++){const j=await (await fetch(base+'/jobs/'+job.id)).json();console.log(j.stage);if(j.error)throw Error(j.error);if(j.done){const video=await fetch(base+'/jobs/'+job.id+'/video');if(!video.ok)throw Error('Download failed');await fs.mkdir('output',{recursive:true});await fs.writeFile('output/video.mp4',Buffer.from(await video.arrayBuffer()));process.exit(0)}await sleep(2000)}
throw Error('Render timeout');
