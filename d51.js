/* Module 2, Unit 17: S/4HANA Implementation and Role Redesign. */
(function(){window.WD=window.WD||{days:{}};
var day={n:51,title:'S/4HANA Implementation and Role Redesign',
screens:{
 m17ph:{kind:'nw:grid',app:'Project plan',heading:'The security workstream across the project phases',sel:false,cols:['Phase','What the project does','What security delivers'],rows:[{v:['Prepare','Sets scope, team and plan','Security plan, naming convention, role design principles']},{v:['Explore','Agrees how each process will run','Job list, role design matrix, SoD ruleset agreed']},{v:['Realize','Builds and tests the system','Roles built and tested in every test cycle']},{v:['Deploy','Cuts over to the new system','Users and assignments loaded; firefighter access ready']},{v:['Run','Supports the first weeks','Hypercare, then handover to the support team']}]},
 m17in:{kind:'nw:grid',app:'Explore phase',heading:'What you need before you can design a single role',sel:false,cols:['Input','From whom','Status'],rows:[{v:['Agreed process list with the transactions and apps in scope','Process leads','Received']},{v:['Organisation structure: company codes, plants, sales organisations','Finance and logistics leads','Received']},{v:['List of jobs and who holds them','HR and line managers','Late: finance jobs missing'],cls:'bad'},{v:['SoD ruleset and who owns each risk','Internal control','Received']}]},
 m17mx:{kind:'gui:alv',title:'Role design matrix',heading:'Jobs against task roles: procure to pay',cols:['Job','Requisition','Purchase order','Goods receipt','Invoice','Payment','SoD check'],rows:[{v:['Requester','X','','','','','Clean']},{v:['Buyer','X','X','','','','Clean']},{v:['Warehouse clerk','','','X','','','Clean']},{v:['AP clerk','','','','X','','Clean']},{v:['Site administrator, small plants','X','X','X','','','Conflict: order and receipt'],cls:'bad'}]},
 m17cy:{kind:'nw:grid',app:'Test management',heading:'Authorization defects by test cycle',sel:false,cols:['Cycle','Tested with','Authorization defects found'],rows:[{v:['Unit test','Each role alone, positive and negative tests','Fixed by the builder as found']},{v:['Integration test 1','Wide test roles, to save time','3'],cls:'bad'},{v:['Integration test 2','The real designed roles','142']},{v:['User acceptance test','The real roles, real business users','31']},{v:['Dress rehearsal','The real roles','4']}]},
 m17df:{kind:'nw:grid',app:'Defect triage',heading:'Five authorization defects from integration test 2',sel:false,cols:['Defect','Trace shows','Decision'],rows:[{v:['Buyer cannot release an order','Missing release code value','Fix the role']},{v:['AP clerk cannot post for company code 2000','Derived role holds 1000 only','Assign the right derived role']},{v:['Warehouse clerk has no goods receipt tile','Catalog missing from the role','Fix the role']},{v:['AP clerk wants to run the payment proposal','Not in the job; would create a conflict','Reject, and explain']},{v:['Tester got an error with no trace possible','Reported two days later, no details','Return: reproduce with a trace']}]},
 m17ct:{kind:'nw:grid',app:'Cutover plan',heading:'Security tasks in the cutover weekend',sel:false,cols:['When','Task','Check'],rows:[{v:['Two weeks before','Final role transport frozen','No role changes after this without the lead']},{v:['One week before','Users created in production, locked','Count agrees with the HR list']},{v:['One week before','Role assignments loaded by upload','SoD analysis on all users: conflicts mitigated or removed']},{v:['Friday','Firefighter IDs, owners and controllers ready','Test session run']},{v:['Monday 06:00','Users unlocked; hypercare starts','First logons monitored']}]},
 m17hy:{kind:'nw:grid',app:'Hypercare',heading:'Authorization tickets in the first two weeks',sel:false,cols:['Day','New tickets','Rule that held'],rows:[{v:['Day 1','64','No one receives full access; firefighter for urgent cases']},{v:['Day 3','38','Every fix goes into the role, through transport']},{v:['Day 5','17','Daily call with the process leads']},{v:['Day 10','4','Handover to the support team begins']}]},
 m17rd:{kind:'nw:grid',app:'Role redesign',heading:'An inherited system: before and after',sel:false,cols:['Measure','Before','After'],rows:[{v:['Roles','4,200','310 task roles in 85 job roles']},{v:['Roles assigned to nobody','1,900','0']},{v:['Average roles per user','38','4']},{v:['Users with an SoD conflict','61 percent','6 percent, all mitigated']},{v:['Method','','Start from what people really used in 12 months, not from the old roles']}]},
 m17nt:{kind:'web:notes',app:'Your notebook',heading:'Rules for a security workstream',when:'End of the unit',areas:[{id:'w1',label:'Three rules I will hold on a project',h:100}]}
},
pops:{},
steps:[
{title:'Security in each project phase',do:'Read the project phases. For each, note what the project does and what the security workstream must deliver.',acts:[
 {go:'m17ph',say:'Unit seventeen. Most senior adverts mention an implementation or a migration. On a project you are not handling tickets. You are a workstream, with deliverables in every phase.'},
 {hl:['r0','r1'],say:'In prepare and explore you produce documents. The security plan, the job list, and the role design matrix. No role is built yet.'},
 {hl:['r2'],say:'In realize you build the roles and test them in every test cycle.'},
 {hl:['r3','r4'],say:'In deploy you load users and assignments. In run you support the first weeks, and hand over. Security that starts in realize is already late.'}]},
{title:'Collect the inputs',do:'Read the list of inputs needed before role design. Note who supplies each one and which is late.',acts:[
 {go:'m17in',say:'You cannot design a role alone. You need four inputs from other people.'},
 {hl:['r0','r1'],say:'The agreed processes, with the transactions and apps in scope. And the organisation structure.'},
 {hl:['r3'],say:'The SoD ruleset, with an owner for each risk.'},
 {hl:['r2'],say:'And the list of jobs. This one is late for finance. Raise it now, as a risk to the plan. A late input in explore becomes a late role in realize, and you will be blamed for it.'}]},
{title:'Read the role design matrix',do:'Open the role design matrix for procure to pay. Read which task roles each job receives and the SoD result. Find the conflict.',acts:[
 {go:'m17mx',say:'The central document of your workstream. Jobs down the side, task roles across the top.'},
 {hl:['r0','r1','r2','r3'],say:'Four jobs, each a clean combination. You know these from unit one.'},
 {hl:['r4'],say:'And a site administrator for small plants, with order and receipt together. The conflict is visible on paper, months before go live. The business must decide now: split the work, or accept it with a control. Get that decision in writing.'}]},
{title:'Test with the real roles',do:'Read the authorization defects by test cycle. Note what each cycle was tested with and how many defects it found.',acts:[
 {go:'m17cy',say:'Now testing. Look at the numbers by cycle.'},
 {hl:['r1'],say:'Integration test one was run with wide test roles, to save time. It found three authorization defects. That looks good, and it means nothing.'},
 {hl:['r2'],say:'Integration test two used the real roles and found one hundred forty two. Those defects existed all along. One cycle was wasted.'},
 {hl:['r3','r4'],say:'Thirty one in user acceptance, four in the dress rehearsal. That curve is healthy. Insist on real roles from the first integration test. It is the argument you most need to win.'}]},
{title:'Triage the defects',do:'Read five authorization defects. For each, note what the trace shows and the decision.',acts:[
 {go:'m17df',say:'Every defect needs a decision, and not every defect is a role fix.'},
 {hl:['r0','r2'],say:'A missing value, and a missing catalog. Fix the role.'},
 {hl:['r1'],say:'The role is right. The user has the wrong derived role. An assignment fix, not a design fix.'},
 {hl:['r3'],say:'The user wants something that is not in the job, and would create a conflict. Reject it, and explain. Testers ask for whatever removes the error.'},
 {hl:['r4'],say:'And one with no detail. Return it. No trace, no fix. Teach the testers on day one how to send you a failed check.'}]},
{title:'Cutover and hypercare',do:'Read the security tasks in the cutover plan, then the hypercare ticket numbers and the rules that held.',acts:[
 {go:'m17ct',say:'Cutover. Your tasks have fixed times.'},
 {hl:['r0'],say:'Roles are frozen two weeks before.'},
 {hl:['r1','r2'],say:'Users are created locked, and assignments loaded by upload. Then run the SoD analysis on everyone, before a single person logs on.'},
 {hl:['r3','r4'],say:'Firefighter access is tested on Friday, and users are unlocked on Monday morning.'},
 {go:'m17hy',hl:['r0'],say:'Hypercare. Sixty four tickets on day one. The pressure to hand out full access is enormous. The rule that held: nobody receives it. Urgent cases use firefighter.'},
 {hl:['r1','r2','r3'],say:'Every fix goes into the role, through transport. By day ten, four tickets, and handover begins.'}]},
{title:'Redesign an inherited system',do:'Read the before and after of a role redesign. Note the method. Then write the three rules you will hold on a project.',acts:[
 {go:'m17rd',say:'The other kind of project is redesign. A company with years of role growth asks you to clean up.'},
 {hl:['r0','r1','r2'],say:'Over four thousand roles, nearly half assigned to nobody, and thirty eight roles for an average user.'},
 {hl:['r4'],say:'The method: do not start from the old roles. Start from what people really used in the last twelve months, and build the job roles from that.'},
 {hl:['r3'],say:'Conflicts fall from sixty one percent of users to six. Most of the old conflicts were access nobody used.'},
 {go:'m17nt',type:{f:'w1',s:'1. Real roles from the first integration test.\n2. No full access in hypercare; firefighter only.\n3. Every conflict decided by the business in writing before go-live.'},say:'Write your three rules. These are the ones projects try to break. That is the end of unit seventeen.'}]}
]};
window.WD.days[51]=day;})();
