/* Module 2, Unit 14: Cybersecurity and Privacy for the Auditor. */
(function(){window.WD=window.WD||{days:{}};
var day={n:39,title:'Cybersecurity and Privacy for the Auditor',
screens:{
 y1:{kind:'nw:grid',app:'Audit plan',when:'Thornfield internal audit, 2027',heading:'Six basic checks any IT auditor can make',sel:false,cols:['Check','The question','Function'],rows:[{v:['Second factor at sign-in','Does a stolen password alone get someone in?','Protect']},{v:['Patching','How long do known weaknesses stay open?','Protect']},{v:['Backup and restore','Could we get the data back?','Recover']},{v:['Incident response','Do people know what to do on a bad day?','Respond']},{v:['Awareness','Would staff spot a fake e-mail?','Protect']},{v:['Personal data','Do we know what we hold, and for how long?','Privacy']}]},
 y2:{kind:'xl:sheet',file:'M2_U14_Cyber',tab:'Second factor',cols:['System','Users','Users with a second factor','Coverage','Administrators without it'],rows:[['E-mail','2,150','2,150','','0'],['ERP system','640','640','','0'],['Web shop administration','12','7','','3'],['HR system','7','7','','0'],['Remote access','410','402','','0']],stat:'From each system\'s administration report, 05.12.2026'},
 y3:{kind:'xl:sheet',file:'M2_U14_Cyber',tab:'Patching',cols:['Severity','Open weaknesses','Oldest (days)','Standard (days)','Within standard?'],rows:[['Critical','4','61','14',''],['High','22','45','30',''],['Medium','130','70','90',''],['Low','310','200','180','']],stat:'Scan of 03.12.2026. Thornfield standard sets a time limit for each severity'},
 y4:{kind:'nw:grid',app:'Backup and restore',when:'ERP system',heading:'A backup is only proven by a restore',sel:false,cols:['Item','Evidence','Assessment'],rows:[{v:['Backups run','Daily; 358 of 365 successful','Good']},{v:['Failed backups followed up','7 failures, each with a ticket','Good']},{v:['Copy kept away from the main site','Yes','Good']},{v:['Last restore test','October 2025, 14 months ago','Standard says yearly: overdue'],cls:'bad'}]},
 y5:{kind:'nw:grid',app:'Incident response',when:'Documents and practice',heading:'Would people know what to do?',sel:false,cols:['Item','Evidence','Assessment'],rows:[{v:['Written plan','Yes, dated 2022','Out of date: names two people who have left'],cls:'bad'},{v:['Contact list, including out of hours','In the plan','Three numbers no longer work'],cls:'bad'},{v:['Practice exercise','None on record','Never rehearsed'],cls:'bad'},{v:['Staff awareness test','Fake e-mail test, June 2026: 18 percent clicked','Known; training planned']}]},
 y6:{kind:'xl:sheet',file:'M2_U14_Cyber',tab:'Personal data',cols:['Data set','Owner','Retention rule','Rule applied?','Gap'],rows:[['Employee records','HR','7 years after leaving','Yes',''],['Web shop customers','Sales','3 years after the last order','No',''],['Job applicants','HR','6 months','Yes',''],['Marketing contact list','(none)','(none)','No',''],['Camera recordings','Facilities','30 days','Yes','']],stat:'Personal data inventory, as given by the privacy officer'},
 y7:{kind:'web:notes',app:'Summary',when:'For the audit committee',heading:'Three points, in plain words',areas:[{id:'a1',label:'Point 1',h:50},{id:'a2',label:'Point 2',h:50},{id:'a3',label:'Point 3',h:50}]}
},
pops:{},
steps:[
{title:'Six basic checks',do:'Read the six basic checks. For each note the question it answers.',acts:[
 {go:'y1',say:'Unit fourteen. Controls adverts increasingly add cybersecurity and privacy to the same role. You are not becoming a security engineer. But six basic checks need only the testing skills you already have.'},
 {hl:['r0','r1'],say:'Does a stolen password alone get someone in? How long do known weaknesses stay open?'},
 {hl:['r2','r3'],say:'Could we get the data back? And do people know what to do on a bad day?'},
 {hl:['r4','r5'],say:'Would staff spot a fake e-mail? And do we know what personal data we hold? Six questions an audit committee understands.'}]},
{title:'Second factor at sign-in',do:'Open the Second factor tab. Work out coverage for each system and look at administrators without it.',acts:[
 {go:'y2',say:'A second factor means signing in needs something besides the password, such as a code on a phone.'},
 {type:{f:'D2',s:'=C2/B2'},say:'Coverage: users with it, divided by all users.'},
 {fill:{D2:'100%',D3:'100%',D4:'58%',D5:'100%',D6:'98%'},hl:['D6'],say:'Remote access is at ninety eight percent. Eight users to chase.'},
 {hl:['D4','E4'],say:'Web shop administration is at fifty eight percent, and three of those without it are administrators. A small number of users, and the highest risk on the page. Always ask about administrators separately. An average hides them.'}]},
{title:'Patching',do:'Open the Patching tab. For each severity compare the oldest open weakness with the time limit in the standard.',acts:[
 {go:'y3',say:'Patching. A scan lists known weaknesses, by severity. The standard gives each a time limit.'},
 {type:{f:'E2',s:'=IF(C2<=D2,"Yes","No")'},say:'Is the oldest one inside the limit?'},
 {fill:{E2:'No',E3:'No',E4:'Yes',E5:'No'},hl:['E2'],say:'Critical weaknesses must be fixed in fourteen days. The oldest has been open sixty one.'},
 {hl:['E3','E5'],say:'High and low are over their limits too.'},
 {hl:['B2','B5'],say:'Report it the right way round. Four critical ones matter more than three hundred ten low ones. Do not lead with the biggest number.'}]},
{title:'Backup and restore',do:'Read the backup and restore evidence. Note what is good and what is overdue.',acts:[
 {go:'y4',say:'Backups. You tested these in module one as an operations control.'},
 {hl:['r0','r1','r2'],say:'They run daily, failures are followed up, and a copy is kept away from the main site. All good.'},
 {hl:['r3'],say:'But the last restore test was fourteen months ago. A backup that has never been restored is a hope, not a control. In an attack that locks the company\'s data, this is the control that decides whether the company survives.'}]},
{title:'Incident response',do:'Read the incident response evidence. Note the state of the plan, the contact list, practice and awareness.',acts:[
 {go:'y5',say:'Incident response. You are not testing whether Thornfield can stop an attack. You are testing whether it is prepared.'},
 {hl:['r0','r1'],say:'There is a plan, from two thousand twenty two. It names two people who have left, and three phone numbers no longer work.'},
 {hl:['r2'],say:'And it has never been rehearsed. A plan nobody has practised will be read for the first time during the emergency.'},
 {hl:['r3'],say:'Staff awareness was tested with a fake e-mail, and eighteen percent clicked. That is known, and training is planned. A weak result with an action is better than no test.'}]},
{title:'Personal data',do:'Open the Personal data tab. For each data set check that it has an owner, a retention rule, and that the rule is applied.',acts:[
 {go:'y6',say:'Privacy. Start with the inventory of personal data.'},
 {type:{f:'E2',s:'=IF(B2="(none)","No owner or rule",IF(D2="No","Rule not applied","None"))'},say:'Each data set needs an owner and a rule, and the rule must actually be applied.'},
 {fill:{E2:'None',E3:'Rule not applied',E4:'None',E5:'No owner or rule',E6:'None'},hl:['E3'],say:'Web shop customers have a three year rule that is not applied. Old customer records are never removed.'},
 {hl:['E5'],say:'And the marketing contact list has no owner and no rule at all. Nobody is responsible for it. Data without an owner is where privacy problems start.'}]},
{title:'Tell the audit committee',do:'Write three points for the audit committee, in plain words, most serious first.',acts:[
 {go:'y7',type:{f:'a1',s:'We have not proved we can restore our main system: the last test was 14 months ago.'},say:'Three points for the audit committee. Plain words, most serious first.'},
 {type:{f:'a2',s:'Four critical weaknesses are open, the oldest for 61 days against a limit of 14. Three web shop administrators sign in with a password alone.'},say:'The second.'},
 {type:{f:'a3',s:'Our incident plan is out of date and has never been rehearsed.'},say:'And the third. You left out the three hundred ten low weaknesses on purpose. Choosing what to leave out is part of the skill. That is the end of unit fourteen, and of part C.'}]}
]};
window.WD.days[39]=day;})();
