(function(){window.WD=window.WD||{days:{}};
var day={n:3,title:'Firefighting Drill: EAM End-to-End',
screens:{
 d3talk1:{kind:'web:talk',app:'Concept check',heading:'The four legs of EAM',when:'Verbal, five minutes'},
 d3ffid:{kind:'nw:grid',heading:'Maintain Firefighter IDs',sel:false,cols:['FFID','Owner','Valid to','Controllers','Note'],rows:[{v:['FF-LOG-02','Security lead','31.12.2026','Anil Rao','']},{v:['FF-FIN-01','Finance controller','31.12.2026','Meera Iyer','']},{v:['FF-BASIS-01','Basis lead','31.12.2026','Anil Rao','']},{v:['FF-TEMP-09','(none)','No end date','(none)','Standing assignment, no exception'],cls:'bad'}],btns:[{id:'del',label:'Remove assignment'}]},
 d3req:{kind:'nw:form',heading:'Request Firefighter access',top:[{id:'f1',label:'Firefighter ID',value:''},{id:'f2',label:'System',value:'S4Q'},{id:'f3',label:'Reason code',value:''},{id:'f4',label:'Valid',value:'Today, maximum 60 minutes'}],areas:[{id:'f5',label:'Description',h:50}],btns:[{id:'sub',label:'Submit'}]},
 d3appr:{kind:'nw:grid',heading:'Approve requests (controller)',cols:['Request','FFID','Requestor','Reason code','Valid'],rows:[{v:['EAM-0207','FF-LOG-02','Trainee','DRILL','60 min']}],btns:[{id:'ap',label:'Approve'}]},
 d3easy:{kind:'gui:easy',title:'SAP Easy Access',items:[[1,'Logistics'],[2,'Materials Management'],[3,'Display only drill']]},
 d3logon:{kind:'logon',title:'S4Q logon',fields:[{id:'lcl',label:'Client',value:'100',sm:true},{id:'lus',label:'User',value:''},{id:'lpw',label:'Password',value:''}]},
 d3sync:{kind:'gui:sel',title:'Sync EAM logs',heading:'GRAC_SPM_LOG_SYNC_REPORT',fields:[{id:'sd',label:'Date',value:'07.12.2026',sm:true},{id:'sf',label:'Firefighter ID',value:'FF-LOG-02'}],tb:[{id:'exec',label:'Execute (F8)'}]},
 d3easy2:{kind:'gui:easy',title:'SAP Easy Access (GQP)',items:[[1,'Tools'],[2,'GRC'],[3,'Emergency Access']]},
 d3log:{kind:'nw:grid',heading:'Usage log: EAM-0207, FF-LOG-02',sel:false,cols:['Time','Transaction','Action','Change?'],rows:[{v:['09:02','MM03','Display material 100-210','No']},{v:['09:05','MB51','Display stock movements','No']},{v:['09:09','ME23N','Display purchase order','No']}]},
 d3note:{kind:'web:notes',app:'Review note',heading:'To the Security Lead: firefighter session review',when:'After the drill',areas:[{id:'n1',label:'Session',h:36},{id:'n2',label:'Actions observed',h:52},{id:'n3',label:'Verdict',h:36}]},
 d3talk2:{kind:'web:talk',app:'Escalation',heading:'The plant manager insists',when:'Phone call'}
},
pops:{},
steps:[
{title:'Explain the four legs of EAM',do:'Explain to your trainer: FFID, reason code, controller approval, log review. If a leg is missing, what fails?',acts:[
 {go:'d3talk1',p:{lines:[]},add:{who:'Priya (trainer)',text:'Tell me what makes emergency access safe.'},say:'Before touching the system, say the concept out loud. Your trainer asks what makes emergency access safe.'},
 {add:{who:'You',me:true,text:'Four legs: the firefighter ID, a reason code, controller approval, and log review.'},say:'Four legs. The firefighter ID, the reason code, the controller approval, and the log review.'},
 {add:{who:'Priya (trainer)',text:'And if one leg is missing?'},say:'Then the trainer pushes: and if one leg is missing?'},
 {add:{who:'You',me:true,text:'The audit trail fails. We can no longer prove who did what, or why.'},say:'The audit trail fails. That is the answer. Everything else exists to protect the audit trail.'}]},
{title:'Inventory the firefighter IDs',do:'EAM, Maintain Firefighter IDs. List each FFID, owner, validity, controllers. No assignment without validity; no standing assignment without a documented exception. Flag and remove a planted one.',acts:[
 {go:'d3ffid',say:'The inventory. Open the list of firefighter IDs and read every row.'},
 {hl:['r0','r1','r2'],say:'Three look right: each has an owner, a valid to date and at least one controller.'},
 {hl:['r3'],say:'This one is wrong. No owner, no end date, no controller. A standing assignment with no documented exception.'},
 {click:'r3',then:{p:{sel:3}},say:'Select it.'},
 {click:'del',then:{status:['s','Assignment for FF-TEMP-09 removed']},say:'Remove the assignment, and note it. This is exactly the cleanup a real audit expects you to find first.'}]},
{title:'Request the session and approve it',do:'EAM, Request Firefighter. Select the FFID, enter the reason code, submit. Then switch hats to controller: approve with a comment.',acts:[
 {go:'d3req',say:'Now request a firefighter session. In this drill you wear both hats. In real life you never do.'},
 {type:{f:'f1',s:'FF-LOG-02'},say:'Select the firefighter ID.'},
 {type:{f:'f3',s:'DRILL'},say:'Enter the reason code your trainer set up. Today it is DRILL.'},
 {type:{f:'f5',s:'Practice session, display transactions only.'},say:'Describe what you will do. Keep it specific and inside the reason code.'},
 {click:'sub',then:{status:['s','Request EAM-0207 submitted']},say:'Submit.'},
 {go:'d3appr',say:'Now switch hats. You are the controller, with an approval waiting.'},
 {click:'ap',then:{status:['s','Request EAM-0207 approved']},say:'Approve with a comment. In real life this approval is a different person, and it can be fast, but it cannot be skipped.'}]},
{title:'Execute under the firefighter ID',do:'Logon to S4Q with the FFID and your password. Do only the display actions your trainer defines. Stay inside the reason code. Log off.',acts:[
 {go:'d3logon',say:'Logon to the target system, S4Q, with the firefighter ID. The system records who really used it.'},
 {type:{f:'lus',s:'FF-LOG-02'},say:'Type the firefighter ID.'},
 {type:{f:'lpw',s:'••••••••'},say:'Type your own password, so the use traces back to you.'},
 {go:'d3easy',say:'You are in. Do only the display actions your trainer defined. Do not post anything.'},
 {type:{f:'cmd',s:'/nMM03'},say:'For example, M M zero three, display a material.'},
 {key:'Enter',then:{status:['s','Material 100-210 displayed']},say:'Then look, and leave. Stay strictly inside the reason code, then log off.'}]},
{title:'Sync the logs',do:'In GQP, run the log sync report GRAC_SPM_LOG_SYNC_REPORT for today and your FFID. Then pull the usage log in NWBC, Log Reports.',acts:[
 {go:'d3easy2',say:'Back in the GRC system. The logs from the target system must be synced before you can read them.'},
 {type:{f:'cmd',s:'/nGRAC_SPM_LOG_SYNC_REPORT'},say:'Type the report name: G R A C underscore S P M underscore L O G underscore S Y N C underscore R E P O R T.'},
 {key:'Enter',then:{go:'d3sync'},say:'Press Enter.'},
 {hl:['sd','sf'],say:'Today\'s date and your firefighter ID. Check both.'},
 {click:'exec',then:{status:['s','Log sync completed: 3 entries transferred']},say:'Execute. Three entries came across. That matches the three things we did.'}]},
{title:'Review your own log',do:'Read your session log line by line. List every transaction and every change (zero in a drill). Write the review note you would send the Security Lead.',acts:[
 {go:'d3log',say:'This is the point of the whole drill. Read the usage log, line by line.'},
 {hl:['r0','r1','r2'],say:'Three display transactions, in order. Every one is read-only.'},
 {hl:['r0c3','r1c3','r2c3'],say:'The last column asks whether anything changed. Zero changes, as it must be in a drill.'},
 {go:'d3note',say:'Now write the review note the Security Lead would receive.'},
 {type:{f:'n1',s:'EAM-0207, FF-LOG-02, reason DRILL, 07.12.2026, 09:02 to 09:10'},say:'Session, user, firefighter ID, reason code and time.'},
 {type:{f:'n2',s:'MM03, MB51, ME23N. Display only. No changes.'},say:'The actions observed, in order.'},
 {type:{f:'n3',s:'In scope. No out-of-scope activity.'},say:'Your verdict: in scope or out of scope. That one line is the review.'}]},
{title:'Handle the escalation',do:'Trainer plays the plant manager demanding firefighting access right now, with no approval. Respond with empathy, policy and an alternative. Redo until calm and firm.',acts:[
 {go:'d3talk2',p:{lines:[]},add:{who:'Plant manager',text:'Production is stuck. I need firefighter access right now. No time for approvals!'},say:'The plant manager is angry, and wants access with no approval.'},
 {add:{who:'You',me:true,text:'I understand, a stopped line is serious. The approval cannot be skipped, but I can escalate to my lead right now so it is fast.'},say:'Empathy first. Then the policy. Then the alternative. The approval can be fast, but it cannot be skipped.'},
 {add:{who:'Plant manager',text:'Fine. How fast?'},say:'Stay calm and give a time, not a promise.'},
 {add:{who:'You',me:true,text:'I am calling the controller now and will confirm within ten minutes.'},say:'Redo this until it sounds calm and firm, in your own voice.'}]}
]};
window.WD.days[3]=day;if(window.SIM)window.SIM.add(day);})();
