/* Module 2, Unit 16: Audit, SOX and ITGC from the Security Seat. */
(function(){window.WD=window.WD||{days:{}};
var day={n:50,title:'Audit, SOX and ITGC from the Security Seat',
screens:{
 m16pbc:{kind:'nw:grid',app:'External audit',heading:'Request list for S4P, access controls',sel:false,cols:['No.','Request','Due','Owner'],rows:[{v:['1','List of all users with their roles, as of 30.09.2026','10.12.2026','Security']},{v:['2','All users created 01.01 to 30.09.2026, with approvals for a sample','10.12.2026','Security']},{v:['3','All leavers in the period, with the date access was removed','10.12.2026','Security and HR']},{v:['4','Users with full or privileged access; firefighter log reviews','12.12.2026','Security']},{v:['5','Password and logon settings','12.12.2026','Security and basis']},{v:['6','Evidence of the periodic user access review','15.12.2026','Security']}]},
 m16ev:{kind:'nw:grid',app:'Evidence quality',heading:'Two versions of the same evidence for request 2',sel:false,cols:['Shown on the evidence','Version A','Version B'],rows:[{v:['System and client','Not visible','S4P, client 100']},{v:['Date and time of extraction','Not visible','05.12.2026 09:14, with the user who ran it']},{v:['Selection used','Not visible','Created on 01.01.2026 to 30.09.2026']},{v:['Number of records','Cropped','212']},{v:['Auditor decision','Rejected','Accepted'],cls:'bad'}]},
 m16new:{kind:'nw:grid',app:'Test: new users',heading:'Sample of 25 from 212 new users',sel:false,cols:['Result','Count','Detail'],rows:[{v:['Approved request dated before the user was created','24','']},{v:['User created before approval','1','GHALL created 11.06.2026; request approved 14.06.2026'],cls:'bad'}]},
 m16lev:{kind:'nw:grid',app:'Test: leavers',heading:'40 leavers in the period',sel:false,cols:['Result','Count','Detail'],rows:[{v:['Locked on or before the last working day','38','']},{v:['Locked late, no logon after leaving','1','5 days late; last logon before the leaving date']},{v:['Locked late, with a logon after leaving','1','BCLARKE: 21 days late; logged on 2 days after leaving'],cls:'bad'}]},
 m16prv:{kind:'nw:grid',app:'Test: privileged access',heading:'Full access and firefighter use in S4P',sel:false,cols:['Check','Result','Assessment'],rows:[{v:['Dialog users with SAP_ALL','0','Pass']},{v:['System users with SAP_ALL','3, all documented and approved','Pass']},{v:['Firefighter sessions in the period','46','']},{v:['Log reviewed within 5 working days','44','']},{v:['Log never reviewed','2','Exception'],cls:'bad'}]},
 m16fnd:{kind:'nw:grid',app:'Findings tracker',heading:'Three exceptions and what happens next',sel:false,cols:['Exception','Cause','Fix','Retest'],rows:[{v:['User created before approval','Created by hand during a system outage','All creation through the request tool; emergency procedure documented','Sample of new users next quarter']},{v:['Leaver logged on after leaving','Lock did not arrive from the identity tool','Daily check of HR leavers against active users','Leavers next quarter']},{v:['Two firefighter logs not reviewed','Controller on leave, no deputy','Deputy controller for every firefighter ID','Sessions next quarter']}]},
 m16note:{kind:'web:notes',app:'Reply to the auditor',heading:'Exception: BCLARKE logged on after leaving',when:'Fact, analysis, fix',areas:[{id:'a1',label:'Fact',h:44},{id:'a2',label:'What the user did',h:60},{id:'a3',label:'Fix and date',h:50}]}
},
pops:{},
steps:[
{title:'Read the request list',do:'Open the request list from the external auditor. For each request note what is asked, the due date and the owner.',acts:[
 {go:'m16pbc',say:'Unit sixteen. Every public company is audited each year, and the access controls in SAP are tested. In module one you ran those controls. Now you answer for them. It starts with a request list.'},
 {hl:['r0','r1','r2'],say:'All users with their roles. New users, with approvals. Leavers, with the date access was removed.'},
 {hl:['r3','r4'],say:'Privileged access and firefighter log reviews. Password settings.'},
 {hl:['r5'],say:'And evidence of the access review. Six requests, each with a due date. Nothing here is new to you. What is new is the standard of proof.'}]},
{title:'What good evidence looks like',do:'Compare the two versions of the evidence for request 2. Note the four things version B shows that version A does not.',acts:[
 {go:'m16ev',say:'Here is the same list of new users, sent twice.'},
 {hl:['r0','r1'],say:'Version B shows the system and client, and the date, time and user who extracted it.'},
 {hl:['r2','r3'],say:'It shows the selection that was used, and the number of records. Two hundred twelve.'},
 {hl:['r4'],say:'Version A was rejected. The auditor cannot tell which system it came from, or whether the list is complete. Evidence must prove itself. Learn these four items, and you will rarely be asked twice.'}]},
{title:'The new user test',do:'Read the result of the new user sample. Note the exception and its dates.',acts:[
 {go:'m16new',say:'The auditor picks a sample of twenty five from the two hundred twelve, and asks for the approval of each.'},
 {hl:['r0'],say:'Twenty four have an approved request dated before the user was created.'},
 {hl:['r1'],say:'One user was created three days before the approval. That is an exception, even though the approval exists. The control says approve first.'}]},
{title:'The leaver test',do:'Read the leaver results. For the two late locks, compare what happened after the leaving date.',acts:[
 {go:'m16lev',say:'Leavers are tested in full, all forty.'},
 {hl:['r0'],say:'Thirty eight were locked on time.'},
 {hl:['r1'],say:'One was locked five days late, but the last logon was before the leaving date. Late, with no use. You found that yourself, by checking the last logon before the auditor asked.'},
 {hl:['r2'],say:'One was locked twenty one days late, and logged on two days after leaving. This is the one that matters. You met this user in unit nine.'}]},
{title:'The privileged access test',do:'Read the privileged access results. Note the full-access users and the firefighter log reviews.',acts:[
 {go:'m16prv',say:'Privileged access.'},
 {hl:['r0','r1'],say:'No dialog user holds full access. Three system users do, each documented and approved. A pass.'},
 {hl:['r2','r3'],say:'Forty six firefighter sessions. Forty four logs were reviewed within five working days.'},
 {hl:['r4'],say:'Two were never reviewed. The access was approved and logged, and nobody read the log. An unreviewed log is an exception.'}]},
{title:'From exception to fix',do:'Read the findings tracker. For each exception note the cause, the fix and when it will be retested.',acts:[
 {go:'m16fnd',say:'Three exceptions. An auditor wants three things for each: the cause, the fix, and a retest.'},
 {hl:['r0'],say:'The early user was created by hand during an outage. The fix is an emergency procedure, so the next outage is handled inside the rules.'},
 {hl:['r1'],say:'The leaver lock did not arrive from the identity tool. The fix is a daily check that does not depend on that tool.'},
 {hl:['r2'],say:'The reviews were missed because one controller was on leave. The fix is a deputy. Notice that each fix changes the process. None of them says: we will be more careful.'}]},
{title:'Reply to the auditor',do:'Write the reply for the BCLARKE exception: the fact, your analysis of what the user did after leaving, and the fix with a date.',acts:[
 {go:'m16note',type:{f:'a1',s:'BCLARKE left on 14.11.2026, logged on 16.11.2026 and was locked on 05.12.2026.'},say:'Write the reply for the most serious one. Start by agreeing the fact. Never argue with a fact.'},
 {type:{f:'a2',s:'Security audit log for 16.11.2026: one session of 6 minutes, display of own payslip only. No postings, no changes, no downloads. Extract attached.'},say:'Then add what the auditor does not have. What did the user actually do? You checked the audit log. This analysis can change how serious the finding is rated.'},
 {type:{f:'a3',s:'Daily leaver check in place from 08.12.2026. First week of results attached.'},say:'And the fix, with a date and first evidence that it runs. That is the end of unit sixteen, and of part D.'}]}
]};
window.WD.days[50]=day;})();
