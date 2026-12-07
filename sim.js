/* Simulation engine: renders SAP-style screens from data and replays a step script at any time t. */
(function(){
var W=window.WORLD||{};var SIM=window.SIM={screens:{},pops:{}};
function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function D(id){return ' data-id="'+id+'"'}
function H(S,id){return S.hl.indexOf(id)>-1?' hl':''}
function V(S,id,def){return S.f[id]!==undefined?S.f[id]:(def==null?'':def)}
function C(S,id){return S.focus===id?' cur':''}
function fields(S,list){var h='<table class="fl">';list.forEach(function(f){
 if(f.check){h+='<tr><td colspan="2"><span class="ck'+H(S,f.id)+'"'+D(f.id)+'>'+(V(S,f.id,f.on?'x':'')?'&#10003;':'')+'</span>'+E(f.label)+'</td></tr>';return}
 h+='<tr><td><label>'+E(f.label)+'</label></td><td><span class="in'+(f.sm?' sm':'')+C(S,f.id)+H(S,f.id)+'"'+D(f.id)+'>'+E(V(S,f.id,f.value))+'</span>'+(f.note?' <span style="color:#5b6678">'+E(f.note)+'</span>':'')+'</td></tr>'});
 return h+'</table>'}
function gui(S,sc,inner){var tb=(sc.tb||[]).map(function(b){return '<span class="ab'+(b.sep?'':'')+H(S,b.id)+'"'+D(b.id)+'>'+E(b.label)+'</span>'}).join('');
 var st=S.status?'<i></i>'+E(S.status[1]):'<i></i>';
 return '<div class="gui"><div class="tt"><b>'+E(sc.title)+'</b><span>'+E(sc.sys||W.sys)+' ('+E(W.client)+') &middot; '+E(W.company)+'</span></div>'
 +'<div class="mb"><span>Menu</span><span>Edit</span><span>Favorites</span><span>Extras</span><span>System</span><span>Help</span></div>'
 +'<div class="tb"><span class="ic'+H(S,'enter')+'"'+D('enter')+'>&#10003;</span><span class="in cmd'+C(S,'cmd')+H(S,'cmd')+'"'+D('cmd')+' style="min-width:170px">'+E(V(S,'cmd',''))+'</span><span class="ic">&#9664;</span><span class="ic">&#9650;</span><span class="sep"></span>'+tb+'</div>'
 +'<div class="body">'+inner+(S.popup&&SIM.pops[S.popup]?pop(S,SIM.pops[S.popup]):'')+'</div><div class="sb '+(S.status?S.status[0]:'')+'">'+st+'</div></div>'}
function pop(S,p){return '<div class="pop"><div class="ph">'+E(p.title)+'</div><div class="pb">'+(p.lines||[]).map(function(l,i){return '<div'+D('pl'+i)+' class="'+H(S,'pl'+i).trim()+'" style="padding:2px 0">'+E(l)+'</div>'}).join('')+(p.fields?fields(S,p.fields):'')+'</div><div class="pf">'+(p.buttons||[]).map(function(b){return '<span class="ab'+H(S,b.id)+'"'+D(b.id)+'>'+E(b.label)+'</span>'}).join('')+'</div></div>'}
var K={
 'gui:sel':function(S,sc){return gui(S,sc,'<h3>'+E(sc.heading||sc.title)+'</h3>'+fields(S,sc.fields||[]))},
 'gui:easy':function(S,sc){return gui(S,sc,'<h3>SAP Easy Access</h3><div class="tree"><div><b>Favorites</b></div><div><b>SAP menu</b></div>'+(sc.items||[]).map(function(i){return '<div class="l'+i[0]+'">'+E(i[1])+'</div>'}).join('')+'</div>')},
 'gui:alv':function(S,sc){var rows=sc.rows||[],h='<h3>'+E(sc.heading||sc.title)+'</h3><table class="alv"><tr>'+sc.cols.map(function(c){return '<th>'+E(c)+'</th>'}).join('')+'</tr>';
  rows.forEach(function(r,i){var cls=(r.cls||'')+(S.props.sel===i?' sel':'');h+='<tr class="'+cls+H(S,'r'+i)+'"'+D('r'+i)+'>'+r.v.map(function(c,j){return '<td'+D('r'+i+'c'+j)+' class="'+H(S,'r'+i+'c'+j).trim()+'">'+E(c)+'</td>'}).join('')+'</tr>'});return gui(S,sc,h+'</table>')},
 'gui:form':function(S,sc){var tab=S.props.tab||(sc.tabs&&sc.tabs[0].id),h='<h3>'+E(sc.heading||sc.title)+'</h3>';
  if(sc.top)h+=fields(S,sc.top);
  if(sc.tabs){h+='<div class="tabs">'+sc.tabs.map(function(t){return '<span class="'+(t.id===tab?'on':'')+H(S,'tab-'+t.id)+'"'+D('tab-'+t.id)+'>'+E(t.label)+'</span>'}).join('')+'</div><div class="tpanel">'+fields(S,(sc.tabFields||{})[tab]||[])+'</div>'}
  else h+=fields(S,sc.fields||[]);return gui(S,sc,h)},
 'gui:log':function(S,sc){var h='<h3>'+E(sc.heading||sc.title)+'</h3><div class="logl">'+(sc.head?'<div class="hd">'+sc.head.map(E).join('&nbsp;&nbsp;&nbsp;')+'</div>':'')+(sc.lines||[]).map(function(l,i){return '<div class="'+(l.cls||'')+H(S,'l'+i)+'"'+D('l'+i)+'>'+(l.a?'<span>'+E(l.a)+'</span>':'')+'<span>'+E(l.t)+'</span></div>'}).join('')+'</div>';return gui(S,sc,h)},
 'logon':function(S,sc){return '<div class="logon"><div class="card"><h3>'+E(W.company)+' &middot; '+E(sc.title||'System logon')+'</h3>'+fields(S,sc.fields)+'<div style="margin-top:12px"><span class="ab'+H(S,'go')+'"'+D('go')+'>Log on</span></div></div>'+(S.popup&&SIM.pops[S.popup]?'<div style="position:absolute;inset:0">'+pop(S,SIM.pops[S.popup])+'</div>':'')+'</div>'},
 'web:table':function(S,sc){var rows=(W.tickets||[]).map(function(t){return t.slice()});
  var rank={P1:1,P2:2,P3:3,P4:4};if(S.props.sorted)rows.sort(function(a,b){return rank[a[1]]-rank[b[1]]||b[2]-a[2]});
  var cnt={P1:0,P2:0,P3:0,P4:0};rows.forEach(function(r){cnt[r[1]]++});
  var h='<div class="chips">'+['P1','P2','P3','P4'].map(function(p){return '<div class="chip'+H(S,'c-'+p.toLowerCase())+'"'+D('c-'+p.toLowerCase())+'><b>'+cnt[p]+'</b>'+p+'</div>'}).join('')+'<div class="chip"><b>'+rows.length+'</b>Total</div></div>';
  h+='<table class="tix"><tr><th>Ticket</th><th class="sortb'+H(S,'sort-pri')+'"'+D('sort-pri')+'>Priority</th><th>Age</th><th>Summary</th><th>Response target</th></tr>';
  rows.forEach(function(r,i){var age=Math.floor(r[2]/60)+'h '+('0'+(r[2]%60)).slice(-2)+'m';if(r[2]>=1440)age=Math.round(r[2]/1440)+' day';
   h+='<tr class="'+H(S,'r'+i).trim()+'"'+D('r'+i)+'><td>'+r[0]+'</td><td class="'+r[1].toLowerCase()+'">'+r[1]+'</td><td>'+age+'</td><td>'+E(r[3])+'</td><td class="'+(r[4]==='BREACHED'?'br':'')+H(S,'sla-'+r[0].slice(4)).trim()+'"'+D('sla-'+r[0].slice(4))+'>'+r[4]+'</td></tr>'});
  return '<div class="web"><div class="wh"><b>'+E(W.company)+' Service Desk</b><span>Queue: SAP Security support &middot; '+E(sc.when||'')+'</span></div><div class="wb">'+h+'</table></div></div>'},
 'web:notes':function(S,sc){var h='<h3>'+E(sc.heading)+'</h3>';(sc.static||[]).forEach(function(s,i){h+='<div class="lbl'+H(S,'s'+i)+'"'+D('s'+i)+'>'+E(s[0])+'</div><div class="in ta'+H(S,'s'+i)+'" style="min-height:0">'+E(s[1])+'</div>'});
  (sc.areas||[]).forEach(function(a){h+='<div class="lbl">'+E(a.label)+'</div><div class="in ta'+C(S,a.id)+H(S,a.id)+'"'+D(a.id)+' style="min-height:'+(a.h||110)+'px">'+E(V(S,a.id,''))+'</div>'});
  return '<div class="web"><div class="wh"><b>'+E(sc.app||'Notebook')+'</b><span>'+E(sc.when||'')+'</span></div><div class="wb">'+h+'</div></div>'},
 'web:talk':function(S,sc){return '<div class="web"><div class="wh"><b>'+E(sc.app||'Conversation')+'</b><span>'+E(sc.when||'')+'</span></div><div class="wb"><h3>'+E(sc.heading)+'</h3><div class="talk">'+(S.props.lines||[]).map(function(l,i){return '<div class="bub '+(l.me?'me':'o')+H(S,'b'+i)+'"'+D('b'+i)+'><small>'+E(l.who)+'</small>'+E(l.text)+'</div>'}).join('')+'</div></div></div>'}
};

function nwBtns(S,list){return list&&list.length?'<div style="margin:8px 0;display:flex;gap:8px;flex-wrap:wrap">'+list.map(function(b){return '<span class="ab'+H(S,b.id)+'"'+D(b.id)+'>'+E(b.label)+'</span>'}).join('')+'</div>':''}
function nwGrid(S,sc){var h='';if(sc.fields)h+=fields(S,sc.fields);h+=nwBtns(S,sc.btns);
 h+='<table class="alv"><tr>'+sc.cols.map(function(c){return '<th>'+E(c)+'</th>'}).join('')+'</tr>';
 (sc.rows||[]).forEach(function(r,i){var cls=(r.cls||'')+(S.props.sel===i&&sc.sel!==false?' sel':'');h+='<tr class="'+cls+H(S,'r'+i)+'"'+D('r'+i)+'>'+r.v.map(function(c,j){return '<td'+D('r'+i+'c'+j)+' class="'+H(S,'r'+i+'c'+j).trim()+'">'+E(c)+'</td>'}).join('')+'</tr>'});
 return h+'</table>'}
function nwFrame(S,sc,inner){var m=S.status?'<div class="nmsg '+S.status[0]+'">'+E(S.status[1])+'</div>':'';
 return '<div class="web"><div class="wh"><b>'+E(sc.app||'NetWeaver Business Client · GRC Access Control')+'</b><span>'+E(sc.when||('GQP ('+W.client+') · '+W.company))+'</span></div><div class="wb" style="position:relative"><h3>'+E(sc.heading||'')+'</h3>'+inner+(S.popup&&SIM.pops[S.popup]?pop(S,SIM.pops[S.popup]):'')+m+'</div></div>'}
K['nw:grid']=function(S,sc){return nwFrame(S,sc,nwGrid(S,sc))};
K['nw:form']=function(S,sc){var tab=S.props.tab||(sc.tabs&&sc.tabs[0].id),h='';
 if(sc.top)h+=fields(S,sc.top);
 if(sc.tabs){h+='<div class="tabs">'+sc.tabs.map(function(t){return '<span class="'+(t.id===tab?'on':'')+H(S,'tab-'+t.id)+'"'+D('tab-'+t.id)+'>'+E(t.label)+'</span>'}).join('')+'</div><div class="tpanel">'+(sc.tabGrid&&sc.tabGrid[tab]?nwGrid(S,sc.tabGrid[tab]):fields(S,(sc.tabFields||{})[tab]||[]))+'</div>'}
 else if(sc.fields)h+=fields(S,sc.fields);
 (sc.areas||[]).forEach(function(a){h+='<div class="lbl">'+E(a.label)+'</div><div class="in ta'+C(S,a.id)+H(S,a.id)+'"'+D(a.id)+' style="min-height:'+(a.h||50)+'px">'+E(V(S,a.id,''))+'</div>'});
 return nwFrame(S,sc,h+nwBtns(S,sc.btns))};

SIM.tx=function(code,screen,say1,say2){return [{type:{f:'cmd',s:'/n'+code},say:say1||('Type slash n '+code+' in the command field.')},{key:'Enter',then:{go:screen},say:say2||'Press Enter.'}]};
K['web:tiles']=function(S,sc){var h='<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:6px">'+(sc.tiles||[]).map(function(t){var miss=S.props['hide_'+t.id];return miss?'':'<div class="tile'+H(S,t.id)+'"'+D(t.id)+'><b>'+E(t.label)+'</b><span>'+E(t.sub||'')+'</span></div>'}).join('')+'</div>'+(S.popup&&SIM.pops[S.popup]?pop(S,SIM.pops[S.popup]):'');
 return '<div class="web"><div class="wh"><b>'+E(sc.app||'Fiori launchpad')+'</b><span>'+E(sc.when||'')+'</span></div><div class="wb" style="position:relative"><h3>'+E(sc.heading||'')+'</h3>'+h+(S.status?'<div class="nmsg '+S.status[0]+'">'+E(S.status[1])+'</div>':'')+'</div></div>'};
SIM.add=function(day){for(var k in day.screens)SIM.screens[k]=day.screens[k];for(var p in (day.pops||{}))SIM.pops[p]=day.pops[p]};
SIM.est=function(a){var n=a.say?a.say.split(/\s+/).length/2.4+0.4:0,min=a.d||(a.type?a.type.s.length*0.06+0.6:a.click?1.4:a.key?0.9:1.2);return Math.max(n,min)};
SIM.cues=function(step,real){var t=0,out=[];step.acts.forEach(function(a,i){var d=real&&real[i]?real[i][1]:SIM.est(a);out.push([t,d]);t+=d});out.total=t+0.8;return out};
function clamp(x,a,b){return Math.max(a,Math.min(b,x))}
SIM.stateAt=function(step,cues,t){var S={screen:null,props:{},f:{},hl:[],status:null,popup:null,cur:null,focus:null,clickAge:99,key:null,cap:''};
 for(var i=0;i<step.acts.length;i++){var a=step.acts[i],c=cues[i];if(c[0]>t)break;var dt=t-c[0],dur=c[1];
  if(a.say)S.cap=a.say;
  if(a.go){S.screen=a.go;S.hl=[];S.popup=null;S.focus=null;delete S.f.cmd;if(a.status===undefined)S.status=null}
  if(a.p)for(var k in a.p)S.props[k]=a.p[k];
  if(a.popup!==undefined){S.popup=a.popup;S.hl=[]}
  if(a.status)S.status=a.status;
  if(a.hl)S.hl=a.hl;
  if(a.type){var s=a.type.s,pr=clamp(dt/Math.max(.4,Math.min(dur-.2,s.length*.06+.4)),0,1);S.f[a.type.f]=s.slice(0,Math.round(s.length*pr));S.cur=a.type.f;S.focus=pr<1?a.type.f:null}
  if(a.fill)for(var f in a.fill)S.f[f]=a.fill[f];
  if(a.add){S.props.lines=(S.props.lines||[]).concat([a.add]);S.cur='b'+(S.props.lines.length-1)}
  if(a.click){S.cur=a.click;if(dt>=.7){S.clickAge=dt-.7;var th=a.then;if(th){if(th.go){S.screen=th.go;S.hl=[];S.popup=null;S.focus=null;delete S.f.cmd;S.status=th.status||null}if(th.p)for(var k2 in th.p)S.props[k2]=th.p[k2];if(th.popup!==undefined)S.popup=th.popup;if(th.status)S.status=th.status}}}
  if(a.key){S.cur=a.cur||'enter';if(dt<1.2)S.key=a.key;if(dt>=.5&&a.then){var th2=a.then;if(th2.go){S.screen=th2.go;S.hl=[];S.popup=null;S.focus=null;delete S.f.cmd;S.status=th2.status||null}if(th2.p)for(var k3 in th2.p)S.props[k3]=th2.p[k3];if(th2.status)S.status=th2.status}}
  if(a.cur&&!a.key)S.cur=a.cur}
 return S};
K['shot']=function(S,sc){var b=sc.box;return '<div class="shot"><img src="shots/'+sc.src+'.webp" alt="">'+(b?'<i style="left:'+(b[0]/19.2)+'%;top:'+(b[1]/10.2)+'%;width:'+(b[2]/19.2)+'%;height:'+(b[3]/10.2)+'%"></i>':'')+'<em>Real SAP screen</em></div>'};
SIM.html=function(S){var sc=SIM.screens[S.screen];if(!sc)return '';var f=K[sc.kind];var h=f?f(S,sc):'';if(S.key)h+='<div class="keyf">'+E(S.key)+'</div>';return h};
SIM.cursorSvg='<svg width="22" height="22" viewBox="0 0 22 22"><path d="M3 2l14 8-6 1.5L8 18z" fill="#fff" stroke="#111" stroke-width="1.5" stroke-linejoin="round"/></svg>';
})();
