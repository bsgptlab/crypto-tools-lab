/*! tools-lab-share.js - URL state, Copy link, cross-tool chain links. No dependencies. */
(function(w,d){'use strict';
var NUM=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i,TOK=/^[A-Za-z0-9 ._-]{1,24}$/,ROW=/^[\d.eE+-]{1,24}:[\d.eE+-]{1,24}$/,cfg,busy=0;
function el(f){return typeof f.el=='function'?f.el():d.getElementById(f.id||f.n)}
function fire(e){e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}
function okNum(v){return NUM.test(v)&&isFinite(Number(v))}
function clean(f,v){if(v==null)return null;v=String(v).trim();var t=f.t||'n';if(!v||v.length>(t=='rows'?600:32))return null;
if(t=='enum')return f.v.indexOf(v)>-1?v:null;if(t=='text')return TOK.test(v)?v:null;
if(t=='rows'){var p=v.split(',').slice(0,30);for(var i=0;i<p.length;i++){if(!ROW.test(p[i]))return null;var ab=p[i].split(':');if(!isFinite(+ab[0])||!isFinite(+ab[1]))return null}return p.join(',')}
if(!okNum(v))return null;if(f.min!=null&&+v<f.min)return null;if(f.max!=null&&+v>f.max)return null;return v}
function read(f){if(f.get)return f.get();var e=el(f);return e?e.value:''}
function write(f,v){if(f.set)return f.set(v);var e=el(f);if(e&&!e.disabled){e.value=v;fire(e)}}
function load(){var q=new URLSearchParams(w.location.search),j=[];cfg.fields.forEach(function(f){if(q.has(f.n)){var v=clean(f,q.get(f.n));if(v!==null)j.push([f,v])}});
j.sort(function(a,b){return(b[0].t=='enum')-(a[0].t=='enum')});busy=1;j.forEach(function(x){write(x[0],x[1])});busy=0;if(cfg.afterLoad)cfg.afterLoad()}
function query(){var q=new URLSearchParams(w.location.search);cfg.fields.forEach(function(f){var v=clean(f,read(f));if(v===null||(f.skip!=null&&String(f.skip)===v))q.delete(f.n);else q.set(f.n,v)});return q.toString()}
function sync(){if(busy||!w.history||!w.history.replaceState)return;var s=query();try{w.history.replaceState(w.history.state,'',w.location.pathname+(s?'?'+s:'')+w.location.hash)}catch(e){}}
function shareUrl(){var s=query();return w.location.origin+w.location.pathname+(s?'?'+s:'')}
function fbCopy(t){var a=d.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;opacity:0';d.body.appendChild(a);a.select();var ok=0;try{ok=d.execCommand('copy')}catch(e){}d.body.removeChild(a);return ok}
function say(b,m){var o=b.getAttribute('data-l')||b.textContent;b.setAttribute('data-l',o);b.textContent=m;clearTimeout(b._t);b._t=setTimeout(function(){b.textContent=o},1600)}
function copy(b){var u=shareUrl();if(navigator.clipboard&&navigator.clipboard.writeText&&w.isSecureContext!==false){navigator.clipboard.writeText(u).then(function(){say(b,'Copied')},function(){say(b,fbCopy(u)?'Copied':'Copy failed')})}else say(b,fbCopy(u)?'Copied':'Copy failed')}
function chainUrl(path,map,extra){var q=new URLSearchParams,by={};cfg.fields.forEach(function(f){by[f.n]=f});
Object.keys(map||{}).forEach(function(s){var f=by[s];if(!f)return;var v=clean(f,read(f));if(v!==null&&!(f.skip!=null&&String(f.skip)===v))q.set(map[s],v)});
Object.keys(extra||{}).forEach(function(k){var x=extra[k],v=clean(typeof x=='object'?x:{t:'enum',v:[String(x)]},typeof x=='object'?x.value:x);if(v!==null)q.set(k,v)});
var s=q.toString();return path+(s?'?'+s:'')}
function ui(){var h=cfg.mount?d.querySelector(cfg.mount):d.querySelector('.actions');if(!h)return;
if(cfg.copyButton!==false){var ex=typeof cfg.copyButton=='string'?d.querySelector(cfg.copyButton):null,b=ex;
if(!b){b=d.createElement('button');b.type='button';b.className='btn btn-secondary';b.textContent='Copy link';b.setAttribute('aria-label','Copy link to this calculation');h.appendChild(b)}
var live=d.createElement('span');live.setAttribute('role','status');live.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';h.appendChild(live);
b.addEventListener('click',function(e){e.preventDefault();copy(b);setTimeout(function(){live.textContent=b.textContent},60)})}
(cfg.chains||[]).forEach(function(c){var a=d.createElement('a');a.className='btn btn-secondary tls-chain';a.textContent=c.label;
function u(){a.setAttribute('href',chainUrl(c.path,c.map,c.extra))}u();a.addEventListener('click',u);a.addEventListener('focus',u);d.addEventListener('input',u);d.addEventListener('change',u);d.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('button'))setTimeout(u,0)});h.appendChild(a)})}
function init(o){cfg=o||{};cfg.fields=(cfg.fields||[]).map(function(f){return typeof f=='string'?{n:f}:f});load();
d.addEventListener('input',sync);d.addEventListener('change',sync);
d.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('button'))setTimeout(sync,0)});
ui();sync()}
w.ToolsLabShare={init:init,chainUrl:chainUrl,shareUrl:shareUrl,syncUrl:sync};
})(window,document);
