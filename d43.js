/* Module 2, Unit 9: IAM Tools and the Identity Lifecycle. */
(function(){window.WD=window.WD||{days:{}};
var T='Identity governance tool';
var day={n:43,title:'IAM Tools and the Identity Lifecycle',
screens:{
 x_01:{kind:'shot',src:'S4-05_034_stop_screen'},
 x_01t:{kind:'shot',src:'S4-05_033_type_tcode',box:[56,50,232,40]},
 x_easy:{kind:'shot',src:'SX-02_193_start'},
 m9who:{kind:'nw:grid',app:'Who does what',heading:'Four systems, four jobs',sel:false,cols:['System','Examples','Its job'],rows:[{v:['HR system','SuccessFactors, Workday','The source of truth for who works here, in which job']},{v:['Identity governance tool','SailPoint, Saviynt, SAP Identity Management','Holds one identity per person and decides what access follows']},{v:['Directory and sign-on','Microsoft Entra ID, Okta','Logs people on, once, for every application']},{v:['GRC Access Control','SAP','Checks SAP access for SoD risk, and can provision it']}]},
 m9life:{kind:'nw:grid',app:T,heading:'Joiner, mover, leaver',sel:false,cols:['Event','Trigger','What should happen to SAP access'],rows:[{v:['Joiner','HR hire record, start date','User created; basic access for the job assigned']},{v:['Mover','HR change of position or department','New access added, and old access removed']},{v:['Leaver','HR termination record, end date','User locked on the last day; roles removed later']}]},
 m9birth:{kind:'nw:grid',app:T,heading:'Birthright rules: access given by HR attributes',sel:false,cols:['Rule','If the HR record says','The person receives'],rows:[{v:['R01','Any active employee','Employee self-service role']},{v:['R02','Department Warehouse','Business role Warehouse clerk']},{v:['R03','Job code Accounts payable clerk','Business role AP clerk']},{v:['R04','Country UK','Finance display, all company codes'],cls:'bad'}]},
 m9flow:{kind:'nw:grid',app:'Request flow',heading:'An extra access request, end to end',sel:false,cols:['Step','System'],rows:[{v:['1. Person requests the role Payment run','Identity governance tool']},{v:['2. SoD risk analysis, including roles already held','GRC Access Control, called in the background']},{v:['3. Result returned: one high risk','Identity governance tool shows it to the approver']},{v:['4. Manager and role owner approve, with a mitigating control','Identity governance tool']},{v:['5. Role assigned in S/4HANA','GRC Access Control, or the tool connector']},{v:['6. Assignment confirmed and recorded','Identity governance tool']}]},
 m9rec:{kind:'nw:grid',app:T,heading:'Reconciliation: accounts in S4P against identities',sel:false,cols:['SAP user','Identity','HR status','Finding'],rows:[{v:['MRAO','M. Rao','Active, Warehouse','None']},{v:['TEMP_AUDIT3','(none)','(none)','Orphan account: no person owns it'],cls:'bad'},{v:['BCLARKE','B. Clarke','Terminated 14.11.2026','Leaver still active in SAP'],cls:'bad'},{v:['SOYELARAN','S. Oyelaran','Active, moved AP to Treasury 01.10.2026','Mover holding old and new access'],cls:'bad'}]},
 m9mov:{kind:'gui:alv',title:'Display User: SOYELARAN',heading:'SU01: roles of SOYELARAN',cols:['Role','Valid from','From which job'],rows:[{v:['ZC_FI_AP_CLERK','03.02.2025','Old job: accounts payable'],cls:'bad'},{v:['ZS_MD_VENDOR_MAINT','03.02.2025','Old job: accounts payable'],cls:'bad'},{v:['ZC_FI_TREASURY','01.10.2026','New job: treasury']},{v:['ZS_P2P_PAYMENTS','01.10.2026','New job: treasury']}]},
 m9note:{kind:'web:notes',app:'Your notebook',heading:'Three findings and their owners',when:'End of the unit',areas:[{id:'j1',label:'Orphan account',h:44},{id:'j2',label:'Leaver',h:44},{id:'j3',label:'Mover',h:60}]}
},
pops:{},
steps:[
{title:'Four systems, four jobs',do:'Read the table of the four systems. For each, note one example product and its job.',acts:[
 {go:'m9who',say:'Unit nine. In large companies SAP access is no longer requested in SAP. It is driven by an identity tool that covers every application. More than a quarter of senior adverts name one of these tools.'},
 {hl:['r0'],say:'The HR system is the source of truth. It knows who works here, and in which job.'},
 {hl:['r1'],say:'The identity governance tool holds one identity for each person and decides what access follows. The product names differ. The ideas are the same.'},
 {hl:['r2'],say:'The directory logs people on, once, for everything.'},
 {hl:['r3'],say:'And access control does not go away. The identity tool calls it for the SAP risk check, because that is where the SoD ruleset lives.'}]},
{title:'Joiner, mover, leaver',do:'Learn the three lifecycle events, the HR trigger for each, and what should happen to SAP access.',acts:[
 {go:'m9life',say:'Everything is driven by three events from HR.'},
 {hl:['r0'],say:'A joiner. The hire record creates the user and gives basic access on the start date.'},
 {hl:['r2'],say:'A leaver. The termination record locks the user on the last day. Roles are removed later, so the history stays for audit.'},
 {hl:['r1'],say:'And a mover, the hard one. New access is added, and old access must be removed. The second half is what companies forget.'}]},
{title:'Read the birthright rules',do:'Open the birthright rules. For each, note the HR attribute and the access given. Find the rule that gives too much.',acts:[
 {go:'m9birth',say:'Basic access is given by rules, called birthright rules. No request is needed.'},
 {hl:['r0'],say:'Every active employee receives self service. Safe, and it saves thousands of requests.'},
 {hl:['r1','r2'],say:'Department and job code give a business role. This is where the business roles from unit five are used.'},
 {hl:['r3'],say:'This rule is too broad. Everyone in one country receives finance display for all company codes, with no approval. A rule that gives sensitive access should not be a birthright.'}]},
{title:'Follow an extra access request',do:'Read the request flow. For each step note which system does the work.',acts:[
 {go:'m9flow',say:'Access beyond the birthright needs a request. Follow one.'},
 {hl:['r0'],say:'The person requests in the identity tool, not in SAP.'},
 {hl:['r1','r2'],say:'The tool calls access control in the background for the risk analysis, and shows the result to the approver. One high risk.'},
 {hl:['r3'],say:'Manager and role owner approve, with a mitigating control.'},
 {hl:['r4','r5'],say:'The role is assigned, and the tool records that it really arrived. When a request is stuck, ask which of these six steps it is in, and you know which team to call.'}]},
{title:'Read the reconciliation',do:'Open the reconciliation of S4P accounts against identities. Find the orphan account, the active leaver and the mover.',acts:[
 {go:'m9rec',say:'The tool also checks the other direction. It reads every account in SAP and matches it to a person.'},
 {hl:['r0'],say:'This account matches an active employee in the right job. Nothing to do.'},
 {hl:['r1'],say:'An orphan account. It exists in SAP, and no person owns it. Somebody created it directly, around the process.'},
 {hl:['r2'],say:'A leaver, terminated three weeks ago, still active in SAP. The lock did not arrive.'},
 {hl:['r3'],say:'And a mover, who changed jobs two months ago.'}]},
{title:'Look at the mover in SAP',do:'Display the roles of SOYELARAN in SU01. Separate the roles from the old job and the new job. Name the conflict.',acts:[
 {go:'x_easy',say:'Look at the mover in SAP. Start on SAP Easy Access.'},
 {go:'x_01t',say:'In the command field, type slash n S U zero one.'},
 {go:'x_01',say:'Press Enter. In User, type the user name, and click Display.'},
 {go:'m9mov',say:'Open the Roles tab. Here are the roles of the mover.'},
 {hl:['r2','r3'],say:'The treasury roles from the new job, including the payment run.'},
 {hl:['r0','r1'],say:'And the accounts payable roles from the old job, including vendor maintenance, never removed.'},
 {hl:['r1','r3'],say:'Vendor maintenance with the payment run. Pair number one from unit one. Nobody requested this conflict. It grew, because the mover process only adds.'}]},
{title:'Write the findings and owners',do:'For each of the three findings, write the action and who owns it.',acts:[
 {go:'m9note',type:{f:'j1',s:'TEMP_AUDIT3: lock today. Ask who created it. Owner: security team.'},say:'Three findings, three owners. The orphan account is yours. Lock it, and find out who created it.'},
 {type:{f:'j2',s:'BCLARKE: lock today. Then find why the lock did not arrive from the identity tool. Owner: identity team.'},say:'The leaver. Lock first, then ask the identity team why their lock failed.'},
 {type:{f:'j3',s:'SOYELARAN: remove the two AP roles after the manager confirms. Fix the mover rule so old access is removed. Owner: role owner and identity team.'},say:'The mover. Remove the old roles, and fix the rule, or the same finding returns next quarter. That is the end of unit nine.'}]}
]};
window.WD.days[43]=day;})();
