/* Module 2, Unit 13: Beyond SAP. */
(function(){window.WD=window.WD||{days:{}};
var day={n:38,title:'Beyond SAP',
screens:{
 x1:{kind:'nw:grid',app:'Thornfield systems',when:'In scope for 2026 and 2027',heading:'Four systems that are not the ERP system',sel:false,cols:['System','Runs','Who looks after it'],rows:[{v:['Scanner system','On Thornfield\'s own servers','Thornfield IT, with the vendor']},{v:['Web shop','On a cloud platform','An outside web agency']},{v:['HR system','Software as a service','The vendor; Thornfield HR administers users']},{v:['Expense system','Software as a service, from February 2027','The vendor; Thornfield finance administers users']}]},
 x2:{kind:'nw:grid',app:'Method',when:'The same four questions',heading:'What you ask about any system',sel:false,cols:['Question','You know it as','Evidence, whatever the system'],rows:[{v:['Who has access, and how is it given and removed?','Access','A user list with roles, from the system; approvals; the leaver list']},{v:['How are changes made?','Change','A list of changes; tests and approvals for a sample']},{v:['How is it kept running?','Operations','Job and backup records; restore test']},{v:['Who is behind it?','Third party','The vendor\'s assurance report']}]},
 x3:{kind:'nw:grid',app:'Scanner system',when:'Three layers',heading:'Access is not only in the application',sel:false,cols:['Layer','What it is','Who has access','Finding'],rows:[{v:['Application','The screens the warehouse staff use','40 named users','None']},{v:['Database','Where the stock data is stored','2 named administrators and 1 shared account','Shared account: nobody can say who used it'],cls:'bad'},{v:['Operating system','The server itself','4 Thornfield administrators and the vendor','Vendor access always on, not logged'],cls:'bad'}]},
 x4:{kind:'xl:sheet',file:'Export_HR_System_Users',tab:'Users',cols:['User','Role','Last sign-in','Employee status','Result'],rows:[['a.reyes','Administrator','2026-12-03','Active',''],['m.shah','HR partner','2026-12-04','Active',''],['r.lal','Administrator','2026-06-11','Left 2026-06-30',''],['t.okoro','Payroll','2026-12-01','Active',''],['agency.support','Administrator','2026-11-20','Not an employee',''],['j.bauer','HR partner','2026-09-02','Left 2026-09-15',''],['k.mills','Administrator','2026-12-02','Active','']],stat:'Exported from the HR system administration screen, 05.12.2026, 7 users'},
 x5:{kind:'nw:grid',app:'Software as a service',when:'Change control',heading:'Who changes what',sel:false,cols:['Kind of change','Who makes it','What Thornfield must control'],rows:[{v:['The program itself','The vendor','Nothing directly: rely on the vendor\'s assurance report']},{v:['A new release from the vendor','The vendor, on its schedule','Read the release notes; retest the key controls']},{v:['Settings: approval rules, limits, roles','Thornfield administrators','Approval and a record for each change']},{v:['Connections to other systems','Thornfield IT','Test and approve, as for any change']}]},
 x6:{kind:'nw:grid',app:'Vocabulary',when:'The same idea in four products',heading:'Different words, same questions',sel:false,cols:['Idea','SAP','Oracle','Workday','NetSuite'],rows:[{v:['A bundle of access','Role','Role, or responsibility','Security group','Role']},{v:['Conflicting access','Segregation of duties','Segregation of duties','Segregation of duties','Segregation of duties']},{v:['A record of who changed what','Change documents','Audit trail','Audit trail','System notes']}]},
 x7:{kind:'web:notes',app:'Workpaper',when:'Conclusions',heading:'Systems beyond the ERP system',areas:[{id:'o1',label:'Scanner system',h:50},{id:'o2',label:'HR system',h:60},{id:'o3',label:'What I ask on day one with any new system',h:50}]}
},
pops:{},
steps:[
{title:'Four systems that are not the ERP system',do:'Read the list of Thornfield systems outside the ERP system. Note where each runs and who looks after it.',acts:[
 {go:'x1',say:'Unit thirteen. Module one tested one system. But of the twelve controls adverts read in full for this course, only one was for SAP alone. Employers want testers who can walk up to any system. Thornfield has four more.'},
 {hl:['r0'],say:'A scanner system in the warehouse, on Thornfield\'s own servers.'},
 {hl:['r1'],say:'The web shop, on a cloud platform, run by an outside agency.'},
 {hl:['r2','r3'],say:'And two systems bought as a service: HR, and from February, expenses. The vendor runs them. Thornfield only administers its own users and settings.'}]},
{title:'The same four questions',do:'Read the four questions you ask about any system, and the evidence each needs.',acts:[
 {go:'x2',say:'You do not need to learn each product. You need four questions, and you already know them.'},
 {hl:['r0'],say:'Who has access, and how is it given and removed? The evidence is always a user list from the system, approvals, and the leaver list.'},
 {hl:['r1','r2'],say:'How are changes made? How is it kept running?'},
 {hl:['r3'],say:'And who is behind it? For anything bought as a service, that means the vendor\'s assurance report, from unit five.'}]},
{title:'Three layers of access',do:'Read the three layers of the scanner system. For each note who has access and any finding.',acts:[
 {go:'x3',say:'The scanner system runs on Thornfield\'s own servers, so there are three layers to check, not one.'},
 {hl:['r0'],say:'The application. Forty named users. Nothing to report.'},
 {hl:['r1'],say:'The database underneath. Two named administrators, and one shared account. Anyone using it can change stock figures directly, and nobody can say who it was.'},
 {hl:['r2'],say:'And the server itself. The vendor has access that is always on and not logged. Testers who check only the application miss both of these. On any system the company hosts itself, ask about all three layers.'}]},
{title:'Test a user list from a service',do:'Open the export of HR system users. Flag each user who has left or is not an employee, and count the administrators.',acts:[
 {go:'x4',say:'The HR system is a service. Your evidence is an export from its administration screen. Note the date and the count: seven users.'},
 {type:{f:'E2',s:'=IF(D2="Active","OK","Remove or explain")'},say:'Anyone who is not an active employee needs an answer.'},
 {fill:{E2:'OK',E3:'OK',E4:'Remove or explain',E5:'OK',E6:'Remove or explain',E7:'Remove or explain',E8:'OK'},hl:['E4','E7'],say:'Two people who left still have accounts. One of them is an administrator, who left in June.'},
 {hl:['E6','B6'],say:'And an agency support account, with administrator rights, that belongs to no employee. Ask who uses it and why.'},
 {hl:['B2','B4','B6','B8'],say:'Count the administrators. Four of seven users. In a system that holds every salary. Too many administrators is the most common finding in systems bought as a service.'}]},
{title:'Change control for a service',do:'Read who makes each kind of change in a system bought as a service, and what Thornfield must control.',acts:[
 {go:'x5',say:'Change control looks different for a service.'},
 {hl:['r0'],say:'Thornfield cannot change the program. The vendor does, and you rely on the vendor\'s report.'},
 {hl:['r1'],say:'New releases arrive on the vendor\'s schedule. Thornfield\'s control is to read the release notes and retest its key controls.'},
 {hl:['r2','r3'],say:'But settings and connections are Thornfield\'s own. Approval rules, limits and roles can be changed by an administrator in seconds. Those need approval and a record, and that is where you take your sample.'}]},
{title:'Different words, same questions',do:'Read the vocabulary table. Note the word each product uses for the same three ideas.',acts:[
 {go:'x6',say:'Each product has its own words. Do not let that stop you.'},
 {hl:['r0'],say:'A bundle of access is a role in one product, a responsibility in another, a security group in a third.'},
 {hl:['r1'],say:'Segregation of duties is called the same everywhere.'},
 {hl:['r2'],say:'And every serious system keeps a record of who changed what, under one name or another. In your first meeting, ask what they call these three things. Then you can test.'}]},
{title:'Write the conclusions',do:'Write your conclusions for the scanner system and the HR system, and the questions you will ask on day one with any new system.',acts:[
 {go:'x7',type:{f:'o1',s:'Shared database account; vendor access always on and not logged. Application layer clean.'},say:'The scanner system.'},
 {type:{f:'o2',s:'2 leavers still active, one an administrator. 1 unexplained agency account. 4 of 7 users are administrators.'},say:'The HR system.'},
 {type:{f:'o3',s:'Who has access at each layer? Who can change settings? What do you call a role and an audit trail here? Where is the vendor\'s assurance report?'},say:'And your day one questions. With these, no system is unfamiliar for long. That is the end of unit thirteen.'}]}
]};
window.WD.days[38]=day;})();
