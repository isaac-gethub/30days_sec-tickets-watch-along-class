/* Module 2, Unit 15: Running a SOX Programme. */
(function(){window.WD=window.WD||{days:{}};
var day={n:40,title:'Running a SOX Programme',
screens:{
 r1:{kind:'nw:grid',app:'SOX calendar',when:'Thornfield, year ending 31.12.2026',heading:'The year, as the person running it sees it',sel:false,cols:['When','Phase','Output'],rows:[{v:['January to March','Scope and plan','Scoping memo; test plan; request list']},{v:['April to June','Walkthroughs','Each key control confirmed, with its design']},{v:['July to September','Interim testing','Results for the first nine months']},{v:['October to November','Fix and retest','Deficiencies remediated and retested']},{v:['December to January','Roll-forward','Results brought up to the year end']},{v:['February','Conclude and report','Deficiency evaluation; report to the audit committee']}]},
 r2:{kind:'xl:sheet',file:'M2_U15_Programme',tab:'Tracker',cols:['Area','Key controls','Tested at interim','Share complete','Tester'],rows:[['Access','14','14','','Dana'],['Change','9','6','','Tomas'],['Operations','5','5','','Tomas'],['Application controls','8','4','','Dana'],['Third party','3','3','','You']],stat:'Status at 30.09.2026'},
 r3:{kind:'xl:sheet',file:'M2_U15_Programme',tab:'Roll-forward',cols:['Control','Interim result','Changed since interim?','Roll-forward approach'],rows:[['AC-01 New users approved','No exceptions','No',''],['AC-02 Leavers removed','Exception','No',''],['CM-01 Changes approved','No exceptions','Yes: new ticket tool in November',''],['OP-01 Backups monitored','No exceptions','No',''],['APP-03 Invoice matching','No exceptions','Yes: system release in October','']],stat:'Interim covered January to September. Year end is 31 December'},
 r4:{kind:'nw:grid',app:'Deficiency log',when:'After interim testing',heading:'Five deficiencies, looked at together',sel:false,cols:['No.','Area','Deficiency','Compensating control'],rows:[{v:['D-01','Access, ERP','2 leavers kept access; one logged on after leaving','None']},{v:['D-02','Access, ERP','2 emergency access logs not reviewed','None']},{v:['D-03','Access, ERP','Mitigating control MC-014 missed in 2 months','None']},{v:['D-04','Application','Invoice tolerance raised for a week without approval','Monthly review of large invoices']},{v:['D-05','Third party','No review of access to the payroll portal','Payroll register reviewed monthly']}]},
 r5:{kind:'nw:grid',app:'Evaluation',when:'D-01, D-02 and D-03 together',heading:'Three questions for a group of deficiencies',sel:false,cols:['Question','Answer for the three access deficiencies'],rows:[{v:['Do they share a cause or an area?','Yes: all three are access to the ERP system']},{v:['Could they together let an error or fraud reach the accounts?','Possibly: unremoved, unreviewed and unmitigated access in the system that holds the ledger']},{v:['Does another control reduce the risk?','None identified so far']},{v:['Your proposal','Evaluate the three as one, and as more serious than any one alone'],cls:'bad'},{v:['Who decides the level','Management, and then the external auditor: not the tester']}]},
 r6:{kind:'nw:grid',app:'External auditor',when:'Weekly meeting, standing agenda',heading:'Working with the external auditor',sel:false,cols:['Item','What you bring','Why'],rows:[{v:['Requests outstanding','The tracker, with dates','Nothing waits unseen']},{v:['Results since last week','Completed tests, with exceptions','The auditor hears about exceptions from you first']},{v:['Tests the auditor will reuse','Workpapers that meet the evidence standard','Reuse saves the company time and fees']},{v:['Deficiencies','The log, with your proposed evaluation','Differences of view are settled early, not in February']}]},
 r7:{kind:'web:notes',app:'Audit committee paper',when:'October meeting',heading:'SOX programme status',areas:[{id:'h1',label:'Progress',h:44},{id:'h2',label:'Deficiencies',h:60},{id:'h3',label:'What happens next',h:50}]}
},
pops:{},
steps:[
{title:'The year as its owner sees it',do:'Read the SOX calendar. For each phase note when it happens and what it must produce.',acts:[
 {go:'r1',say:'Unit fifteen. In module one you learned the twelve phases as a tester. Two thirds of the controls adverts read for this course want someone who can coordinate the programme. From that seat, the year is six blocks, each with an output and a date.'},
 {hl:['r0','r1'],say:'Scope and plan in the first quarter. Walkthroughs in the second.'},
 {hl:['r2','r3'],say:'Interim testing by the end of September, so there is time to fix and retest what fails.'},
 {hl:['r4','r5'],say:'Then the roll forward to the year end, and the conclusion. Work that slips out of its block lands in February, when there is no time left.'}]},
{title:'Track the test plan',do:'Open the Tracker tab. Work out the share of key controls tested at interim in each area.',acts:[
 {go:'r2',say:'It is the thirtieth of September. Where are we?'},
 {type:{f:'D2',s:'=C2/B2'},say:'Tested, divided by key controls.'},
 {fill:{D2:'100%',D3:'67%',D4:'100%',D5:'50%',D6:'100%'},hl:['D3','D5'],say:'Access, operations and third party are complete. Change is at two thirds, and application controls at half.'},
 {hl:['E3','E5'],say:'Two different testers, so it is not one person falling behind. Ask each what is blocking them, today. In unit seven the answer was an overdue request.'}]},
{title:'Plan the roll-forward',do:'Open the Roll-forward tab. For each control decide the approach for October to December from the interim result and whether anything changed.',acts:[
 {go:'r3',say:'Interim testing covered nine months. The year has twelve. The roll forward covers the gap.'},
 {type:{f:'D2',s:'=IF(OR(B2="Exception",LEFT(C2,3)="Yes"),"Retest with a sample","Enquire and confirm")'},say:'If the control had an exception, or something changed, test it again with a sample. If not, a lighter update is enough.'},
 {fill:{D2:'Enquire and confirm',D3:'Retest with a sample',D4:'Retest with a sample',D5:'Enquire and confirm',D6:'Retest with a sample'},hl:['D3'],say:'The leaver control had an exception. Retest it after the fix.'},
 {hl:['D4','D6'],say:'Change approval moved to a new ticket tool in November, and a system release in October touched invoice matching. Both changed, so both are retested. A control that passed in September tells you nothing about a process that was replaced in November.'}]},
{title:'Look at deficiencies together',do:'Read the deficiency log. Note the area of each and whether a compensating control exists.',acts:[
 {go:'r4',say:'The deficiency log. A tester sees one finding at a time. The person running the programme looks at them together.'},
 {hl:['r3','r4'],say:'Two have a compensating control: another control that would catch the error.'},
 {hl:['r0','r1','r2'],say:'Three have none. And look at the area. All three are access to the same system. Leavers not removed, emergency logs not reviewed, a mitigating control missed. Each is small. Together they say something about how access is managed.'}]},
{title:'Evaluate a group',do:'Read the three evaluation questions for the access deficiencies. Note your proposal and who decides the level.',acts:[
 {go:'r5',say:'Three questions for a group of deficiencies.'},
 {hl:['r0','r1'],say:'Do they share a cause or an area? Yes. Could they together let an error or fraud reach the accounts? Possibly, because this system holds the ledger.'},
 {hl:['r2'],say:'Does another control reduce the risk? None found so far.'},
 {hl:['r3'],say:'So your proposal is to evaluate the three as one, and as more serious than any one alone.'},
 {hl:['r4'],say:'A proposal. The level is decided by management, and then by the external auditor. Your job is to make sure the three are seen together, with the evidence, in good time.'}]},
{title:'Work with the external auditor',do:'Read the standing agenda for the weekly meeting with the external auditor. Note what you bring to each item and why.',acts:[
 {go:'r6',say:'Much of this job is working with the external auditor. Meet every week, with a fixed agenda.'},
 {hl:['r0','r1'],say:'Outstanding requests, with dates. And results since last week. The auditor should hear about an exception from you, before finding it.'},
 {hl:['r2'],say:'Tests the auditor will reuse. If your workpapers meet the evidence standard, the auditor can rely on them, and does less work of their own. That is where your standard of evidence saves the company money.'},
 {hl:['r3'],say:'And deficiencies, with your proposed evaluation. Disagreements settled in October are a discussion. In February they are a crisis.'}]},
{title:'Report to the audit committee',do:'Write the status for the audit committee: progress, deficiencies, and what happens next.',acts:[
 {go:'r7',type:{f:'h1',s:'32 of 39 key controls tested at interim. Change and application controls will complete in October.'},say:'Write the status for the audit committee. Progress, with numbers.'},
 {type:{f:'h2',s:'5 deficiencies. Three concern access to the ERP system and are being evaluated together; no compensating control has been identified.'},say:'Deficiencies. Say plainly that three are being looked at together. A committee must never be surprised later.'},
 {type:{f:'h3',s:'Fixes by 30 November; retest and roll-forward in December and January; conclusion in February.'},say:'And what happens next, with dates. That is the end of unit fifteen.'}]}
]};
window.WD.days[40]=day;})();
