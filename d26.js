/* Module 2, Unit 1: Scoping and Risk Assessment. Screens are data; each step is a short script with narration. */
(function(){window.WD=window.WD||{days:{}};
var day={n:26,title:'Scoping and Risk Assessment',
screens:{
 s1:{kind:'nw:grid',app:'Scoping chain',when:'Thornfield, year 2026',heading:'From the accounts to the controls you test',sel:false,cols:['Link','Question','Thornfield example'],rows:[{v:['1. Financial statements','Which numbers matter to a reader?','Revenue, inventory, payables']},{v:['2. Significant accounts','Which accounts are large or risky enough?','Those above materiality']},{v:['3. Business processes','Which process produces each account?','Order to cash produces revenue']},{v:['4. Systems','Which systems does that process run on?','The ERP system and the web shop']},{v:['5. IT general controls','Which controls keep those systems reliable?','Access, change and operations']}]},
 s2:{kind:'xl:sheet',file:'M2_U01_Scoping',tab:'Accounts',cols:['Account','Balance (million)','Materiality (million)','In scope?'],rows:[['Revenue','148.0','2.0',''],['Inventory','31.2','2.0',''],['Payroll expense','27.9','2.0',''],['Trade receivables','22.5','2.0',''],['Trade payables','18.4','2.0',''],['Fixed assets','12.6','2.0',''],['Prepayments','0.9','2.0',''],['Petty cash','0.1','2.0','']],stat:'Materiality set by the audit lead: 2.0 million'},
 s3:{kind:'xl:sheet',file:'M2_U01_Scoping',tab:'Systems',cols:['Account','Process','System','In last year scope?'],rows:[['Revenue','Order to cash','ERP system','Yes'],['Revenue','Order to cash','Web shop','No'],['Inventory','Warehouse','ERP system','Yes'],['Inventory','Warehouse','Scanner system','Yes'],['Payroll expense','Hire to retire','Payroll provider (outside firm)','Yes'],['Trade payables','Procure to pay','ERP system','Yes'],['Fixed assets','Record to report','ERP system','Yes']],stat:'7 rows. Web shop went live in March 2026'},
 s4:{kind:'xl:sheet',file:'M2_U01_Scoping',tab:'Risk rating',cols:['System','Accounts supported (1-3)','Change this year (1-3)','Past findings (1-3)','Score','Rating'],rows:[['ERP system','3','3','2','',''],['Web shop','2','3','1','',''],['Scanner system','1','1','2','',''],['Payroll provider','2','1','1','','']],stat:'Scale: 1 low, 3 high. Rating: 7 or more High, 5 to 6 Medium, below 5 Low'},
 s5:{kind:'nw:grid',app:'Test plan',when:'From the ratings',heading:'What each rating means for testing',sel:false,cols:['System','Rating','Access','Change','Operations','Extent'],rows:[{v:['ERP system','High','Test','Test','Test','Full samples, and again for the period up to year end']},{v:['Web shop','Medium','Test','Test','Test','Standard samples; first year, so walkthroughs first']},{v:['Scanner system','Low','Test','Test','Not key','Smallest samples']},{v:['Payroll provider','Medium','Rely on their assurance report','Rely on their assurance report','Rely on their assurance report','Review the report, and test Thornfield\'s own controls around it']}]},
 s6:{kind:'nw:grid',app:'Risk and control matrix',when:'Extract: web shop',heading:'Reading the matrix: one row is one risk with its control',sel:false,cols:['Risk','Control','Key','Frequency','Owner'],rows:[{v:['A person who left can still log on','WS-AC-02: leavers removed within 2 business days','Yes','Per event','IT service desk']},{v:['An untested change reaches the live shop','WS-CM-01: changes tested and approved before release','Yes','Per change','Web team lead']},{v:['Orders are lost between the shop and the ERP system','(none recorded)','','',''],cls:'bad'},{v:['Prices are changed without approval','WS-AC-05: price changes need a second approver','Yes','Per change','Sales manager']}]},
 s7:{kind:'web:notes',app:'Scoping memo',when:'For the audit lead',heading:'Thornfield 2026: IT scope',areas:[{id:'m1',label:'In scope, with rating',h:60},{id:'m2',label:'Out of scope, with reason',h:44},{id:'m3',label:'Changes from last year, and open points',h:70}]}
},
pops:{},
steps:[
{title:'The scoping chain',do:'Read the five links of the scoping chain, from the financial statements down to IT general controls.',acts:[
 {go:'s1',say:'Module two, unit one. In module one, someone handed you a list of controls to test. A senior tester helps decide what goes on that list. That is scoping.'},
 {hl:['r0','r1'],say:'It starts with the financial statements, not with the systems. Which accounts are large enough or risky enough to matter?'},
 {hl:['r2','r3'],say:'Then, which business process produces each account, and which systems that process runs on.'},
 {hl:['r4'],say:'Only then do you reach the IT general controls. A system is in scope because of the numbers it supports, never because it is important to the IT team.'}]},
{title:'Find the significant accounts',do:'Open the Accounts tab. Compare each balance with materiality and mark the account in or out of scope.',acts:[
 {go:'s2',say:'Open the accounts tab. The audit lead has set materiality at two million. You do not set it, but you must use it.'},
 {type:{f:'D2',s:'=IF(B2>=C2,"Yes","No")'},say:'Compare each balance with materiality.'},
 {fill:{D2:'Yes',D3:'Yes',D4:'Yes',D5:'Yes',D6:'Yes',D7:'Yes',D8:'No',D9:'No'},hl:['D8','D9'],say:'Six accounts are above materiality and in scope. Prepayments and petty cash are below it.'},
 {hl:['A9'],say:'A caution. Size is not the only test. A small account can be brought in for its nature, for example where fraud is easier. Ask the audit lead before you leave anything out, and record the reason.'}]},
{title:'Map accounts to systems',do:'Open the Systems tab. For each account read the process and the system. Compare with last year and find what is missing from last year\'s scope.',acts:[
 {go:'s3',say:'Now the systems tab. Each account is traced through its process to a system.'},
 {hl:['C2','C4','C7','C8'],say:'The ERP system supports four accounts. No surprise.'},
 {hl:['C5','C6'],say:'Inventory also depends on a scanner system in the warehouse, and payroll is run by an outside firm.'},
 {hl:['C3','D3'],say:'And revenue now also comes through a web shop, which went live in March. It was not in scope last year, because it did not exist. Copying last year\'s scope would have missed it. Always ask what changed.'}]},
{title:'Rate each system',do:'Open the Risk rating tab. Add the three scores for each system and apply the rating scale.',acts:[
 {go:'s4',say:'Not every system gets the same effort. Rate each one on three questions: how many accounts it supports, how much it changed this year, and what was found before.'},
 {type:{f:'E2',s:'=B2+C2+D2'},say:'Add the three scores.'},
 {type:{f:'F2',s:'=IF(E2>=7,"High",IF(E2>=5,"Medium","Low"))'},say:'And apply the scale.'},
 {fill:{E2:'8',E3:'6',E4:'4',E5:'4',F2:'High',F3:'Medium',F4:'Low',F5:'Low'},hl:['F2','F3'],say:'The ERP system is high. The web shop is medium on the numbers.'},
 {hl:['F5'],say:'The payroll provider scores low, but payroll expense is nearly twenty eight million. A score is a starting point. Use judgement, raise it to medium, and write down why.'}]},
{title:'Turn ratings into a test plan',do:'Read the test plan. For each system note which control areas are tested and how much testing the rating calls for.',acts:[
 {go:'s5',say:'The rating decides how much you test.'},
 {hl:['r0'],say:'High means full samples, and testing again for the months up to year end.'},
 {hl:['r1'],say:'The web shop is in its first year. Nobody has walked through its controls before, so walkthroughs come first.'},
 {hl:['r2'],say:'The scanner system is low. Smallest samples, and operations is not a key area there.'},
 {hl:['r3'],say:'For the payroll provider you cannot test their systems. You rely on their assurance report, and test the controls Thornfield itself runs around it. You practised that report in module one.'}]},
{title:'Read the risk and control matrix',do:'Open the matrix extract for the web shop. Read each row as one risk with its control. Find the risk that has no control recorded.',acts:[
 {go:'s6',say:'For each system in scope there is a risk and control matrix. One row is one risk, with the control that answers it.'},
 {hl:['r0','r1'],say:'A leaver who can still log on, answered by a removal control. An untested change, answered by testing and approval.'},
 {hl:['r3'],say:'Price changes, answered by a second approver. Each has an owner and a frequency, which tells you who to ask and how to sample.'},
 {hl:['r2'],say:'And one risk with no control recorded. Orders lost between the shop and the ERP system would mean revenue is incomplete. You do not design the control. You report the gap to the audit lead and the web team lead, today.'}]},
{title:'Write the scoping memo',do:'Write the scoping memo for the audit lead: what is in scope with its rating, what is out with the reason, and what changed from last year.',acts:[
 {go:'s7',type:{f:'m1',s:'ERP system: High. Web shop: Medium. Payroll provider: Medium (raised from Low: payroll is 27.9 million). Scanner system: Low.'},say:'Write the memo. In scope, with the rating and any judgement you applied.'},
 {type:{f:'m2',s:'Prepayments and petty cash: below materiality of 2.0 million; confirmed with the audit lead.'},say:'Out of scope, with the reason.'},
 {type:{f:'m3',s:'New: web shop, live since March 2026. Open point: no control recorded for orders lost between the shop and the ERP system.'},say:'And what changed, with the open point. A scope you can explain in three short paragraphs is a scope you can defend. That is the end of unit one.'}]}
]};
window.WD.days[26]=day;})();
