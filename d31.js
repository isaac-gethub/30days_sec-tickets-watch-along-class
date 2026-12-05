/* Module 2, Unit 6: SAP GRC from the Controls Seat. */
(function(){window.WD=window.WD||{days:{}};
var day={n:31,title:'SAP GRC from the Controls Seat',
screens:{
 g1:{kind:'nw:grid',app:'GRC tools',when:'What a tester takes from each',heading:'Two SAP tools, and the evidence they give you',sel:false,cols:['Tool','Part','Evidence you use'],rows:[{v:['Access Control','Risk analysis','Who holds conflicting or critical access']},{v:['Access Control','Mitigating controls','Which conflicts are accepted, with which control and until when']},{v:['Access Control','Emergency access','Each emergency session, its log and its review']},{v:['Access Control','Access review','Who reviewed which user, and what they decided']},{v:['Process Control','Control testing','Control descriptions, test results and open issues']}]},
 g2:{kind:'nw:grid',app:'Report header',when:'Segregation of duties report, as received',heading:'Before you read a single line: can the report be trusted?',sel:false,cols:['Item','On the report','Assessment'],rows:[{v:['Run on','03.12.2026, by the security team','Good']},{v:['System','ERP production','Good']},{v:['Users included','All active dialog users','Good']},{v:['User and role data last refreshed','11.11.2026','Three weeks old'],cls:'bad'},{v:['Rule set last updated','2023, before the move to the new system','May miss new ways of working'],cls:'bad'}]},
 g3:{kind:'xl:sheet',file:'M2_U06_GRC',tab:'SoD report',cols:['User','Risk','Level','Mitigating control','Valid to','Status'],rows:[['U611','Maintain supplier and pay','High','MC-014','2027-03-31',''],['U612','Maintain supplier and pay','High','','',''],['U613','Create order and receive goods','Medium','MC-020','2026-09-30',''],['U614','Post journal and open periods','High','MC-031','2027-06-30',''],['U615','Create order and receive goods','Medium','','',''],['U616','Maintain supplier and pay','High','MC-014','2027-03-31','']],stat:'6 users with a conflict. Today is 2026-12-05'},
 g4:{kind:'xl:sheet',file:'M2_U06_GRC',tab:'MC-014 test',cols:['Month','Review done on','Reviewer','Users reviewed','Result'],rows:[['2026-06','2026-07-04','A.Reyes','U611, U616',''],['2026-07','2026-08-05','A.Reyes','U611, U616',''],['2026-08','','','',''],['2026-09','2026-10-06','A.Reyes','U611, U616',''],['2026-10','2026-11-03','U611','U611, U616',''],['2026-11','2026-12-02','A.Reyes','U611, U616','']],stat:'MC-014: monthly independent review of payments to suppliers changed by these users'},
 g5:{kind:'xl:sheet',file:'M2_U06_GRC',tab:'Emergency access',cols:['Session','Used on','Log reviewed on','Working days','Result'],rows:[['E-201','2026-10-05','2026-10-07','',''],['E-202','2026-10-19','2026-10-30','',''],['E-203','2026-11-02','2026-11-04','',''],['E-204','2026-11-16','','',''],['E-205','2026-11-23','2026-11-26','','']],stat:'Rule: each log reviewed within 5 working days'},
 g6:{kind:'nw:grid',app:'Process Control',when:'Status of control testing, 2026',heading:'What Process Control shows for the ERP system',sel:false,cols:['Status','Controls','What it means for you'],rows:[{v:['Tested, effective','30','Read a few to learn what good evidence looks like here']},{v:['Tested, deficient','5','Each has an issue and an owner: follow them']},{v:['Test overdue','7','Tasks sitting in a tester\'s inbox'],cls:'bad'},{v:['Total','42','']}]},
 g7:{kind:'web:notes',app:'Workpaper',when:'Conclusions',heading:'Evidence from the GRC tools',areas:[{id:'w1',label:'Can I rely on the SoD report?',h:50},{id:'w2',label:'Conflicts',h:50},{id:'w3',label:'Mitigating control MC-014',h:50},{id:'w4',label:'Emergency access',h:40}]}
},
pops:{},
steps:[
{title:'What each tool gives a tester',do:'Read the list of GRC tool parts and the evidence a controls tester takes from each.',acts:[
 {go:'g1',say:'Unit six. In module one your data arrived as files, and you tested in Excel. In many companies the same information sits in SAP\'s governance tools, and nearly every controls advert that mentions SAP names them. You do not configure these tools. You read what they produce, as evidence.'},
 {hl:['r0','r1'],say:'Access control tells you who holds conflicting access, and which conflicts the company has accepted with a mitigating control.'},
 {hl:['r2','r3'],say:'It also holds every emergency access session with its log, and the results of the access review.'},
 {hl:['r4'],say:'Process control holds the controls themselves, their test results and open issues.'}]},
{title:'Check the report before you read it',do:'Read the header of the SoD report. Check when it was run, on which system, which users it covers, how fresh its data is and when its rules were last updated.',acts:[
 {go:'g2',say:'A report from a governance tool is still a system report. Before you read a line, ask whether it can be trusted. You learned this for key reports in unit three.'},
 {hl:['r0','r1','r2'],say:'Run two days ago, on production, for all active users. Good.'},
 {hl:['r3'],say:'But the tool works on a copy of user and role data, and that copy was last refreshed three weeks ago. Access granted since then is not in this report.'},
 {hl:['r4'],say:'And the rules were last updated before the company moved to the new system. From unit four you know what that can mean. Ask for a refresh and a rule review before you rely on a clean result.'}]},
{title:'Read the conflicts',do:'Open the SoD report tab. For each user decide whether the conflict is open, mitigated, or has a mitigation that has expired.',acts:[
 {go:'g3',say:'Now the lines. Six users with a conflict.'},
 {type:{f:'F2',s:'=IF(D2="","Open",IF(E2<DATE(2026,12,5),"Expired","Mitigated"))'},say:'No control means open. A control past its valid date means expired.'},
 {fill:{F2:'Mitigated',F3:'Open',F4:'Expired',F5:'Mitigated',F6:'Open',F7:'Mitigated'},hl:['F3','F6'],say:'Two conflicts are open. Nobody has accepted them and nothing compensates.'},
 {hl:['F4','E4'],say:'One mitigation expired in September. The tool may still show it as mitigated. Always check the date yourself.'},
 {hl:['F2','F5','F7'],say:'And three are mitigated on paper. On paper is the important part.'}]},
{title:'Test the mitigating control',do:'Open the MC-014 test tab. For each month check that the review was done, and by someone independent of the users reviewed.',acts:[
 {go:'g4',say:'A mitigating control is a promise: this conflict is acceptable because someone checks every month. Your job is to test the promise.'},
 {fill:{E2:'OK',E3:'OK',E4:'Not done',E5:'OK',E6:'Not independent',E7:'OK'},hl:['E4'],say:'Six months. August was never done.'},
 {hl:['E6','C6'],say:'And October was done by one of the two users being reviewed. A person checking their own payments is not a control.'},
 {hl:['E2','E3','E5','E7'],say:'Four of six. The conflict is listed as mitigated, and for two months it was not. This is the finding that the report alone would never show you.'}]},
{title:'Test the emergency access reviews',do:'Open the Emergency access tab. Count the working days between use and review for each session and mark the result.',acts:[
 {go:'g5',say:'Emergency access. The rule: each log is reviewed within five working days.'},
 {type:{f:'D2',s:'=IF(C2="","",NETWORKDAYS(B2,C2)-1)'},say:'Count working days, as you did for leavers in module one.'},
 {fill:{D2:'2',D3:'9',D4:'2',D5:'',D6:'3',E2:'OK',E3:'Late',E4:'OK',E5:'Not reviewed',E6:'OK'},hl:['E3','E5'],say:'One was reviewed after nine working days, and one has not been reviewed at all. Two exceptions in five.'}]},
{title:'Read Process Control',do:'Read the testing status that Process Control shows for the ERP system. Note what each status means for you.',acts:[
 {go:'g6',say:'The second tool. Process control shows the state of control testing across the company.'},
 {hl:['r0','r1'],say:'Thirty controls tested and effective. Five deficient, each with an issue and an owner.'},
 {hl:['r2'],say:'And seven where the test is overdue. Those are tasks in someone\'s inbox. If you join this team, some of them will be yours. Open the inbox on your first day.'}]},
{title:'Write the conclusions',do:'Write your conclusions: whether the SoD report can be relied on, the conflicts, the mitigating control and emergency access.',acts:[
 {go:'g7',type:{f:'w1',s:'Not yet. Data is three weeks old and the rules predate the new system. Refresh and rule review requested.'},say:'Write up. First, the report itself.'},
 {type:{f:'w2',s:'6 conflicts: 2 open, 1 with an expired mitigation, 3 mitigated.'},say:'The conflicts.'},
 {type:{f:'w3',s:'Operated in 4 of 6 months. August not done; October done by a reviewed user. Not effective.'},say:'The mitigating control.'},
 {type:{f:'w4',s:'2 of 5 exceptions: E-202 late, E-204 not reviewed.'},say:'And emergency access. The tools gave you the data. The testing was still yours. That is the end of unit six.'}]}
]};
window.WD.days[31]=day;})();
