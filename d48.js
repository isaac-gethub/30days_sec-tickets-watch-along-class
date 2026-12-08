/* Module 2, Unit 14: Data Privacy. */
(function(){window.WD=window.WD||{days:{}};
var day={n:48,title:'Data Privacy',
screens:{
 x_ralt:{kind:'shot',src:'C4-07_SRAL_typed',box:[56,50,232,40]},
 x_ralp:{kind:'shot',src:'C4-08x_SRAL_security_prompt',box:[575,617,132,50]},
 x_ral:{kind:'shot',src:'C4-08_SRAL_screen'},
 x_ralm:{kind:'shot',src:'C4-09_SRAL_monitor',box:[76,306,176,40]},
 m14data:{kind:'nw:grid',app:'Personal data map',heading:'Where personal data lives in the Halden SAP systems',sel:false,cols:['Whose data','Held in','Examples','Sensitivity'],rows:[{v:['Employees','HR master data and payroll','Address, bank details, pay, absence','High']},{v:['Applicants','Recruiting','CV, interview notes','High']},{v:['Customers and suppliers who are individuals','Business partner','Contact, bank details','Medium']},{v:['SAP users','User master','Name, e-mail, logon history','Low']}]},
 m14who:{kind:'nw:grid',app:'Display access review',sys:'S4P',heading:'Who can display employee bank details in production',sel:false,cols:['Route','Through','Users','Expected'],rows:[{v:['HR master data, bank details','Roles for HR administrators','6','Yes']},{v:['Payroll results','Role for payroll officers','3','Yes']},{v:['Direct table display, all tables','Role Z_FI_REPORTS','60','No'],cls:'bad'},{v:['Firefighter','FF_HR_01, logged','On request','Yes']}]},
 m14mask:{kind:'nw:grid',app:'UI masking',heading:'Field: bank account number',sel:false,cols:['Who looks','What they see'],rows:[{v:['Payroll officer','GB29 NWBK 6016 1331 9268 19']},{v:['HR administrator','**** **** **** **** **68 19']},{v:['Line manager','Field hidden']},{v:['Anyone through direct table display','GB29 NWBK 6016 1331 9268 19'],cls:'bad'}]},
 m14ral:{kind:'gui:alv',title:'Read Access Logging',heading:'Who displayed the pay of the chief executive, last 30 days',cols:['Date and time','User','Channel','Reason on record'],rows:[{v:['28.11.2026 10:12','PAYROLL01','HR master data','Monthly payroll']},{v:['28.11.2026 10:40','PAYROLL02','Payroll results','Monthly payroll']},{v:['02.12.2026 23:10','SUPPORT07','HR master data','None'],cls:'bad'}]},
 m14ilm:{kind:'nw:grid',app:'Retention rules',heading:'How long personal data is kept',sel:false,cols:['Data','Rule','Status'],rows:[{v:['Employees who left','Blocked 2 years after leaving; destroyed after 10','Running']},{v:['Unsuccessful applicants','Destroyed 6 months after the decision','1,240 records overdue'],cls:'bad'},{v:['Suppliers who are individuals','Blocked 1 year after the last transaction','Running']}]},
 m14qas:{kind:'nw:grid',app:'Non-production systems',heading:'S4Q: copy of production',sel:false,cols:['Check','Result'],rows:[{v:['Last copy from production','01.11.2026']},{v:['Personal data scrambled after the copy','No'],cls:'bad'},{v:['Users with wide display access in S4Q','310, including external testers'],cls:'bad'},{v:['Read access logging active in S4Q','No']}]},
 m14req:{kind:'nw:grid',app:'Privacy office',heading:'Request DSR-0418: a former employee asks for a copy of their data',sel:false,cols:['Item','Detail'],rows:[{v:['Received','24.11.2026']},{v:['Legal deadline','One month: 24.12.2026']},{v:['Your task','List every place the person appears in S4P and extract the data']},{v:['Complication','The record is blocked. Only users with the special authorization can read it.']}]},
 m14note:{kind:'web:notes',app:'Your notebook',heading:'Privacy findings and owners',when:'End of the unit',areas:[{id:'g1',label:'Access',h:60},{id:'g2',label:'Retention',h:44},{id:'g3',label:'Non-production',h:44}]}
},
pops:{},
steps:[
{title:'Map the personal data',do:'Read the personal data map. For each group of people note where the data is held and how sensitive it is.',acts:[
 {go:'m14data',say:'Unit fourteen. In module one, security meant stopping people from changing things. Privacy adds a second question: who can see things? Under privacy laws such as the European regulation, display access to personal data is a risk by itself.'},
 {hl:['r0','r1'],say:'Employees and applicants. Bank details, pay, absence, interview notes. The most sensitive data in the system.'},
 {hl:['r2'],say:'Customers and suppliers, when they are individuals and not companies.'},
 {hl:['r3'],say:'And your own SAP users. Names and logon history are personal data too.'}]},
{title:'Review who can display it',do:'Open the display access review for employee bank details. For each route note how many users have it and whether that is expected.',acts:[
 {go:'m14who',say:'Who can display employee bank details in production? There is more than one route.'},
 {hl:['r0','r1'],say:'Six HR administrators and three payroll officers. Expected. It is their job.'},
 {hl:['r3'],say:'A firefighter ID, on request and logged. Acceptable.'},
 {hl:['r2'],say:'And sixty finance users, through a reporting role that allows direct display of every table. Nobody designed this. A segregation of duties analysis would never find it, because nothing is changed. Only a display review does.'}]},
{title:'See what masking does',do:'Read the masking table for the bank account field. Note what each kind of user sees, and which route goes around the masking.',acts:[
 {go:'m14mask',say:'One protection is masking. The same field looks different depending on who looks.'},
 {hl:['r0','r1'],say:'A payroll officer sees the full number. An HR administrator sees only the last digits, enough to confirm it with an employee.'},
 {hl:['r2'],say:'A line manager does not see the field at all.'},
 {hl:['r3'],say:'But masking works on the screens it is configured for. Direct table display shows everything. So the sixty users from the last step see the full number. Fix the access first. Masking does not rescue a role that is too wide.'}]},
{title:'Read the access log',do:'Open the read access log for the pay of the chief executive. For each entry note the user, the channel and whether a reason is on record.',acts:[
 {go:'x_ralt',say:'A second protection is logging who looked. Read access logging records the display of chosen fields. On SAP Easy Access, type slash n S R A L manager in the command field.'},
 {go:'x_ralp',say:'Press Enter. This transaction opens in the web browser, so SAP first asks for permission. Click Allow.'},
 {go:'x_ral',say:'Read Access Logging opens in the browser, on the Administration tab. This is where the logging is set up: purposes, log domains, recordings and configuration.'},
 {go:'x_ralm',say:'Open the Monitor tab. It has one link. Click Read Access Log.'},
 {go:'m14ral',say:'Search the log for the pay record.'},
 {hl:['r0','r1'],say:'Two payroll users, during the monthly payroll. Expected.'},
 {hl:['r2'],say:'A support user, at ten past eleven at night, with no ticket. It may be innocent. But someone must ask, and without this log nobody would know to.'}]},
{title:'Check retention',do:'Open the retention rules. For each kind of data note the rule and whether it is running. Find what is overdue.',acts:[
 {go:'m14ilm',say:'Privacy also means not keeping data longer than needed.'},
 {hl:['r0'],say:'Leavers are blocked two years after leaving. Blocked means the record still exists for legal reasons, but ordinary users can no longer display it. Later it is destroyed.'},
 {hl:['r2'],say:'Individual suppliers are blocked a year after the last transaction.'},
 {hl:['r1'],say:'Unsuccessful applicants should be destroyed after six months. Over twelve hundred records are overdue. The rule exists and the job is not running.'}]},
{title:'Check the test system',do:'Read the checks for S4Q. Note when it was copied from production, whether personal data was scrambled and how many users can display it.',acts:[
 {go:'m14qas',say:'Now the place everyone forgets. The quality system.'},
 {hl:['r0','r1'],say:'It was copied from production a month ago, and the personal data was not scrambled. Every real salary and bank account is in the test system.'},
 {hl:['r2'],say:'And three hundred ten users have wide display access there, including external testers. Test systems get generous roles because the data is supposed to be fake.'},
 {hl:['r3'],say:'With no access logging. This is usually the largest privacy exposure in an SAP landscape.'}]},
{title:'Handle a data request and write up',do:'Read the data subject request from a former employee. Note the deadline and the complication. Then write your findings and owners.',acts:[
 {go:'m14req',say:'Last, a request you will meet. A former employee asks for a copy of all data held about them.'},
 {hl:['r1'],say:'The law gives one month. The clock started when the request arrived, not when it reached you.'},
 {hl:['r2','r3'],say:'You must find every place the person appears. And the record is blocked, so you need the special authorization to read blocked data, through a logged request.'},
 {go:'m14note',type:{f:'g1',s:'Z_FI_REPORTS gives 60 users display of all tables. Restrict to named finance tables. Owner: finance role owner. SUPPORT07 display at 23:10: ask the support lead.'},say:'Write up. Access first.'},
 {type:{f:'g2',s:'Applicant destruction job not running; 1,240 overdue. Owner: HR and basis.'},say:'Retention.'},
 {type:{f:'g3',s:'S4Q holds unscrambled production data, open to 310 users. Scramble now; make scrambling a fixed step of every copy. Owner: basis lead.'},say:'And the test system, the biggest of the three. That is the end of unit fourteen.'}]}
]};
window.WD.days[48]=day;})();
