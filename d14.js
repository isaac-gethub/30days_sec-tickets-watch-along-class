(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:14,title:'Freeze Discipline and the Emergency Change',
screens:{
 d14rule:{kind:'web:notes',app:'Your notebook',heading:'The freeze definition',when:'Write from memory',areas:[{id:'r1',label:'What qualifies',h:44},{id:'r2',label:'What does not qualify',h:44},{id:'r3',label:'Approvals, and rollback requirement',h:50}]},
 d14tri:{kind:'web:talk',app:'Triage drill',heading:'Five requests during the freeze',when:'Emergency or waits?'},
 d14inc:{kind:'web:notes',app:'Service Desk',heading:'(a) Incident ticket first',when:'Broken thing = incident',areas:[{id:'i1',label:'Incident INC-48310',h:50},{id:'i2',label:'Linked emergency change',h:30}]},
 d14dev:{kind:'web:notes',app:'S4D evidence',heading:'(b) Fix in DEV with unit-test evidence',when:'Attach to the ticket',areas:[{id:'d1',label:'Fix and test evidence',h:70}]},
 d14reg:{kind:'gui:alv',title:'Regression scope',heading:'SUIM: who uses the program ZFI_STAT_REPORT',cols:['User','Executions, 90 days'],rows:[{v:['FIN_TEAM_01','48']},{v:['FIN_TEAM_02','31']}]},
 d14chg:{kind:'web:notes',app:'Change tool',heading:'(d) Emergency change record',when:'Real approvals',areas:[{id:'c1',label:'Justification',h:40},{id:'c2',label:'Risk',h:34},{id:'c3',label:'Rollback plan, with a named fallback',h:44}]},
 d14retro:{kind:'web:notes',app:'48-hour retro',heading:'Retro note',when:'Within two days',areas:[{id:'t1',label:'Timeline',h:48},{id:'t2',label:'What held',h:34},{id:'t3',label:'What to pre-stage next time',h:44}]},
 d14day1:{kind:'nw:grid',app:'Import schedule',heading:'Ready for day one after the freeze',when:'Draft',sel:false,cols:['Transport','Description','Planned import'],rows:[{v:['S4DK900431','Maintenance role set','Day 1, 22:00']},{v:['S4DK900440','Fiori catalog correction','Day 1, 23:00']},{v:['S4DK900447','RFC user rotation','Day 2, 22:00']}]}
},
pops:{},
steps:[
{title:'Recite the freeze rules',do:'Write the freeze definition from the journal: what qualifies, what does not, approvals needed, rollback requirement. The trainer quizzes you.',acts:[{go:'d14rule',say:'Day fourteen. Freeze discipline. Write the definition from memory.'},
 {type:{f:'r1',s:'Production is broken, or a legal or statutory deadline is at risk.'},say:'What qualifies: production broken, or a legal deadline.'},
 {type:{f:'r2',s:'The business wants it sooner. A nice to have. A good idea.'},say:'What does not: the business wants it sooner.'},
 {type:{f:'r3',s:'Process owner and change manager approve. A tested rollback is required.'},say:'The approvals, and the rollback requirement. No rollback, no emergency change.'}]},
{title:'The triage drill',do:'Your trainer presents five requests during a simulated freeze. For each: emergency or waits? Defend each call. Expect one trap.',acts:[{go:'d14tri',p:{lines:[]},add:q('Priya (trainer)','Request three: the finance director wants a new report layout for Friday. Emergency?'),say:'Five requests, one at a time. For each: emergency, or does it wait?'},
 {add:q('You','No. It is important, but it is not broken and no legal deadline is at risk. It goes into the first change window after the freeze.'),say:'This is the trap: urgent to the business, not an emergency. It waits.'},
 {add:q('You','I understand the Friday date. I will put it first in line for the first window after the freeze, and tell you the exact date today.'),say:'Say it politely, and give a date. A no with a date is helpful.'},
 {add:q('Priya (trainer)','Request four: a statutory report fails with a hard-coded date, due in two days.'),say:'The real emergency: a statutory deadline, with a broken program.'}]},
{title:'The drill: incident, fix, regression, change',do:'Incident ticket first; fix in DEV with unit-test evidence; regression scope check with the owning team comparing against a known-good period; written certification; then the emergency change record with justification, risk and rollback.',acts:[{go:'d14inc',say:'The emergency drill, in order.'},
 {type:{f:'i1',s:'Statutory report ZFI_STAT_REPORT fails: hard-coded date 2026. Due in 2 days.'},say:'Step a. The incident ticket first. A broken thing is an incident.'},
 {type:{f:'i2',s:'Emergency change CHG-1190, linked'},say:'The fix rides on a linked emergency change.'},
 {go:'d14dev',type:{f:'d1',s:'Hard-coded date replaced by the system date. Unit test attached: output matches the known-good period.'},say:'Step b. Fix it in development, with unit-test evidence attached.'},
 {go:'d14reg',hl:['r0','r1'],say:'Step c. Regression scope: who uses this program? Test in the QA system, with the owning team comparing against a known-good period, and certify in writing.'},
 {go:'d14chg',type:{f:'c1',s:'Statutory deadline in two days. Report fails without the fix.'},say:'Step d. The emergency change record. Justification.'},
 {type:{f:'c2',s:'Low: one program, regression certified by the finance team.'},say:'The risk.'},
 {type:{f:'c3',s:'Re-import the previous transport. Fallback owner: the Basis lead.'},say:'And a rollback plan, naming who does it.'}]},
{title:'The 48-hour retro',do:'Write the retro: timeline, what held, what you would pre-stage next time. The trainer critiques it.',acts:[{go:'d14retro',say:'Within two days, write the retro.'},
 {type:{f:'t1',s:'Day 0 incident. Day 0 fix and test. Day 1 certification. Day 1 import. Day 2 confirmed.'},say:'The timeline.'},
 {type:{f:'t2',s:'The rollback plan and the written certification held.'},say:'What held.'},
 {type:{f:'t3',s:'Pre-stage a date-handling check for statutory reports before each year end.'},say:'And what you would prepare before the next one.'}]},
{title:'Plan day one after the freeze',do:'List everything in QAS that should be ready on day one after the freeze, and write the import schedule.',acts:[{go:'d14day1',say:'Planning the end of the freeze. After it ends, a queue of waiting changes will all want to go at once.'},
 {hl:['r0','r1','r2'],say:'List them, put them in a sensible order, and spread them across the first days. Importing everything at once is how a quiet freeze ends in a noisy week.'}]}
]};
window.WD.days[14]=day;if(window.SIM)window.SIM.add(day);})();
