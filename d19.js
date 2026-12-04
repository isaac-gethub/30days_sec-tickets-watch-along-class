(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:19,title:'Study and Design Day (No Changes)',
screens:{
 d19msmp:{kind:'nw:grid',app:'MSMP configuration, display only',heading:'Access request process: stages and agent rules',sel:false,cols:['Stage','Agent rule','Can resolve empty?'],rows:[{v:['Manager approval','Manager from HR attribute','Yes, if no manager is maintained'],cls:'bad'},{v:['Role owner approval','Role owner from role attribute','Yes, if no owner is set'],cls:'bad'},{v:['Security review','Security group','No']},{v:['Provisioning','System agent','No']}]},
 d19design:{kind:'web:notes',app:'Your notebook',heading:'Fallback design sketch',when:'Show to trainer',areas:[{id:'f1',label:'If the agent list is empty',h:40},{id:'f2',label:'Who is notified',h:34},{id:'f3',label:'Escalation timing',h:34}]},
 d19talk:{kind:'web:talk',app:'Mid-tutorial review',heading:'Thirty minute quiz, days 1 to 18',when:'Trainer quizzes'}
},
pops:{},
steps:[
{title:'Read the MSMP configuration',do:'Display only. List the stages of the access request process and one agent rule per stage. Identify single points of failure: stages whose agent rule can resolve empty.',acts:[{go:'d19msmp',say:'Day nineteen is a design day. No changes in any system. Look at the access request process, display only.'},
 {hl:['r2','r3'],say:'Two stages are safe: a security group, and a system agent. They always resolve to someone.'},
 {hl:['r0','r1'],say:'Two stages can resolve to nobody, if the manager or the role owner is not maintained. Those are single points of failure: a request waits forever.'}]},
{title:'Design the fallback',do:'Sketch the fallback design: if the agent list is empty, go to a fallback group; notify whom; escalate after 4 hours. Show it to your trainer for critique.',acts:[{go:'d19design',type:{f:'f1',s:'Route to the Security Fallback group, never leave the request without an approver.'},say:'If the agent list is empty, send the request to a named fallback group.'},
 {type:{f:'f2',s:'Notify the Security Lead mailbox and the requester, with the stage name.'},say:'Say who is notified.'},
 {type:{f:'f3',s:'Escalate to the Security Lead after 4 hours without action.'},say:'And when it escalates: four hours. Show the sketch to your trainer and take the critique.'}]},
{title:'The mid-review',do:'A 30 minute quiz across days 1 to 18: four EAM legs, five gates, the four gate Fiori walk, the three for three ruleset test, evidence before changes, the freeze definition. Score yourself.',acts:[{go:'d19talk',p:{lines:[]},add:q('Trainer','Name the four legs of an emergency access session, in order.'),say:'Your trainer quizzes you across the first eighteen days.'},
 {add:q('You','Request, approval, use, and the review of the log, with a closed reason.'),say:'Answer aloud, without notes.'},
 {add:q('Trainer','Why do you collect evidence before making a change in an incident?'),say:'Expect the evidence before changes question, the freeze definition, and the three for three test.'},
 {say:'Score yourself honestly. Anything below confident means revisit that day before you proceed to day twenty.'}]}
]};
window.WD.days[19]=day;if(window.SIM)window.SIM.add(day);})();
