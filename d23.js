(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:23,title:'The Professional No: Standing Firefighter Request',
screens:{
 d23draft:{kind:'web:notes',app:'Reply to the VP',heading:'30 minutes, in writing',when:'Four required parts',areas:[{id:'a1',label:'Empathy, first sentence',h:34},{id:'a2',label:'Policy citation: name, version, date',h:34},{id:'a3',label:'Data: night block volume and root causes',h:44},{id:'a4',label:'Alternative',h:44}]},
 d23role:{kind:'gui:form',title:'Role Maintenance',sys:'S4D',heading:'PFCG: Z_NIGHT_SUPPORT derived from the master',top:[{id:'r',label:'Role',value:'Z_NIGHT_SUPPORT'}],tabs:[{id:'org',label:'Org levels'},{id:'val',label:'Validity'}],tabFields:{org:[{id:'ol',label:'Plant',value:''}],val:[{id:'vd',label:'Valid for',value:''}]},tb:[{id:'save',label:'Save'}]},
 d23rota:{kind:'nw:grid',app:'Fast lane rota',heading:'Controller response, night, 15 minutes or less',sel:false,cols:['Night','Controller','Backup'],rows:[{v:['Monday to Wednesday','Anil Rao','Meera Iyer']},{v:['Thursday to Sunday','Meera Iyer','Anil Rao']}]},
 d23rs:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',sys:'GQP',heading:'Ruleset check on Z_NIGHT_SUPPORT',sel:false,cols:['Check','Result'],rows:[{v:['Violations created','0']},{v:['Documented in the change record','Yes']}]},
 d23talk:{kind:'web:talk',app:'Debrief',heading:'Scoring your no',when:'Trainer scores five parts'},
 d23met:{kind:'web:notes',app:'Follow-up note',heading:'Report back in two weeks',when:'Template',areas:[{id:'t1',label:'Four numbers to report',h:80}]}
},
pops:{},
steps:[
{title:'The request',do:'Trainer as the VP demands standing firefighter access for a night lead. You have 30 minutes to respond in writing, with empathy first, a policy citation, data, and an alternative.',acts:[{go:'d23draft',say:'Day twenty three. A vice president wants a night lead to have permanent emergency access. You have thirty minutes to say no, well.'},
 {type:{f:'a1',s:'I understand how stressful night blocks are for your team, and I want to fix them quickly.'},say:'Empathy, in the first sentence.'},
 {type:{f:'a2',s:'Emergency Access Policy v3.1, dated 01.09.2026: no standing emergency access.'},say:'Cite the policy by name, version and date.'},
 {type:{f:'a3',s:'11 night blocks in 90 days; 8 needed only job and lock display.'},say:'Then data: the volume, and the root causes.'},
 {type:{f:'a4',s:'A scoped night role plus a 15 minute fast lane. Details below.'},say:'And the alternative.'}]},
{title:'Build the alternative',do:'Build a scoped night role (derived from the master, org levels and transactions restricted to the real blockers, validity 90 days with review), a fast lane with a controller rota, and test it through the ruleset check.',acts:[{go:'easy',say:'Now build what you offered. First the scoped role, in development.'}].concat(window.SIM.tx('PFCG','d23role'),[
 {type:{f:'ol',s:'Plant 1000 only'},say:'Restrict the organization levels to what the blockers need.'},
 {click:'tab-val',then:{p:{tab:'val'}},say:'Set a limited validity.'},
 {type:{f:'vd',s:'90 days, then review'},say:'Ninety days, with a review built in.'},
 {click:'save',then:{status:['s','Role saved']},say:'Save, then test in QAS.'},
 {go:'d23rota',say:'The fast lane: a controller responds within fifteen minutes at night. Write who, and the rota.'},
 {go:'d23rs',hl:['r0'],say:'Finally run the ruleset check. Zero new violations, documented.'}])},
{title:'The debrief',do:'The trainer scores your written no against the five part anatomy: empathy, fact, alternative, lead loop, documented. Redraft once.',acts:[{go:'d23talk',p:{lines:[]},add:q('Trainer','Empathy and facts are good. Where is the lead loop, and where is this documented?'),say:'Your trainer scores the five parts.'},
 {add:q('You','I will copy my lead on the reply, and file the whole exchange in the request record.'),say:'Fix the gaps and redraft once.'}]},
{title:'The follow up metrics',do:'Define the numbers you will report in two weeks and write the follow up note template now.',acts:[{go:'d23met',type:{f:'t1',s:'1 Emergency access requests at night. 2 Controller response times. 3 Role usage from SUIM. 4 Blocks still remaining.'},say:'Four numbers: night requests, controller response times, how much the new role is used, and the blocks that remain.'},
 {say:'Write the template now, so in two weeks you report facts and not feelings.'}]}
]};
window.WD.days[23]=day;if(window.SIM)window.SIM.add(day);})();
