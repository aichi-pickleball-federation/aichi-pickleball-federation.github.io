/* 加盟サークル一覧（kamei/）：件数の表示と、地域でしぼるボタン。
   一覧の「地域」の文字から自動で分けるので、サークルを足してもここは直さなくてよい。
   件数の数字は Number Flow（数字が回って切り替わる部品）で出す。読めないときは、ふつうの数字のまま動く */
const AREAS={
  '名古屋':['名古屋市'],
  '尾張':['一宮市','瀬戸市','春日井市','犬山市','江南市','小牧市','稲沢市','尾張旭市','岩倉市','豊明市','日進市','清須市','北名古屋市','長久手市','津島市','愛西市','弥富市','あま市','東郷町','豊山町','大口町','扶桑町','大治町','蟹江町','飛島村'],
  '知多':['半田市','常滑市','東海市','大府市','知多市','阿久比町','東浦町','南知多町','美浜町','武豊町'],
  '西三河':['岡崎市','碧南市','刈谷市','豊田市','安城市','西尾市','知立市','高浜市','みよし市','幸田町'],
  '東三河':['豊橋市','豊川市','蒲郡市','新城市','田原市','設楽町','東栄町','豊根村']
};
const list=document.querySelector('#list ul.circles'),items=list?[...list.children]:[];
const total=document.getElementById('count');
if(total&&items.length){total.querySelector('b').textContent=items.length;total.hidden=false;}
function areasOf(li){
  const t=[...li.querySelectorAll('dd')].map(d=>d.textContent).join(' ');
  const rest=t.replaceAll('北名古屋市','');
  return Object.keys(AREAS).filter(a=>AREAS[a].some(c=>(c==='北名古屋市'?t:rest).includes(c)));
}
if(items.length>6){
  const map=new Map(items.map(li=>[li,areasOf(li)]));
  const box=document.createElement('div');box.className='filter';box.setAttribute('role','group');box.setAttribute('aria-label','地域でしぼる');
  const line=document.createElement('div');line.className='fcount';
  let num=document.createElement('b');num.setAttribute('aria-hidden','true');
  const unit=document.createElement('span');unit.setAttribute('aria-hidden','true');unit.textContent='サークル';
  const say=document.createElement('span');say.className='vh';say.setAttribute('role','status');
  const order=document.createElement('span');order.className='forder';order.textContent='表示は加盟順';
  line.append(num,unit,order,say);
  const names=['すべて',...Object.keys(AREAS).filter(a=>items.some(li=>map.get(li).includes(a)))];
  const hit=a=>a==='すべて'?items:items.filter(li=>map.get(li).includes(a));
  const btns=names.map(a=>{
    const b=document.createElement('button');b.type='button';b.className='fbtn';b.textContent=a;
    const n=document.createElement('small');n.textContent=hit(a).length;b.append(n);
    b.addEventListener('click',()=>pick(a,true));box.append(b);return b;
  });
  let shown=items.length;
  function show(){if(num.update)num.update(shown);else num.textContent=shown;}
  function pick(a,spoken){
    const on=new Set(hit(a));
    items.forEach(li=>{li.hidden=!on.has(li);});
    btns.forEach((b,i)=>b.setAttribute('aria-pressed',names[i]===a));
    shown=on.size;show();
    if(spoken)say.textContent=a+'：'+on.size+'サークルを表示しています';
  }
  list.before(box,line);pick('すべて',false);
  import('./vendor/number-flow-0.6.2.js').then(()=>{
    const f=document.createElement('number-flow');f.setAttribute('aria-hidden','true');
    num.replaceWith(f);num=f;show();
  }).catch(()=>{});
}
