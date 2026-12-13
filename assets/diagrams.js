// 各图呈现教材中的概念关系。图形和文字同步切换。
window.chapterDrawing = function(id,i,[title,from,action,to]) {
 const pine='#2b594b', rust='#a34a2c', quiet='#6f8074', sand='#e6d5b2', pale='#d4e1d3',paper='#fffcf3';
 const text=(x,y,s,c=pine,n=16)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${n}">${s}</text>`;
 const curve=(d,c=pine,w=2,fill='none',extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const tag=(x,y,s,c=pine,w=76)=>`<rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="17" fill="${c}"/>`+text(x,y+6,s,c===pale?pine:paper);
 const range=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
 const arr=d=>curve(d,rust,2.6,'none','marker-end="url(#dir)"');
 const sun=(x,y,r)=>dot(x,y,r+8,'#efdfbd')+dot(x,y,r,'#ca743f');
 const dog=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">`+curve('M-45 -27L-24 -35L-21 -51L-8 -39L23 -41Q39 -38 43 -58Q49 -39 33 -32L36 0H21L25 -6L15 -20H-8L-10 0H-23L-18 -7L-21 -21Q-44 -15 -45 -27Z',pine,1,pine)+dot(-23,-31,2,paper)+'</g>';
 let body='';
 switch(id){
 case 'zangfu':{
   const points=[['胃',54,95],['小肠',54,161],['脾',170,95],['心、肺',170,28],['皮毛',305,28],['肾、膀胱',305,161]];
   const lines=['M54 115V137','M170 75V52','M213 28H260','M206 42Q305 64 305 137'];
   body=lines.map((d,j)=>j===i?arr(d):curve(d,'#adbeaf',2)).join('')+
    points.map(([s,x,y],j)=>tag(x,y,s,j===[0,2,3,3][i]?pine:j===[1,3,4,5][i]?rust:pale,j===5?99:76)).join('')+
    text(166,166,action,rust,17);
   break;
 }
 case 'qixue':{
   body=curve('M19 78Q86 44 170 72T342 69V129Q270 162 171 128T19 135Z','#ba8062',1.7,'#edd0bf');
   body+=range(8,j=>{
     const x=39+j*39,y=96+12*Math.cos((j+1)*.81)+(j%2?6:-5);
     return dot(x,y,10,rust)+dot(x,y,5,'#ce8461')+(i===3?dot(x-8,y-9,5,pine):'');
   });
   body+=[tag(180,22,'营气、津液',pine,116)+arr('M180 45V76'),
    arr('M50 41Q165 8 300 48')+text(180,19,'推动'),
    range(3,j=>arr(`M${98+82*j} 28v30`)+arr(`M${98+82*j} 173v-25`)),
    dot(118,33,6,pine)+text(180,39,'气随血行')][i];
   body+=text(180,191,['气能生血','气能行血','气能摄血','血能载气'][i]);
   break;
 }
 case 'liuyin':
 case 'prevention':{
   const health=id==='prevention', cold=health&&i===0, hot=!health&&i===1, rain=i===2&&!health, wind=!health&&i===3;
   body=sun(253,48,hot?38:19)+curve('M4 126Q58 103 93 70L139 104L212 65L324 110L356 120V149H4Z','none',0,cold?'#bbcdcf':'#b8cbb6')+
   curve('M4 134Q110 83 215 125T356 112V151H4Z','none',0,cold?paper:health&&i===1?sand:'#86a48b');
   if(wind||i===0&&!health) body+=range(wind?3:1,j=>curve(`M25 ${34+j*18}h${64+j*26}q22 0 15 -12q-5 -6 -10 0`,pine));
   if(rain||cold)body+=range(15,j=>{const x=35+(j%5)*34,y=26+Math.floor(j/5)*23;return rain?curve(`M${x} ${y}l-6 13`,pine,2):dot(x,y,3,paper)});
   if(hot)body+=range(4,j=>curve(`M${42+27*j} 90q-9 -12 0 -25t0 -25`,rust,2.5));
   if(health&&i===1)body+=curve('M23 134q80 -31 139 4t132 -6','#849e99',7);
   body+=dog(203,141,1)+(health&&i===2?dog(102,141,.62):'');
   body+=text(180,184,health?[ '夏 → 冬','湿润 → 干燥','幼畜与成年动物'][i]:[ '夏热 · 六气','过热 · 超出适应范围','暑与湿同时出现','风 · 四季皆有'][i],hot?rust:pine,18);
   break;
 }
 case 'sizhen':{
   const icons=[
    curve('M25 93Q90 18 155 93Q90 165 25 93Z',pine,3,paper)+dot(90,93,31,pine)+dot(90,93,17,'#183936')+dot(102,82,6,paper),
    curve('M49 87C43 7 158 18 131 91C123 115 110 107 108 136C104 167 61 169 60 134M65 80C72 39 135 51 108 91Q89 103 88 124M65 87Q98 90 77 107',pine,5),
    curve('M28 48Q28 33 43 33H140Q152 33 152 48V100Q152 115 136 115H83L55 140V115H43Q28 115 28 100Z',pine,3,paper)+range(3,j=>dot(60+j*30,75,5,rust)),
    range(3,j=>curve(`M26 ${60+36*j}h23q9 0 16 -${10+6*j}t15 ${10+6*j}h18q10 0 16 -${10+6*j}t15 ${10+6*j}h24`,j===1?rust:pine,3))
   ];
   body=icons[i]+text(252,62,from)+tag(252,98,to,rust,110)+text(252,147,['舌质与舌苔','声音与气味','起病时间','轻、中、重'][i]);
   break;
 }
 case 'bagang':
   body=tag(116,25,'阳',i===3?rust:pale)+tag(279,25,'阴',i===3?pine:pale)+
    ['病位','病性','盛衰'].map((s,j)=>{
     const y=j*49+69,on=i===3||i===j;
     return text(31,y+6,s,i===j?rust:quiet)+curve(`M135 ${y}H263`,on?'#ad8d61':'#c8d1c6')+
       tag(116,y,'表热实'[j],on?rust:pale,54)+tag(279,y,'里寒虚'[j],on?pine:pale,54);
    }).join('');
   break;
 case 'formula':
   body=curve('M42 103Q64 163 180 163T318 103Z',pine,2,pale)+curve('M42 103H318',pine,4)+
    ['君','臣','佐','使'].map((s,j)=>{
      const x=63+j*78;
      return tag(x,29,['麻黄','桂枝','杏仁','甘草'][j],i===j?rust:pale,68)+curve(`M${x} 46v14`,quiet)+dot(x,81,19,i===j?rust:pine)+text(x,87,s,paper,18);
    }).join('')+text(180,137,action)+text(180,191,'麻黄汤',pine,17);
 }
 return `<svg viewBox="0 0 360 204" role="img" aria-label="${title}，${from}，${action}，${to}">
 <defs><marker id="dir" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="${rust}"/></marker></defs>${body}</svg>`;
};
