/* Module 2, Unit 3: Application and Automated Controls. */
(function(){window.WD=window.WD||{days:{}};
var day={n:28,title:'Application and Automated Controls',
screens:{
 a1:{kind:'nw:grid',app:'Control types',when:'Thornfield examples',heading:'Five kinds of control that live inside the system',sel:false,cols:['Kind','What it does','Thornfield example'],rows:[{v:['Configuration control','A setting makes the system refuse or block','An invoice is blocked unless order, receipt and invoice agree']},{v:['Input check','The system rejects incomplete or repeated entries','The same invoice number cannot be entered twice for a supplier']},{v:['Automated calculation','The system works out a number','Monthly depreciation']},{v:['Interface control','Data moving between systems is complete','Web shop orders arrive in the ERP system']},{v:['Key report','A person relies on a system report to do a manual control','Receivables ageing report used for the bad debt review']}]},
 a2:{kind:'nw:grid',app:'Method',when:'Why one test can be enough',heading:'Manual control against automated control',sel:false,cols:['Question','Manual control','Automated control'],rows:[{v:['Does it behave the same way every time?','No, people vary','Yes, until someone changes the setting']},{v:['How much do you test?','A sample, for example 25','Once: confirm the setting and prove it works']},{v:['What must also be true?','Nothing extra','Change controls over the system work, and the setting did not change in the period']}]},
 a3:{kind:'nw:grid',app:'Evidence',when:'ERP system, production, extracted 05.12.2026 10:02',heading:'Invoice matching settings, company code 1000',sel:false,cols:['Setting','Value','Meaning'],rows:[{v:['Price difference allowed, upper','5 percent','An invoice priced more than 5 percent above the order is blocked']},{v:['Quantity above goods received','0','Any quantity not received is blocked']},{v:['Block is active','Yes','Blocked invoices cannot be paid until released']}]},
 a4:{kind:'xl:sheet',file:'M2_U03_Automated',tab:'Test of one',cols:['Test','What was entered','Expected','Actual','Pass?'],rows:[['1','Invoice equal to order and receipt','Free for payment','Free for payment',''],['2','Invoice price 3 percent above order','Free for payment','Free for payment',''],['3','Invoice price 8 percent above order','Blocked','Blocked',''],['4','Invoice quantity 10, received 8','Blocked','Blocked','']],stat:'Run in the quality system, which has the same settings as production'},
 a5:{kind:'xl:sheet',file:'M2_U03_Automated',tab:'Setting changes',cols:['Changed on','Setting','Old','New','Changed by','Change record'],rows:[['2026-02-11','Price difference upper','5','5','(year start, baseline)','n/a'],['2026-06-08','Price difference upper','5','10','K.Mills','None'],['2026-06-15','Price difference upper','10','5','K.Mills','None']],stat:'Change history of the matching settings, 01.01 to 05.12.2026'},
 a6:{kind:'xl:sheet',file:'M2_U03_Automated',tab:'Interface',cols:['Date','Orders sent by web shop','Orders received in ERP','Difference'],rows:[['2026-11-24','412','412',''],['2026-11-25','398','398',''],['2026-11-26','455','452',''],['2026-11-27','430','430',''],['2026-11-28','441','441','']],stat:'Daily counts from both systems'},
 a7:{kind:'xl:sheet',file:'M2_U03_Automated',tab:'Key report',cols:['Check','Report','Ledger','Difference'],rows:[['Total receivables (million)','22.4','22.5',''],['Company codes included','1000, 2000','1000, 2000, 3000',''],['One invoice re-aged by hand: days overdue','97','97','']],stat:'Receivables ageing report as at 30.11.2026'},
 a8:{kind:'web:notes',app:'Workpaper',when:'Conclusions',heading:'Automated controls: conclusions',areas:[{id:'c1',label:'Invoice matching',h:60},{id:'c2',label:'Interface',h:44},{id:'c3',label:'Ageing report',h:44}]}
},
pops:{},
steps:[
{title:'Five kinds of automated control',do:'Read the five kinds of control that live inside the system, with the Thornfield example of each.',acts:[
 {go:'a1',say:'Unit three. Module one was about general controls: access, change and operations. This unit is about controls inside the application itself. Adverts call them application controls or automated controls, and about half ask for them.'},
 {hl:['r0','r1'],say:'A configuration control: a setting makes the system block something. An input check: the system rejects a repeated or incomplete entry.'},
 {hl:['r2','r3'],say:'An automated calculation, such as depreciation. An interface control, making sure data that leaves one system arrives in the next.'},
 {hl:['r4'],say:'And a key report. A person does the control, but relies on a system report to do it. If the report is wrong, the control is worthless.'}]},
{title:'Why one test can be enough',do:'Read the comparison of manual and automated controls. Note the two conditions that must hold for a single test to be enough.',acts:[
 {go:'a2',say:'Testing these is different, and often quicker.'},
 {hl:['r0'],say:'A person varies from day to day. A setting behaves the same way every time.'},
 {hl:['r1'],say:'So where a manual control needs a sample of twenty five, an automated control can be tested once.'},
 {hl:['r2'],say:'But only if two things are true. The change controls over the system work, and the setting did not change during the period. That is why general controls are tested first. They are what you lean on here.'}]},
{title:'Confirm the setting',do:'Read the evidence of the invoice matching settings. Note what shows that it came from production and when.',acts:[
 {go:'a3',say:'Step one: confirm the setting, in production.'},
 {hl:['r0','r1'],say:'An invoice more than five percent above the order price is blocked. Any quantity not received is blocked.'},
 {hl:['r2'],say:'And the block is active. Look at the top of the evidence: the system, that it is production, the date and the time. You learned in module one what makes evidence stand up. The same four things apply.'}]},
{title:'Prove it works',do:'Open the Test of one tab. Compare expected and actual for each test and mark the result. Note why tests 2 and 3 are both needed.',acts:[
 {go:'a4',say:'Step two: prove the setting does what it says. Four entries, in the quality system.'},
 {type:{f:'E2',s:'=IF(C2=D2,"Pass","Fail")'},say:'Compare what was expected with what happened.'},
 {fill:{E2:'Pass',E3:'Pass',E4:'Pass',E5:'Pass'},hl:['E2','E3','E4','E5'],say:'All four pass.'},
 {hl:['B3','B4'],say:'Notice tests two and three. One is just inside the limit, and goes through. One is just outside, and is blocked. Testing both sides of the limit is what proves the limit is five. A test that only shows a blocked invoice proves much less.'}]},
{title:'Check the setting did not change',do:'Open the Setting changes tab. Read the change history for the period. Find the change with no change record and work out how long it lasted.',acts:[
 {go:'a5',say:'Step three, the one people skip. Did the setting stay the same all year?'},
 {hl:['A2'],say:'At the start of the year it was five.'},
 {hl:['A3','D3','F3'],say:'In June it was raised to ten, with no change record.'},
 {hl:['A4','D4'],say:'And a week later, set back to five. Today\'s setting is correct, and your test of one passed. But for seven days the control was weaker, and nobody approved it.'},
 {hl:['E3'],say:'So the single test is not enough for this year. You report the unapproved change, and you look at invoices posted in that week with a price difference between five and ten percent.'}]},
{title:'Test an interface and a key report',do:'Open the Interface tab and compare the daily counts. Then open the Key report tab and compare the report with the ledger.',acts:[
 {go:'a6',say:'An interface control. Orders sent by the web shop against orders received.'},
 {type:{f:'D2',s:'=B2-C2'},say:'Subtract.'},
 {fill:{D2:'0',D3:'0',D4:'3',D5:'0',D6:'0'},hl:['D4'],say:'Four days agree. On one day, three orders did not arrive. Ask what happened to those three. This is the gap you reported in unit one.'},
 {go:'a7',type:{f:'D2',s:'=C2-B2'},say:'Now a key report. First completeness: does the report total agree with the ledger?'},
 {fill:{D2:'0.1'},hl:['D2','B3','C3'],say:'It is short by a hundred thousand. The reason is on the next line. The report was run for two company codes, and the ledger has three. The report logic is fine. The selection was wrong.'},
 {hl:['B4','C4'],say:'Then accuracy. Take one invoice and work out its days overdue by hand. Ninety seven, the same as the report.'}]},
{title:'Write the conclusions',do:'Write the conclusion for each of the three controls tested.',acts:[
 {go:'a8',type:{f:'c1',s:'Setting correct today and test of one passed. Not effective 08 to 15 June: tolerance raised to 10 percent with no change record. Extended testing of that week required.'},say:'Write the conclusions. Invoice matching: say what passed, and what did not, with dates.'},
 {type:{f:'c2',s:'4 of 5 days agree. 26 November: 3 orders not received. Follow-up open.'},say:'The interface.'},
 {type:{f:'c3',s:'Accurate for the item re-performed. Incomplete: company code 3000 was left out of the run.'},say:'And the report. Three controls, three different kinds of test. That is the end of unit three.'}]}
]};
window.WD.days[28]=day;})();
