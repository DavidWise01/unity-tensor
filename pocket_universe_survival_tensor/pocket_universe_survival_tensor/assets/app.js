const canvas=document.getElementById('heroCanvas');const ctx=canvas.getContext('2d');const W=canvas.width,H=canvas.height;let t=0;
function draw(){t+=0.016;ctx.clearRect(0,0,W,H);ctx.save();ctx.translate(W/2,H/2);ctx.globalCompositeOperation='lighter';
// listening web )()(
for(let layer=0;layer<5;layer++){const r=120+layer*42+Math.sin(t*1.3+layer)*6;ctx.beginPath();for(let i=0;i<=360;i++){const a=i*Math.PI/180;const warp=Math.sin(a*4+t*2+layer)*18+Math.cos(a*7-t+layer)*7;const x=Math.cos(a)*(r+warp);const y=Math.sin(a)*(r*.72+warp*.45);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.strokeStyle=`rgba(66,217,255,${0.13+layer*.035})`;ctx.lineWidth=1.4;ctx.shadowColor='#42d9ff';ctx.shadowBlur=16;ctx.stroke();}
// web spokes
for(let i=0;i<26;i++){const a=i/26*Math.PI*2+t*.08;const r1=75+Math.sin(t*2+i)*5;const r2=310+Math.cos(t+i)*12;ctx.beginPath();ctx.moveTo(Math.cos(a)*r1,Math.sin(a)*r1*.72);ctx.lineTo(Math.cos(a)*r2,Math.sin(a)*r2*.72);ctx.strokeStyle='rgba(179,136,255,.12)';ctx.lineWidth=1;ctx.stroke();}
// pocket universe (())
for(let k=0;k<2;k++){ctx.beginPath();ctx.ellipse(0,0,82-k*28+Math.sin(t*2)*3,118-k*36+Math.cos(t*1.8)*3,t*.12,0,Math.PI*2);ctx.strokeStyle=k?'rgba(255,209,102,.95)':'rgba(255,209,102,.45)';ctx.lineWidth=k?3:2;ctx.shadowColor='#ffd166';ctx.shadowBlur=28;ctx.stroke();}
// kinetic coil ()
ctx.beginPath();for(let i=0;i<520;i++){const a=i/36+t*2;const r=i/6.8;const x=Math.cos(a)*Math.min(r,64);const y=Math.sin(a)*Math.min(r,64);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.strokeStyle='rgba(128,255,188,.72)';ctx.lineWidth=2;ctx.shadowColor='#80ffbc';ctx.shadowBlur=18;ctx.stroke();
// anomaly pulses -2 -1 0
['-2','-1','0'].forEach((label,idx)=>{const a=t*.7+idx*2.09;const rr=255-idx*58+Math.sin(t*3+idx)*8;const x=Math.cos(a)*rr;const y=Math.sin(a)*rr*.72;ctx.beginPath();ctx.arc(x,y,12-idx*2,0,Math.PI*2);ctx.fillStyle=idx===0?'rgba(255,85,112,.9)':idx===1?'rgba(255,209,102,.8)':'rgba(66,217,255,.75)';ctx.shadowColor=idx===0?'#ff5570':idx===1?'#ffd166':'#42d9ff';ctx.shadowBlur=20;ctx.fill();ctx.font='bold 18px ui-monospace';ctx.fillStyle='white';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,x,y);});
ctx.restore();requestAnimationFrame(draw)}draw();
