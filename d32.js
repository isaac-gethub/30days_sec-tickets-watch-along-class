/* Module 2, Unit 7: Audit and GRC Platforms. */
(function(){window.WD=window.WD||{days:{}};
var P='Audit platform';
var day={n:32,title:'Audit and GRC Platforms',
screens:{
 b1:{kind:'nw:grid',app:'Where the work lives',when:'Before and after',heading:'From shared folders to one platform',sel:false,cols:['Item','Module 1: files','On a platform'],rows:[{v:['Control list','A spreadsheet','A record for each control, linked to its risk and its tests']},{v:['Evidence requests','E-mail','A request with an owner, a due date and a status']},{v:['Workpapers','One file for each test','A test record, with the evidence attached to it']},{v:['Review','Comments in the file, or spoken','Review notes that must be answered and closed']},{v:['Findings','A list','An issue with an owner, a plan and a due date']}]},
 b2:{kind:'nw:grid',app:P,when:'Control record',heading:'Control AC-02: leavers lose access within 2 business days',sel:false,cols:['Field','Value'],rows:[{v:['Owner','IT service desk manager']},{v:['Frequency','Per event']},{v:['Key control','Yes']},{v:['Linked risk','A person who left can still log on']},{v:['Linked test','T-AC-02, year 2026']},{v:['Last result','Deficient, 2025']}]},
 b3:{kind:'xl:sheet',file:'Export_Requests',tab:'Requests',cols:['Request','Sent to','Due','Status','Days overdue'],rows:[['R-101 Leaver list from HR','HR','2026-11-24','Received',''],['R-102 User list with lock dates','IT','2026-11-24','Received',''],['R-103 Change tickets, sample of 25','IT','2026-11-28','Open',''],['R-104 Backup job log','IT','2026-12-01','Open',''],['R-105 Access review sign-off','Finance','2026-12-10','Open','']],stat:'Exported from the platform on 2026-12-05'},
 b4:{kind:'nw:grid',app:P,when:'Test record T-AC-02, prepared by a colleague',heading:'A workpaper on the platform',sel:false,cols:['Section','Content','Complete?'],rows:[{v:['Objective','Confirm leavers lost access within 2 business days','Yes']},{v:['Population','HR leaver list attached','No: record count not stated'],cls:'bad'},{v:['Sample','All leavers tested','Yes']},{v:['Test steps and results','40 leavers; 2 late','Yes']},{v:['Exceptions','Listed, but no evidence attached for one','No'],cls:'bad'},{v:['Conclusion','Not effective','Yes']},{v:['Prepared by, and date','Signed','Yes']}]},
 b5:{kind:'nw:grid',app:P,when:'Review notes on T-AC-02',heading:'Your review notes, and the replies',sel:false,cols:['Note','Reply from the preparer','Status'],rows:[{v:['State the record count of the leaver list and how you agreed it','40, agreed to the HR system count on the request','Closed']},{v:['Attach the evidence for the second exception','Screenshot attached','Closed']},{v:['The conclusion does not say how late the two were','(no reply yet)','Open'],cls:'bad'}]},
 b6:{kind:'nw:grid',app:P,when:'Issue I-031',heading:'An issue from open to closed',sel:false,cols:['Stage','What must be there','I-031 today'],rows:[{v:['Open','Fact, risk, owner','Done']},{v:['Plan agreed','What will change, and by when','Done: daily leaver check by 12.12.2026']},{v:['Ready for retest','Owner says the fix is in place','Not yet']},{v:['Retested','A new test of the fixed control','Not yet']},{v:['Closed','Retest passed and reviewed','Not yet']}]},
 b7:{kind:'nw:grid',app:P,when:'Dashboard, 05.12.2026',heading:'Testing progress for the ERP system',sel:false,cols:['Area','Tests complete','In review','Open issues'],rows:[{v:['Access','12 of 14','2','2']},{v:['Change','6 of 9','1','1']},{v:['Operations','5 of 5','0','0']},{v:['Requests overdue','2','','']}]},
 b8:{kind:'web:notes',app:'Status to your manager',when:'Written from the dashboard',heading:'ERP system testing: where we are',areas:[{id:'s1',label:'Progress',h:44},{id:'s2',label:'What is blocking us',h:50},{id:'s3',label:'What I need',h:44}]}
},
pops:{},
steps:[
{title:'From files to a platform',do:'Read how each part of the work changes when a company moves from files to an audit platform.',acts:[
 {go:'b1',say:'Unit seven. In module one your work lived in files and folders. Half the controls adverts read for this course name an audit or governance platform instead. The products differ. They all hold the same five things.'},
 {hl:['r0'],say:'The control list becomes a record for each control, linked to its risk and its tests.'},
 {hl:['r1','r2'],say:'Evidence requests have an owner, a due date and a status. Workpapers become test records with the evidence attached.'},
 {hl:['r3','r4'],say:'Review becomes notes that must be answered. Findings become issues with an owner and a date. Nothing here is a new idea. What is new is that nothing can be quietly lost.'}]},
{title:'Read a control record',do:'Open the record of control AC-02. Note the owner, frequency, linked risk, linked test and last result.',acts:[
 {go:'b2',say:'Open a control you know from module one. Leavers lose access within two business days.'},
 {hl:['r0','r1','r2'],say:'It has an owner, a frequency, and it is a key control.'},
 {hl:['r3','r4'],say:'It is linked to its risk, and to this year\'s test.'},
 {hl:['r5'],say:'And you can see it was deficient last year. That tells you where to look hardest before you start.'}]},
{title:'Chase the requests',do:'Open the export of evidence requests. Work out how many days each open request is overdue.',acts:[
 {go:'b3',say:'Evidence requests. You export the list on the fifth of December.'},
 {type:{f:'E2',s:'=IF(AND(D2="Open",C2<DATE(2026,12,5)),DATE(2026,12,5)-C2,"")'},say:'For open requests past their due date, count the days.'},
 {fill:{E4:'7',E5:'4'},hl:['E4','E5'],say:'Two are overdue, by seven days and four days. Both sit with IT.'},
 {hl:['D6','C6'],say:'This one is open but not yet due. Leave it alone. Chasing what is not late teaches people to ignore you.'}]},
{title:'Review a colleague\'s workpaper',do:'Open test record T-AC-02 prepared by a colleague. Check each section and find what is incomplete.',acts:[
 {go:'b4',say:'At senior level you review other people\'s work. Open a colleague\'s test record.'},
 {hl:['r0','r2','r3','r5','r6'],say:'Objective, sample, results, conclusion and sign off are there.'},
 {hl:['r1'],say:'The population is attached, but the record count is not stated. You cannot tell whether forty leavers is all of them.'},
 {hl:['r4'],say:'And one exception has no evidence attached. Someone reading this next year could not confirm it.'}]},
{title:'Write and close review notes',do:'Read your three review notes and the replies. Note which are closed and which is still open.',acts:[
 {go:'b5',say:'You do not fix it yourself. You raise review notes, and the preparer answers.'},
 {hl:['r0','r1'],say:'Two notes answered and closed. The count is stated and agreed, and the evidence is attached.'},
 {hl:['r2'],say:'One is still open. The platform will not let this test be signed off until it is closed. Write notes that say exactly what you need, so they can be answered in one go.'}]},
{title:'Follow an issue',do:'Read the stages of an issue and where I-031 stands today.',acts:[
 {go:'b6',say:'The two late leavers became an issue. An issue has stages.'},
 {hl:['r0','r1'],say:'Opened with the fact, the risk and an owner. A plan agreed, with a date.'},
 {hl:['r2','r3','r4'],say:'Then the owner says the fix is in place, you retest, and only then is it closed. An issue is not closed because someone says it is fixed. It is closed when a retest passes.'}]},
{title:'Report from the dashboard',do:'Read the dashboard, then write the status for your manager: progress, what is blocking, and what you need.',acts:[
 {go:'b7',say:'The platform adds everything up.'},
 {hl:['r0','r1','r2'],say:'Access, twelve of fourteen. Change, six of nine. Operations complete.'},
 {hl:['r3'],say:'And two requests overdue, which you already know are with IT.'},
 {go:'b8',type:{f:'s1',s:'23 of 28 tests complete; 3 in review; 3 open issues.'},say:'Turn it into three lines for your manager. Progress, with numbers.'},
 {type:{f:'s2',s:'Change testing is waiting for R-103, the change ticket sample, 7 days overdue from IT.'},say:'What is blocking you.'},
 {type:{f:'s3',s:'Please raise R-103 and R-104 with the IT manager this week.'},say:'And what you need. A dashboard does not report itself. That is the end of unit seven.'}]}
]};
window.WD.days[32]=day;})();
