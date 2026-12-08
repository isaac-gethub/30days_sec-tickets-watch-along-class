/* Module 2, Unit 2: Security Concept, Policies and Standards. */
(function(){window.WD=window.WD||{days:{}};
var day={n:36,title:'Security Concept, Policies and Standards',
screens:{
 x_easy:{kind:'shot',src:'SX-02_193_start'},
 x_suimt:{kind:'shot',src:'S4-06_041_type_tcode',box:[56,50,232,40]},
 x_suim:{kind:'shot',src:'S4-06_042_stop_screen'},
 x_suimr:{kind:'shot',src:'C4-19_SUIM_roles',box:[108,332,340,30]},
 x_rsel:{kind:'shot',src:'SX-09_215_stop_screen'},
 x_sa38t:{kind:'shot',src:'SX-04_204_type_tcode',box:[56,50,232,40]},
 x_sa38:{kind:'shot',src:'SX-04_205_stop_screen'},
 x_parat:{kind:'shot',src:'SX-10_216_type_program',box:[163,207,375,31]},
 m2easy:{kind:'gui:easy',title:'SAP Easy Access',items:[[1,'Tools'],[2,'ABAP Workbench'],[2,'Administration'],[3,'User Maintenance'],[3,'Information System']]},
 m2easyq:{kind:'gui:easy',title:'SAP Easy Access',items:[[1,'Tools'],[2,'ABAP Workbench'],[2,'Administration'],[3,'User Maintenance'],[3,'Information System']]},
 m2suim:{kind:'gui:alv',title:'User Information System',heading:'User Information System (SUIM)',cols:['Report tree'],rows:[{v:['User']},{v:['Roles']},{v:['    Roles by Complex Selection Criteria']},{v:['Profiles']},{v:['Authorizations']},{v:['Change Documents']}]},
 m2rsel:{kind:'gui:sel',title:'Roles by Complex Selection Criteria',heading:'Roles by Complex Selection Criteria',fields:[{id:'rn',label:'Role',value:''}],tb:[{id:'exec',label:'Execute (F8)'}]},
 m2sa38:{kind:'gui:sel',title:'ABAP: Program Execution',heading:'ABAP: Program Execution',fields:[{id:'pg',label:'Program',value:''}],tb:[{id:'exec',label:'Execute (F8)'}]},
 m2toc:{kind:'nw:grid',app:'Authorization concept',heading:'Halden authorization concept: table of contents',sel:false,cols:['Section','What it answers'],rows:[{v:['1. Scope and systems','Which systems and clients does this cover?']},{v:['2. Roles and responsibilities','Who owns a role, who approves, who builds?']},{v:['3. Role design principles','How are roles built: single, derived, composite?']},{v:['4. Naming conventions','What is every role, user and firefighter ID called?']},{v:['5. User types and lifecycle','How do people join, move and leave?']},{v:['6. Critical access and segregation of duties','What may never be combined, and who decides exceptions?']},{v:['7. Emergency access','When and how is firefighter access used?']},{v:['8. Change and transport of roles','How does a role change reach production?']},{v:['9. Reviews and evidence','What is reviewed, how often, and what proof is kept?']}]},
 m2lvl:{kind:'nw:grid',app:'Document levels',heading:'Policy, standard, procedure: three different documents',sel:false,cols:['Level','It says','Example at Halden','Owner'],rows:[{v:['Policy','What must be true','Access is granted on least privilege and approved by the role owner.','Chief information security officer']},{v:['Standard','The rule you can measure','Passwords have at least 12 characters. Unused dialog users are locked after 90 days.','Security lead']},{v:['Procedure','The steps to follow','How to process a leaver within one working day.','Security team']}]},
 m2name:{kind:'nw:grid',app:'Authorization concept, section 4',heading:'Naming conventions',sel:false,cols:['Object','Pattern','Example'],rows:[{v:['Single role','ZS_ area _ task','ZS_FI_AP_INVOICE']},{v:['Derived role','ZD_ area _ task _ org value','ZD_FI_AP_INVOICE_1000']},{v:['Composite role','ZC_ area _ job','ZC_FI_AP_CLERK']},{v:['Firefighter ID','FF_ area _ number','FF_FI_01']},{v:['Technical user','SVC_ system _ purpose','SVC_GRC_SYNC']}]},
 m2chk:{kind:'gui:alv',title:'Role list',heading:'Roles in S4D checked against the naming convention',cols:['Role','Follows the convention','Problem'],rows:[{v:['ZS_FI_AP_INVOICE','Yes','']},{v:['Z_TEST_JOHN','No','Named after a person, no area or task'],cls:'bad'},{v:['ZD_MM_GR_POST_1000','Yes','']},{v:['COPY_OF_SAP_ALL','No','A copy of full access, outside every rule'],cls:'bad'},{v:['ZC_FI_AP_CLERK','Yes','']}]},
 m2par:{kind:'gui:alv',title:'RSPARAM',heading:'Logon settings in S4Q compared with the standard',cols:['Parameter','Standard says','System value','Result'],rows:[{v:['login/min_password_lng','12','8','Below standard'],cls:'bad'},{v:['login/fails_to_user_lock','5','5','Meets standard']},{v:['login/password_expiration_time','90','0','Passwords never expire'],cls:'bad'},{v:['rdisp/gui_auto_logout','1800','1800','Meets standard']}]},
 m2sec:{kind:'web:notes',app:'Authorization concept, section 3',heading:'Role design principles: your draft',when:'Write it so a new joiner can follow it',areas:[{id:'s3a',label:'Principle 1',h:44},{id:'s3b',label:'Principle 2',h:44},{id:'s3c',label:'Principle 3',h:44}]},
 m2proc:{kind:'web:notes',app:'Procedure',heading:'Leaver procedure: your draft',when:'Steps, owner and proof',areas:[{id:'p1',label:'Trigger and owner',h:44},{id:'p2',label:'Steps',h:90},{id:'p3',label:'Proof kept',h:44}]}
},
pops:{},
steps:[
{title:'Read the table of contents',do:'Open the Halden authorization concept. Read the nine section titles and the question each one answers. An auditor will ask for this document first.',acts:[
 {go:'m2toc',say:'Unit two. Senior consultants do not only build roles. They write the rules that roles follow. That document is the authorization concept.'},
 {hl:['r0','r1'],say:'It starts with scope, and with who does what. Who owns a role, who approves it, and who builds it.'},
 {hl:['r2','r3','r4'],say:'Then how roles are built, what everything is called, and how people join, move and leave.'},
 {hl:['r5','r6'],say:'Then the sensitive parts: critical access, segregation of duties, and emergency access.'},
 {hl:['r7','r8'],say:'And last, how changes reach production, and what is reviewed. Nine sections. If one is missing, an auditor will find the gap.'}]},
{title:'Policy, standard, procedure',do:'Learn the three document levels. For each, note what it says, one example and who owns it.',acts:[
 {go:'m2lvl',say:'People mix up three words: policy, standard and procedure. They are three different documents.'},
 {hl:['r0'],say:'A policy says what must be true. It is short, and a senior person owns it.'},
 {hl:['r1'],say:'A standard is the rule you can measure. Twelve characters. Ninety days. You can test a system against it.'},
 {hl:['r2'],say:'A procedure is the steps. Who does what, in which order, and what proof is kept.'}]},
{title:'The naming convention',do:'Read section 4. Learn the pattern for single, derived and composite roles, firefighter IDs and technical users.',acts:[
 {go:'m2name',say:'Section four, naming. A good name tells you what a role is before you open it.'},
 {hl:['r0','r1'],say:'A single role names the area and the task. A derived role adds the organisation value, here company code one thousand.'},
 {hl:['r2'],say:'A composite role names the job, because it collects the tasks one job needs.'},
 {hl:['r3','r4'],say:'Firefighter IDs and technical users have their own patterns, so nobody mistakes them for a person.'}]},
{title:'Test roles against the convention',do:'Open the role list in S4D. Mark each role as following the convention or not, and write the problem for each failure.',acts:[
 {go:'x_easy',say:'A convention only helps if someone checks it. First, get the role list. Start on the SAP Easy Access screen.'},
 {go:'x_suimt',say:'In the command field, type slash n S U I M. That opens the User Information System.'},
 {go:'x_suim',say:'Press Enter.'},
 {go:'x_suimr',say:'Open Roles, then double-click Roles by Complex Selection Criteria.'},
 {go:'x_rsel',say:'In Role, type Z star, to list every custom role.'},
 {go:'m2chk',say:'Click Execute, or press F 8. Here is the role list from the development system.'},
 {hl:['r0','r2','r4'],say:'These three follow the pattern. You can read the area and the task from the name.'},
 {hl:['r1'],say:'This one is named after a person. It has no area and no task. Nobody will know what it is for in a year.'},
 {hl:['r3'],say:'And this one is a copy of full access. It breaks every rule in the concept. Report it today, do not wait for the review.'}]},
{title:'Test the system against the standard',do:'Compare the logon parameters in S4Q with the password standard. List each parameter that does not meet it.',acts:[
 {go:'x_easy',say:'Now test a standard. The password standard gives numbers, and the system has parameters. To see the parameters, start on SAP Easy Access.'},
 {go:'x_sa38t',say:'In the command field, type slash n S A three eight.'},
 {go:'x_sa38',say:'Press Enter. This is the program execution screen.'},
 {go:'x_parat',say:'In Program, type R S param.'},
 {go:'m2par',say:'Click Execute, or press F 8. Here are the parameters. Compare them with the standard.'},
 {hl:['r0'],say:'The standard says twelve characters. The system allows eight. That is a finding.'},
 {hl:['r2'],say:'The standard says passwords expire after ninety days. The system value is zero, which means never.'},
 {hl:['r1','r3'],say:'These two meet the standard. Write down both results. A test that only lists failures cannot be repeated.'}]},
{title:'Write the role design principles',do:'Draft section 3 of the concept: three role design principles, each in one sentence a new joiner can follow.',acts:[
 {go:'m2sec',type:{f:'s3a',s:'One single role covers one task. Roles are never built for a named person.'},say:'Now you write. Section three, role design principles. Keep each one to a sentence.'},
 {type:{f:'s3b',s:'Organisation values are set only in derived roles. The master role holds no organisation values.'},say:'The second principle separates what a role does from where it applies.'},
 {type:{f:'s3c',s:'Composite roles collect the single roles of one job. No authorization data is maintained in a composite.'},say:'The third explains composites. Three sentences, and a builder can now decide without asking you.'}]},
{title:'Write the leaver procedure',do:'Draft the leaver procedure: the trigger and owner, the steps in order, and the proof that is kept.',acts:[
 {go:'m2proc',type:{f:'p1',s:'Trigger: HR leaver notice. Owner: security team, same working day.'},say:'Last, a procedure. Start with what triggers it and who owns it.'},
 {type:{f:'p2',s:'1. Lock the user and set the validity end date.\n2. Remove the user from firefighter assignments.\n3. After 30 days, remove roles. Keep the user record for audit.'},say:'Then the steps, in order. Lock first, because that is what stops access.'},
 {type:{f:'p3',s:'Ticket number, lock timestamp, and the HR notice attached.'},say:'And the proof. If there is no proof, an auditor treats the step as not done. That is the end of unit two.'}]}
]};
window.WD.days[36]=day;})();
