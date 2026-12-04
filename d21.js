(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:21,title:'Identity in the Hybrid World: BTP Readiness Analysis',
screens:{
 d21five:{kind:'nw:grid',app:'Readiness analysis',heading:'The five questions, answered for your landscape',when:'Read-only, no changes',sel:false,cols:['Question','Your landscape finding'],rows:[{v:['1 Connectivity','Cloud Connector not yet present; Pune site has the weakest link']},{v:['2 Identity','Leaver SLA: lock within 4 hours of the ARM request. A second pipeline would add delay'],cls:'bad'},{v:['3 Authorizations','Roles, S_SERVICE and catalogs stay on premise. Nothing to migrate']},{v:['4 Failure modes','Connector down: tiles fail, the service desk notices first']},{v:['5 Cost','Server lifecycle against subscription: rough figure, with source']}]},
 d21memo:{kind:'web:notes',app:'Decision memo',heading:'One page, decision ready',when:'Director interrogates it',areas:[{id:'m1',label:'Recommendation',h:44},{id:'m2',label:'Evidence notes',h:60}]},
 d21talk:{kind:'web:talk',app:'Director review',heading:'The director pushes back',when:'Trainer plays the director'},
 d21pilot:{kind:'nw:grid',app:'Pilot charter',heading:'60 days, one site, criteria locked before start',sel:false,cols:['Success criterion','Target'],rows:[{v:['Identity provisioning time','15 minutes or less']},{v:['Launchpad latency','3 seconds or less']},{v:['Ticket volume change','10 percent or less increase']}]}
},
pops:{},
steps:[
{title:'The five questions',do:'Write answers for your landscape: connectivity, identity, authorizations, failure modes, cost.',acts:[{go:'d21five',say:'Day twenty one. Is a cloud launchpad right for your landscape? Everything today is read only.'},
 {hl:['r0'],say:'Connectivity: how would a cloud launchpad reach your on premise system, and which site has the weakest link?'},
 {hl:['r1'],say:'Identity: what is your leaver deprovisioning time today? A second identity pipeline adds delay to it.'},
 {hl:['r2'],say:'Authorizations: roles and catalogs stay on premise, so nothing needs migrating.'},
 {hl:['r3','r4'],say:'Failure modes: what breaks, and who notices first. And cost, roughly, with a source.'}]},
{title:'The one page memo',do:'Write the recommendation memo, one page decision ready with evidence notes. The trainer plays the director and interrogates it.',acts:[{go:'d21memo',type:{f:'m1',s:'Do not move yet. Run a 60 day pilot at one site first.'},say:'Lead with the recommendation, in one line.'},
 {type:{f:'m2',s:'Leaver SLA of 4 hours would grow with a second pipeline. Connector not present. Costs are rough and sourced in the appendix.'},say:'Then the evidence behind it.'},
 {go:'d21talk',p:{lines:[]},add:q('Director','Why wait? Everyone else is moving to the cloud.'),say:'Your trainer plays the director.'},
 {add:q('You','Because our leaver time is four hours today, and a second pipeline could make it longer. The pilot proves the number before we commit.'),say:'Answer with your evidence, in plain words.'}]},
{title:'The pilot charter',do:'Draft the pilot charter: 60 days, one site, success criteria with numbers, locked before the start. Write why locking matters.',acts:[{go:'d21pilot',say:'If your landscape is heading to the cloud, draft the pilot.'},
 {hl:['r0','r1','r2'],say:'Success criteria with real numbers: identity time, latency, and ticket volume.'},
 {say:'Lock them before the start and write why. Otherwise, when the pilot ends, the criteria will bend to fit whatever result you got.'}]}
]};
window.WD.days[21]=day;if(window.SIM)window.SIM.add(day);})();
