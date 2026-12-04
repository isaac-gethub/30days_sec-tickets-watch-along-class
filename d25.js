(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:25,title:'Preventive Engineering: Build the Watchtowers',
screens:{
 d25aud:{kind:'gui:alv',title:'Security Audit Log',sys:'S4Q',heading:'SM19: audit profile and events',cols:['Profile','Status','Events recorded'],rows:[{v:['Standard audit profile','Active','Logon, password change, RFC call']}]},
 d25spec:{kind:'web:notes',app:'Report specification',heading:'Weekly heuristics report',when:'Spec or standard variant',areas:[{id:'h1',label:'Concurrent logons',h:34},{id:'h2',label:'Off-hours password resets',h:34},{id:'h3',label:'Logons from terminated cost centers',h:34}]},
 d25test:{kind:'gui:alv',title:'Audit Log Evaluation',sys:'S4Q',heading:'Test: report run against the planted pattern',cols:['User','Pattern','Terminals','Surfaced'],rows:[{v:['TRN_NIGHT01','Concurrent logons, 4 minutes apart','T14, T31','Yes'],cls:'bad'}]},
 d25ff:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',heading:'EAM sessions over 4 hours: dry run',sel:false,cols:['Session','Duration','Would have paged'],rows:[{v:['S-103','5h20','Yes, on-call'],cls:'bad'},{v:['S-087','4h10','Yes, on-call']},{v:['S-101','0h40','No']}]},
 d25job:{kind:'gui:alv',title:'Job Overview',sys:'S4Q',heading:'SM37: PFUD schedule today',cols:['Job','Frequency','Status'],rows:[{v:['SAP_USER_COMPARE_PFUD','Weekly','Scheduled']}]},
 d25pfud:{kind:'web:notes',app:'Request to Basis',heading:'PFUD daily proposal',when:'Ready to send',areas:[{id:'p1',label:'Clients, time, output, who monitors',h:80}]},
 d25kb:{kind:'nw:grid',app:'Service Desk',heading:'Resolved without a knowledge article: top three gaps',sel:false,cols:['Gap','Tickets','Article status'],rows:[{v:['Fiori tile shows empty list','9','Missing']},{v:['Locked user after password change','7','Missing']},{v:['Role change not visible after login','5','Outdated']}]},
 d25cal:{kind:'nw:grid',app:'Calendar',heading:'Recurring controls, each with a runbook link',sel:false,cols:['Control','Frequency','Runbook'],rows:[{v:['Weekly heuristics report','Weekly','Linked']},{v:['Mitigating control effectiveness check','Monthly','Linked']},{v:['Certificate expiry check','30 days before expiry','Linked']},{v:['Emergency access quarterly review','Quarterly','Linked']}]}
},
pops:{},
steps:[
{title:'Build the heuristics report',do:'Build the weekly report logic: concurrent logons, off hours password resets, logons from terminated cost centers. Check the audit log is active in SM19. Spec it and test it; the trainer plants one concurrent logon pattern.',acts:[{go:'easy',say:'Day twenty five. Build watchtowers, so you find problems before anyone reports them. First, is the audit log on?'}].concat(TX('SM19','d25aud'),[
 {hl:['r0'],say:'The profile is active, and records logons, password changes and remote calls. Without it, no watchtower.'},
 {go:'d25spec',type:{f:'h1',s:'Same user, more than one terminal, within a 5 minute window'},say:'Spec one: concurrent logons.'},
 {type:{f:'h2',s:'Password reset outside business hours, on any user'},say:'Two: password resets out of hours.'},
 {type:{f:'h3',s:'Any logon from a user whose cost center is marked terminated'},say:'Three: logons from terminated cost centers.'},
 {go:'d25test',hl:['r0'],say:'Now test it. Your trainer plants a pattern, and your report must surface it. It does.'}])},
{title:'The emergency access session alert',do:'Define the alert: emergency access sessions over 4 hours notify on call. Find where session duration is stored, specify the scheduled check and output destination. Dry run against existing logs.',acts:[{go:'d25ff',say:'An emergency session left open is a risk. Alert at four hours.'},
 {hl:['r0','r1'],say:'Run the check against existing logs. Two sessions would have paged on call.'},
 {hl:['r2'],say:'And a short session would not. Write the schedule and where the output goes.'}]},
{title:'The daily PFUD proposal',do:'Confirm today\'s PFUD schedule in SM37 first. Then write the Basis ready request: which clients, what time, what output, who monitors.',acts:[{go:'easy',say:'Check what exists before you ask for anything.'}].concat(TX('SM37','d25job'),[
 {hl:['r0'],say:'The job runs weekly today.'},
 {go:'d25pfud',type:{f:'p1',s:'Run daily at 02:00 in clients 100 and 200. Output: spool list of users changed. Security team monitors and reports failures.'},say:'Ask for daily: which clients, what time, what output, and who watches it.'}])},
{title:'The knowledge base audit',do:'Export the resolved without knowledge article ticket list. Write the top three gaps using the template. Add last verified dates to any article you touched.',acts:[{go:'d25kb',say:'Tickets solved without an article tell you what the knowledge base lacks.'},
 {hl:['r0','r1','r2'],say:'Three gaps, ranked by ticket volume. Write each with the template.'},
 {say:'Add a last verified date to every article you touch. An article with no date cannot be trusted.'}]},
{title:'Calendar your controls',do:'Create calendar entries with runbook links for every recurring control you now own: heuristics report, mitigating control check, certificate expiry checks, emergency access quarterly review.',acts:[{go:'d25cal',say:'The last step: put it all in the calendar.'},
 {hl:['r0','r1','r2','r3'],say:'The weekly report, the monthly control check, certificate expiry checks, and the quarterly emergency access review. Each with a runbook link.'},
 {say:'The calendar is a control system. A control nobody is reminded to run does not exist.'}]}
]};
window.WD.days[25]=day;if(window.SIM)window.SIM.add(day);})();
