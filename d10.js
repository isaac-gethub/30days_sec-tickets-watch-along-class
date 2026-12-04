(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:10,title:'Fiori Caches and the Custom App Gate',
screens:{
 d10sand:{kind:'web:notes',app:'Your notebook',heading:'The cache sandwich',when:'Three layers',static:[['Browser layer','Clear with a hard refresh. Blast radius: one user, one browser.'],['Front-end server layer','Clear with the invalidate transactions. Blast radius: one user for a client cache, everybody for a global one.'],['Backend layer','Clear model and metadata cache after service changes. Blast radius: the gateway.']]},
 d10flp:{kind:'web:tiles',app:'Fiori launchpad (F4Q)',when:'Test user',heading:'Home',tiles:[{id:'t1',label:'Maintain Orders (old name)',sub:'Plant maintenance'},{id:'t2',label:'Order List',sub:'Plant maintenance'}]},
 d10flp2:{kind:'web:tiles',app:'Fiori launchpad (F4Q)',when:'After hard refresh',heading:'Home',tiles:[{id:'t1',label:'Maintain Work Orders',sub:'Plant maintenance'},{id:'t2',label:'Order List',sub:'Plant maintenance'}]},
 d10gl:{kind:'gui:sel',sys:'F4Q',title:'Invalidate caches',heading:'/UI2/INVALIDATE_GLOBAL_CACHES',fields:[{id:'ic',label:'System',value:'F4Q'},{id:'in',label:'Announced to trainer',value:'Yes, window 11:00'}],tb:[{id:'exec',label:'Execute'}]},
 d10cl:{kind:'gui:sel',sys:'F4Q',title:'Invalidate client caches',heading:'/UI2/INVALIDATE_CLIENT_CACHES',fields:[{id:'cu',label:'User',value:''}],tb:[{id:'exec',label:'Execute'}]},
 d10gw:{kind:'gui:sel',sys:'F4Q',title:'Cache cleanup',heading:'/IWFND/CACHE_CLEANUP',fields:[{id:'gc',label:'Cache',value:'Model and metadata cache'}],tb:[{id:'exec',label:'Execute'}]},
 d10chk:{kind:'nw:grid',app:'Custom app checklist',when:'App ZPM_ORDERS',heading:'Four sides of a custom UI5 app',sel:false,cols:['Side','What to verify','Status'],rows:[{v:['Front-end files','App present on F4Q, node active','OK']},{v:['Backend artifacts','Objects on S4Q','OK']},{v:['ICF node','SICF node active on F4Q','OK']},{v:['OData service','Registered in MAINT_SERVICE, system alias set','Missing alias'],cls:'bad'}]},
 d10se09:{kind:'gui:alv',title:'Transport Organizer',heading:'SE09: object list of the app transport',cols:['Object type','Name','Included?'],rows:[{v:['UI5 app','ZPM_ORDERS','Yes']},{v:['SICF','ZPM_ORDERS node','Yes']},{v:['IWSV (service)','ZPM_WORKORDER_SRV','No'],cls:'bad'},{v:['IWMO (model)','ZPM_WORKORDER','Yes']}]},
 d10nb:{kind:'web:notes',app:'Your notebook',heading:'The registration rule',when:'Write it',areas:[{id:'n1',label:'The journal sentence',h:60}]}
},
pops:{},
steps:[
{title:'Draw the cache sandwich',do:'Draw three layers (browser, front-end server, backend). For each: the clearing action and its blast radius.',acts:[{go:'d10sand',say:'Day ten. Fiori caches. Always know which layer you are clearing, and who it affects.'},
 {hl:['s0'],say:'Layer one, the browser. A hard refresh. It only affects you.'},
 {hl:['s1'],say:'Layer two, the front-end server. A global clear affects every user on that system. A client clear affects one user.'},
 {hl:['s2'],say:'Layer three, the backend gateway. Cleared after service changes. Write the blast radius next to each layer.'}]},
{title:'The browser layer',do:'Demonstrate that a hard refresh (Ctrl+Shift+R) fixes a stale-tile symptom. Record when the browser is the culprit and when it is not.',acts:[{go:'d10flp',say:'A stale tile: it still shows the old name.'},
 {hl:['t1'],say:'The server has the new name, but the browser has an old copy.'},
 {key:'Ctrl+Shift+R',then:{go:'d10flp2'},say:'Press control shift R, a hard refresh.'},
 {hl:['t1'],say:'Now it shows the new name. If a hard refresh does not change anything, the problem is not the browser. Write that down.'}]},
{title:'The front-end server layer',do:'/UI2/INVALIDATE_GLOBAL_CACHES on F4Q (trainer-supervised). Then /UI2/INVALIDATE_CLIENT_CACHES for one user. Re-test and write the before and after.',acts:[{go:'easy',say:'Now the front-end server. A global clear touches everybody, so announce it first.'}].concat(TX('/UI2/INVALIDATE_GLOBAL_CACHES','d10gl','Type the global invalidate transaction.'),[
 {hl:['in'],say:'Check that it is announced, and that you are inside the agreed window.'},
 {click:'exec',then:{status:['s','Global caches invalidated on F4Q']},say:'Execute, with your trainer watching.'},
 {go:'d10cl',type:{f:'cu',s:'TEST_FIORI'},say:'Prefer the narrow tool when it is enough. A client cache clear for one user.'},
 {click:'exec',then:{status:['s','Client caches invalidated for TEST_FIORI']},say:'Re-test with that user and write the before and after.'}])},
{title:'The backend layer',do:'/IWFND/CACHE_CLEANUP on the gateway. Execute, and note when it is needed: after service changes or metadata fixes.',acts:[{go:'d10gw',say:'The backend layer. This clears the model and metadata cache on the gateway.'},
 {click:'exec',then:{status:['s','Cache cleanup completed']},say:'Execute.'},
 {say:'You need it after service changes or metadata fixes, not as a reflex. Write when.'}]},
{title:'The custom app checklist',do:'Verify all four sides of a custom UI5 app: front-end files, backend artifacts, ICF node, OData service registration. Which side was missing? Fix it, retest end to end.',acts:[{go:'d10chk',say:'A custom app has four sides. Check each one.'},
 {hl:['r0','r1','r2'],say:'Front-end files, backend artifacts and the service node are fine.'},
 {hl:['r3'],say:'The OData service is registered, but with no system alias. This is the missing side, the reason the app does not load.'},
 {say:'Fix it as your trainer says, then retest end to end as the user, not as yourself.'}]},
{title:'The registration rule',do:'Write: If it is not in the transport, it is not in production. Then check the transport includes the ICF node and the service configuration.',acts:[{go:'d10nb',type:{f:'n1',s:'If it is not in the transport, it is not in production.'},say:'Write the journal sentence in your notebook.'},
 {go:'d10se09',say:'Now check it against the real transport of the app.'},
 {hl:['r1'],say:'The ICF node is in the transport.'},
 {hl:['r2'],say:'But the service itself is missing. In production the app would load and then fail. Raise it before the import, not after.'}]}
]};
window.WD.days[10]=day;if(window.SIM)window.SIM.add(day);})();
