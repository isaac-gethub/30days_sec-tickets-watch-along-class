(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:8,title:'Role Architecture: Master, Derived, Composite',
screens:{
 d8use:{kind:'gui:alv',title:'Users by Transaction',heading:'SUIM: transactions used by test users, last 90 days',cols:['Transaction','Description','Executions','Users'],rows:[{v:['IW21','Create notification','412','2']},{v:['IW31','Create order','388','2']},{v:['IW32','Change order','350','2']},{v:['IW38','Order list','290','2']},{v:['IK11','Create measurement document','95','1']}]},
 d8paper:{kind:'web:notes',app:'Design on paper',heading:'Three layers for the maintenance technician',when:'Before PFCG',static:[['Single (master)','ZTRN:TECH, authorization objects and menu, plant: all'],['Derived','ZTRN:TECH:PL01 and ZTRN:TECH:PL02, organizational levels only'],['Composite','ZJOB:TECH_PL01, a bundle with no authorization data of its own'],['Naming convention','Prefix ZTRN for single and derived, ZJOB for composite, plant code last']]},
 d8m:{kind:'gui:form',sys:'S4D',title:'Role Maintenance',heading:'PFCG: ZTRN:TECH (single role)',top:[{id:'ro',label:'Role',value:'ZTRN:TECH'}],tabs:[{id:'menu',label:'Menu'},{id:'auth',label:'Authorizations'}],tabFields:{menu:[{id:'m1',label:'Transactions',value:''}],auth:[{id:'a1',label:'Proposals from SU24',value:'Loaded'},{id:'a2',label:'Plant (org level)',value:'*'},{id:'a3',label:'Profile',value:'Not generated'}]},tb:[{id:'gen',label:'Generate'}]},
 d8d:{kind:'gui:form',sys:'S4D',title:'Role Maintenance',heading:'PFCG: ZTRN:TECH:PL01 (derived role)',top:[{id:'dr',label:'Derived from',value:'ZTRN:TECH'},{id:'dn',label:'Role',value:'ZTRN:TECH:PL01'}],tabs:[{id:'auth',label:'Authorizations'}],tabFields:{auth:[{id:'d1',label:'Plant (org level)',value:''},{id:'d2',label:'All other values',value:'Inherited, display only'}]},tb:[{id:'gen',label:'Generate'}]},
 d8c:{kind:'gui:form',sys:'S4D',title:'Role Maintenance',heading:'PFCG: ZJOB:TECH_PL01 (composite role)',top:[{id:'cr',label:'Role',value:'ZJOB:TECH_PL01'}],tabs:[{id:'roles',label:'Roles'},{id:'auth',label:'Authorizations'}],tabFields:{roles:[{id:'c1',label:'Included role',value:''}],auth:[{id:'c2',label:'Authorization data',value:'Not editable in a composite role'}]},tb:[{id:'gen',label:'Generate'}]},
 d8logon:{kind:'logon',title:'S4Q logon',fields:[{id:'lcl',label:'Client',value:'100',sm:true},{id:'lus',label:'User',value:''},{id:'lpw',label:'Password',value:''}]},
 d8su53:{kind:'gui:log',title:'Authorization Check',heading:'SU53 after the PL02 attempt',head:['Object','Field','Value'],lines:[{a:'I_IWERK',t:'IWERK = PL02   (not authorized)',cls:'bad'}]},
 d8se09:{kind:'gui:alv',title:'Transport Organizer',heading:'SE09: S4DK900431',cols:['Object','Type','Change'],rows:[{v:['ZTRN:TECH','ROLE','New']},{v:['ZTRN:TECH:PL01','ROLE','New, derived']},{v:['ZTRN:TECH:PL02','ROLE','New, derived']},{v:['ZJOB:TECH_PL01','ROLE','New, composite']}],tb:[{id:'rel',label:'Release'}]}
},
pops:{},
steps:[
{title:'Ground truth from SUIM',do:'S4Q, SUIM, Users by Transaction, last 90 days, for the trainer test users. Define one job function and its transaction list. Usage data beats memory.',acts:[{go:'easy',say:'Day eight, role architecture. Never design from memory. Start from what people actually use.'}].concat(TX('SUIM','d8use','Type S U I M.'),[
 {hl:['r0','r1','r2','r3'],say:'Four transactions dominate: create notification, create and change order, and the order list. That is the core of the maintenance technician.'},
 {hl:['r4'],say:'One transaction is used rarely, by one user. Decide with your trainer whether it belongs in the role. The usage data does not decide that, but it makes the question visible.'}])},
{title:'Design on paper first',do:'Sketch the three-layer design and the naming convention. Get your trainer approval BEFORE building.',acts:[{go:'d8paper',say:'Design before building. This is the real-world gate: you never build a role set without approval.'},
 {hl:['s0'],say:'Layer one, the single role, or master. It holds the authorization objects and the menu.'},
 {hl:['s1'],say:'Layer two, derived roles. They inherit everything from the master. The only difference is the organizational level, here the plant.'},
 {hl:['s2'],say:'Layer three, the composite role. It is just a bundle. It has no authorization data of its own.'},
 {hl:['s3'],say:'Write your naming convention, and show the sketch to your trainer. Build only after they approve.'}]},
{title:'Build the master role',do:'S4D, PFCG: create the single role, add the transactions on the Menu tab, maintain the authorization data from the SU24 proposals, set the org level, then generate.',acts:[{go:'easy',say:'Now build, in the development system.'}].concat(TX('PFCG','d8m','Type P F C G.'),[
 {type:{f:'m1',s:'IW21, IW31, IW32, IW38'},say:'On the Menu tab add the four transactions from your usage list.'},
 {click:'tab-auth',then:{p:{tab:'auth'}},say:'On the Authorizations tab, the system proposes values from SU24.'},
 {hl:['a2'],say:'For the master, set the plant to all. The derived roles will narrow it down.'},
 {click:'gen',then:{status:['s','Profile generated: status green']},say:'Generate, and check that the status goes green.'}])},
{title:'Build the derived roles',do:'Create ZTRN:TECH:PL01 and PL02 derived from the master. Only org levels may change. Change a master value, regenerate, and confirm the derived roles inherit it.',acts:[{go:'d8d',say:'Now the derived role for plant one.'},
 {hl:['dr'],say:'Derive it from the master role.'},
 {type:{f:'d1',s:'PL01'},say:'The only thing you maintain is the plant, P L zero one.'},
 {click:'gen',then:{status:['s','Derived role ZTRN:TECH:PL01 generated']},say:'Generate. Repeat for plant two.'},
 {hl:['d2'],say:'Everything else is inherited. Prove it: change one display value in the master, regenerate each derived role, and write what happened.'}]},
{title:'Build the composite role',do:'Create ZJOB:TECH_PL01, add the derived role in the Roles tab, generate. Confirm you cannot edit authorization data in a composite.',acts:[{go:'d8c',say:'The composite role is a bundle.'},
 {type:{f:'c1',s:'ZTRN:TECH:PL01'},say:'Add the derived role for plant one on the Roles tab.'},
 {click:'tab-auth',then:{p:{tab:'auth'}},say:'Now look at the Authorizations tab.'},
 {hl:['c2'],say:'There is nothing to edit. A composite has no authorization data of its own. Note what you find.'},
 {click:'gen',then:{status:['s','Composite role generated']},say:'Generate it.'}]},
{title:'Test each layer',do:'USER-PL01 gets the derived role only; USER-ALL gets the composite. Logon as each, run a transaction, check SU53, and prove PL01 cannot touch PL02 data.',acts:[{go:'d8logon',say:'Test each layer with a different test user.'},
 {type:{f:'lus',s:'USER-PL01'},say:'The plant one user has the derived role only.'},
 {go:'easy',type:{f:'cmd',s:'/nIW31'},say:'Run the create order transaction for plant one. It works.'},
 {key:'Enter',then:{status:['s','Order screen opened for plant PL01']},say:'Now try plant two.'},
 {go:'d8su53',hl:['l0'],say:'It fails for plant two, exactly as designed. The org level check works. Capture a screenshot of each result.'}]},
{title:'One transport and a peer review',do:'One transport for the role set. Trainer peer-reviews the diff in SE09 before release. Import to QAS and re-verify with both users.',acts:[{go:'d8se09',say:'Finally, put the whole role set in one transport.'},
 {hl:['r0','r1','r2','r3'],say:'Four roles: the master, two derived, one composite. A reviewer should see the full set at once.'},
 {say:'Your trainer reads the differences before you release. Their name and the time go in your notebook.'},
 {click:'rel',then:{status:['s','Transport S4DK900431 released']},say:'Release it, import to the QA system, and repeat the user tests there.'}]}
]};
window.WD.days[8]=day;if(window.SIM)window.SIM.add(day);})();
