/* Module 2, Unit 5: Third-Party Assurance in Depth. */
(function(){window.WD=window.WD||{days:{}};
var day={n:30,title:'Third-Party Assurance in Depth',
screens:{
 t1:{kind:'nw:grid',app:'Report types',when:'Which report answers which question',heading:'Four reports with similar names',sel:false,cols:['Report','Covers','Tells you','Use for financial reporting controls?'],rows:[{v:['SOC 1, Type 1','Controls relevant to the customer\'s accounts','The controls were designed properly on one date','Not enough alone']},{v:['SOC 1, Type 2','The same','The controls worked over a period','Yes']},{v:['SOC 2, Type 2','Security, availability and similar','Those controls worked over a period','Helpful, but not the main report']},{v:['Bridge letter','The months after the report period','Management says nothing important changed','Covers the gap, with less assurance']}]},
 t2:{kind:'nw:grid',app:'Payroll provider report',when:'Received 20.11.2026',heading:'First page facts',sel:false,cols:['Item','In the report','Your note'],rows:[{v:['Type','SOC 1, Type 2','The right kind']},{v:['Period covered','01.10.2025 to 30.09.2026','Thornfield\'s year ends 31.12.2026: three months not covered'],cls:'bad'},{v:['Auditor\'s opinion','Qualified: change management objective not achieved','Read why before anything else'],cls:'bad'},{v:['Other firms used by the provider','Data centre hosted by another firm, excluded from the report','See step 5']}]},
 t3:{kind:'xl:sheet',file:'M2_U05_SOC',tab:'Mapping',cols:['Thornfield risk','Report objective','Covered?','Exceptions in report','Conclusion'],rows:[['Payroll is calculated wrongly','3: Processing','Yes','0',''],['A leaver at the provider keeps access','1: Access','Yes','2',''],['An untested program change','2: Change management','Yes, qualified','5',''],['Bank file altered before it is sent','(none)','No','n/a','']],stat:'Map each of your risks to an objective in the report'},
 t4:{kind:'xl:sheet',file:'M2_U05_SOC',tab:'User controls',cols:['The report expects the customer to','Thornfield control','In place?','Tested this year?'],rows:[['Approve payroll input before sending it','PY-01: HR manager approves the input file','Yes','Yes'],['Review the payroll results before payment','PY-02: finance reviews the payroll register','Yes','Yes'],['Review who has access to the provider portal','(none)','No','No'],['Tell the provider promptly when an employee leaves','PY-04: leaver notice sent within 2 days','Yes','No']],stat:'Section: complementary user entity controls'},
 t5:{kind:'nw:grid',app:'Subservice organisation',when:'The data centre',heading:'A firm behind the provider',sel:false,cols:['Question','Answer'],rows:[{v:['What does it do?','Hosts the servers the payroll system runs on']},{v:['Is it inside the provider\'s report?','No. It is carved out']},{v:['So what covers it?','Its own assurance report, or the provider\'s monitoring of it']},{v:['What do you ask for?','The data centre\'s own report, through the provider']}]},
 t6:{kind:'nw:grid',app:'Exceptions',when:'Evaluating what the report found',heading:'Do the exceptions matter to Thornfield?',sel:false,cols:['Exception','Provider response','Thornfield control that would catch an error','Assessment'],rows:[{v:['2 leavers kept access for over 30 days','Removed; no use of the accounts after leaving','None needed','Low impact']},{v:['5 program changes with no test evidence','Process retrained','PY-02: finance reviews the payroll register each month','Reliance on change controls reduced; lean on PY-02'],cls:'bad'}]},
 t7:{kind:'web:notes',app:'Reliance memo',when:'For the audit lead',heading:'Can Thornfield rely on the payroll provider report?',areas:[{id:'r1',label:'Conclusion',h:44},{id:'r2',label:'Extra work needed',h:100}]}
},
pops:{},
steps:[
{title:'Four reports with similar names',do:'Read the four report types. For each note what it covers and whether it can be used for financial reporting controls.',acts:[
 {go:'t1',say:'Unit five. In module one you checked a service organisation report for its period, its exceptions, and the controls it expects from the customer. A senior tester reads the whole report and decides whether it can be relied on.'},
 {hl:['r0','r1'],say:'First, the right kind. A type one report says the controls were designed properly on one date. A type two says they worked over a period. For a year of reliance you need type two.'},
 {hl:['r2'],say:'A report with the number two covers security and availability. Helpful, but not the main report for the accounts.'},
 {hl:['r3'],say:'And a bridge letter covers the months after the report ends. It is a statement by management, not a test, so it gives less assurance.'}]},
{title:'Read the first page',do:'Read the first-page facts of the payroll provider report. Note the type, the period, the opinion and the other firms used.',acts:[
 {go:'t2',say:'The payroll provider\'s report has arrived. Four facts from the first pages.'},
 {hl:['r0'],say:'Type two. Good.'},
 {hl:['r1'],say:'The period ends in September. Thornfield\'s year ends in December. Three months are not covered. You need a bridge letter.'},
 {hl:['r2'],say:'The opinion is qualified. The auditor says one objective, change management, was not achieved. Many people never read the opinion. Read it first.'},
 {hl:['r3'],say:'And the provider uses another firm for its data centre, which is excluded from the report.'}]},
{title:'Map your risks to the report',do:'Open the Mapping tab. For each Thornfield risk find the report objective, check coverage and exceptions, and write a conclusion.',acts:[
 {go:'t3',say:'A report is only useful where it covers your risks. Map them.'},
 {fill:{E2:'Rely'},hl:['A2','E2'],say:'Payroll calculated wrongly. Covered, no exceptions. Rely.'},
 {fill:{E3:'Rely, after assessing exceptions'},hl:['A3','D3'],say:'Access. Covered, with two exceptions to assess.'},
 {fill:{E4:'Reduced reliance'},hl:['A4','C4','D4'],say:'Program changes. This is the qualified objective, with five exceptions. Reliance is reduced.'},
 {fill:{E5:'Not covered: other evidence needed'},hl:['A5','B5'],say:'And the bank file. No objective in the report covers it. The report cannot help with a risk it never tested. You need other evidence.'}]},
{title:'Check the controls expected of Thornfield',do:'Open the User controls tab. For each control the report expects from the customer, check whether Thornfield has it and whether it was tested this year.',acts:[
 {go:'t4',say:'The report assumes the customer does certain things. If Thornfield does not do them, the report\'s conclusion does not hold for Thornfield.'},
 {hl:['C2','D2','C3','D3'],say:'Approving the input, and reviewing the results. Both in place, both tested.'},
 {hl:['B4','C4'],say:'Reviewing who has access to the provider portal. Thornfield has no such control. A gap.'},
 {hl:['C5','D5'],say:'Telling the provider about leavers. In place, but not tested this year. Add it to the test plan.'}]},
{title:'The firm behind the provider',do:'Read the questions about the data centre firm. Note that it is excluded from the report and what you ask for.',acts:[
 {go:'t5',say:'The data centre. The payroll system runs on servers hosted by another firm.'},
 {hl:['r1'],say:'That firm is carved out, which means the report says nothing about its controls.'},
 {hl:['r2','r3'],say:'So something else must cover it: its own assurance report, or evidence that the provider monitors it. Ask for the data centre\'s report, through the provider. Chains like this are normal with cloud services.'}]},
{title:'Evaluate the exceptions',do:'Read the two groups of exceptions. For each note the provider response, any Thornfield control that would catch an error, and the assessment.',acts:[
 {go:'t6',say:'Now the exceptions. The question is always: does it matter to Thornfield?'},
 {hl:['r0'],say:'Two leavers kept access. The provider shows the accounts were not used. Low impact.'},
 {hl:['r1'],say:'Five program changes with no test evidence. An untested change could alter how payroll is calculated. That matters.'},
 {hl:['r1'],say:'What would catch such an error at Thornfield? The monthly review of the payroll register by finance. So that control becomes more important, and you may test it with a larger sample.'}]},
{title:'Write the reliance memo',do:'Write the reliance memo: your conclusion and the extra work needed.',acts:[
 {go:'t7',type:{f:'r1',s:'Partial reliance. Rely on processing and access. Reduced reliance on change management.'},say:'Write the memo. The conclusion is rarely yes or no. It is: rely on these parts, and do more on those.'},
 {type:{f:'r2',s:'1. Bridge letter for October to December.\n2. Data centre firm\'s own report.\n3. Evidence for the bank file transfer.\n4. New control: review of portal access. Test PY-04.\n5. Larger sample for PY-02.'},say:'And the extra work, as a list someone can act on. Five items, each from a different part of the report. That is the end of unit five, and of part A.'}]}
]};
window.WD.days[30]=day;})();
