/* Module 2, Unit 5: Business Role Management. */
(function(){window.WD=window.WD||{days:{}};
var G='NetWeaver Business Client · GRC',FV=['Field','Value'];
var day={n:39,title:'Business Role Management',
screens:{
 m5imp:{kind:'nw:grid',app:G,sys:'GDD',heading:'Roles in S4D compared with the GRC role repository',sel:false,cols:['Role in S4D','In the GRC repository','Can be requested'],rows:[{v:['ZS_FI_AP_INVOICE','Yes, status Production','Yes']},{v:['ZS_FI_AP_PAYRUN','Yes, status Development','No, not yet approved']},{v:['ZS_MM_GR_POST','No','No, GRC does not know it'],cls:'bad'},{v:['Z_TEST_JOHN','No','No, built directly in PFCG'],cls:'bad'}]},
 m5meth:{kind:'nw:grid',app:G,sys:'GDD',heading:'Role methodology for single roles at Halden',sel:false,cols:['Phase','What happens','Who'],rows:[{v:['1. Define role','Name, type, business process, owner','Role builder']},{v:['2. Maintain authorizations','Opens PFCG in the target system','Role builder']},{v:['3. Analyze access risk','Risk analysis on the role itself','Role builder']},{v:['4. Request approval','Workflow to the role content approver','Role owner']},{v:['5. Generate role','Profile generated in the target system','System']},{v:['6. Maintain test results','Test evidence attached','Role builder']}]},
 m5def:{kind:'nw:grid',app:G,sys:'GDD',heading:'Define role: ZS_MM_GR_POST',sel:false,cols:FV,rows:[{v:['Role type','Single role']},{v:['Role name','ZS_MM_GR_POST (accepted by the naming convention)']},{v:['Business process','Procure to pay']},{v:['Subprocess','Goods receipt']},{v:['Landscape','S/4HANA: S4D, S4Q, S4P']},{v:['Role content approver','M. Okafor, warehouse process owner']},{v:['Assignment approver','M. Okafor']},{v:['Critical level','Medium']}]},
 m5risk:{kind:'nw:grid',app:G,sys:'GDD',heading:'Phase 3: risk analysis on role ZS_MM_GR_POST',sel:false,cols:['Run','Content of the role','Result'],rows:[{v:['First run','MIGO, with purchase order creation added by mistake','Risk P002: create purchase order and post goods receipt'],cls:'bad'},{v:['Second run','MIGO only, movement types for goods receipt','No violations']}]},
 m5appr:{kind:'nw:grid',app:G,sys:'GDD',heading:'Phase 4: role approval request',sel:false,cols:FV,rows:[{v:['Request','Role approval: ZS_MM_GR_POST']},{v:['Sent to','M. Okafor, role content approver']},{v:['Attached','Risk analysis result: no violations']},{v:['Decision','Approved, 05.12.2026']},{v:['Role status','Production']}]},
 m5biz:{kind:'nw:grid',app:G,sys:'GDD',heading:'Business role BR_WAREHOUSE_CLERK',sel:false,cols:['Technical role','System','Gives'],rows:[{v:['ZS_MM_GR_POST','S/4HANA','Post goods receipts']},{v:['ZS_MM_STOCK_DISPLAY','S/4HANA','Display stock']},{v:['ZS_FLP_WAREHOUSE','Fiori front end','The warehouse space and its tiles']},{v:['ZS_BW_STOCK_REPORT','BW','Stock reports']}]},
 m5req:{kind:'nw:grid',app:G,sys:'GQP',heading:'What the requester now sees',sel:false,cols:['Before','After'],rows:[{v:['Four technical role names in three systems','One line: Warehouse clerk']},{v:['Requester guesses which roles are needed','Requester picks the job']},{v:['Four provisioning lines to check','One request; four roles assigned by the system']}]},
 m5note:{kind:'web:notes',app:'Your notebook',heading:'Business Role Management: rules to keep',when:'End of the unit',areas:[{id:'b1',label:'Why roles are built through the methodology',h:60},{id:'b2',label:'Technical role against business role',h:60}]}
},
pops:{},
steps:[
{title:'Find the roles GRC does not know',do:'In GDD, compare the roles in S4D with the GRC role repository. List each role that is missing or not yet in Production status.',acts:[
 {go:'m5imp',say:'Unit five. Business role management is the part of access control that governs how roles are built. Start by seeing what happens without it.'},
 {hl:['r0'],say:'This role is in the repository with status production. Users can request it.'},
 {hl:['r1'],say:'This one is still in development status. It exists, but nobody can request it until it is approved.'},
 {hl:['r2','r3'],say:'And these two were built directly in PFCG. The access control system does not know them. No risk check, no owner, no approval, and no one can request them.'}]},
{title:'Read the role methodology',do:'Open the role methodology for single roles. Note the six phases, what happens in each and who acts.',acts:[
 {go:'m5meth',say:'The fix is the role methodology. Every role passes through fixed phases, in order.'},
 {hl:['r0','r1'],say:'Define the role, then maintain its authorizations. The second phase opens PFCG for you, so the technical work is the same as before.'},
 {hl:['r2','r3'],say:'Then the two phases PFCG alone never had. A risk analysis on the role, and an approval by the role owner.'},
 {hl:['r4','r5'],say:'Only then is the role generated, and test evidence attached. A role cannot skip a phase.'}]},
{title:'Define the role',do:'Create the role definition for ZS_MM_GR_POST: type, name, business process, subprocess, landscape, approvers and critical level.',acts:[
 {go:'m5def',say:'Bring the goods receipt role under control. Phase one, define the role.'},
 {hl:['r0','r1'],say:'Single role. The system tests the name against the naming convention from unit two, and accepts it.'},
 {hl:['r2','r3'],say:'Business process and subprocess. This is why unit one came first. You are placing the role on the process map.'},
 {hl:['r5','r6'],say:'Two approvers. The content approver decides what is in the role. The assignment approver decides who gets it. Here one person holds both.'},
 {hl:['r4','r7'],say:'The landscape says which systems the role belongs to, and the critical level drives how strictly requests for it are handled.'}]},
{title:'Run risk analysis on the role',do:'In phase 3, run risk analysis on the role. Read the first result, remove the wrong transaction in PFCG, and run it again.',acts:[
 {go:'m5risk',say:'Phase three. Risk analysis on the role itself, before any user has it.'},
 {hl:['r0'],say:'The first run finds a conflict inside the role. Purchase order creation was added by mistake. You know this pair from unit one.'},
 {hl:['r1'],say:'Remove it and run again. No violations. A conflict found here costs minutes. Found after go live, it costs a remediation project.'}]},
{title:'Get the role approved',do:'Submit the role for approval. Check who receives it, what is attached, the decision and the new role status.',acts:[
 {go:'m5appr',say:'Phase four. The role goes to its content approver by workflow.'},
 {hl:['r1','r2'],say:'The approver sees the clean risk analysis attached. They approve what they can understand.'},
 {hl:['r3','r4'],say:'Approved. After generation, the role status becomes production, and the role can be requested. The approval is stored with the role, as evidence.'}]},
{title:'Build a business role',do:'Open the business role BR_WAREHOUSE_CLERK. Note the technical roles it contains and the system each belongs to.',acts:[
 {go:'m5biz',say:'Now the second idea in this unit. A business role.'},
 {hl:['r0','r1'],say:'A warehouse clerk needs two technical roles in the main system.'},
 {hl:['r2','r3'],say:'And one on the Fiori front end, and one in the reporting system. Four roles, three systems.'},
 {go:'m5req',hl:['r0','r1'],say:'A business role groups them under one name. The requester picks the job, and stops guessing technical names.'},
 {hl:['r2'],say:'One request. The system assigns all four roles. Fewer wrong requests, and fewer tickets for you.'}]},
{title:'Write the rules to keep',do:'Write two notes: why roles are built through the methodology, and the difference between a technical role and a business role.',acts:[
 {go:'m5note',type:{f:'b1',s:'A role built outside the methodology has no risk check, no owner and no approval, and cannot be requested.'},say:'Write the two rules in your own words. First, why the methodology.'},
 {type:{f:'b2',s:'A technical role exists in one system. A business role is one name in GRC that assigns several technical roles across systems.'},say:'Second, technical against business role. Interviewers ask exactly this. That is the end of unit five.'}]}
]};
window.WD.days[39]=day;})();
