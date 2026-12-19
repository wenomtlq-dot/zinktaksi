(function(){try{
var U='https://otoreklam.tektaksi34.xyz/s/say/zink';
var L=null,S=null;try{L=window.localStorage}catch(e){}try{S=window.sessionStorage}catch(e){}
function g(s,k){try{return s?s.getItem(k):null}catch(e){return null}}
function p(s,k,v){try{if(s)s.setItem(k,v)}catch(e){}}
if(g(L,'sy_sayma')==='1'||navigator.webdriver)return;
var v=g(L,'sy_v');if(!v||!/^[a-z0-9]{6,32}$/.test(v)){v=(Date.now().toString(36)+Math.random().toString(36).slice(2,10)).slice(0,24);p(L,'sy_v',v);}
function prm(n){var m=location.search.match(new RegExp('[?&]'+n+'=([^&#]*)','i'));if(!m)return '';try{return decodeURIComponent(m[1].replace(/\+/g,' '))}catch(e){return m[1]}}
var q=location.search.toLowerCase(),r=(document.referrer||'').toLowerCase(),h=location.hostname.replace(/^www\./,'');
var k=null,w='';
if(/[?&](gclid|gbraid|wbraid|gad_source|gad_campaignid)=/.test(q)||/[?&]utm_medium=(cpc|ppc|paid)/.test(q)){k='reklam';w=(prm('utm_term')||prm('kw')).slice(0,100);}
else if(r&&r.indexOf(h)===-1){k=/google\.|googlequicksearchbox/.test(r)?'google':'diger';}
var ss=g(S,'sy_k'),ilk=0,now=Date.now();
if(k){if(ss!==k){ilk=1;}p(S,'sy_k',k);p(S,'sy_w',w);p(L,'sy_son',k+'|'+now+'|'+w);}
else if(ss){k=ss;w=g(S,'sy_w')||'';}
else{var o=(g(L,'sy_son')||'').split('|');if(o.length>=2&&now-(+o[1])<1800000){k=o[0];w=o[2]||'';}else{k='diger';ilk=1;}p(S,'sy_k',k);p(S,'sy_w',w);p(L,'sy_son',k+'|'+now+'|'+w);}
if(!ilk&&g(S,'sy_say')!=='1')ilk=1;p(S,'sy_say','1');
var gc=(prm('gclid')||prm('gbraid')||prm('wbraid')).replace(/[^A-Za-z0-9_-]/g,'').slice(0,100);
function send(t){var f=new FormData();f.append('t',t);f.append('g',t==='ziyaret'?gc:'');f.append('v',v);f.append('k',k);f.append('w',w);f.append('i',t==='ziyaret'&&ilk?'1':'0');f.append('s',location.pathname.slice(0,190));f.append('b',(document.title||'').slice(0,190));
try{if(navigator.sendBeacon&&navigator.sendBeacon(U,f))return;}catch(e){}
try{fetch(U,{method:'POST',body:f,keepalive:true,mode:'no-cors'});}catch(e){}}
send('ziyaret');
var son={};
function olay(t){var n=Date.now();if(son[t]&&n-son[t]<2000)return;son[t]=n;send(t);}
function tur(u){u=String(u||'').toLowerCase();if(u.indexOf('tel:')===0)return 'ara';if(/wa\.me\/|whatsapp\.com|whatsapp:\/\/|com\.whatsapp/.test(u))return 'wa';return null;}
document.addEventListener('click',function(e){var el=e.target;if(!el||!el.closest)return;var a=el.closest('a[href]');var t=a?tur(a.getAttribute('href')):null;if(t)olay(t);},true);
var wo=window.open;if(typeof wo==='function'){window.open=function(u){var t=tur(u);if(t)olay(t);return wo.apply(window,arguments);};}
var la=location.assign;try{location.assign=function(u){var t=tur(u);if(t)olay(t);return la.call(location,u);};}catch(e){}
}catch(e){}})();
