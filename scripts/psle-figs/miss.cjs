const sharp=require('sharp');const fs=require('fs');
const m=JSON.parse(fs.readFileSync('crops.json','utf8'));const out={};
(async()=>{for(const [k,v] of Object.entries(m))for(const [i,p] of v.entries()){if(p.use!=='svg')continue;
 const a=await sharp(p.png).greyscale().raw().toBuffer({resolveWithObject:true});const {width:w,height:h}=a.info;
 const b=await sharp(`svgs/${k}-${i+1}.svg`,{density:72}).resize(w,h,{fit:'fill'}).flatten({background:'#fff'}).greyscale().blur(1.5).raw().toBuffer();
 let ink=0,miss=0,dk=0,over=0;for(let j=0;j<w*h;j++){if(a.data[j]<200){ink++;if(b[j]>235)miss++}if(b[j]<100){dk++;if(a.data[j]>=95)over++}}
 out[`${k}-${i+1}`]=Math.max(+(miss/Math.max(ink,1)).toFixed(3), dk>2000? +(over/dk*0.2).toFixed(3):0)}
fs.writeFileSync('miss.json',JSON.stringify(out));const s=Object.entries(out).sort((x,y)=>y[1]-x[1]);console.log(s.slice(0,40).map(x=>x.join(' ')).join('\n'))})()
