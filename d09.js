(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:9,title:'Fiori Access: The Four-Gate Walk',
screens:{
 d9flp:{kind:'web:tiles',app:'Fiori launchpad (F4Q)',when:'Logged on as the test user',heading:'Home: Plant maintenance',tiles:[{id:'t1',label:'Maintain Orders',sub:'Plant maintenance'},{id:'t2',label:'Order List',sub:'Plant maintenance'},{id:'t3',label:'Create Notification',sub:'Plant maintenance'}]},
 d9flia:{kind:'gui:sel',sys:'F4Q',title:'Intent Analyzer',heading:'/UI2/FLIA: Intent Analyzer',fields:[{id:'iu',label:'User',value:''},{id:'ii',label:'Intent (object-action)',value:''}],tb:[{id:'exec',label:'Execute'}]},
 d9fliar:{kind:'gui:log',sys:'F4Q',title:'Intent Analyzer',heading:'FLIA result: WorkOrder-maintain for TEST_FIORI',head:['Check','Result'],lines:[{a:'Intent resolution',t:'OK'},{a:'Catalog / group',t:'FAILED: user has no space assignment for ZSPC:TRN',cls:'bad'},{a:'Target mapping',t:'OK'},{a:'ICF node',t:'OK'},{a:'OData service',t:'OK'}]},
 d9cm:{kind:'nw:grid',app:'Fiori Launchpad Content Manager',when:'F4Q, training catalog ZCAT:TRN',heading:'Content Manager: space ZSPC:TRN',sel:false,cols:['Object','Name','Content'],rows:[{v:['Space','ZSPC:TRN','Page ZPAGE:TRN']},{v:['Page','ZPAGE:TRN','Tile: Maintain Orders (from ZCAT:TRN)']},{v:['Space role','ZSPC_TRN_ROLE','Assigned to: nobody']}]},
 d9su01:{kind:'gui:alv',title:'Display User: TEST_FIORI',heading:'SU01: roles of TEST_FIORI',cols:['Role','Valid to'],rows:[{v:['ZSPC_TRN_ROLE','31.12.9999']}]},
 d9err:{kind:'gui:alv',sys:'F4Q',title:'Error Log',heading:'/IWFND/ERROR_LOG on F4Q',cols:['Time','Error','Service','Message'],rows:[{v:['10:41','403','ZPM_WORKORDER_SRV','Forbidden: service not active'],cls:'bad'}]},
 d9sicf:{kind:'gui:form',sys:'F4Q',title:'Maintain Services',heading:'SICF: /sap/opu/odata/sap/ZPM_WORKORDER_SRV',top:[{id:'sn',label:'Service node',value:'ZPM_WORKORDER_SRV'}],tabs:[{id:'a',label:'Status'}],tabFields:{a:[{id:'sst',label:'Status',value:'Inactive'}]},tb:[{id:'act',label:'Activate service'}]},
 d9maint:{kind:'gui:alv',title:'Activate and Maintain Services',heading:'/IWFND/MAINT_SERVICE on S4Q',cols:['Service','System alias','ICF status'],rows:[{v:['ZPM_WORKORDER_SRV','LOCAL','Active']}]},
 d9trace:{kind:'gui:alv',title:'Authorization Trace',heading:'STAUTHTRACE on S4Q: result',cols:['Object','Field','Value','Result'],rows:[{v:['S_SERVICE','SRV_NAME','ZPM_WORKORDER_SRV','Failed'],cls:'bad'}]},
 d9talk:{kind:'web:talk',app:'Recital',heading:'Say the four gates, without notes',when:'Trainer listens'},
 d9cat:{kind:'nw:grid',app:'Fiori Launchpad Content Manager',when:'F4Q',heading:'Catalog hygiene: tile counts',sel:false,cols:['Catalog','Type','Tiles','Verdict'],rows:[{v:['ZCAT:TRN','Training','3','Good: one function']},{v:['ZCAT:BUSINESS_ALL','Business (read only)','212','God-catalog'],cls:'bad'}]}
},
pops:{},
steps:[
{title:'Reproduce and name the symptom',do:'Logon to the F4Q launchpad as the test user. Confirm the planted missing tile. Note the exact symptom: missing tile, cannot resolve navigation target, or spinning.',acts:[{go:'d9flp',p:{hide_t1:true},say:'Day nine. A Fiori access ticket always starts by reproducing the symptom, as the user.'},
 {hl:['t2','t3'],say:'Two of the expected tiles are here.'},
 {say:'The Maintain Orders tile is missing. Write the exact symptom. A missing tile, an error about navigation, and a tile that spins forever each point at a different gate.'}]},
{title:'Gate four first: the Intent Analyzer',do:'/UI2/FLIA on F4Q: enter the user and the intent, execute. FLIA reports where the chain breaks. Record the output.',acts:[{go:'easy',say:'Gate four is the fastest. The intent analyzer tells you where the chain breaks.'}].concat(TX('/UI2/FLIA','d9flia','Type slash U I two, slash F L I A.'),[
 {type:{f:'iu',s:'TEST_FIORI'},say:'Enter the user.'},
 {type:{f:'ii',s:'WorkOrder-maintain'},say:'And the intent, which your trainer provides.'},
 {click:'exec',then:{go:'d9fliar'},say:'Execute.'},
 {hl:['l1'],say:'Intent resolution is fine. The break is at the catalog level: the user has no space assignment. Record this output.'}])},
{title:'The content gate',do:'/UI2/FLPCM (Content Manager): verify the space and page contain the tile and the user has the space role. Add the user to the space role in QAS, then log off and on.',acts:[{go:'d9cm',say:'The content gate, in the content manager.'},
 {hl:['r0','r1'],say:'The space and the page are fine. The tile is on the page.'},
 {hl:['r2'],say:'But the space role is assigned to nobody. That is the planted gap.'},
 {go:'d9su01',hl:['r0'],say:'Fix it in QAS by assigning the space role to the user, in S U zero one or P F C G.'},
 {go:'d9flp',p:{hide_t1:false},hl:['t1'],say:'After logging off and on, the tile appears.'}]},
{title:'The service gates',do:'For a second planted failure, the tile is present but spins: /IWFND/ERROR_LOG on F4Q, then SICF, then /IWFND/MAINT_SERVICE on S4Q, then STAUTHTRACE for S_SERVICE.',acts:[{go:'easy',say:'Second failure: the tile is there, but the app spins. That points at the service gates.'}].concat(TX('/IWFND/ERROR_LOG','d9err','Type slash I W F N D slash ERROR underscore LOG.'),[
 {hl:['r0'],say:'A 403 error, on the work order service. Forbidden: the service is not active.'},
 {go:'d9sicf',say:'In S I C F, the service node is inactive. Your trainer deactivated it.'},
 {click:'act',then:{status:['s','Service activated']},say:'Reactivate it, and test.'},
 {go:'d9maint',hl:['r0'],say:'On the backend, confirm the service is registered with the right system alias.'},
 {go:'d9trace',hl:['r0'],say:'And if it still fails, trace the user on the backend. A missing service entry in the authorization object is the last place to look. The fix is a role change in development and a transport.'}])},
{title:'Recite the four gates',do:'Without notes, tell your trainer the four gates in order and one symptom that points at each gate.',acts:[{go:'d9talk',p:{lines:[]},add:{who:'Priya (trainer)',text:'Four gates, in order, no notes.'},say:'Say the four gates to your trainer, without notes.'},
 {add:{who:'You',me:true,text:'One, the backend service and its authorization. Two, the ICF node and OData service. Three, the content: catalog, space and page. Four, intent resolution.'},say:'Services, the node and the OData service, the content, and the intent.'},
 {add:{who:'You',me:true,text:'A spinning tile points at gates one or two. A missing tile points at gate three. A navigation error points at gate four.'},say:'And one symptom for each: spinning, missing, and cannot resolve navigation target.'}]},
{title:'Catalog hygiene',do:'In FLPCM, inspect one business catalog (read only) and one training catalog. Count tiles. Write the hygiene rule and why god-catalogs hurt performance and SoD mapping.',acts:[{go:'d9cat',say:'Last: catalog hygiene.'},
 {hl:['r0'],say:'The training catalog has three tiles, all one function.'},
 {hl:['r1'],say:'The business catalog has over two hundred tiles. Read only: never change it today.'},
 {say:'Write the rule: one function, one catalog. A god catalog slows the launchpad, and it hides segregation of duties conflicts, because one role grants too much through one catalog.'}]}
]};
window.WD.days[9]=day;if(window.SIM)window.SIM.add(day);})();
