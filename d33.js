/* Module 2, Unit 8: Data Analytics Beyond Excel. */
(function(){window.WD=window.WD||{days:{}};
var Q=['Line','Query'];
var day={n:33,title:'Data Analytics Beyond Excel',
screens:{
 q1:{kind:'nw:grid',app:'Tools',when:'When Excel is not enough',heading:'Excel against a query tool',sel:false,cols:['Question','Excel','A query tool (SQL)'],rows:[{v:['How many rows?','About one million at most','Millions, easily']},{v:['Can someone repeat my test exactly?','Only by redoing my clicks','Yes: the query is the record']},{v:['Can I match two large files?','Slow, and it can fail silently','Built for it']},{v:['Sample or everything?','Often a sample','Everything']}]},
 q2:{kind:'nw:grid',app:'Data loaded',when:'Thornfield, year 2026',heading:'Three files loaded, and agreed before any test',sel:false,cols:['Table','What it holds','Rows loaded','Rows in the extraction log','Agreed?'],rows:[{v:['hr_leavers','One row for each person who left','1,240','1,240','Yes']},{v:['erp_users','One row for each user account','18,600','18,600','Yes']},{v:['journal_lines','One row for each accounting entry line','2,400,000','2,400,000','Yes']}]},
 q3:{kind:'nw:grid',app:'Query 1',when:'Is the journal file complete?',heading:'Count the rows and add up the amounts',sel:false,cols:Q,rows:[{v:['1','SELECT COUNT(*), SUM(amount)']},{v:['2','FROM journal_lines;']},{v:['Result','2,400,000 rows; total 0.00']}]},
 q4:{kind:'nw:grid',app:'Query 2',when:'Leavers who kept access',heading:'Match every leaver to their user account',sel:false,cols:Q,rows:[{v:['1','SELECT l.emp_id, l.leave_date, u.user_id, u.lock_date']},{v:['2','FROM hr_leavers l']},{v:['3','JOIN erp_users u ON u.emp_id = l.emp_id']},{v:['4','WHERE u.lock_date IS NULL']},{v:['5','   OR u.lock_date > l.leave_date + 2;']}]},
 q5:{kind:'nw:grid',app:'Query 2: result',when:'7 rows returned from 1,240 leavers',heading:'Every leaver whose account was locked late or not at all',sel:false,cols:['emp_id','leave_date','user_id','lock_date'],rows:[{v:['E2207','2026-03-13','U2207','2026-04-02']},{v:['E3310','2026-05-29','U3310','(empty)'],cls:'bad'},{v:['E4118','2026-08-14','U4118','2026-08-21']},{v:['E5502','2026-10-30','U5502','(empty)'],cls:'bad'},{v:['...','3 more rows','','']}]},
 q6:{kind:'nw:grid',app:'Query 3',when:'Journals with no second approver',heading:'Group, count and keep only what breaks the rule',sel:false,cols:Q,rows:[{v:['1','SELECT posted_by, COUNT(*) AS journals, SUM(amount) AS total']},{v:['2','FROM journal_headers']},{v:['3','WHERE approved_by IS NULL OR approved_by = posted_by']},{v:['4','GROUP BY posted_by']},{v:['5','HAVING COUNT(*) > 5;']},{v:['Result','2 people: R.Lal, 14 journals; T.Okoro, 9 journals']}]},
 q7:{kind:'nw:grid',app:'Dashboard',when:'Leaver exceptions by month',heading:'The same result as a picture for management',sel:false,cols:['Month','Leavers','Locked late','Never locked'],rows:[{v:['March','96','1','0']},{v:['May','110','0','1']},{v:['August','104','2','0']},{v:['October','121','2','1']},{v:['All other months','809','0','0']}]},
 q8:{kind:'web:notes',app:'Workpaper',when:'What to keep',heading:'Evidence for a test done by query',areas:[{id:'e1',label:'What I keep',h:80},{id:'e2',label:'Conclusion for the leaver control',h:50}]}
},
pops:{},
steps:[
{title:'When Excel is not enough',do:'Read the comparison of Excel and a query tool. Note the four differences.',acts:[
 {go:'q1',say:'Unit eight. Everything in module one was done in Excel, and Excel will stay your daily tool. But more than half the controls adverts ask for something more: usually the query language called S Q L, and a dashboard tool. This unit teaches you to read a query, not to become a programmer.'},
 {hl:['r0'],say:'Excel holds about a million rows. A year of accounting entries at a large company is many times that.'},
 {hl:['r1','r2'],say:'A query is its own record. Anyone can run it again and get the same answer. And matching two large files is what the language was built for.'},
 {hl:['r3'],say:'The biggest change: you stop sampling. You test everything.'}]},
{title:'Agree the data first',do:'Read the three tables loaded. Compare the rows loaded with the extraction log for each.',acts:[
 {go:'q2',say:'The first rule does not change. Before any test, prove the data is complete.'},
 {hl:['r0','r1'],say:'Leavers and user accounts. Rows loaded agree with the extraction log.'},
 {hl:['r2'],say:'And two point four million accounting lines. Agreed. A powerful tool on incomplete data only gives you a wrong answer faster.'}]},
{title:'Read your first query',do:'Read query 1 line by line. Note what SELECT and FROM do, and what the two results prove.',acts:[
 {go:'q3',say:'Your first query. Read it as a sentence.'},
 {hl:['r0'],say:'Select says what you want back. Here, a count of the rows, and the sum of the amounts.'},
 {hl:['r1'],say:'From says which table.'},
 {hl:['r2'],say:'Two answers. The count agrees with the log. And the amounts add up to zero, because in accounting every entry has two equal sides. If the total were not zero, lines would be missing. Two completeness checks in two lines.'}]},
{title:'Match leavers to accounts',do:'Read query 2 line by line. Note what JOIN does and what the two conditions after WHERE mean.',acts:[
 {go:'q4',say:'Now the leaver test from module one, on every leaver in the year.'},
 {hl:['r0','r1'],say:'Select four columns, from the leaver table. The letter after the table name is just a short name for it.'},
 {hl:['r2'],say:'Join matches each leaver to their user account, where the employee number is the same in both. This is the lookup you did in Excel.'},
 {hl:['r3','r4'],say:'Where keeps only the rows that break the rule. The lock date is empty, or it is more than two days after the leave date.'},
 {hl:['r4'],say:'One caution. This counts calendar days, and the control says business days. So treat the result as a list to check, not as the final list of exceptions.'}]},
{title:'Read the result',do:'Read the result of query 2. Note how many rows came back from how many leavers, and which were never locked.',acts:[
 {go:'q5',say:'The result. Seven rows, from one thousand two hundred forty leavers.'},
 {hl:['r1','r3'],say:'Two accounts were never locked.'},
 {hl:['r0','r2'],say:'The others were locked late. Check each against business days before you call it an exception.'},
 {hl:['r4'],say:'With a sample of twenty five you might have found none of these. With the whole population you found all seven. That is the argument for these tools.'}]},
{title:'Group and count',do:'Read query 3 line by line. Note what GROUP BY and HAVING do, and read the result.',acts:[
 {go:'q6',say:'One more pattern, which answers questions like: who does this most?'},
 {hl:['r2'],say:'Where keeps the journals with no approver, or approved by the person who posted them.'},
 {hl:['r3'],say:'Group by puts them in one pile for each person.'},
 {hl:['r0','r4'],say:'Select counts each pile and adds it up, and having keeps only the piles with more than five.'},
 {hl:['r5'],say:'Two people account for twenty three journals. In unit two you found two such journals in a file of five. Here you see the pattern across the year, and who to talk to.'}]},
{title:'Show it, and keep the evidence',do:'Read the dashboard table of leaver exceptions by month. Then write what you keep as evidence and the conclusion.',acts:[
 {go:'q7',say:'A dashboard tool turns the result into a picture for management. Here it is as a table.'},
 {hl:['r3'],say:'October stands out, with three. Managers ask what happened in October, which is the right question.'},
 {go:'q8',type:{f:'e1',s:'The query text. The source files with their row counts. The date and time it was run. The full result. The tool and its version.'},say:'Last, the evidence. With a query you keep five things.'},
 {type:{f:'e2',s:'1,240 leavers tested, the whole population. 7 to check against business days; 2 never locked. Control not effective.'},say:'And the conclusion, which now says the whole population. That is the end of unit eight.'}]}
]};
window.WD.days[33]=day;})();
