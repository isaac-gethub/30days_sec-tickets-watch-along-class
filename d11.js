(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:11,title:'EAM Governance: Reading Logs Like a Detective',
screens:{
 d11inv:{kind:'nw:grid',heading:'Firefighter ID inventory, GQP (practice)',sel:false,cols:['FFID','Owner','Valid to','Controllers','Standing assignments'],rows:[{v:['FF-LOG-02','Security lead','31.12.2026','Anil Rao','0']},{v:['FF-FIN-01','Finance controller','31.12.2026','Meera Iyer','0']},{v:['FF-BASIS-01','Basis lead','31.12.2026','(none)','1'],cls:'bad'}]},
 d11grp:{kind:'nw:grid',app:'NetWeaver Business Client · GRC (read-only)',when:'GRP, read-only',heading:'Production inventory: what I would fix',sel:false,cols:['FFID','Issue','Route to'],rows:[{v:['FF-PROD-04','No controller assigned','Security admin']},{v:['FF-PROD-07','Standing assignment, no exception','Security admin']}]},
 d11use:{kind:'nw:grid',heading:'EAM usage report: last 90 days',sel:false,cols:['Session','FFID','User','Reason','Duration','Hours'],rows:[{v:['S-101','FF-LOG-02','MRAO','P1-BLOCK','0h40','Business']},{v:['S-102','FF-FIN-01','TPATEL','OTHER (no comment)','1h10','Business'],cls:'bad'},{v:['S-103','FF-BASIS-01','RKUMAR','P1-BLOCK','5h20','Night'],cls:'bad'},{v:['S-104','FF-LOG-02','MRAO','DRILL','0h30','Business']}]},
 d11log:{kind:'nw:grid',heading:'Session S-103 log, line by line',sel:false,cols:['Time','Transaction','Action','Scope'],rows:[{v:['02:10','SM37','Display job','In scope']},{v:['02:25','SM12','Display locks','In scope']},{v:['03:40','PA30','Display HR master data','Out of scope'],cls:'bad'},{v:['04:05','SM37','Repeat job','In scope']}]},
 d11find:{kind:'web:notes',app:'Finding',heading:'Finding for the Security Lead',when:'Fact, not accusation',areas:[{id:'f1',label:'Fact',h:44},{id:'f2',label:'Proposed corrective action',h:44}]},
 d11pack:{kind:'web:notes',app:'Quarterly EAM pack',heading:'Quarterly pack: contents',when:'Revise once after critique',static:[['1','Inventory snapshot (dated)'],['2','Usage cross-tabs: by FFID, by user, by reason, average duration'],['3','Out-of-scope finding and corrective action'],['4','Self-identified issues, raised by us before the auditor']]},
 d11talk:{kind:'web:talk',app:'Review',heading:'Pack critique',when:'Trainer plays the reviewer'}
},
pops:{},
steps:[
{title:'FFID hygiene sweep',do:'GQP: build the table FFID, owner, validity, controllers, standing assignments (should be zero). Flag and fix gaps with approval. In GRP, read-only: list what you would fix and route it, do not fix it yourself.',acts:[{go:'d11inv',say:'Day eleven. Reading emergency access logs like a detective. Start with the inventory.'},
 {hl:['r0','r1'],say:'Two firefighter IDs are clean: an owner, a valid to date, a controller, and zero standing assignments.'},
 {hl:['r2'],say:'The third has no controller, and one standing assignment. Flag it, and fix it with your trainer approval.'},
 {go:'d11grp',say:'Now the real production system, read-only. Run the same sweep.'},
 {hl:['r0','r1'],say:'You find two issues. You do not fix them. You write them down and route them to the real security administrator.'}]},
{title:'The usage report',do:'GQP, EAM, Log Reports, last 90 days. Cross-tab by FFID, user, reason code, average duration. Flag sessions over 4 hours, OTHER reason code without comments, and out-of-hours sessions.',acts:[{go:'d11use',say:'The usage report for the last ninety days. You are looking for three red flags.'},
 {hl:['r1'],say:'First: a reason code of other, with no comment. Other must always be explained.'},
 {hl:['r2'],say:'Second: a session of more than four hours. Third: a night session. Ask your trainer which were real incidents.'},
 {say:'Cross tabulate by firefighter ID, by user, by reason and by duration, in your notebook.'}]},
{title:'Scope review: read the log line by line',do:'Pick two sessions. Read the transaction log line by line. Classify each action as in scope, out of scope or read-only. Write the finding as you would to a Security Lead: fact, no accusation, corrective action.',acts:[{go:'d11log',say:'Take the long night session and read every line.'},
 {hl:['r0','r1','r3'],say:'Three actions fit the reason code: job and lock investigation.'},
 {hl:['r2'],say:'One does not: a display of HR master data. That is out of scope for a job problem.'},
 {go:'d11find',type:{f:'f1',s:'Session S-103 included a display of HR master data (PA30) at 03:40, outside the reason code.'},say:'Write the fact, with no accusation.'},
 {type:{f:'f2',s:'Add a certification line to the closing form: confirm all actions were in scope.'},say:'And a corrective action that closes the gap in the process, not a blame on a person.'}]},
{title:'The quarterly pack',do:'Assemble the pack: inventory snapshot, usage cross-tabs, out-of-scope finding and corrective action, self-identified issues. The trainer critiques it. Revise once.',acts:[{go:'d11pack',say:'Assemble the quarterly pack.'},
 {hl:['s0','s1','s2','s3'],say:'Four parts: the inventory, the usage tables, the finding with its corrective action, and the issues we found ourselves, before the auditor did.'},
 {go:'d11talk',p:{lines:[]},add:q('Reviewer','The inventory is fine, but I cannot see the date. And what did you do about the night session?'),say:'Your trainer plays the reviewer and critiques the pack.'},
 {add:q('You','I will date the snapshot, and add the reply from the Basis lead on the night session.'),say:'Take the criticism, fix it once, and resubmit.'}]}
]};
window.WD.days[11]=day;if(window.SIM)window.SIM.add(day);})();
