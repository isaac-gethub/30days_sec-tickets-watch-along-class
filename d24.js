(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:24,title:'Campaign Closeout: Suspensions and Bulk Discipline',
screens:{
 d24ext:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',sys:'GQP',heading:'Unreviewed requests, practice campaign',sel:false,cols:['Measure','Value'],rows:[{v:['Report count','14']},{v:['Exported file count (second person)','14']},{v:['Match','Yes, both recorded']}]},
 d24ex:{kind:'nw:grid',app:'Exemption list',heading:'Two exempt users, documented',sel:false,cols:['User','Reason','Re-review date'],rows:[{v:['TRN_CLOSE1','Month-end close team','15.01.2027']},{v:['TRN_CLOSE2','Month-end close team','15.01.2027']}]},
 d24mail:{kind:'web:notes',app:'Pre-action email',heading:'Sent before anything happens',when:'To the managers',areas:[{id:'e1',label:'What happens at 3 p.m., why, how to fix, who to call',h:100}]},
 d24req:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',sys:'GQP',heading:'Lock requests generated and executed',sel:false,cols:['User','Request','Status'],rows:[{v:['TRN_A4','Lock','Executed']},{v:['TRN_A5','Lock','Executed']},{v:['TRN_A6','Lock','Executed']},{v:['TRN_A7','Lock','Executed']},{v:['TRN_A8','Lock','Executed']}]},
 d24su:{kind:'gui:alv',title:'User sample',sys:'S4Q',heading:'SU01: sample of five',cols:['User','Locked','Roles','Deleted'],rows:[{v:['TRN_A4','Yes, 15:02','Intact','No']},{v:['TRN_A5','Yes, 15:02','Intact','No']},{v:['TRN_A6','Yes, 15:03','Intact','No']},{v:['TRN_A7','Yes, 15:03','Intact','No']},{v:['TRN_A8','Yes, 15:03','Intact','No']}]},
 d24stat:{kind:'web:notes',app:'Status up',heading:'One paragraph, and the archive',when:'Dated manifest',areas:[{id:'s1',label:'Status paragraph',h:70},{id:'s2',label:'Archive manifest',h:44}]},
 d24dq:{kind:'nw:grid',app:'Service Desk',heading:'Suspensions that were really data problems',sel:false,cols:['User','Cause','Ticket','Owner'],rows:[{v:['TRN_A6','Wrong manager','HR-3310','HR operations']},{v:['TRN_A8','No manager','HR-3311','HR operations']}]}
},
pops:{},
steps:[
{title:'Extract and double count',do:'Export the unreviewed requests report to a file. A second person counts the file against the report. Record both counts.',acts:[{go:'d24ext',say:'Day twenty four. Closing a campaign, and suspending those who ignored it.'},
 {hl:['r0','r1'],say:'First, extract the unreviewed requests, and export them to a file.'},
 {hl:['r2'],say:'A second person counts the file against the report. Record both counts. Never suspend anybody from a list nobody double checked.'}]},
{title:'The exemption list',do:'The trainer defines two exempt users. Verify the exemption list is documented with re-review dates. No undocumented exemptions, ever.',acts:[{go:'d24ex',say:'Some people cannot be suspended today, like the month end close team.'},
 {hl:['r0','r1'],say:'Each exemption has a reason and a re review date. No undocumented exemptions, ever.'}]},
{title:'Communicate first',do:'Draft the pre-action email: what happens at 3 p.m., why, how to fix it, who to call. Send it to the trainer in the role of the managers.',acts:[{go:'d24mail',type:{f:'e1',s:'At 3 p.m. today, users whose access has not been reviewed will be locked. Roles are kept. Complete your review using the link below and access returns the same day. Call the service desk on ext 4100.'},say:'Tell people before, never after: what happens at three, why, how to fix it, and who to call.'}]},
{title:'Suspend',do:'Generate the lock requests for the remaining unreviewed training users, execute, then verify a sample of five in SU01: locked, roles intact, not deleted. Record the timestamp evidence.',acts:[{go:'d24req',say:'At three o clock, generate and execute the lock requests.'},
 {hl:['r0','r1','r2','r3','r4'],say:'Lock requests for the remaining unreviewed users.'}].concat(TX('SU01','d24su','Now verify a sample of five.'),[
 {hl:['r0','r1','r2','r3','r4'],say:'Locked, roles intact, not deleted. Record the timestamps as evidence.'}])},
{title:'Report up',do:'One paragraph status: completion percent, exemption list, suspension count, unlock SLA (same day upon review). Archive the data pack with a dated manifest.',acts:[{go:'d24stat',type:{f:'s1',s:'Campaign 86 percent complete at close. 2 documented exemptions. 5 suspensions executed at 15:03. Unlock the same day once the review is done.'},say:'One paragraph: completion, exemptions, suspensions, and the unlock promise.'},
 {type:{f:'s2',s:'Manifest dated 04.12.2026: unreviewed report, export, exemption list, emails, SU01 evidence.'},say:'Archive the whole data pack with a dated manifest.'}]},
{title:'The data quality tail',do:'Identify which suspensions were really HR data problems, wrong or missing manager. Raise the data fix tickets with owners. Write the line: every security process eventually becomes a data quality process.',acts:[{go:'d24dq',say:'Some suspensions were not about people ignoring the campaign.'},
 {hl:['r0','r1'],say:'A wrong manager, and a missing manager. Raise the data fix tickets, with owners.'},
 {say:'Write the line from the journal: every security process eventually becomes a data quality process.'}]}
]};
window.WD.days[24]=day;if(window.SIM)window.SIM.add(day);})();
