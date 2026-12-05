(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:30,title:'Graduation Shift: Retrospective and Live Fire',
screens:{
 d30dash:{kind:'nw:grid',app:'Your 30 day dashboard',heading:'One page for your trainer',sel:false,cols:['Measure','Value'],rows:[{v:['Tickets handled by class','Unlock, diagnostic, request, escalation']},{v:['SLA record','Met on all but two']},{v:['Drills passed','Days 3, 6, 14, 15, 27']},{v:['Artifacts produced','Landscape sheet, escalation card, RACI, handoff']},{v:['Knowledge articles written or fixed','5']},{v:['Calendar controls owned','4 recurring']}]},
 d30inc:{kind:'web:talk',app:'Service review',heading:'The ten minute write-up',when:'Trainer plays the audience'},
 d30fa:{kind:'nw:grid',app:'Final assessment, 90 minutes',heading:'Practical and oral',sel:false,cols:['Part','What happens','Pass mark'],rows:[{v:['a Live tickets','One unlock class and one diagnostic class, cold','Correct and documented']},{v:['b Oral board','Any trainee note from the 30 days','No hesitation on 90 percent']}]},
 d30oral:{kind:'nw:grid',app:'Oral board topics',heading:'Anything from the journal is fair game',sel:false,cols:['Topic','Be ready to say'],rows:[{v:['Five gates','All five, in order']},{v:['Four EAM legs','All four, with the log review']},{v:['Four gate Fiori walk','Every gate']},{v:['Three for three ruleset test','Both sides, one side, clean']},{v:['Handoff five parts','All five']},{v:['Bulk doctrine, freeze definition, evidence rules, professional no','Each, plainly']}]},
 d30pay:{kind:'web:notes',app:'The graduation commitment',heading:'Half a page for the next trainee on Day 1',when:'File with your trainer',areas:[{id:'g1',label:'My worst mistake of the month, and what it taught me',h:110}]}
},
pops:{},
steps:[
{title:'Your metrics',do:'Compile your 30 day numbers: tickets by class, SLA record, drills passed, artifacts produced, knowledge articles, calendar controls owned. Present as a one page dashboard.',acts:[{go:'d30dash',say:'Day thirty. The graduation shift. Start with the numbers.'},
 {hl:['r0','r1'],say:'Tickets handled by class, and your SLA record.'},
 {hl:['r2','r3'],say:'Drills passed, and the artifacts you produced.'},
 {hl:['r4','r5'],say:'Knowledge articles, and the calendar controls you now own. One page, presented to your trainer.'}]},
{title:'The incident write up',do:'Pick your best diagnostic day. Deliver the 10 minute write up: timeline, blast radius, root cause, fix, prevention. The trainer plays the service review audience and interrupts with questions.',acts:[{go:'d30inc',p:{lines:[]},add:q('You','At 09:40 three users could not post. The blast radius was three users in close week. Root cause: a profile that failed to generate after an import.'),say:'Pick your best diagnostic day, such as the day twenty seven drill. Tell it in five parts: timeline, blast radius, root cause, fix, prevention.'},
 {add:q('Trainer (audience)','How do you know only three users were affected?'),say:'The audience interrupts. Answer from evidence.'},
 {add:q('You','From the user comparison and the audit log: only the three users held that role.'),say:'Short, factual, and evidence first.'}]},
{title:'The final assessment',do:'90 minutes, practical and oral. Live ticket handling: one unlock class and one diagnostic class, cold. Then an oral board from all 30 days. Pass means no hesitation on 90 percent of probes.',acts:[{go:'d30fa',say:'Ninety minutes, in two parts.'},
 {hl:['r0'],say:'Part A: two live tickets, cold. One unlock class, one diagnostic class.'},
 {hl:['r1'],say:'Part B: an oral board.'},
 {go:'d30oral',hl:['r0','r1','r2','r3','r4','r5'],say:'Any trainee note from the journal is fair game: the five gates, the four emergency access legs, the four gate Fiori walk, the three for three test, the handoff, the bulk rules, the freeze definition, evidence rules, and the professional no. Pass means no hesitation on ninety percent.'}]},
{title:'The graduation commitment',do:'Write the half page you will give the next trainee on their Day 1, including your worst mistake of the month and what it taught you. File it with your trainer.',acts:[{go:'d30pay',type:{f:'g1',s:'Welcome. Ask for a hint at twenty minutes, it scores higher than stalling. My worst mistake: I changed a role before taking a snapshot. It taught me evidence first, always.'},say:'Write to the next trainee, on their first day, in your own words.'},
 {say:'Include your worst mistake of the month, and what it taught you. File it with your trainer. The journal ends where it began: pay it forward, in the same currency. Congratulations, you have finished thirty days.'}]}
]};
window.WD.days[30]=day;if(window.SIM)window.SIM.add(day);})();
