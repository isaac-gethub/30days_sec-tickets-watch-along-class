/* Module 2, Unit 10: AI in Controls Work. */
(function(){window.WD=window.WD||{days:{}};
var day={n:35,title:'AI in Controls Work',
screens:{
 i1:{kind:'nw:grid',app:'Two sides',when:'AI and the controls tester',heading:'AI as something you test, and something you use',sel:false,cols:['Side','The question','Your role'],rows:[{v:['AI used by the company','Could it put a wrong number in the accounts?','Bring it into scope and test the controls around it']},{v:['AI used by you','Can I rely on what it gives me?','Use it to work faster, check everything, and keep the judgement']}]},
 i2:{kind:'nw:grid',app:'Inventory',when:'AI tools in use at Thornfield',heading:'Which AI tools touch financial reporting?',sel:false,cols:['Tool','Used for','Touches the accounts?','In scope'],rows:[{v:['Invoice reader','Reads supplier invoices and proposes the posting','Yes, directly','Yes']},{v:['Bad debt forecast','Estimates which customers will not pay','Yes: it feeds a provision','Yes']},{v:['Staff help chat','Answers HR policy questions','No','No']},{v:['Code assistant','Helps developers write program changes','Indirectly, through changes','Covered by change controls']}]},
 i3:{kind:'nw:grid',app:'Invoice reader',when:'Risks and controls',heading:'The usual questions, and two new ones',sel:false,cols:['Question','Control at Thornfield','Familiar?'],rows:[{v:['Who can change its settings?','Named administrators only','Yes: access']},{v:['How is a new version released?','Tested and approved before release','Yes: change']},{v:['What if it stops or fails?','Failed invoices go to a work queue','Yes: operations']},{v:['The tool belongs to a supplier','Their assurance report reviewed yearly','Yes: third party']},{v:['What if it reads an invoice wrongly?','Below 90 percent confidence, a person must review','New']},{v:['Is it still as accurate as when it was approved?','Monthly accuracy check on 50 invoices','New']}]},
 i4:{kind:'xl:sheet',file:'M2_U10_AI',tab:'Human review',cols:['Invoice','Confidence (%)','Reviewed by a person','Posted on','Result'],rows:[['V-7001','97','No','2026-08-12',''],['V-7002','84','Yes','2026-08-19',''],['V-7003','88','Yes','2026-09-03',''],['V-7004','86','No','2026-09-22',''],['V-7005','93','No','2026-10-06',''],['V-7006','82','No','2026-10-14',''],['V-7007','79','Yes','2026-10-28','']],stat:'Rule: any invoice read with confidence below 90 percent must be reviewed by a person'},
 i5:{kind:'nw:grid',app:'Invoice reader: settings history',when:'Why two invoices slipped through',heading:'Changes to the review threshold',sel:false,cols:['Date','Threshold','Changed by','Approved'],rows:[{v:['Go-live, March 2026','90 percent','Project team','Yes']},{v:['15.09.2026','80 percent','AP team lead','No'],cls:'bad'}]},
 i6:{kind:'nw:grid',app:'Your own use of AI',when:'In testing',heading:'What may I use an AI tool for?',sel:false,cols:['Task','Use it?','Condition'],rows:[{v:['Summarise a 60-page policy','Yes','Check every point you rely on against the source']},{v:['Tidy the wording of a finding','Yes','The facts and numbers are yours']},{v:['Suggest which items look unusual','Yes, as a lead','Test them yourself; it is not evidence']},{v:['Choose the sample','No','Use the documented sampling method']},{v:['Decide whether a control is effective','No','That is your judgement, and your signature']},{v:['Paste client data into a public tool','No','Only tools the client has approved']}]},
 i7:{kind:'nw:grid',app:'Check the summary',when:'Password policy, AI summary against the document',heading:'Three points from the AI summary, checked',sel:false,cols:['The summary says','The policy says','Correct?'],rows:[{v:['Passwords have at least 12 characters','At least 12 characters, section 4.1','Yes']},{v:['Passwords expire after 90 days','180 days, section 4.3','No'],cls:'bad'},{v:['Accounts lock after 5 failed attempts','5 failed attempts, section 4.5','Yes']}]},
 i8:{kind:'web:notes',app:'Workpaper',when:'Conclusions',heading:'AI: what I found and how I worked',areas:[{id:'j1',label:'Human review control on the invoice reader',h:60},{id:'j2',label:'Note on my own use of AI',h:60}]}
},
pops:{},
steps:[
{title:'Two sides',do:'Read the two sides of AI for a controls tester: AI the company uses, and AI you use.',acts:[
 {go:'i1',say:'Unit ten. Half the controls adverts read for this course mention artificial intelligence. It reaches a controls tester from two sides.'},
 {hl:['r0'],say:'First, the company uses it. If an AI tool can put a wrong number in the accounts, it is a system in scope, and you test the controls around it.'},
 {hl:['r1'],say:'Second, you use it. It can make you faster. It cannot take your judgement, and it can be wrong while sounding certain.'}]},
{title:'Find the AI in scope',do:'Read the inventory of AI tools at Thornfield. For each decide whether it touches the accounts and whether it is in scope.',acts:[
 {go:'i2',say:'Start as in unit one, with scope. Four tools.'},
 {hl:['r0'],say:'A tool that reads supplier invoices and proposes the posting. It touches the accounts directly. In scope.'},
 {hl:['r1'],say:'A forecast of which customers will not pay. It feeds a provision in the accounts. In scope.'},
 {hl:['r2','r3'],say:'A help chat for staff does not touch the accounts. A code assistant does so only through program changes, which your change controls already cover. Most companies have never written this list. Asking for it is your first contribution.'}]},
{title:'The usual questions and two new ones',do:'Read the risks and controls for the invoice reader. Note which four questions you already know and which two are new.',acts:[
 {go:'i3',say:'Now the invoice reader. Most of the questions are old friends.'},
 {hl:['r0','r1','r2','r3'],say:'Who can change its settings. How a new version is released. What happens when it fails. And the supplier behind it. Access, change, operations and third party. You know how to test all four.'},
 {hl:['r4'],say:'The first new question. What if it reads an invoice wrongly? The control: below ninety percent confidence, a person must review.'},
 {hl:['r5'],say:'The second. Is it still as accurate as when it was approved? These tools can drift. The control is a monthly accuracy check.'}]},
{title:'Test the human review',do:'Open the Human review tab. Flag each invoice with confidence below 90 percent that was not reviewed by a person.',acts:[
 {go:'i4',say:'Test the review control on seven invoices.'},
 {type:{f:'E2',s:'=IF(AND(B2<90,C2="No"),"Exception","OK")'},say:'Below ninety, and not reviewed.'},
 {fill:{E2:'OK',E3:'OK',E4:'OK',E5:'Exception',E6:'OK',E7:'Exception',E8:'OK'},hl:['E5','E7'],say:'Two exceptions. Confidence eighty six and eighty two, and no person looked at either.'},
 {hl:['D5','D7'],say:'Look at the dates. Both are after the middle of September. Something changed.'}]},
{title:'Find the cause',do:'Read the history of the review threshold. Note what changed, when, by whom, and whether it was approved.',acts:[
 {go:'i5',say:'The settings history explains it.'},
 {hl:['r0'],say:'At go live the threshold was ninety percent, as approved.'},
 {hl:['r1'],say:'In September the team lead lowered it to eighty, to reduce the review workload, with no approval. From that day, invoices between eighty and ninety went straight through.'},
 {hl:['r1'],say:'This is the same finding as the tolerance change in unit three. An automated control is only as good as the control over its settings. Artificial intelligence did not change that.'}]},
{title:'Using AI in your own testing',do:'Read the table of tasks. For each note whether you may use an AI tool and on what condition. Then read the checked summary.',acts:[
 {go:'i6',say:'Now your own use.'},
 {hl:['r0','r1','r2'],say:'Summarising a long policy, tidying the wording of a finding, suggesting which items look unusual. All useful, each with a condition.'},
 {hl:['r3','r4'],say:'Choosing the sample, and deciding whether a control is effective, are not for a tool. Your method must be documented, and the conclusion carries your name.'},
 {hl:['r5'],say:'And no client data in a public tool.'},
 {go:'i7',hl:['r0','r2'],say:'Here is why the conditions matter. An AI summary of a password policy, checked against the document. Two points are right.'},
 {hl:['r1'],say:'One is wrong. The summary says ninety days. The policy says one hundred eighty. Ninety is the common answer, so the tool supplied it. If you had tested against ninety, you would have reported a failure that does not exist.'}]},
{title:'Write the conclusions',do:'Write your conclusion on the human review control, and a note on how you used AI in this work.',acts:[
 {go:'i8',type:{f:'j1',s:'2 of 7 exceptions, both after 15.09.2026, when the threshold was lowered from 90 to 80 percent without approval. Not effective from that date.'},say:'The control. Exceptions, the cause, and the date from which it failed.'},
 {type:{f:'j2',s:'An approved AI tool was used to summarise the password policy. Each point relied on was agreed to the policy; one error was found and corrected. No client data left the client\'s systems.'},say:'And a note on your own use. Say what you used, what you checked, and what you found. A reviewer will trust work that is open about its tools. That is the end of unit ten, and of part B.'}]}
]};
window.WD.days[35]=day;})();
