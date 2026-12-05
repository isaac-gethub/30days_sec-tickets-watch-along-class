/* Module 2, Unit 16: Certification Orientation. */
(function(){window.WD=window.WD||{days:{}};
var day={n:41,title:'Certification Orientation',
screens:{
 c1:{kind:'nw:grid',app:'Certifications',when:'Four you will see in adverts',heading:'What each one says about you',sel:false,cols:['Certification','Focus','Suits you if'],rows:[{v:['CISA','Auditing and controlling information systems','You test IT controls: the closest match to this course']},{v:['CRISC','Identifying and managing IT risk','You want to move towards risk management']},{v:['CIA','Internal auditing in general','You want a career in internal audit beyond IT']},{v:['CISSP','Information security, broad and technical','You want to move towards security']}]},
 c2:{kind:'nw:grid',app:'CISA',when:'Five domains',heading:'What the CISA exam covers, in plain words',sel:false,cols:['Domain','Plain words'],rows:[{v:['1. The information systems auditing process','How to plan, perform and report an audit']},{v:['2. Governance and management of IT','How IT is directed, organised and measured']},{v:['3. Acquisition, development and implementation','How new systems and changes are brought in safely']},{v:['4. Operations and business resilience','How systems are kept running, and recovered after a failure']},{v:['5. Protection of information assets','How access and data are secured']}]},
 c3:{kind:'xl:sheet',file:'M2_U16_Certification',tab:'Course map',cols:['What you did in this course','Module','CISA domain'],rows:[['The testing method, evidence and workpapers','1','1'],['Scoping and risk assessment','2','1'],['Running a SOX programme','2','1'],['Frameworks and other regimes','2','2'],['Change management tests','1','3'],['Controls in implementations and new systems','2','3'],['Operations tests: jobs and backups','1','4'],['Third-party assurance reports','1 and 2','2'],['Access tests: new users, leavers, reviews','1','5'],['Cybersecurity and privacy checks','2','5']],stat:'Ten pieces of your course work, each mapped to one domain'},
 c4:{kind:'xl:sheet',file:'M2_U16_Certification',tab:'Coverage',cols:['CISA domain','Course items mapped','Your starting point'],rows:[['1','',''],['2','',''],['3','',''],['4','',''],['5','','']],stat:'Count from the Course map tab'},
 c5:{kind:'nw:grid',app:'Gaps',when:'What the exam covers that this course does not',heading:'Where you will need to study from the start',sel:false,cols:['Topic','Domain','Why it is new to you'],rows:[{v:['IT strategy, organisation and performance measures','2','The course tested controls, not how IT is governed']},{v:['Project management and system development methods','3','You saw the controls around a project, not how it is run']},{v:['Disaster recovery and business continuity planning','4','You tested backup and restore, not the wider plans']},{v:['Networks, encryption and physical security','5','Outside the scope of financial reporting controls']}]},
 c6:{kind:'nw:grid',app:'Exam style',when:'An invented example',heading:'The exam asks for the best answer, from the auditor\'s seat',sel:false,cols:['','Question and options'],rows:[{v:['Question','Which is the BEST evidence that a company can recover its data?']},{v:['A','The backup policy, approved by management']},{v:['B','A log showing every nightly backup succeeded']},{v:['C','The record of a recent restore test that succeeded']},{v:['D','A statement from the system administrator']},{v:['Answer','C. A policy says what should happen. A log shows backups ran. Only a restore proves the data can be recovered.']}]},
 c7:{kind:'nw:grid',app:'Plan',when:'Twelve weeks, alongside a job',heading:'A realistic study plan',sel:false,cols:['Weeks','Focus','Method'],rows:[{v:['1 to 2','Domain 1','Read; link each idea to something you did in the course']},{v:['3 to 4','Domain 5','Read; practise questions']},{v:['5 to 6','Domain 4','Read; study recovery and continuity from the start']},{v:['7 to 8','Domain 3','Read; study project and development methods from the start']},{v:['9 to 10','Domain 2','Read; this is the least familiar, so allow the most time for each page']},{v:['11 to 12','All domains','Timed practice exams; review every wrong answer']}]},
 c8:{kind:'web:notes',app:'Your notebook',when:'End of module two',heading:'My certification plan',areas:[{id:'v1',label:'Which certification, and why',h:50},{id:'v2',label:'My two weakest domains',h:44},{id:'v3',label:'What I will check on the official site before I book',h:50}]}
},
pops:{},
steps:[
{title:'Four certifications',do:'Read the four certifications. For each note its focus and who it suits.',acts:[
 {go:'c1',say:'Unit sixteen, the last of module two. Ten of the twelve controls adverts read for this course asked for or preferred a certification. None of them is required to do the work you can now do. But they open doors, so you should know which one fits.'},
 {hl:['r0'],say:'The first is for people who audit and test IT controls. It is the closest match to this course, and the one most often named.'},
 {hl:['r1','r2'],say:'The second leans towards IT risk management. The third is for internal audit in general, beyond IT.'},
 {hl:['r3'],say:'The fourth is a broad, technical security certification. Choose by where you want to go, not by which is most famous.'}]},
{title:'What the exam covers',do:'Read the five domains of the CISA exam and what each means in plain words.',acts:[
 {go:'c2',say:'Take the first one further. Its exam is organised in five domains.'},
 {hl:['r0'],say:'The auditing process itself. How to plan, perform and report.'},
 {hl:['r1'],say:'How IT is governed and managed.'},
 {hl:['r2','r3'],say:'How new systems and changes are brought in, and how systems are kept running and recovered.'},
 {hl:['r4'],say:'And how access and data are protected. You have touched all five already, some much more than others.'}]},
{title:'Map the course to the exam',do:'Open the Course map tab. Read which domain each piece of your course work belongs to. Then open the Coverage tab and count the items in each domain.',acts:[
 {go:'c3',say:'Here is your course work, mapped to the domains. Ten pieces.'},
 {hl:['C2','C3','C4'],say:'The testing method, scoping, and running a programme all belong to domain one.'},
 {hl:['C10','C11'],say:'Access tests and the cybersecurity checks belong to domain five.'},
 {go:'c4',type:{f:'B2',s:"=COUNTIF('Course map'!C:C,A2)"},say:'Count the items in each domain.'},
 {fill:{B2:'3',B3:'2',B4:'2',B5:'1',B6:'2',C2:'Strong',C3:'Some',C4:'Some',C5:'Thin',C6:'Some'},hl:['B2','C2'],say:'Domain one is your strongest, with three.'},
 {hl:['B5','C5'],say:'Domain four is thin, with one.'},
 {hl:['B3','C3'],say:'And be careful with domain two. It shows two items, but both are about frameworks and suppliers, not about how IT is governed. A count is a start. The next screen is the honest answer.'}]},
{title:'Find the gaps',do:'Read the topics the exam covers that this course does not. Note the domain of each.',acts:[
 {go:'c5',say:'Be honest about what the course did not teach.'},
 {hl:['r0'],say:'How IT is governed: strategy, organisation, performance measures. You tested controls. You did not study how IT is directed.'},
 {hl:['r1','r2'],say:'How projects are run, and wider recovery and continuity planning. You saw the controls around them, not the subjects themselves.'},
 {hl:['r3'],say:'And networks, encryption and physical security, which sit outside financial reporting. These four are where you start from the beginning.'}]},
{title:'How the exam asks',do:'Read the invented example question, the four options and the reasoning for the answer.',acts:[
 {go:'c6',say:'The exam does not ask you to recall facts. It asks for the best answer, from the auditor\'s seat. Here is an invented example.'},
 {hl:['r0'],say:'Which is the best evidence that a company can recover its data?'},
 {hl:['r1','r2','r4'],say:'A policy. A log of successful backups. A statement from an administrator. Each is evidence of something.'},
 {hl:['r3','r5'],say:'The answer is the restore test. A policy says what should happen. A log shows backups ran. Only a restore proves recovery. You reached this conclusion yourself in unit fourteen. The exam rewards the judgement this course has been building.'}]},
{title:'A realistic study plan',do:'Read the twelve-week plan. Note the order of the domains and why the least familiar gets the most time for each page.',acts:[
 {go:'c7',say:'A plan for twelve weeks, beside a job.'},
 {hl:['r0','r1'],say:'Start with your strongest domains. You build confidence, and you learn the style of the questions on material you know.'},
 {hl:['r2','r3','r4'],say:'Then the domains with gaps, leaving the least familiar one for when your study habit is settled.'},
 {hl:['r5'],say:'And two weeks of timed practice. Review every wrong answer until you can say why the best answer is best.'}]},
{title:'Write your plan',do:'Write your certification plan: which one and why, your two weakest domains, and what you will check on the official site before you book.',acts:[
 {go:'c8',type:{f:'v1',s:'CISA: it matches the work I do, and it is the one most adverts name.'},say:'Write your plan. Which one, and why.'},
 {type:{f:'v2',s:'Domain 2, governance of IT, and the recovery and continuity part of domain 4.'},say:'Your two weakest domains.'},
 {type:{f:'v3',s:'The current exam content and length, the fee, the work experience needed, and whether the exam can be taken before that experience is complete.'},say:'And what to check on the official site before you book. Exam details change, so never rely on a course for them. That is the end of unit sixteen, and of module two. You can now do what employers ask of a senior controls tester.'}]}
]};
window.WD.days[41]=day;})();
