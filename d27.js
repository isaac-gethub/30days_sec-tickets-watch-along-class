(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:27,title:'Close-Week Hypercare Drill',
screens:{
 d27rules:{kind:'nw:grid',app:'Hypercare rules',heading:'Recite, then pass the quiz',sel:false,cols:['Rule','Meaning'],rows:[{v:['Priority bump','Postings, payments and close go up one level']},{v:['Fix forward only','No rollbacks during close']},{v:['Parallel documentation','Document while fixing, never after']},{v:['Phone verification','Confirm the fix by phone with a user']},{v:['No refactoring','Fix the incident, nothing else']}]},
 d27su53:{kind:'gui:alv',title:'Authorization check',sys:'S4Q',heading:'SU53: not authorized at 09:40',cols:['User','Object','Result'],rows:[{v:['TRN_P1','F_BKPF_BUK','Missing authorization'],cls:'bad'},{v:['TRN_P2','F_BKPF_BUK','Missing authorization'],cls:'bad'},{v:['TRN_P3','F_BKPF_BUK','Missing authorization'],cls:'bad'}]},
 d27tri:{kind:'web:talk',app:'Bridge',heading:'Triage and bridge update',when:'Facts only'},
 d27log:{kind:'gui:alv',title:'Transport log',sys:'S4Q',heading:'STMS: transport log, profile generation',cols:['Transport','Step','Result'],rows:[{v:['S4DK900455','Import','Completed']},{v:['S4DK900455','Generate profiles','Error: profile for Z_FI_POST not generated'],cls:'bad'}]},
 d27pfud:{kind:'web:talk',app:'Phone call',heading:'Verification by phone',when:'Trainer plays the user'},
 d27rc:{kind:'web:notes',app:'Root cause ticket',heading:'Why did monitoring miss it?',when:'Parallel, never instead',areas:[{id:'c1',label:'Change record, opened in parallel',h:40},{id:'c2',label:'Monitoring addition',h:50}]},
 d27time:{kind:'nw:grid',app:'Timing log',heading:'Each step stamped',sel:false,cols:['Step','Time','Target'],rows:[{v:['Alert received','09:40','']},{v:['Diagnosis complete','09:58','Under 20 min']},{v:['Verification call done','10:12','']},{v:['Documentation filed','10:35','Same hour']}]},
 d27ref:{kind:'web:talk',app:'Temptation',heading:'While we are here',when:'Say the line aloud'}
},
pops:{},
steps:[
{title:'Recite the hypercare rules',do:'Priority bump policy, fix forward only, parallel documentation, phone verification, no refactoring. Pass the quiz before proceeding.',acts:[{go:'d27rules',say:'Day twenty seven. Close week. Everything that goes wrong costs more.'},
 {hl:['r0'],say:'Postings, payments and close go up one priority level.'},
 {hl:['r1','r2'],say:'Fix forward only, and document in parallel.'},
 {hl:['r3','r4'],say:'Verify by phone, and never refactor. Pass the quiz before you start.'}]},
{title:'The injected fault',do:'The trainer breaks a posting role for three test users: the profile fails to generate after a transport import. Users get not authorized at 9:40.',acts:[{go:'d27su53',say:'Your trainer breaks a posting role, without telling you. At nine forty, three users cannot post.'},
 {hl:['r0','r1','r2'],say:'Not authorized, all three, on the same object. A pattern, not three separate problems.'}]},
{title:'Your drill, in order',do:'(a) triage with the priority policy, (b) bridge update, (c) diagnosis from SU53 to the transport log to profile generation, (d) regenerate the profile and verify by phone, (e) change record in parallel, (f) root cause ticket with a monitoring addition.',acts:[{go:'d27tri',p:{lines:[]},add:q('You','Priority raised one level because it blocks postings in close week. Owner: me. Next update in 15 minutes.'),say:'First, triage with the policy, and a bridge update with facts and owners.'},
 {go:'d27log',hl:['r1'],say:'Diagnosis: from the not authorized message to the transport log. The import completed, but profile generation failed.'},
 {say:'Now the emergency path in QAS: regenerate the profile, run the user comparison per user, and have the users log off and on.'},
 {go:'d27pfud',p:{lines:[]},add:q('You','Please log off and on, then try your posting again.'),say:'Verify by phone with a user.'},
 {add:q('Trainer (user)','It works now.'),say:'Only then is it fixed.'},
 {go:'d27rc',type:{f:'c1',s:'Emergency change opened at 09:50, linked to the incident'},say:'The change record, opened in parallel and never instead.'},
 {type:{f:'c2',s:'Add a transport log error check to the Monday checks, calendared.'},say:'And the root cause: why did monitoring miss it? Add the check.'}]},
{title:'The timing log',do:'Record each step\'s timestamp. Targets: diagnosis under 20 minutes, verification call done, documentation filed in the same hour. Compare with the journal\'s 25 minute standard.',acts:[{go:'d27time',say:'Record each time.'},
 {hl:['r1'],say:'Diagnosis in eighteen minutes, under the twenty minute target and ahead of the journal standard of twenty five.'},
 {hl:['r2','r3'],say:'The verification call, and documentation filed within the hour.'}]},
{title:'Refactor resistance',do:'The trainer tempts you: while we are here, fix the role design. Write the refactor ticket for January, fix the incident now. Say the line aloud.',acts:[{go:'d27ref',p:{lines:[]},add:q('Trainer','While we are here, shall we also fix the role design properly?'),say:'The temptation.'},
 {add:q('You','Not in close week. I have written a refactor ticket for January. The incident is fixed now.'),say:'Say this line aloud: the refactor goes in a ticket for January, the incident is fixed now.'}]}
]};
window.WD.days[27]=day;if(window.SIM)window.SIM.add(day);})();
