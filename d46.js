/* Module 2, Unit 12: Security Notes, Patching and Hardening. */
(function(){window.WD=window.WD||{days:{}};
var day={n:46,title:'Security Notes, Patching and Hardening',
screens:{
 x_easy:{kind:'shot',src:'SX-02_193_start'},
 x_parat:{kind:'shot',src:'SX-10_216_type_program',box:[163,207,375,31]},
 x_sa38:{kind:'shot',src:'SX-04_205_stop_screen'},
 x_sa38p:{kind:'shot',src:'SX-04_205_stop_screen',box:[163,207,375,31]},
 x_sa38t:{kind:'shot',src:'SX-04_204_type_tcode',box:[56,50,232,40]},
 x_sa38u:{kind:'shot',src:'C4-05_SA38_RSUSR003_typed',box:[160,203,405,40]},
 x_usr3:{kind:'shot',src:'C4-06_SA38_RSUSR003_screen'},
 m12day:{kind:'nw:grid',app:'SAP Security Patch Day, December 2026',heading:'This month: notes released (invented examples)',sel:false,cols:['Note','Title','Priority','Score'],rows:[{v:['Note A','Missing authorization check in a finance report','HotNews','9.6'],cls:'bad'},{v:['Note B','Code injection in a remote-enabled function','High','8.1']},{v:['Note C','Information disclosure in a web service','Medium','5.3']},{v:['Note D','Cross-site scripting in an old web application','Medium','4.7']}]},
 m12rel:{kind:'nw:grid',app:'System Recommendations',sys:'S4P',heading:'Security notes relevant for S4P',sel:false,cols:['Note','Priority','Relevant for S4P','Status','Open for'],rows:[{v:['Note A','HotNews','Yes','New','2 days']},{v:['Note B','High','Yes','New','2 days']},{v:['Note D','Medium','No, component not installed','Not relevant','']},{v:['Note from October','HotNews','Yes','New','54 days'],cls:'bad'}]},
 m12std:{kind:'nw:grid',app:'Halden standard',heading:'How fast a security note must be handled',sel:false,cols:['Priority','Decision within','In production within'],rows:[{v:['HotNews','2 working days','14 days']},{v:['High','5 working days','30 days']},{v:['Medium and low','Next monthly review','Next quarterly release']}]},
 m12path:{kind:'nw:grid',app:'Change record',heading:'Note A: the path to production',sel:false,cols:['Step','Where','Who','Evidence'],rows:[{v:['1. Read the note, check prerequisites and manual steps','SAP for Me','Security and basis','Assessment in the change record']},{v:['2. Implement with SNOTE','S4D','Basis','Transport request']},{v:['3. Test the finance report with real roles','S4Q','Security and finance tester','Test result attached']},{v:['4. Import','S4P','Basis','Import log']},{v:['5. Confirm status Implemented','System Recommendations','Security','Screenshot']}]},
 m12par:{kind:'gui:alv',title:'RSPARAM',heading:'Hardening baseline: profile parameters in S4P',cols:['Parameter','Baseline','System value','Result'],rows:[{v:['login/no_automatic_user_sapstar','1','1','Meets baseline']},{v:['login/password_downwards_compatibility','0','1','Old weak password hashes still accepted'],cls:'bad'},{v:['auth/rfc_authority_check','1 or higher','1','Meets baseline']},{v:['gw/acl_mode','1','0','Gateway accepts unlisted programs'],cls:'bad'},{v:['rec/client','ALL or the production client','OFF','Table changes are not logged'],cls:'bad'}]},
 m12usr:{kind:'gui:alv',title:'RSUSR003',heading:'Standard users in S4P',cols:['Client','User','Locked','Password status'],rows:[{v:['000','SAP*','Yes','Changed']},{v:['000','DDIC','No','Changed']},{v:['100','SAP*','Yes','Changed']},{v:['100','TMSADM','No','Default password, known to everyone'],cls:'bad'},{v:['100','EARLYWATCH','Yes','Changed']}]},
 m12note:{kind:'web:notes',app:'Monthly security status',heading:'S4P: patching and hardening, December',when:'One page for the security lead',areas:[{id:'h1',label:'Notes',h:60},{id:'h2',label:'Hardening gaps',h:70},{id:'h3',label:'What I need from basis',h:50}]}
},
pops:{},
steps:[
{title:'Read the monthly notes',do:'Open the list of security notes released this patch day. For each, note the priority and the score.',acts:[
 {go:'m12day',say:'Unit twelve. SAP publishes security notes on a fixed day every month, the second Tuesday. A senior consultant owns what happens next. The notes on this screen are invented examples.'},
 {hl:['r0'],say:'Each note has a priority and a score out of ten. This one is hot news, the highest priority. A missing authorization check.'},
 {hl:['r1'],say:'A high priority note. Code injection through a remote function.'},
 {hl:['r2','r3'],say:'And two medium notes. The priority tells you how fast to act, not whether to act.'}]},
{title:'Find what applies to your system',do:'Open System Recommendations for S4P. Note which notes are relevant, which are not, and how long each has been open.',acts:[
 {go:'m12rel',say:'Not every note applies to every system. System recommendations compares the notes with what is installed.'},
 {hl:['r0','r1'],say:'Two of this month are relevant and new.'},
 {hl:['r2'],say:'One is not relevant, because the component is not installed. Record that decision. Ignoring a note and deciding it does not apply look the same unless you write it down.'},
 {hl:['r3'],say:'And a hot news note from October, still open after fifty four days.'}]},
{title:'Compare with the standard',do:'Read the Halden standard for handling security notes. Decide which open notes are already late.',acts:[
 {go:'m12std',say:'Is fifty four days late? That depends on the standard from unit two.'},
 {hl:['r0'],say:'Hot news must be decided in two working days and in production within fourteen days. The October note is forty days overdue.'},
 {hl:['r1','r2'],say:'High priority has thirty days. Medium and low wait for the next release. Without numbers like these, nobody can say what late means.'}]},
{title:'Follow a note to production',do:'Read the path of Note A from assessment to production. For each step note where it happens, who does it and the evidence.',acts:[
 {go:'m12path',say:'A note is a change like any other. Follow note A.'},
 {hl:['r0'],say:'First read it. Some notes need a prerequisite, or manual steps the tool does not do for you.'},
 {hl:['r1'],say:'Basis implements it in development with S note, which creates a transport.'},
 {hl:['r2'],say:'Then your part. This note adds an authorization check. Users who could run the report yesterday may fail tomorrow. Test with real roles, with a finance tester.'},
 {hl:['r3','r4'],say:'Import, and confirm the status changed to implemented. Five steps, each with evidence.'}]},
{title:'Check the hardening baseline',do:'Compare the profile parameters in S4P with the hardening baseline. List each gap and what it means.',acts:[
 {go:'x_easy',say:'Notes fix defects in the software. Hardening is about how the system is configured. To check it, start on SAP Easy Access.'},
 {go:'x_sa38t',say:'In the command field, type slash n S A three eight.'},
 {go:'x_sa38',say:'Press Enter.'},
 {go:'x_parat',say:'In Program, type R S param.'},
 {go:'m12par',say:'Click Execute, or press F 8. Compare production with the baseline.'},
 {hl:['r0','r2'],say:'Two meet the baseline. The emergency logon of the built in super user is switched off, and remote calls are checked.'},
 {hl:['r1'],say:'Old weak password hashes are still accepted. An attacker who reads the user table can crack them quickly.'},
 {hl:['r3'],say:'The gateway accepts programs that are not on its list. That is a known way into a system.'},
 {hl:['r4'],say:'And table logging is off. Changes to configuration tables leave no record. In unit six of this module, that is how a control was switched off unseen.'}]},
{title:'Check the standard users',do:'Read the standard user report for S4P. For each user note whether it is locked and whether its password was changed.',acts:[
 {go:'x_sa38t',say:'Every SAP system is delivered with the same standard users. Attackers try them first. Type slash n S A three eight again.'},
 {go:'x_sa38u',say:'Press Enter. In Program, type R S U S R zero zero three.'},
 {go:'x_usr3',say:'Click Execute, or press F 8. A selection screen opens. Its title is Check the Passwords of Standard Users in All Clients. Leave it as it is.'},
 {go:'m12usr',say:'Click Execute again. Here are the standard users in every client.'},
 {hl:['r0','r2','r4'],say:'The built in super user is locked in both clients, with a changed password. So is the support user.'},
 {hl:['r1'],say:'This one is not locked, but its password was changed. It is needed for some basis tasks. Accept it, and record why.'},
 {hl:['r3'],say:'The transport user still has its default password. That password is published on the internet. Fix this today.'}]},
{title:'Write the monthly status',do:'Write the one-page status for the security lead: notes, hardening gaps, and what you need from basis.',acts:[
 {go:'m12note',type:{f:'h1',s:'2 new notes in assessment (1 HotNews, 1 High). 1 HotNews from October is 40 days overdue.'},say:'Write the monthly status. Notes first, with numbers.'},
 {type:{f:'h2',s:'Weak password hashes accepted; gateway list not enforced; table logging off; TMSADM has its default password.'},say:'Then the hardening gaps, in plain words.'},
 {type:{f:'h3',s:'TMSADM password today. October note this week. Dates for the three parameters.'},say:'And what you need from basis, in order of urgency. That is the end of unit twelve.'}]}
]};
window.WD.days[46]=day;})();
