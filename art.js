let iceSerial=0;
function iceArt(style,hero=false){
  const id='ice'+(++iceSerial);
  const palette={mango:['#fff2c8','#f2bc62'],yogurt:['#fff8e8','#e9d7a9'],berry:['#fff1e4','#eab9a7'],bean:['#fff9ed','#e6cfbc'],matcha:['#e4eccb','#a4b889'],purple:['#efe4f4','#b79ac6'],pearl:['#fff2de','#d5b493'],taro:['#f4e8fb','#c7afd7'],coconut:['#f4fbef','#bedbc9']};
  const [cream,shade]=palette[style]||palette.mango;
  const cube=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-19 -8 L1 -17 L21 -7 L0 3Z" fill="#ffe18a" stroke="#e6a335" stroke-width="1.2"/><path d="M-19 -8 L0 3 L0 22 L-19 10Z" fill="#f6ad31"/><path d="M0 3 L21 -7 L20 12 L0 22Z" fill="#e89423"/><path d="M-13 -8 L1 -13 L13 -7" stroke="#fff0b1" stroke-width="2" fill="none"/></g>`;
  const bean=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-10 -3 Q-7 -12 3 -10 Q15 -7 11 3 Q7 12 -3 9 Q-13 8 -10 -3Z" fill="#a84c4d" stroke="#813a40" stroke-width="1.5"/><path d="M-5 -5 Q0 -9 5 -5" fill="none" stroke="#e59483" stroke-width="2.5" stroke-linecap="round"/></g>`;
  const pearl=(x,y,c)=>`<g transform="translate(${x} ${y})"><circle r="11" fill="${c}" stroke="#78594f" stroke-opacity=".35" stroke-width="1.2"/><ellipse cx="-3.5" cy="-4" rx="4" ry="2.5" fill="#fff" opacity=".55"/></g>`;
  const coconut=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-12 -8 L7 -12 L16 -3 L-4 3Z" fill="#fffef2" stroke="#acd2bc"/><path d="M-12 -8 L-4 3 L-4 16 L-12 5Z" fill="#c5dfc9"/><path d="M-4 3 L16 -3 L16 9 L-4 16Z" fill="#dcebdd"/></g>`;
  const berry=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-15 -8 Q0 -19 15 -8 Q21 1 2 20 Q-1 23 -6 17 Q-22 1 -15 -8Z" fill="#e96a70" stroke="#bf4e58" stroke-width="1.5"/><path d="M-11 -11 L-3 -15 L1 -10 L8 -16 L12 -9 L2 -7Z" fill="#72a078"/><g fill="#ffe5a4"><ellipse cx="-8" cy="-2" rx="1.3" ry="2"/><ellipse cx="5" cy="0" rx="1.3" ry="2"/><ellipse cx="-2" cy="9" rx="1.3" ry="2"/></g></g>`;
  const cluster=(fn,pts)=>pts.map(p=>fn(...p)).join('');
  let top='';
  if(['mango','yogurt','berry'].includes(style)){
    top=cluster(cube,[[199,78,-15],[229,65,10],[257,76,-8],[282,87,15],[216,93,8],[247,96,-10],[271,105,6],[188,106,-14]]);
    if(style==='berry')top+=cluster(berry,[[165,98,-25],[296,104,20],[234,54,-15]]);
    if(style==='yogurt')top+='<path d="M173 115 Q203 100 236 112 T304 115" stroke="#fffdf5" stroke-width="8" fill="none" stroke-linecap="round"/>';
  }else if(['bean','matcha','purple'].includes(style)){
    top=cluster(bean,[[190,89,-20],[213,72,10],[235,64,-10],[254,75,30],[278,88,-25],[294,105,10],[264,106,0],[238,94,-15],[213,105,20],[183,112,-5]]);
    if(style==='purple')top+=cluster((x,y)=>pearl(x,y,'#805b8c'),[[170,119],[193,128],[217,120],[244,128],[274,121],[298,126]]);
  }else if(style==='pearl')top=cluster((x,y)=>pearl(x,y,'#694337'),[[185,102],[203,83],[224,69],[244,78],[265,85],[287,99],[210,111],[234,103],[257,114],[279,119],[300,119]]);
  else if(style==='taro')top=cluster((x,y,r)=>pearl(x,y,r?'#ac88bf':'#e5a45d'),[[185,100,1],[204,81,0],[225,70,1],[245,79,0],[265,89,1],[287,103,0],[211,110,1],[236,105,1],[260,117,0],[295,120,1]]);
  else top=cluster(coconut,[[186,100,-10],[205,80,12],[230,68,-7],[254,79,16],[278,91,-10],[212,108,20],[240,103,-8],[264,116,5],[293,116,-12]]);
  const ribbons=Array.from({length:20},(_,i)=>{
    const y=58+i*6.1,spread=22+i*3.6;
    return `<path d="M${240-spread} ${y+4} Q${218-i*2} ${y-5} 240 ${y} T${240+spread} ${y+3}" stroke="${i%3===0?shade:'#fffdf5'}" stroke-width="${i%3===0?2.3:3.6}" opacity=".72" fill="none" stroke-linecap="round"/>`;
  }).join('');
  const flakes=Array.from({length:100},(_,i)=>{
    const x=128+(i*47%223),y=55+(i*31%135);
    return `<path d="M${x} ${y} l${4+i%5} -2" stroke="${i%3? '#fffdf5':shade}" stroke-width="1.5" opacity=".58" stroke-linecap="round"/>`;
  }).join('');
  return `<svg class="ice-art ${hero?'hero-art':''}" viewBox="0 0 480 340" role="img" aria-label="手繪雪花冰插畫" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id}bowl" x2=".8" y2="1"><stop stop-color="#e1f6f0"/><stop offset=".48" stop-color="#9acac6"/><stop offset="1" stop-color="#629f9d"/></linearGradient>
      <linearGradient id="${id}snow" x2=".7" y2="1"><stop stop-color="${cream}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
      <radialGradient id="${id}shadow"><stop stop-color="#596b6a" stop-opacity=".28"/><stop offset="1" stop-color="#596b6a" stop-opacity="0"/></radialGradient>
      <clipPath id="${id}clip"><path d="M115 173 Q119 154 134 143 Q129 127 150 119 Q145 104 169 98 Q169 84 189 80 Q196 66 214 65 Q226 47 240 51 Q255 46 269 66 Q292 67 298 85 Q321 89 324 108 Q348 119 342 138 Q360 152 365 174 Q247 211 115 173Z"/></clipPath>
    </defs>
    ${hero?`<g fill="#f6bf64"><path d="M75 77 l4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 12 -4Z"/><path d="M405 106 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3Z"/></g><g fill="none" stroke="#8dbbb7" stroke-width="2" stroke-linecap="round"><path d="M91 174 l-9 -10 m9 10 l-13 2 m13 -2 l-3 13"/><path d="M382 66 l-7 -11 m7 11 l-13 0 m13 0 l2 12"/></g>`:''}
    <ellipse cx="240" cy="293" rx="158" ry="25" fill="url(#${id}shadow)"/>
    <path d="M204 269 Q211 284 196 288 Q240 305 284 288 Q269 283 276 269Z" fill="url(#${id}bowl)" stroke="#6fa8a5" stroke-width="2"/>
    <path d="M91 173 Q105 244 158 264 Q240 299 322 264 Q375 244 389 173Z" fill="url(#${id}bowl)" stroke="#6da5a1" stroke-width="2.5"/>
    <g fill="none" stroke="#effcf5" stroke-width="4" opacity=".62"><path d="M111 193 Q124 245 166 258 M139 201 Q152 260 188 268 M177 211 Q188 269 211 274 M219 216 Q220 260 229 278 M260 215 Q260 256 251 278 M302 209 Q294 256 273 272 M340 201 Q329 249 301 265 M369 190 Q360 230 333 249"/></g>
    <ellipse cx="240" cy="173" rx="150" ry="43" fill="#e4f5e9" stroke="#6da5a1" stroke-width="2.5"/>
    <path d="M115 173 Q119 154 134 143 Q129 127 150 119 Q145 104 169 98 Q169 84 189 80 Q196 66 214 65 Q226 47 240 51 Q255 46 269 66 Q292 67 298 85 Q321 89 324 108 Q348 119 342 138 Q360 152 365 174 Q247 211 115 173Z" fill="url(#${id}snow)" stroke="${shade}" stroke-width="2"/>
    <g clip-path="url(#${id}clip)">${ribbons}${flakes}</g>
    ${top}
    <path d="M94 177 Q115 211 240 218 Q365 211 386 177" stroke="#f2fff8" stroke-width="4" fill="none" opacity=".9"/>
  </svg>`;
}
const logoArt=`<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="48" height="48" rx="14" fill="#39877f"/><g stroke="#fff6df" stroke-width="2" stroke-linecap="round" fill="none"><path d="M24 7 v18 M16 11 l16 10 M16 21 l16 -10 M20 9 l4 4 4 -4 M18 11 l1 5 -5 1 M30 11 l-1 5 5 1 M10 29 q14 16 28 0Z M9 29 h30 M19 40 h10"/></g></svg>`;
