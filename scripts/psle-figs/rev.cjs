const sharp=require('sharp');const fs=require('fs');
const m=JSON.parse(fs.readFileSync('crops.json','utf8'));
const F=process.env.ONLY?process.env.ONLY.split(','):null;const items=[];for(const [k,v] of Object.entries(m))v.forEach((p,i)=>{if(!F||F.includes(k+'-'+(i+1)))items.push({k,i,p})});
const TW=470,TH=300,COLS=4;
(async()=>{let sheet=0;
for(let s=0;s<items.length;s+=16){const comp=[];let idx=0;
 for(const it of items.slice(s,s+16)){const a=await sharp(it.p.png).png().toBuffer();const md=await sharp(a).metadata();
  const sc=Math.min((TW/2-6)/md.width,(TH-24)/md.height);const w=Math.max(1,Math.round(md.width*sc)),h=Math.max(1,Math.round(md.height*sc));
  const A=await sharp(a).resize(w,h,{fit:'fill'}).png().toBuffer();
  let B;if(it.p.use==='svg')B=await sharp(`svgs/${it.k}-${it.i+1}.svg`,{density:72}).resize(w,h,{fit:'fill'}).flatten({background:'#fff'}).png().toBuffer();
  else B=await sharp(`pngq/${it.k}-${it.i+1}.png`).resize(w,h,{fit:'fill'}).png().toBuffer();
  const x=(idx%COLS)*(TW+10),y=Math.floor(idx/COLS)*(TH+10);idx++;
  const lab=Buffer.from(`<svg width="${TW}" height="22"><rect width="100%" height="100%" fill="#ffe"/><text x="4" y="16" font-size="15" font-family="Arial" fill="${it.p.use==='svg'?'#06c':'#c60'}">${it.k} #${it.i+1} ${it.p.use}</text></svg>`);
  comp.push({input:lab,left:x,top:y},{input:A,left:x,top:y+22},{input:B,left:x+TW/2+6,top:y+22});}
 const rows=Math.ceil(idx/COLS);
 await sharp({create:{width:COLS*(TW+10),height:rows*(TH+10),channels:3,background:'#bbb'}}).composite(comp).png().toFile(`rev/${process.env.ONLY?'f':'r'}-${String(sheet++).padStart(2,'0')}.png`);}
console.log(sheet)})()
