(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:20,title:'The Go-Live Gate: Supportability Review',
screens:{
 d20gate:{kind:'nw:grid',app:'Go-live gate',heading:'Five checklist areas for the mock application',when:'Rate each',sel:false,cols:['Area','Question','Rating'],rows:[{v:['1 Runbook','Could a half awake colleague run it at 3 a.m.?','Amber: restart steps missing']},{v:['2 Monitoring','Which jobs alert, and who is paged?','Red: no one is paged'],cls:'bad'},{v:['3 Access model','Roles delivered, SU24 maintained, S_SERVICE verified, SoD assessed?','Amber: SU24 not maintained']},{v:['4 Rollback','Transports sequenced, fallback named?','Green']},{v:['5 Hypercare','Named developer, dates, joint queue plan?','Green']}]},
 d20roles:{kind:'nw:grid',app:'Proposed roles',heading:'Roles delivered with the application',sel:false,cols:['Role','Contains','Concern'],rows:[{v:['Z_APP_AGENT','Record defect, display','None']},{v:['Z_APP_LEAD','Record defect, approve closure','Record defect and approve closure in one role'],cls:'bad'},{v:['Z_APP_VIEW','Display only','None']}]},
 d20find:{kind:'nw:grid',app:'Findings document',heading:'Gate output: NO-GO with conditions',sel:false,cols:['Finding','Severity','Owner'],rows:[{v:['Split record defect from approve closure','High','Application owner']},{v:['Add paging for failed jobs','High','Operations']},{v:['Maintain SU24 for the new app','Medium','Security team']},{v:['Add restart steps to the runbook','Low','Developer']}]},
 d20talk:{kind:'web:talk',app:'Delivering the finding aloud',heading:'Practice a NO-GO',when:'Trainer plays the app owner'},
 d20pol:{kind:'web:notes',app:'Policy proposal',heading:'One paragraph for the Security Lead',when:'Write it to be forwarded',areas:[{id:'p1',label:'Policy proposal',h:110}]}
},
pops:{},
steps:[
{title:'Run the gate',do:'The trainer hands you a mock application package. Walk the five areas: runbook, monitoring, access model including SU24 and the ruleset check linked to Day 18, rollback, hypercare. Rate each.',acts:[{go:'d20gate',say:'Day twenty. You are the gate between a new application and production.'},
 {hl:['r0'],say:'One: the runbook. Could a half awake colleague run it at three in the morning? Rate each section.'},
 {hl:['r1'],say:'Two: monitoring. Which jobs alert, and who is paged. Here, nobody is paged.'},
 {hl:['r2'],say:'Three: the access model. Are the roles delivered, is S U twenty four maintained, and are the application transactions in the ruleset from day eighteen?'},
 {hl:['r3','r4'],say:'Four: rollback, with sequenced transports and a named fallback. Five: hypercare, with a named developer, dates and a joint queue plan.'}]},
{title:'Find the segregation of duties conflict',do:'Examine the proposed roles. Does any single role combine record defect and approve closure? Write it as a gate condition: must split before go-live.',acts:[{go:'d20roles',say:'Now read the roles through the lens of the ruleset.'},
 {hl:['r1'],say:'One role lets the same person record a defect and approve its closure. That is a conflict.'},
 {say:'Write it as a gate condition, not a suggestion: this must be split before go live.'}]},
{title:'The findings document',do:'Write the gate output: GO with conditions or NO-GO, each finding with severity and owner. Practise delivering a NO-GO aloud: firm, kind, alternative attached.',acts:[{go:'d20find',say:'The gate output has a verdict, and each finding has a severity and an owner.'},
 {hl:['r0','r1'],say:'Two high findings. That makes this a no go, with conditions.'},
 {go:'d20talk',p:{lines:[]},add:q('Trainer (app owner)','We go live on Monday. Can you not just let it through?'),say:'Now say it aloud to the application owner.'},
 {add:q('You','I cannot give a go today, because one role mixes recording and approving defects, and nobody is paged on failures. Both can be fixed in two days, and I will re-review on Wednesday.'),say:'Firm, kind, and with an alternative attached: a date to come back.'}]},
{title:'The policy ask',do:'Draft the one paragraph policy proposal that all production role changes route through the security queue, for your lead to take to the Security Lead. Write it as if it will be forwarded.',acts:[{go:'d20pol',type:{f:'p1',s:'Proposal: all production role changes, including roles delivered with new applications, route through the security queue. Reason: this week a role combining record defect and approve closure was found at the go live gate. Routing through the queue gives one review point, an audit trail, and a ruleset check before release.'},say:'This is how an incident becomes policy.'},
 {say:'Write it as though it will be forwarded, because it will. A reader who has never met you must understand it.'}]}
]};
window.WD.days[20]=day;if(window.SIM)window.SIM.add(day);})();
