/* Module 2, Unit 19: Lead-Level Skills. */
(function(){window.WD=window.WD||{days:{}};
var day={n:53,title:'Lead-Level Skills',
screens:{
 m19es:{kind:'nw:grid',app:'Estimate',heading:'Security workstream: effort estimate',sel:false,cols:['Task','Basis','Days'],rows:[{v:['Role design','85 job roles, half a day each','43']},{v:['Role build','310 task roles, a fifth of a day each','62']},{v:['Test support','4 cycles, 12 days each','48']},{v:['GRC set-up','Ruleset, workflow, firefighter','30']},{v:['Cutover and hypercare','Fixed','35']},{v:['Subtotal','','218']},{v:['Contingency, 15 percent','','33']},{v:['Total','','251']}]},
 m19pl:{kind:'nw:grid',app:'Plan',heading:'What your dates depend on',sel:false,cols:['Your task','Depends on','Owner of that','Status'],rows:[{v:['Role design','Process design signed off','Process leads','Finance two weeks late'],cls:'bad'},{v:['Role build','Role design approved','You','Waiting']},{v:['Integration test 2 with real roles','Role build complete','You','At risk']},{v:['User upload at cutover','Final user list','HR','On track']}]},
 m19tm:{kind:'nw:grid',app:'Team',heading:'Who does what',sel:false,cols:['Person','Level','Does','Reviewed by'],rows:[{v:['You','Lead','Design, decisions with the business, status, reviews','Project manager']},{v:['Dana','Senior','GRC set-up; finance and HR roles','You']},{v:['Tomas','Junior','Logistics role build; test defect fixes','Dana, then you for a sample']},{v:['Production changes','','Never by one person alone','Second person always']}]},
 m19rv:{kind:'gui:alv',title:'Review sheet',heading:'Review of role ZS_MM_GR_POST built by Tomas',cols:['Check','Result','Note'],rows:[{v:['Name follows the convention','Pass','']},{v:['Menu holds only the agreed transactions','Pass','']},{v:['Organisation values','Fail','Plant 1000 typed into the master role'],cls:'bad'},{v:['Authorization values from proposals','Fail','Six objects added by hand, no reason noted'],cls:'bad'},{v:['Unit test evidence','Pass','Positive and negative tests attached']}]},
 m19fb:{kind:'web:notes',app:'Feedback to Tomas',heading:'Review of ZS_MM_GR_POST',when:'Within the day',areas:[{id:'x1',label:'What was good',h:44},{id:'x2',label:'What to change, and why',h:80}]},
 m19rd:{kind:'nw:grid',app:'Risk log',heading:'Security workstream: risks and issues',sel:false,cols:['Item','Effect','Owner','Action','Due'],rows:[{v:['Finance process design two weeks late','Finance roles miss integration test 2','Finance process lead','Sign off by 12.12, or finance roles tested in a later cycle','12.12.2026'],cls:'bad'},{v:['Small plant conflict not decided','Site administrator role cannot be built','Operations director','Decide: split or control','15.12.2026']},{v:['Junior builder new to the tool','Slower build, more review','You','Pair with the senior for two weeks','19.12.2026']}]},
 m19st:{kind:'nw:grid',app:'Status report',heading:'Security workstream: week 14',sel:false,cols:['Area','Status','In one line'],rows:[{v:['Role design','Amber','Logistics and HR complete; finance waiting on process sign-off']},{v:['Role build','Green','Logistics 85 percent built and unit tested']},{v:['GRC set-up','Green','Ruleset agreed; workflow in test']},{v:['Overall','Amber','One decision and one sign-off needed this week'],cls:'bad'}]},
 m19as:{kind:'web:notes',app:'Steering committee',heading:'What I need from you',when:'Two asks, each with a date and a consequence',areas:[{id:'y1',label:'Ask 1',h:60},{id:'y2',label:'Ask 2',h:60}]}
},
pops:{},
steps:[
{title:'Estimate the work',do:'Read the effort estimate. For each task note the basis of the number. Note the contingency.',acts:[
 {go:'m19es',say:'Unit nineteen, the last of module two. A lead is asked questions a consultant is not. The first is: how long will it take?'},
 {hl:['r0','r1'],say:'An estimate needs a basis you can defend. Eighty five job roles at half a day each. Three hundred ten task roles at a fifth of a day.'},
 {hl:['r2','r3','r4'],say:'Test support, by cycle. The GRC set up. Cutover and hypercare.'},
 {hl:['r6','r7'],say:'Then contingency, shown openly. Two hundred fifty one days. When someone challenges the total, you discuss the basis, not the number.'}]},
{title:'Know what your dates depend on',do:'Read the plan dependencies. For each of your tasks note what it depends on, who owns that, and the status.',acts:[
 {go:'m19pl',say:'The second question is: when? Your dates depend on other people.'},
 {hl:['r0'],say:'Role design depends on process design being signed off. Finance is two weeks late.'},
 {hl:['r1','r2'],say:'So finance role build waits, and the finance roles may miss the test cycle with real roles. You know from unit seventeen why that matters.'},
 {hl:['r3'],say:'A lead tracks other people\'s deliverables as closely as their own.'}]},
{title:'Allocate the team',do:'Read the team table. Note who does what and who reviews each person\'s work.',acts:[
 {go:'m19tm',say:'Third: who does it? You have a senior and a junior.'},
 {hl:['r1','r2'],say:'The senior takes the GRC set up and the sensitive roles. The junior takes the logistics build and defect fixes.'},
 {hl:['r2'],say:'The junior\'s work is reviewed by the senior, and you check a sample. Reviewing is how a junior becomes a senior.'},
 {hl:['r3','r0'],say:'One fixed rule: no production change by one person alone. And your own work is design, decisions and reviews. If you are building roles all day, nobody is leading.'}]},
{title:'Review a junior\'s role',do:'Read the review sheet for the role Tomas built. Note the passes and the two failures.',acts:[
 {go:'m19rv',say:'Review one of the junior\'s roles.'},
 {hl:['r0','r1','r4'],say:'The name, the menu and the test evidence pass. Say so. People repeat what is noticed.'},
 {hl:['r2'],say:'A plant value is typed into the master role. It belongs in the derived role. The principle from unit two.'},
 {hl:['r3'],say:'And six objects were added by hand, with no reason noted. Each one is something the proposals did not ask for. They may be right, but nobody will know why next year.'}]},
{title:'Give the feedback',do:'Write the feedback to Tomas: what was good, then what to change and why.',acts:[
 {go:'m19fb',type:{f:'x1',s:'Naming and menu are exactly right, and your negative tests are the best in the batch.'},say:'Write the feedback the same day. Start with what was good, and be specific.'},
 {type:{f:'x2',s:'1. Move plant 1000 out of the master into the derived role: masters hold no organisation values.\n2. For each of the six manual objects, add the reason, or remove it and fix SU24.'},say:'Then what to change, with the reason for each. A correction without a reason teaches nothing. A correction with a reason is not needed twice.'}]},
{title:'Keep the risk log and report status',do:'Read the risk log, then the weekly status report. Note how each risk has an owner, an action and a date.',acts:[
 {go:'m19rd',say:'Problems you cannot solve alone go into the risk log.'},
 {hl:['r0'],say:'The late finance sign off. An effect, an owner, an action and a date. The owner is the finance process lead, not you.'},
 {hl:['r1','r2'],say:'The undecided conflict belongs to the operations director. The junior\'s learning curve is yours.'},
 {go:'m19st',hl:['r0','r1','r2'],say:'The status report turns this into one page. Amber, green, green. One line each.'},
 {hl:['r3'],say:'Overall amber, and the reason is what you need from others. Never report green to be polite. A project that hears amber in week fourteen can still act.'}]},
{title:'Ask the steering committee',do:'Write your two asks for the steering committee. Each needs a date and the consequence of no decision.',acts:[
 {go:'m19as',type:{f:'y1',s:'Finance process design signed off by 12.12. If not, finance roles are first tested in user acceptance, with more defects close to go-live.'},say:'You have two minutes with the steering committee. Do not explain security. Ask for what you need. First ask, with a date and a consequence.'},
 {type:{f:'y2',s:'Operations director to decide the small-plant conflict by 15.12: split the work between sites, or accept it with a monthly review.'},say:'Second ask, with the two options ready. Senior people decide quickly when the choice is clear. That is the end of unit nineteen, and of module two. You now hold the skills employers ask for next.'}]}
]};
window.WD.days[53]=day;})();
