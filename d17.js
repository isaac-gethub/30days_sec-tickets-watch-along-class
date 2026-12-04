(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:17,title:'Vendor Escalation: Going to SAP With Homework',
screens:{
 d17go:{kind:'nw:grid',app:'Escalation package',heading:'Go / no-go checklist',when:'Evidence for each',sel:false,cols:['Item','Evidence','Ready'],rows:[{v:['Reproducible case','Steps and screenshots','Yes']},{v:['Scope isolation','Standard app only, one tile','Yes']},{v:['Regression marker','Worked before the last support package','Yes']},{v:['Trace evidence','Sanitized trace attached','Yes']},{v:['Business impact and workaround','Honest, workaround exists','Yes']}]},
 d17rt:{kind:'web:notes',app:'Component routing',heading:'Which support component?',when:'Verify, do not guess',areas:[{id:'c1',label:'Component chosen',h:34},{id:'c2',label:'How I verified it',h:56}]},
 d17open:{kind:'web:notes',app:'SAP for Me',heading:'Create incident',when:'Trainer account',areas:[{id:'t',label:'Title (symptom and version)',h:36},{id:'p',label:'Priority and reason',h:36},{id:'n',label:'Incident number',h:30}]},
 d17talk:{kind:'web:talk',app:'Incident thread',heading:'SAP asks for traces',when:'Trainer plays SAP'},
 d17plan:{kind:'web:notes',app:'Follow-up',heading:'Keep the incident alive',when:'Plan',areas:[{id:'w1',label:'Weekly ping, and owner for retest',h:40},{id:'w2',label:'Post-fix verification plan',h:56}]},
 d17comms:{kind:'web:notes',app:'Business communication',heading:'One paragraph for the business',when:'Trainer approves tone',areas:[{id:'b1',label:'Paragraph',h:100}]}
},
pops:{},
steps:[
{title:'The go / no-go checklist',do:'Before escalating, confirm each item with evidence: reproducible case, scope isolation, regression marker, sanitized trace, honest impact and workaround. Assemble the full package for the issue your trainer hands you.',acts:[{go:'d17go',say:'Day seventeen. When you go to the vendor, go with homework. Five items, each with evidence.'},
 {hl:['r0'],say:'A case that anyone can reproduce, with steps and screenshots.'},
 {hl:['r1','r2'],say:'Scope: is it only standard, and only one app? And did it work before a specific support package?'},
 {hl:['r3','r4'],say:'A sanitized trace, and an honest business impact with the workaround. If any row is empty, you are not ready.'}]},
{title:'Component routing',do:'Use the Fiori Apps Reference Library and your landscape knowledge to pick the correct support component. Write down how you verified it.',acts:[{go:'d17rt',say:'A wrong component loses days, because the incident lands with the wrong team.'},
 {type:{f:'c1',s:'The application component shown in the Fiori Apps Reference Library for this app'},say:'Look the app up in the reference library, and read its component.'},
 {type:{f:'c2',s:'Checked the library entry, then compared with the trainer guide for our landscape. Both agree.'},say:'Write down how you verified it. Two sources agreeing is the standard.'}]},
{title:'Open the incident',do:'In SAP for Me or the simulation: a title that says the symptom and version, priority set honestly (High only if production is down and there is no workaround), attach the package, record the incident number.',acts:[{go:'d17open',say:'Open the incident.'},
 {type:{f:'t',s:'Tile shows empty list after support package 07, standard app, SAP S/4HANA 2023'},say:'The title says the symptom and the version, not just the word help.'},
 {type:{f:'p',s:'Medium: production is up and a workaround exists'},say:'Priority is honest. High only if production is down and there is no workaround.'},
 {type:{f:'n',s:'Incident 4821/2026, package attached'},say:'Attach the package and record the incident number.'}]},
{title:'Manage the open incident',do:'The trainer plays SAP asking for an ICM trace and an RFC trace. Respond within the day. Then set the weekly ping, name the retest owner and draft the post-fix verification plan.',acts:[{go:'d17talk',p:{lines:[]},add:q('SAP','Please attach an ICM trace and an RFC trace taken while the error occurs.'),say:'SAP asks for two traces.'},
 {add:q('You','Both traces attached, taken during the error at 10:15 today. Please confirm they are readable.'),say:'Respond the same day, and ask them to confirm the traces are usable.'},
 {go:'d17plan',type:{f:'w1',s:'Ping SAP every Monday. Retest owner: the Fiori support engineer.'},say:'A weekly ping in your calendar, and a named owner for the retest.'},
 {type:{f:'w2',s:'Repro steps, expected pass, then close the incident only after the business confirms.'},say:'The verification plan: repeat the steps, expect a pass, then close.'}]},
{title:'Workaround communication',do:'Write the one paragraph business communication: what is affected, the workaround, when the fix is expected and who to call. The trainer approves the tone.',acts:[{go:'d17comms',type:{f:'b1',s:'The overview tile shows an empty list since Monday. Use the full list app instead, which shows correct data. SAP is investigating; we expect a fix in the next support package, to be confirmed. Call the service desk on ext 4100.'},say:'Four things: what is affected, the workaround, when a fix is expected, and who to call.'},
 {say:'Plain words, honest dates, and no blame. Your trainer approves the tone before you send it.'}]}
]};
window.WD.days[17]=day;if(window.SIM)window.SIM.add(day);})();
