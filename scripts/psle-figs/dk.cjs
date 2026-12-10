const sharp=require('sharp');const fs=require('fs');
const m=JSON.parse(fs.readFileSync('crops.json','utf8'));const out={};
(async()=>{for(const [k,v] of Object.entries(m))for(const [i,p] of v.entries()){if(p.use!=='svg')continue;
 const a=await sharp(p.png).greyscale().raw().toBuffer({resolveWithObject:true});const {width:w,height:h}=a.info;
 const b=await sharp(`svgs/${k}-${i+1}.svg`,{density:72}).resize(w,h,{fit:'fill'}).flatten({background:'#fff'}).greyscale().erode?null:null;
 const c=await sharp(`svgs/${k}-${i+1}.svg`,{density:72}).resize(w,h,{fit:'fill'}).flatten({background:'#fff'}).greyscale().raw().toBuffer();
 // dark area of svg: large solid regions only (pixel and its 4-neighbours at distance 3 all dark)
 let n=0,sum=0;const D=4;for(let y=D;y<h-D;y++)for(let x=D;x<w-D;x++){const j=y*w+x;if(c[j]<100&&c[j-D]<100&&c[j+D]<100&&c[j-D*w]<100&&c[j+D*w]<100){n++;sum+=a.data[j]}}
 out[`${k}-${i+1}`]=[n,n?Math.round(sum/n):0]}
fs.writeFileSync('dk.json',JSON.stringify(out));const s=Object.entries(out).filter(x=>x[1][0]>3000).sort((x,y)=>y[1][1]-x[1][1]);console.log(s.slice(0,40).map(x=>x[0]+' '+x[1]).join('\n'))})()
