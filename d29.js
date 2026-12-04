(function(){window.WD=window.WD||{days:{}};
var day={n:29,title:'Your Artifacts: Landscape, Escalation Card, RACI',
screens:{
 d29land:{kind:'nw:grid',app:'Landscape sheet, one page',heading:'Every system, its role, its owner, your logon',sel:false,cols:['System','Role','Owner','My logon type','Monitoring jobs','Cert expiry'],rows:[{v:['S4D','Development','Basis lead','Dialog','SM37 list','n/a']},{v:['S4Q','Quality','Basis lead','Dialog','SM37 list','n/a']},{v:['S4P','Production','Basis lead','Read-only','SM37 list','14.03.2027']},{v:['F4P','Front end','Fiori lead','Read-only','SM37 list','08.01.2027']}]},
 d29card:{kind:'nw:grid',app:'Escalation card, wallet size',heading:'Who to call, in this order',when:'Trainer verifies every number',sel:false,cols:['Situation','Call','Number'],rows:[{v:['P1 bridge','Incident manager','ext 4001']},{v:['Workflow stuck','Workflow lead','ext 4022']},{v:['SoD dispute','Security lead','ext 4030']},{v:['Vendor incident','Application owner','ext 4041']},{v:['Security incident','Security manager','ext 4005']},{v:['Freeze exception','Change manager','ext 4050']}]},
 d29raci:{kind:'nw:grid',app:'RACI table, real names',heading:'The 20 most common tasks (first rows shown)',sel:false,cols:['Task','R','A','C','I'],rows:[{v:['Unlock a user','Service desk','Security lead','Manager','User']},{v:['Emergency access review','Controller','Security lead','Auditor','Process owner']},{v:['Role change in production','Security analyst','(no name)','Process owner','Service desk'],cls:'bad'},{v:['Certificate renewal','Basis','Basis lead','Security','Service desk']}]},
 d29gap:{kind:'nw:grid',app:'Service Desk',heading:'RACI gap ticket',sel:false,cols:['Ticket','Gap','To','Due'],rows:[{v:['INC-48520','Role change in production has no Accountable','Security lead','11.12.2026']}]},
 d29hand:{kind:'web:notes',app:'Handoff template, five parts',heading:'Tonight\'s real handoff',when:'Send to trainer',areas:[{id:'h1',label:'1 Open items, 2 Watch items, 3 Decisions made',h:70},{id:'h2',label:'4 Who is on call, 5 Links',h:50}]}
},
pops:{},
steps:[
{title:'The landscape sheet',do:'One page: every system ID, its role, owner and your logon type. Include monitoring jobs per system (SM37 names) and the certificate expiry dates found on Day 16.',acts:[{go:'d29land',say:'Day twenty nine. Three artifacts you keep for the whole of your career. First, the landscape sheet.'},
 {hl:['r0','r1','r2','r3'],say:'Each system, its role, its owner, and what kind of logon you have.'},
 {hl:['r2','r3'],say:'With the monitoring jobs, and the certificate expiry dates you found on day sixteen. One page, good enough to laminate.'}]},
{title:'The escalation card',do:'A wallet card: who to call for what, with numbers: P1 bridge, workflow stuck, SoD dispute, vendor incident, security incident, freeze exception. The order matters. The trainer verifies every number.',acts:[{go:'d29card',say:'The escalation card, small enough for a wallet.'},
 {hl:['r0','r1','r2','r3','r4','r5'],say:'Six situations, each with who to call and the number. The order is the order you call in.'},
 {say:'Your trainer verifies every number. A wrong number on this card is worse than no card.'}]},
{title:'The RACI table',do:'The 20 most common tasks in your landscape, with Responsible, Accountable, Consulted and Informed filled with real names. Gaps get escalation tickets to the right lead. Closing RACI gaps is itself a deliverable.',acts:[{go:'d29raci',say:'Twenty common tasks, with real names in every column.'},
 {hl:['r2'],say:'Here, nobody is accountable for production role changes. That is a gap.'},
 {go:'d29gap',hl:['r0'],say:'Raise a ticket to the right lead. Closing the gap is a deliverable in its own right.'}]},
{title:'The handoff template',do:'Finalize your personal five part handoff template with all links embedded. Test it: write tonight\'s real handoff and send it to the trainer.',acts:[{go:'d29hand',type:{f:'h1',s:'Open: INC-48520 waiting on the Security lead. Watch: certificate expiry on 08.01.2027. Decisions: none today.'},say:'Open items, watch items, and decisions made.'},
 {type:{f:'h2',s:'On call tonight: Anil Rao, ext 4001. Links: landscape sheet, escalation card, RACI.'},say:'Who is on call, and the links to your three artifacts.'},
 {say:'Write tonight\'s real handoff with it and send it to your trainer. That is the test.'}]}
]};
window.WD.days[29]=day;if(window.SIM)window.SIM.add(day);})();
