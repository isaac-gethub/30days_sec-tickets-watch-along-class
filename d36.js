/* Module 2, Unit 11: Controls in Implementations and New Systems. */
(function(){window.WD=window.WD||{days:{}};
var day={n:36,title:'Controls in Implementations and New Systems',
screens:{
 n1:{kind:'nw:grid',app:'Timeline',when:'Thornfield: new expense system, live 01.02.2027',heading:'What a tester does before, at and after go-live',sel:false,cols:['When','Question','Your work'],rows:[{v:['Before go-live','Were controls built into the design and tested?','Review the project\'s own evidence']},{v:['At go-live','Did the data move across completely? Who has access on day one?','Check the reconciliation and the access list']},{v:['After go-live','Did the general controls work from the first day?','Test from the go-live date, not from when you arrive']}]},
 n2:{kind:'nw:grid',app:'Project review',when:'Evidence held by the project',heading:'Six things to ask the project for',sel:false,cols:['Item','Evidence','Status'],rows:[{v:['Key controls listed in the design','Design document, signed by finance','Seen']},{v:['Each key control has a test in the test plan','Test plan','4 of 6 controls have a test'],cls:'bad'},{v:['Business users signed off their testing','Sign-off sheets','Seen']},{v:['Converted data reconciled and signed off','Reconciliation','In progress']},{v:['Go or no-go decision recorded','Meeting record','Meeting on 25.01.2027']},{v:['Project team access removed after go-live','Access list with end dates','Not seen'],cls:'bad'}]},
 n3:{kind:'xl:sheet',file:'M2_U11_NewSystem',tab:'Data conversion',cols:['Data','Old system count','New system count','Old total','New total','Agreed?'],rows:[['Open expense claims','1,204','1,204','310,450','310,450',''],['Employee bank details','2,150','2,150','n/a','n/a',''],['Approval limits','86','84','n/a','n/a',''],['Unpaid advances','143','143','58,900','57,400','']],stat:'Trial conversion, 18.01.2027'},
 n4:{kind:'xl:sheet',file:'M2_U11_NewSystem',tab:'Day one access',cols:['User','Who','Access','End date set?','Action'],rows:[['PRJ01','Project consultant','Wide','Yes',''],['PRJ02','Project consultant','Wide','No',''],['PRJ03','Vendor support','Wide','No',''],['ADM01','Thornfield administrator','Wide','n/a',''],['FIN12','Finance user','Normal','n/a','']],stat:'Planned access on go-live day'},
 n5:{kind:'nw:grid',app:'General controls',when:'Planned start for the new system',heading:'When does each control start to operate?',sel:false,cols:['Control','Planned start','Gap after go-live'],rows:[{v:['New users approved before creation','01.02.2027','None']},{v:['Leavers removed within 2 business days','01.02.2027','None']},{v:['Changes tested and approved','15.03.2027, after the support team takes over','Six weeks'],cls:'bad'},{v:['Access review','End of the first quarter','Acceptable: it is quarterly']}]},
 n6:{kind:'nw:grid',app:'Go or no-go',when:'Meeting 25.01.2027',heading:'Criteria and where they stand',sel:false,cols:['Criterion','Status','Your view'],rows:[{v:['All severe test defects closed','Met','']},{v:['Data conversion agreed','Not met: two differences','Must be explained before go-live'],cls:'bad'},{v:['Key controls tested','4 of 6','The two untested controls need a test, or a manual check until they have one'],cls:'bad'},{v:['Support team ready','Met','']}]},
 n7:{kind:'web:notes',app:'Memo',when:'To the audit lead, before go-live',heading:'Expense system: control readiness',areas:[{id:'p1',label:'Must be fixed before go-live',h:60},{id:'p2',label:'Must be in place from day one',h:60}]}
},
pops:{},
steps:[
{title:'Before, at and after go-live',do:'Read the timeline. Note the question and your work at each of the three points.',acts:[
 {go:'n1',say:'Unit eleven. Seven in ten controls adverts mention an implementation or a transformation. When a company brings in a new system, a tester who waits until year end arrives too late. Your work has three points.'},
 {hl:['r0'],say:'Before go live: were controls built into the design, and tested? You review what the project itself produced.'},
 {hl:['r1'],say:'At go live: did the data move across completely, and who has access on the first day?'},
 {hl:['r2'],say:'After go live: did the general controls work from the first day? The audit period for the new system starts at go live, not when testing starts.'}]},
{title:'Ask the project for evidence',do:'Read the six items to ask the project for. Note the evidence for each and where it stands.',acts:[
 {go:'n2',say:'Six things to ask the project for.'},
 {hl:['r0','r2'],say:'The key controls are listed in the design and signed by finance. Business users signed off their testing.'},
 {hl:['r1'],say:'But only four of the six key controls have a test in the test plan. A control nobody tested may not work on day one.'},
 {hl:['r3','r4'],say:'The data reconciliation is in progress, and the go or no go meeting is next week.'},
 {hl:['r5'],say:'And nobody can show you when the project team\'s access will be removed. We will come back to that.'}]},
{title:'Check the data conversion',do:'Open the Data conversion tab. For each kind of data compare counts and totals between the old and new system.',acts:[
 {go:'n3',say:'The data conversion. Old system against new, by count and by total.'},
 {type:{f:'F2',s:'=IF(AND(B2=C2,D2=E2),"Yes","No")'},say:'Both must agree.'},
 {fill:{F2:'Yes',F3:'Yes',F4:'No',F5:'No'},hl:['F2','F3'],say:'Open claims and bank details agree.'},
 {hl:['B4','C4'],say:'Approval limits: eighty six in the old system, eighty four in the new. Two managers have no limit. Their claims will either be stuck, or approved without a limit.'},
 {hl:['D5','E5'],say:'Unpaid advances: the count agrees, and the total is fifteen hundred short. The same number of records with a different total means a value changed on the way. A count alone would have missed it.'}]},
{title:'Check day one access',do:'Open the Day one access tab. For each user with wide access check whether an end date is set.',acts:[
 {go:'n4',say:'Access on the first day. Project people need wide access to fix problems. The risk is that they keep it.'},
 {type:{f:'E2',s:'=IF(AND(C2="Wide",D2="No"),"Set an end date","OK")'},say:'Wide access with no end date.'},
 {fill:{E2:'OK',E3:'Set an end date',E4:'Set an end date',E5:'OK',E6:'OK'},hl:['E3','E4'],say:'A consultant and the vendor\'s support account, both wide, both with no end date. A year from now these would be the forgotten accounts you find in an access review. Fix it before they exist.'}]},
{title:'When each control starts',do:'Read the planned start date of each general control for the new system. Find the gap after go-live.',acts:[
 {go:'n5',say:'The general controls. For each, when does it start to operate?'},
 {hl:['r0','r1'],say:'New users and leavers: from the first day.'},
 {hl:['r3'],say:'The access review starts at the end of the quarter, which is fine for a quarterly control.'},
 {hl:['r2'],say:'Change control starts six weeks after go live, when the support team takes over. For six weeks, changes go to the live system with no control. And those are the weeks with the most changes. Raise it now, so the project uses the control from day one.'}]},
{title:'The go or no-go meeting',do:'Read the go or no-go criteria and where each stands. Note your view on the two that are not met.',acts:[
 {go:'n6',say:'The go or no go meeting. You do not decide. You advise.'},
 {hl:['r0','r3'],say:'Defects are closed and the support team is ready.'},
 {hl:['r1'],say:'The data conversion is not agreed. Your view: the two differences must be explained before go live.'},
 {hl:['r2'],say:'Two key controls are untested. Your view: test them, or put a manual check in place until they are. Advice that offers a way forward is taken. Advice that only says no is ignored.'}]},
{title:'Write the readiness memo',do:'Write the memo to the audit lead: what must be fixed before go-live, and what must be in place from day one.',acts:[
 {go:'n7',type:{f:'p1',s:'1. Two approval limits missing and 1,500 difference in advances: explain and correct.\n2. Two key controls have no test.'},say:'Write the memo. First, what must be fixed before go live.'},
 {type:{f:'p2',s:'1. End dates on PRJ02 and PRJ03.\n2. Change control from 01.02.2027, not 15.03.2027.'},say:'And what must be in place from the first day. Four points, each one cheaper to fix now than to report next year. That is the end of unit eleven.'}]}
]};
window.WD.days[36]=day;})();
