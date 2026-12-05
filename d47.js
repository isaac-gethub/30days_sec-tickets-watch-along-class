/* Module 2, Unit 13: Cybersecurity Monitoring. */
(function(){window.WD=window.WD||{days:{}};
var day={n:47,title:'Cybersecurity Monitoring',
screens:{
 m13pipe:{kind:'nw:grid',app:'Monitoring pipeline',heading:'From an event in SAP to a person who acts',sel:false,cols:['Stage','What happens','Owner'],rows:[{v:['1. Event','SAP writes a log entry','SAP system']},{v:['2. Collection','Logs are forwarded and stored outside SAP','Basis and the monitoring team']},{v:['3. Detection','A rule matches a pattern and raises an alert','Monitoring team, with rules you define']},{v:['4. Triage','Someone decides: real, or a false alarm','Security operations analyst, with your help']},{v:['5. Response','Contain, collect evidence, fix','You and the system owner']}]},
 m13src:{kind:'nw:grid',app:'Log sources',sys:'S4P',heading:'Which SAP logs reach the central monitoring system',sel:false,cols:['Log','Records','Forwarded'],rows:[{v:['Security audit log','Logons, role and user changes, critical actions','Yes']},{v:['HANA audit trail','Database user and privilege changes','Yes']},{v:['Change documents','Who changed which user or role, old and new value','No'],cls:'bad'},{v:['Gateway log','Programs that connect from outside','No'],cls:'bad'},{v:['Read access log','Who displayed sensitive fields','No'],cls:'bad'}]},
 m13rule:{kind:'nw:grid',app:'Detection rules',heading:'SAP rules in the monitoring system',sel:false,cols:['Rule','Signal in SAP','Severity','Status'],rows:[{v:['Full access assigned','Profile SAP_ALL or SAP_NEW given to a user','High','Active']},{v:['Built-in super user logon','Any logon by SAP*','High','Active']},{v:['Debug with change in production','A variable changed in the debugger','High','Active']},{v:['Failed logons then success','Many failures, then a logon from a new terminal','Medium','Active']},{v:['Audit log switched off','Audit configuration changed or deactivated','High','Missing'],cls:'bad'}]},
 m13alt:{kind:'nw:grid',app:'Security operations: alert queue',heading:'SAP alerts today',sel:false,cols:['Alert','Rule','System','Time','State'],rows:[{v:['A-2291','Full access assigned','S4P','02:14','New'],cls:'bad'},{v:['A-2290','Failed logons then success','S4Q','Yesterday 17:40','Closed: user forgot password']},{v:['A-2288','Built-in super user logon','S4D','Yesterday 09:05','Closed: basis client copy, change record attached']}]},
 m13tri:{kind:'gui:alv',title:'Evidence',heading:'A-2291: what the SAP logs show',cols:['Time','User','Event','Source'],rows:[{v:['02:14','DEVCON2','Profile SAP_ALL assigned to DEVCON2 by DEVCON2','Change documents'],cls:'bad'},{v:['02:16','DEVCON2','Table display: payroll results','Security audit log'],cls:'bad'},{v:['02:31','DEVCON2','Download to a local file, 48,000 lines','Security audit log'],cls:'bad'},{v:['02:52','DEVCON2','Profile SAP_ALL removed from DEVCON2 by DEVCON2','Change documents'],cls:'bad'},{v:['','','No change record, no firefighter session, no ticket','Service desk']}]},
 m13tr:{kind:'nw:grid',app:'Your translation for the analyst',heading:'What the raw events mean',sel:false,cols:['The analyst sees','What it means in SAP','Why it matters'],rows:[{v:['Profile assignment event','A user received every authorization in the system','Nothing in SAP can stop this user']},{v:['Assigned by the same user','The user could change their own access','A separate, standing weakness']},{v:['Table display, payroll','Salary data of all employees was shown','Personal data: may be a reportable breach']},{v:['Local download','The data left the system','Containment must include the laptop']}]},
 m13note:{kind:'web:notes',app:'Incident note',heading:'A-2291: first hour',when:'Facts, containment, open questions',areas:[{id:'k1',label:'Facts',h:70},{id:'k2',label:'Containment done',h:50},{id:'k3',label:'Open questions',h:60}]}
},
pops:{},
steps:[
{title:'The monitoring pipeline',do:'Read the five stages from an event in SAP to a response. Note the owner of each stage.',acts:[
 {go:'m13pipe',say:'Unit thirteen. In module one you read the audit log yourself, after someone reported a problem. Senior consultants make the system raise the alarm. That takes a pipeline.'},
 {hl:['r0','r1'],say:'SAP writes a log entry, and the entry is forwarded and stored outside SAP, where an attacker inside SAP cannot delete it.'},
 {hl:['r2'],say:'A rule matches a pattern and raises an alert. The monitoring team runs the tool. You tell them which SAP patterns matter.'},
 {hl:['r3','r4'],say:'An analyst decides whether it is real, and then someone responds. The analysts know networks and laptops. They rarely know SAP. That gap is your job.'}]},
{title:'Check the log sources',do:'Open the list of SAP log sources. Note what each log records and whether it is forwarded to central monitoring.',acts:[
 {go:'m13src',say:'A rule can only see logs that arrive. Check the sources.'},
 {hl:['r0','r1'],say:'The security audit log and the database audit trail are forwarded.'},
 {hl:['r2'],say:'Change documents are not. They hold who changed which user or role, with the old and the new value. Without them an alert tells you something changed, and not what.'},
 {hl:['r3','r4'],say:'The gateway log and the read access log are missing too. Three gaps to raise.'}]},
{title:'Review the detection rules',do:'Open the SAP detection rules. For each, note the signal and the severity. Find the missing rule.',acts:[
 {go:'m13rule',say:'Now the rules. Each one is a sentence you could say to an auditor.'},
 {hl:['r0','r1'],say:'Full access assigned to a user. Any logon by the built in super user.'},
 {hl:['r2','r3'],say:'A value changed in the debugger in production. Many failed logons followed by a success from a new terminal.'},
 {hl:['r4'],say:'And one that is missing. Nobody is told if the audit log itself is switched off. It is the first thing an attacker does. Request this rule.'}]},
{title:'Read the alert queue',do:'Open the alert queue. Read the two closed alerts and the reason each was closed. Then open the new one.',acts:[
 {go:'m13alt',say:'The alert queue. Most alerts are not attacks, and closing them well is a skill.'},
 {hl:['r1'],say:'Failed logons then success. Closed: the user forgot a password. A reason is recorded.'},
 {hl:['r2'],say:'Super user logon in development. Closed, with the change record of a client copy attached. An alert closed without a reason is as bad as an alert ignored.'},
 {hl:['r0'],say:'And a new one. Full access assigned, in production, at fourteen minutes past two in the morning.'}]},
{title:'Collect the evidence',do:'Read what the SAP logs show for alert A-2291, in time order. Check whether any change record, firefighter session or ticket explains it.',acts:[
 {go:'m13tri',say:'Collect evidence before anything else, in time order.'},
 {hl:['r0'],say:'A contractor account assigned full access to itself.'},
 {hl:['r1','r2'],say:'Two minutes later it displayed payroll results, and then downloaded forty eight thousand lines to a local file.'},
 {hl:['r3'],say:'Then it removed the full access again. Thirty eight minutes in total. Someone tidying up after themselves.'},
 {hl:['r4'],say:'No change record. No firefighter session. No ticket. Nothing explains it.'}]},
{title:'Translate for the analyst',do:'Read the translation table. For each raw event, note what it means in SAP and why it matters.',acts:[
 {go:'m13tr',say:'The analyst sees four log lines. You tell them what they mean.'},
 {hl:['r0','r1'],say:'The user held every authorization in the system. And they gave it to themselves, which means their normal role lets them change their own access. That is a second finding.'},
 {hl:['r2'],say:'Payroll results are personal data. This may be a breach that must be reported, so the privacy officer needs to know now.'},
 {hl:['r3'],say:'And the data left the system. Containment is not finished when the SAP user is locked. Someone must secure the laptop.'}]},
{title:'Write the first-hour note',do:'Write the incident note for the first hour: facts, containment done, and open questions.',acts:[
 {go:'m13note',type:{f:'k1',s:'02:14 to 02:52: DEVCON2 gave itself SAP_ALL in S4P, displayed payroll results, downloaded 48,000 lines, removed SAP_ALL. No approval exists.'},say:'Write the first hour note. Facts only, with times.'},
 {type:{f:'k2',s:'DEVCON2 locked 08:05. Evidence exported. Privacy officer and security lead informed 08:20.'},say:'What has been contained, and when.'},
 {type:{f:'k3',s:'Who was using DEVCON2? Where is the file? Which role lets DEVCON2 assign profiles?'},say:'And the open questions. Do not guess the answers in writing. That is the end of unit thirteen.'}]}
]};
window.WD.days[47]=day;})();
