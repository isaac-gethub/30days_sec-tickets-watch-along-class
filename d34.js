/* Module 2, Unit 9: Continuous Control Monitoring. */
(function(){window.WD=window.WD||{days:{}};
var day={n:34,title:'Continuous Control Monitoring',
screens:{
 m1:{kind:'nw:grid',app:'Two ways to know a control works',when:'Comparison',heading:'A yearly test against continuous monitoring',sel:false,cols:['Question','Yearly test','Continuous monitoring'],rows:[{v:['When is it checked?','Once or twice a year','Every day or every week']},{v:['How much is checked?','A sample','Every item']},{v:['When is a failure found?','Months later','Within days']},{v:['What does the tester do?','Runs the test','Checks that the monitor itself can be trusted']}]},
 m2:{kind:'nw:grid',app:'Candidates',when:'Thornfield controls',heading:'Which controls suit monitoring?',sel:false,cols:['Control','Data available in systems?','A clear rule?','Suitable'],rows:[{v:['Leavers lose access within 2 business days','Yes','Yes','Yes']},{v:['No invoice is paid twice','Yes','Yes','Yes']},{v:['Manual journals have a second approver','Yes','Yes','Yes']},{v:['Finance director reviews the monthly results','No','No: it needs judgement','No']},{v:['Stock is counted at year end','No','No','No']}]},
 m3:{kind:'nw:grid',app:'Monitor M-01',when:'Rule definition',heading:'Leaver monitor: what the rule says',sel:false,cols:['Part','Definition'],rows:[{v:['Data read','HR leaver file and the ERP user list, every night']},{v:['Rule','Alert if a leaver has an unlocked account 2 business days after the leave date']},{v:['Alert goes to','IT service desk manager']},{v:['Must be cleared within','1 business day, with a reason']},{v:['Rule owner','Internal control']},{v:['Last changed','14.01.2026, approved']}]},
 m4:{kind:'xl:sheet',file:'M2_U09_Monitoring',tab:'Rule test',cols:['Case','Planted record','Expected','Monitor did','Pass?'],rows:[['1','Leaver locked the same day','No alert','No alert',''],['2','Leaver locked after 5 business days','Alert','Alert',''],['3','Leaver never locked','Alert','Alert',''],['4','Contractor who left, not in the HR file','Alert','No alert',''],['5','Person who left and was rehired','No alert','No alert','']],stat:'Five test records planted in the quality system'},
 m5:{kind:'xl:sheet',file:'M2_U09_Monitoring',tab:'Run log',cols:['Week','Leaver records read','Alerts raised','Alerts cleared in time','Check'],rows:[['W40','24','1','1',''],['W41','31','0','0',''],['W42','27','2','1',''],['W43','0','0','0',''],['W44','29','1','1',''],['W45','33','0','0','']],stat:'Monitor M-01, weekly summary'},
 m6:{kind:'xl:sheet',file:'M2_U09_Monitoring',tab:'Tuning',cols:['Monitor','Month','Alerts','Real problems','Share that were real'],rows:[['M-02 duplicate invoices','September','240','12',''],['M-02 duplicate invoices','October','231','10',''],['M-02 after tuning','November','14','12','']],stat:'Tuning in November: recurring monthly charges excluded, with approval'},
 m7:{kind:'web:notes',app:'Workpaper',when:'Conclusions',heading:'Can the monitors be relied on?',areas:[{id:'k1',label:'Four things I check about any monitor',h:80},{id:'k2',label:'M-01 leaver monitor',h:60}]}
},
pops:{},
steps:[
{title:'Two ways to know a control works',do:'Read the comparison of a yearly test and continuous monitoring. Note what changes for the tester.',acts:[
 {go:'m1',say:'Unit nine. In module one a control was tested once or twice a year, on a sample. More than half the controls adverts in the jobs database now ask for continuous monitoring: a rule that checks every item, every day or week.'},
 {hl:['r0','r1'],say:'Checked every day, on every item, where a yearly test takes a sample.'},
 {hl:['r2'],say:'A failure is found within days. Under a yearly test, the leaver you found in October might have had access since March.'},
 {hl:['r3'],say:'And your job changes. You no longer run the test. You check that the monitor itself can be trusted.'}]},
{title:'Which controls suit monitoring',do:'Read the list of candidate controls. For each note whether the data is in systems, whether there is a clear rule, and whether it suits monitoring.',acts:[
 {go:'m2',say:'Not every control can be monitored. Two questions decide it.'},
 {hl:['r0','r1','r2'],say:'Is the data in systems, and is there a clear rule? For leavers, duplicate invoices and journal approvals, yes to both.'},
 {hl:['r3'],say:'A director reviewing the monthly results needs judgement. No rule can do that.'},
 {hl:['r4'],say:'And a stock count happens in a warehouse. These stay with yearly testing. Monitoring adds to testing. It does not replace it.'}]},
{title:'Read the rule',do:'Open the definition of monitor M-01. Note the data it reads, the rule, who receives alerts, the time limit, the owner and when it last changed.',acts:[
 {go:'m3',say:'Open a monitor. It is a control in its own right, and it has a definition.'},
 {hl:['r0','r1'],say:'It reads the leaver file and the user list every night, and alerts when a leaver still has an unlocked account after two business days. The same wording as the control.'},
 {hl:['r2','r3'],say:'The alert goes to a named manager, and must be cleared in one business day, with a reason.'},
 {hl:['r4','r5'],say:'The rule has an owner, and its last change was approved. A rule that anyone can change quietly is not a control.'}]},
{title:'Test the monitor',do:'Open the Rule test tab. Five records were planted. Compare what the monitor did with what was expected and mark each case.',acts:[
 {go:'m4',say:'How do you know the rule works? You plant records where you already know the answer.'},
 {type:{f:'E2',s:'=IF(C2=D2,"Pass","Fail")'},say:'Compare expected with actual.'},
 {fill:{E2:'Pass',E3:'Pass',E4:'Pass',E5:'Fail',E6:'Pass'},hl:['E2','E3','E4','E6'],say:'Four cases pass, including the rehire, which should not alert.'},
 {hl:['E5','B5'],say:'One fails. A contractor who left raised no alert, because contractors are not in the HR file the monitor reads. The monitor is blind to a whole group of people. You would never see this from the alert list, because the problem is an alert that does not exist.'}]},
{title:'Read the run log',do:'Open the Run log tab. For each week check that records were read and that alerts were cleared in time.',acts:[
 {go:'m5',say:'Now the run log, week by week.'},
 {type:{f:'E2',s:'=IF(B2=0,"Nothing read",IF(C2=D2,"OK","Alert not cleared"))'},say:'Two checks. Did it read anything, and were the alerts cleared in time?'},
 {fill:{E2:'OK',E3:'OK',E4:'Alert not cleared',E5:'Nothing read',E6:'OK',E7:'OK'},hl:['E4'],say:'In week forty two, one of two alerts was not cleared in time. An alert nobody acts on is the same as no alert.'},
 {hl:['E5','B5','C5'],say:'And week forty three. No alerts. It looks like the best week of all. But zero records were read. The data feed failed, and a monitor with no data reports no problems. Always look at records read before you look at alerts.'}]},
{title:'Too many alerts',do:'Open the Tuning tab. Work out what share of alerts were real problems before and after tuning.',acts:[
 {go:'m6',say:'The opposite problem. A second monitor, for duplicate invoices.'},
 {type:{f:'E2',s:'=D2/C2'},say:'What share of alerts were real?'},
 {fill:{E2:'5%',E3:'4%',E4:'86%'},hl:['E2','E3'],say:'In September and October, about one alert in twenty was real. People stop reading alerts like that, and the real ones are lost in the noise.'},
 {hl:['E4','C4','D4'],say:'In November the rule was tuned to leave out recurring monthly charges. Fourteen alerts, twelve real. The same twelve problems, now visible. Note that the tuning was approved. Tuning is a rule change.'}]},
{title:'Write the conclusions',do:'Write the four things you check about any monitor, then your conclusion on the leaver monitor.',acts:[
 {go:'m7',type:{f:'k1',s:'1. The rule matches the control and changes are approved.\n2. It catches planted cases.\n3. It read data on every run.\n4. Alerts are cleared in time, with reasons.'},say:'Four checks for any monitor. Write them down. They are your test programme from now on.'},
 {type:{f:'k2',s:'Not yet reliable. Contractors are not covered; no data was read in W43; one alert not cleared in W42. Yearly testing still needed for 2026.'},say:'And the conclusion for this one. Until those three points are fixed, the yearly test stays. That is the end of unit nine.'}]}
]};
window.WD.days[34]=day;})();
