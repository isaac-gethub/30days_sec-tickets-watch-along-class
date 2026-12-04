(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:15,title:'Security Incident: The Shared-Password Drill',
screens:{
 d15call:{kind:'web:talk',app:'Phone call',heading:'An anonymous tip',when:'Trainer plays Tom'},
 d15sm19:{kind:'gui:alv',title:'Security Audit Log',heading:'SM19: audit profile status',cols:['Profile','Status'],rows:[{v:['Standard audit profile','Active']}]},
 d15sm20:{kind:'gui:alv',title:'Audit Log Evaluation',heading:'SM20: logon events for TRN_NIGHT01, last 30 days',cols:['Date','Time','Event','Terminal'],rows:[{v:['03.12.2026','02:05','Logon OK','PUNE-T14']},{v:['03.12.2026','02:09','Logon OK','PUNE-T31'],cls:'bad'},{v:['04.12.2026','23:50','Password reset','PUNE-T14'],cls:'bad'},{v:['05.12.2026','02:11','Logon OK','PUNE-T14']},{v:['05.12.2026','02:13','Logon OK','PUNE-T22'],cls:'bad'}]},
 d15chg:{kind:'gui:alv',title:'Change documents',heading:'SUIM: change documents for TRN_NIGHT01',cols:['Date','Change','By'],rows:[{v:['04.12.2026 23:50','Password changed','TRN_NIGHT01'],cls:'bad'},{v:['30.11.2026','Role added: Z_TRN_PM_DISPLAY','Security admin']}]},
 d15su01:{kind:'gui:form',title:'Maintain Users',heading:'SU01: TRN_NIGHT01',top:[{id:'u',label:'User',value:'TRN_NIGHT01'}],tabs:[{id:'logd',label:'Logon data'}],tabFields:{logd:[{id:'ut',label:'User type',value:'Dialog'}]},tb:[{id:'save',label:'Save'}]},
 d15prod:{kind:'web:talk',app:'Production extract (read-only)',heading:'What I would do in production',when:'Verbal sign-off from Priya'},
 d15annex:{kind:'web:notes',app:'Technical annex',heading:'Annex: timeline and scope',when:'Facts only',areas:[{id:'a1',label:'Timeline: time / action / actor / evidence',h:80},{id:'a2',label:'Scope and containment',h:50}]},
 d15tix:{kind:'nw:grid',app:'Service Desk',heading:'Remediation tickets raised',when:'Owners and dates',sel:false,cols:['Ticket','Action','Owner','Due'],rows:[{v:['INC-48402','Onboarding SLA: named IDs within 2 working days','HR operations','31.12.2026']},{v:['INC-48403','Scan for shared-login heuristics monthly','Security team','15.12.2026']},{v:['INC-48404','Delete leaver IDs, never reuse','Basis team','20.12.2026']}]}
},
pops:{},
steps:[
{title:'The call: classify and notify',do:'The trainer plays Tom: an anonymous tip about a shared night-shift login TRN_NIGHT01. Your first moves in order: classify, notify your lead. Say aloud who you call and in what order.',acts:[{go:'d15call',p:{lines:[]},add:q('Tom','Someone told me the night shift all share one login, TRN_NIGHT01. I did not hear it from me.'),say:'Day fifteen. An anonymous tip, from a person who wants no credit.'},
 {add:q('You','Thank you for telling me. I am classifying this as a security incident, severity medium. I will call my lead first, then document.'),say:'First, classify: a security incident, with a severity. Do not wait to be sure.'},
 {add:q('You','Order of calls: my lead, then the security manager, then HR operations if the lead agrees.'),say:'Say aloud who you call, and in what order. The order is a decision, not an accident.'}]},
{title:'Evidence first',do:'Before touching anything: SM20 logon events for the last 30 days (check the audit log is active in SM19), SUIM change documents, SU01 role snapshot with timestamp. Save everything to the incident folder.',acts:[{go:'easy',say:'The rule you say aloud: evidence before changes.'}].concat(TX('SM19','d15sm19','Type S M nineteen, to check the audit log is switched on.'),[
 {hl:['r0'],say:'The audit profile is active. If it were not, you would note that, because without it you have no evidence.'},
 {go:'d15sm20',say:'S M twenty: the logon events for the shared user, last thirty days.'},
 {hl:['r0','r3'],say:'Normal logons, around two in the morning.'},
 {go:'d15chg',hl:['r0'],say:'And the change documents. A password change at ten to midnight. Save everything with timestamps to the incident folder, and only then change anything.'}])},
{title:'Contain',do:'Disable TRN_NIGHT01 (SU01, Logon data, user type Disabled). Disable beats lock: nobody with the old password can reactivate. On the read-only production extract, show what you would do and get verbal sign-off.',acts:[{go:'easy',say:'Now contain. In QAS, on the training user only.'}].concat(TX('SU01','d15su01'),[
 {type:{f:'ut',s:'Disabled'},say:'Set the user type to disabled. Why not just lock the user? A locked user can be unlocked by anyone holding the old password through the normal route. Disabled cannot.'},
 {click:'save',then:{status:['s','User TRN_NIGHT01 saved: disabled']},say:'Save.'},
 {go:'d15prod',p:{lines:[]},add:q('You','In production I would disable the same way, after your approval. Do I have your sign-off?'),say:'For production, you only show what you would do, and ask for sign-off.'},
 {add:q('Priya (trainer)','Yes, approved. Document the time of the approval.'),say:'Write the time of the sign-off down.'}])},
{title:'Forensics',do:'From your SM20 extract: find concurrent logons (same user, multiple terminals, minutes apart), off-hours password resets, and any changes outside shift scope. Two of each are planted.',acts:[{go:'d15sm20',say:'Now read the extract like a detective.'},
 {hl:['r0','r1'],say:'Concurrent logons: the same user, from two different terminals, four minutes apart. One person cannot be at two terminals.'},
 {hl:['r3','r4'],say:'It happens again two days later. Same pattern.'},
 {hl:['r2'],say:'And an off hours password reset, at ten to midnight, on a user that is meant to be used at night. Write the findings down as facts.'}]},
{title:'Write the annex',do:'Write the technical annex: timeline table, affected scope, containment actions, remediation tickets. Facts only, no speculation.',acts:[{go:'d15annex',say:'The annex. Facts only, with no speculation.'},
 {type:{f:'a1',s:'03.12 02:05 and 02:09: concurrent logons, terminals T14 and T31 (SM20). 04.12 23:50: password reset (SUIM).'},say:'A timeline: time, action, actor, and the evidence for each line.'},
 {type:{f:'a2',s:'One user ID affected. Contained 05.12 by disabling in QAS. Production sign-off by Priya.'},say:'Scope and containment. A trainer marks it as an auditor would, so never write what you cannot prove.'}]},
{title:'Raise the remediation tickets',do:'Raise the three remediation tickets with owners and dates. This is where the drill proves it created value.',acts:[{go:'d15tix',say:'The last step is the one that makes the drill worthwhile.'},
 {hl:['r0'],say:'Fix the cause: shared logins appear when new people wait too long for their own ID. Fix the onboarding time.'},
 {hl:['r1'],say:'Detect it early: a regular scan for the shared login pattern.'},
 {hl:['r2'],say:'And never reuse an ID. Each ticket needs an owner and a date. A remediation with no owner is a wish.'}]}
]};
window.WD.days[15]=day;if(window.SIM)window.SIM.add(day);})();
