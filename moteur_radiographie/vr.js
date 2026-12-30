const {chromium}=require('/opt/npm-tools/node_modules/playwright');const {spawn}=require('child_process');const fs=require('fs');
(async()=>{const [file,out,stills]=process.argv.slice(2);
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+__dirname+'/'+file);await p.evaluate(()=>document.fonts.ready);
 const T=await p.evaluate(()=>T);
 const shot=async t=>{await p.evaluate(t=>frame(t),t);await p.evaluate(()=>Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))));return p.screenshot({type:'jpeg',quality:95})};
 if(stills){const ts=stills.split(',').map(Number);for(let f=0;f<=Math.round(Math.max(...ts)*30);f++){const t=f/30;if(ts.some(x=>Math.abs(x-t)<1e-6))fs.writeFileSync(`${out}_t${t}.jpg`,await shot(t));else await p.evaluate(t=>frame(t),t);}await b.close();return}
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-b:v','3.2M','-maxrate','4M','-bufsize','8M','-pix_fmt','yuv420p','-movflags','+faststart','-an',out+'.mp4']);
 const N=Math.round(T*30);for(let f=0;f<N;f++){const buf=await shot(f/30);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(out,N);await b.close();})();
