(function(){window.WD=window.WD||{days:{}};
var P='GQP';
var day={n:2,title:'Execute an ARM Request End-to-End',
screens:{
 d2menu:{kind:'nw:grid',heading:'Access Management',cols:['Work center','Description'],sel:false,rows:[{v:['Access Request','Create, search and process access requests']},{v:['Risk Analysis','Run access risk analysis online']},{v:['Mitigating Controls','Maintain mitigating controls']},{v:['Reports','Audit and compliance reports']}]},
 d2list:{kind:'nw:grid',heading:'Access Requests: open',cols:['Request','Requestor','Type','Stage','Submitted'],rows:[{v:['GRQ-1040','Practice','Change','Closed','Mon last week']},{v:['GRQ-1041','Practice','New user','Closed','Tue last week']},{v:['GRQ-1042','Mohan Rao','New user','Security provisioning','Today 07:10']}],btns:[{id:'open',label:'Open request'}]},
 d2req:{kind:'nw:form',heading:'Access Request GRQ-1042',top:[{id:'rq',label:'Request type',value:'New user (employee)'}],
  tabs:[{id:'attr',label:'User attributes'},{id:'roles',label:'Requested roles'},{id:'stg',label:'Status'}],
  tabFields:{attr:[{id:'a1',label:'Requestor',value:'Mohan Rao'},{id:'a2',label:'Cost center',value:'4410 Plant Maintenance'},{id:'a3',label:'Position',value:'Maintenance Supervisor'},{id:'a4',label:'Manager',value:'Anil Rao'},{id:'a5',label:'Plant',value:'1010 Pune'}],stg:[{id:'a6',label:'Current stage',value:'Security provisioning'},{id:'a7',label:'Approved by',value:'Manager, Role Owner'}]},
  tabGrid:{roles:{cols:['Role','System','Valid from','Valid to'],rows:[{v:['Z_PM_SUPERVISOR','S4Q','07.12.2026','No end date']},{v:['Z_PM_DISPLAY_BASE','S4Q','07.12.2026','No end date']}]}},
  btns:[{id:'wfl',label:'Workflow log'},{id:'prl',label:'Provisioning log'}]},
 d2wf:{kind:'nw:grid',heading:'Workflow log: GRQ-1042',sel:false,cols:['Stage','Agent rule (BRF+)','Agent','Status','Time'],rows:[{v:['1 Manager approval','SAP_GRAC_MGR','Anil Rao','Approved','07:25']},{v:['2 Role owner approval','SAP_GRAC_ROLE_OWNER','Plant maint. owner','Approved','08:10']},{v:['3 Security provisioning','SAP_GRAC_SECURITY','Security team','Waiting','now']}]},
 d2msmp:{kind:'nw:form',heading:'MSMP configuration (display only)',top:[{id:'pid',label:'Process ID',value:'SAP_GRAC_ACCESS_REQUEST'}],
  tabGrid:{s:{cols:['Stage','Agent rule ID','Escalation'],rows:[{v:['Manager','SAP_GRAC_MGR','2 days']},{v:['Role owner','SAP_GRAC_ROLE_OWNER','2 days']},{v:['Security','SAP_GRAC_SECURITY','1 day']}]}},tabs:[{id:'s',label:'Stage settings'}]},
 d2prov:{kind:'nw:grid',heading:'Provisioning log: GRQ-1042',sel:false,cols:['Role','Connector','Result'],rows:[{v:['Z_PM_SUPERVISOR','S4Q_RFC','Not yet run']},{v:['Z_PM_DISPLAY_BASE','S4Q_RFC','Not yet run']}],btns:[{id:'exe',label:'Execute provisioning'}]},
 d2provok:{kind:'nw:grid',heading:'Provisioning log: GRQ-1042',sel:false,cols:['Role','Connector','Result'],rows:[{v:['Z_PM_SUPERVISOR','S4Q_RFC','✔ Assigned']},{v:['Z_PM_DISPLAY_BASE','S4Q_RFC','✔ Assigned']}]},
 d2easy:{kind:'gui:easy',title:'SAP Easy Access',items:[[1,'Tools'],[2,'Administration'],[3,'User Maintenance'],[3,'Information System']]},
 d2su01a:{kind:'gui:sel',title:'User Maintenance: Initial Screen',heading:'User Maintenance: Initial Screen',fields:[{id:'user',label:'User',value:''}],tb:[{id:'display',label:'Display'}]},
 d2su01:{kind:'gui:form',title:'Display User',heading:'Display User: MRAO',top:[{id:'mu',label:'User',value:'MRAO'}],tabs:[{id:'logd',label:'Logon data'},{id:'roles',label:'Roles'}],tabFields:{logd:[{id:'ut',label:'User type',value:'Dialog'}]},
  tabGrid:null},
 d2roles:{kind:'gui:alv',title:'Display User: MRAO',heading:'Display User: MRAO, Roles tab',cols:['Role','Valid from','Valid to','Name'],rows:[{v:['Z_PM_SUPERVISOR','07.12.2026','31.12.9999','PM supervisor, Pune']},{v:['Z_PM_DISPLAY_BASE','07.12.2026','31.12.9999','PM display base']}]},
 d2suim:{kind:'gui:sel',title:'Users by Complex Selection',heading:'Users by Complex Selection',fields:[{id:'sr',label:'Role',value:''}],tb:[{id:'exec',label:'Execute (F8)'}]},
 d2suimr:{kind:'gui:alv',title:'Users by Complex Selection',heading:'Users with role Z_PM_SUPERVISOR',cols:['User','Name','Role'],rows:[{v:['MRAO','Mohan Rao','Z_PM_SUPERVISOR']},{v:['TPATEL','T. Patel','Z_PM_SUPERVISOR']}]},
 d2rej:{kind:'nw:form',heading:'Reject request GRQ-1043',top:[{id:'r1',label:'Request',value:'GRQ-1043, contractor, Dan Whitfield'},{id:'r2',label:'Contract end date',value:'(empty)'}],areas:[{id:'rc',label:'Rejection comment',h:60}],btns:[{id:'rjb',label:'Reject'}]},
 d2talk:{kind:'web:talk',app:'Phone call',heading:'Explain the rejection',when:'Call to the requestor'},
 d2grp:{kind:'nw:grid',app:'NetWeaver Business Client · GRC (read-only)',when:'GRP, read-only',heading:'Completed request GRQ-0981: stage timings',sel:false,cols:['Stage','Started','Finished','Duration'],rows:[{v:['Manager approval','Mon 09:00','Mon 11:30','2h30']},{v:['Role owner approval','Mon 11:30','Wed 10:15','46h45'],cls:'bad'},{v:['Security provisioning','Wed 10:15','Wed 10:40','25m']}]},
 d2nb:{kind:'web:notes',app:'Your notebook',heading:'Request log',when:'End of step',areas:[{id:'nb',label:'Stage durations and anything over 24 hours',h:110}]}
},
pops:{},
steps:[
{title:'Open the practice request',do:'Logon to GQP NWBC. Access Management, Access Request. Find the practice request your trainer planted (new hire, plant maintenance supervisor).',acts:[
 {go:'d2menu',say:'Day two. You are in the GRC practice system, inside the business client. Open Access Management.'},
 {click:'r0',then:{go:'d2list'},say:'Click Access Request. This list holds the requests in the practice system.'},
 {hl:['r2'],say:'Your trainer planted one for you today: a new hire, a plant maintenance supervisor. It is waiting at Security provisioning.'},
 {click:'r2',then:{p:{sel:2}},say:'Select it, and click Open request.'}]},
{title:'Read the request',do:'Write down requestor, HR attributes (cost center, position, manager, plant), requested roles and current stage. A blank HR field is itself a defect ticket.',acts:[
 {go:'d2req',say:'Read the request before you touch it. This is the habit that stops wrong provisioning.'},
 {hl:['a1','a2','a3','a4','a5'],say:'These are the HR attributes: cost center, position, manager and plant. Write each one down. If any is blank, that is a defect to raise with HR, not something to guess.'},
 {click:'tab-roles',then:{p:{tab:'roles'}},say:'Open the Requested roles tab.'},
 {hl:['r0','r1'],say:'Two roles: the plant maintenance supervisor role, and a display base role. Neither has an end date, correct for an employee.'},
 {click:'tab-stg',then:{p:{tab:'stg'}},say:'The Status tab shows where the request sits: Security provisioning, after the manager and the role owner approved.'}]},
{title:'Walk the workflow',do:'Open the workflow log. Draw the stages: Manager, Role Owner, Security. Note which agent rule decides who can act. Then view MSMP configuration (display only).',acts:[
 {go:'d2req',p:{tab:'attr'},say:'Now see how the request got here. Click Workflow log.'},
 {click:'wfl',then:{go:'d2wf'},say:'Three stages: manager, role owner, then Security. Draw them on paper.'},
 {hl:['r0c1','r1c1','r2c1'],say:'This column is the agent rule. A business rule decides who may act at each stage. Note the rule names.'},
 {hl:['r1'],say:'Role owner approval took until ten past eight. Remember that, it matters on step seven.'},
 {go:'d2msmp',say:'The configuration screen, display only. Process ID: SAP GRAC ACCESS REQUEST. You look, you do not change anything.'},
 {hl:['r0','r1','r2'],say:'Each stage names its agent rule and an escalation time. This is the map you will use when a request gets stuck.'}]},
{title:'Execute provisioning',do:'With the request approved, open Provisioning Log and Execute. Watch for a green check per role line.',acts:[
 {go:'d2prov',say:'Provisioning. GRC will call the connector to the target system and assign each role to the user.'},
 {click:'exe',then:{go:'d2provok'},say:'Click Execute provisioning.'},
 {hl:['r0c2','r1c2'],say:'A check mark on every line means the role was assigned. A line without it needs a look at the connector, before anything else.'}]},
{title:'Verify on the target (SU01, SUIM)',do:'Logon to S4Q. SU01, user ID, Roles tab: both roles, validity dates correct. Then SUIM Users by Complex Selection: is the user listed for the role?',acts:[
 {go:'d2easy',say:'Never trust the green checks alone. Go to the target system, S4Q, and look at the user.'},
 {type:{f:'cmd',s:'/nSU01'},say:'Transaction S U zero one.'},
 {key:'Enter',then:{go:'d2su01a'},say:'Press Enter.'},
 {type:{f:'user',s:'MRAO'},say:'Type the new user, M R A O.'},
 {click:'display',then:{go:'d2roles'},say:'Click Display, and open the Roles tab.'},
 {hl:['r0','r1'],say:'Both roles are there. The valid to date is the end of time, which is right for an employee. A contractor would show a contract end date.'},
 {go:'d2easy',say:'Now check from the other direction. S U I M, users by complex selection.'},
 {type:{f:'cmd',s:'/nSUIM'},say:'Type S U I M.'},
 {key:'Enter',then:{go:'d2suim'},say:'Press Enter.'},
 {type:{f:'sr',s:'Z_PM_SUPERVISOR'},say:'Enter the role name.'},
 {click:'exec',then:{go:'d2suimr'},say:'Execute.'},
 {hl:['r0'],say:'MRAO is listed for the role. Provisioning is verified from both sides.'}]},
{title:'Rejection loop drill',do:'Trainer sends a request with a validity-date error. Reject it with a clear comment, call the requestor, explain the policy, and have it resubmitted. Document it.',acts:[
 {go:'d2rej',say:'The rejection drill. A contractor request has arrived with no contract end date.'},
 {hl:['r2'],say:'The end date field is empty. Policy says a contractor must have an end date matching the contract.'},
 {type:{f:'rc',s:'Contractor request requires contract end date per policy.'},say:'Write a rejection comment that tells the requestor exactly what to fix. Never just write: rejected.'},
 {click:'rjb',then:{status:['s','Request GRQ-1043 rejected and returned to the requestor']},say:'Click Reject.'},
 {go:'d2talk',p:{lines:[]},add:{who:'You',me:true,text:'Your request needs a contract end date. Contractors cannot have open-ended access, so please resubmit with the date.'},say:'Then call the requestor. Explain it in plain words: the joiner, mover, leaver rule exists so contractor access ends when the contract does.'},
 {add:{who:'Requestor',text:'Understood. I will resubmit with the date from the contract.'},say:'Wait for the confirmation, then write the exchange in your notes: who, when, why.'}]},
{title:'Read a real request (GRP, read-only)',do:'Logon to GRP read-only. Open one completed request from last week. Answer: how long did each stage take? Any stage over 24 hours?',acts:[
 {go:'d2grp',say:'Last step. In the real production system, read-only, your trainer picks one finished request.'},
 {hl:['r0c3','r1c3','r2c3'],say:'Look at the duration of each stage. Manager two and a half hours. Security twenty-five minutes.'},
 {hl:['r1'],say:'But the role owner stage sat for nearly forty-seven hours. That is the delay the requestor felt. Write that in your notebook.'},
 {go:'d2nb',type:{f:'nb',s:'GRQ-0981: manager 2h30, role owner 46h45 (over 24h), security 25m. Delay was at role owner.'},say:'Record the durations, and flag any stage over twenty-four hours. This is how you will answer: why is my access request so slow?'}]}
]};
window.WD.days[2]=day;if(window.SIM)window.SIM.add(day);})();
