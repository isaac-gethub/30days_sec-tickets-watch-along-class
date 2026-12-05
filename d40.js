/* Module 2, Unit 6: GRC Process Control. */
(function(){window.WD=window.WD||{days:{}};
var G='NetWeaver Business Client · GRC Process Control',FV=['Field','Value'];
var day={n:40,title:'GRC Process Control',
screens:{
 m6md:{kind:'nw:grid',app:G,sys:'GQP',heading:'Master data: how one control is placed',sel:false,cols:['Level','Example','Meaning'],rows:[{v:['Organization','Halden UK','Where the control operates']},{v:['Process','Procure to pay','The business process']},{v:['Subprocess','Invoice processing','The part of the process']},{v:['Control','C-P2P-07 Three-way match','What is done to reduce the risk']},{v:['Risk','Payment for goods not received','What could go wrong']},{v:['Regulation','SOX','Why the control is in scope']}]},
 m6ctl:{kind:'nw:grid',app:G,sys:'GQP',heading:'Control C-P2P-07: attributes',sel:false,cols:FV,rows:[{v:['Description','The system blocks an invoice for payment unless order, goods receipt and invoice agree within tolerance.']},{v:['Automation','Automated']},{v:['Nature','Preventive']},{v:['Key control','Yes']},{v:['Frequency','Every transaction']},{v:['Control owner','A. Rahman, accounts payable manager']},{v:['Testing','Automated monitoring, weekly; manual test of effectiveness, yearly']}]},
 m6role:{kind:'nw:grid',app:G,sys:'GQP',heading:'Who may act: roles assigned at each level',sel:false,cols:['Role','Assigned at','Person','Status'],rows:[{v:['Subprocess owner','Halden UK, Invoice processing','L. Chen','Assigned']},{v:['Control owner','Control C-P2P-07','A. Rahman','Assigned']},{v:['Tester','Halden UK','(nobody)','Missing: test tasks have no recipient'],cls:'bad'},{v:['Internal control manager','Corporate','D. Mensah','Assigned']}]},
 m6plan:{kind:'nw:grid',app:G,sys:'GQP',heading:'Planner: plan a test of effectiveness',sel:false,cols:FV,rows:[{v:['Plan name','Halden UK P2P test of effectiveness 2026']},{v:['Activity','Perform manual test of effectiveness']},{v:['Period','Year 2026']},{v:['Organization','Halden UK']},{v:['Due date','19.12.2026']},{v:['Recipient','The tester assigned at Halden UK']}]},
 m6test:{kind:'nw:grid',app:G,sys:'GQP',heading:'Manual test: C-P2P-07, sample of 25 invoices',sel:false,cols:['Test step','Result'],rows:[{v:['1. Select 25 paid invoices from the period','Done, sample attached']},{v:['2. For each, agree order, goods receipt and invoice','24 agree']},{v:['3. Check that any mismatch was blocked','1 invoice paid with no goods receipt'],cls:'bad'},{v:['Overall rating','Failed: issue created'],cls:'bad'}]},
 m6ccm:{kind:'nw:grid',app:G,sys:'GQP',heading:'Automated monitoring: invoice tolerance settings',sel:false,cols:['Part','Set-up','Result this week'],rows:[{v:['Data source','Tolerance limits for invoice verification, read from S4P','Read successfully']},{v:['Business rule','Deficiency if the price tolerance is above 5 percent','Evaluated']},{v:['Job','Weekly, Monday 06:00','Finished']},{v:['Finding','Company code 2000: tolerance changed to 25 percent on 01.12.2026','Deficiency, high'],cls:'bad'}]},
 m6iss:{kind:'nw:grid',app:G,sys:'GQP',heading:'Issue and remediation plan',sel:false,cols:FV,rows:[{v:['Issue','Tolerance raised to 25 percent in company code 2000; one invoice paid without goods receipt']},{v:['Priority','High']},{v:['Issue owner','A. Rahman, control owner']},{v:['Remediation plan','Reset tolerance to 5 percent; restrict the configuration transaction; review payments since 01.12.2026']},{v:['Due date','12.12.2026']},{v:['Status','In progress']}]},
 m6note:{kind:'web:notes',app:'Your notebook',heading:'Process Control: your part as the security consultant',when:'End of the unit',areas:[{id:'c1',label:'What I set up and support',h:70},{id:'c2',label:'What I do not decide',h:50}]}
},
pops:{},
steps:[
{title:'How a control is placed',do:'Read the master data chain for one control: organization, process, subprocess, control, risk and regulation.',acts:[
 {go:'m6md',say:'Unit six. Process control is a different product from access control. It does not manage access. It documents controls, tests them, and tracks what fails.'},
 {hl:['r0','r1','r2'],say:'Everything hangs on master data. An organization, a process, and a subprocess.'},
 {hl:['r3','r4'],say:'Under the subprocess sits the control, linked to the risk it reduces. Here, the three way match, against paying for goods that never arrived.'},
 {hl:['r5'],say:'And a regulation, which says why the control is in scope. Get this chain wrong, and every report built on it is wrong.'}]},
{title:'Read the control',do:'Open control C-P2P-07. Note whether it is automated or manual, preventive or detective, its owner and how it is tested.',acts:[
 {go:'m6ctl',say:'Open the control. These attributes drive how it is tested.'},
 {hl:['r1','r2'],say:'Automated, and preventive. The system itself stops the wrong payment before it happens.'},
 {hl:['r3','r5'],say:'It is a key control, and it has a named owner. A control with no owner is tested by nobody.'},
 {hl:['r6'],say:'Two kinds of testing. Automated monitoring every week, and a manual test once a year.'}]},
{title:'Check who may act',do:'Open the role assignments. Process Control assigns roles at a level of the master data, not system-wide. Find the missing assignment.',acts:[
 {go:'m6role',say:'This is where your security skills come in. Roles in process control are assigned at a level of the master data, to a person.'},
 {hl:['r0','r1'],say:'A subprocess owner at the subprocess. A control owner at the control. Each can act only on their own piece.'},
 {hl:['r2'],say:'And here is a gap. No tester is assigned for this organization. Test tasks will be created, and go to nobody. This is the most common support ticket in process control.'},
 {hl:['r3'],say:'The internal control manager sits at corporate level and sees everything. Assign this one sparingly.'}]},
{title:'Plan a test',do:'Open the Planner. Read the plan for the yearly test of effectiveness: activity, period, organization, due date and recipient.',acts:[
 {go:'m6plan',say:'Tests do not start by themselves. The planner schedules them.'},
 {hl:['r1','r2','r3'],say:'An activity, a period, and an organization. This plan creates a manual test task for every control in scope.'},
 {hl:['r4','r5'],say:'With a due date, and a recipient taken from the role assignments. Now you see why the missing tester matters.'}]},
{title:'Read a manual test',do:'Open the manual test for the control. Follow the test steps, find the exception and read the overall rating.',acts:[
 {go:'m6test',say:'Once a tester is assigned, the task arrives in their inbox. Here is the completed test.'},
 {hl:['r0','r1'],say:'A sample of twenty five paid invoices. Twenty four agree with the order and the goods receipt.'},
 {hl:['r2','r3'],say:'One was paid with no goods receipt. The control failed, and the system creates an issue automatically.'}]},
{title:'Read automated monitoring',do:'Open the automated monitoring result. Note the data source, the business rule, the job and the finding.',acts:[
 {go:'m6ccm',say:'How did that invoice get through an automated control? The weekly monitoring answers it.'},
 {hl:['r0','r1'],say:'A data source reads the tolerance settings from production. A business rule says anything above five percent is a deficiency.'},
 {hl:['r2','r3'],say:'This week it found one. In one company code the tolerance was changed to twenty five percent. The control was switched off by a configuration change.'}]},
{title:'Follow the issue to a fix',do:'Open the issue and its remediation plan. Note the owner, the plan and the due date. Then write your own part in your notebook.',acts:[
 {go:'m6iss',say:'Both results meet in one issue, with an owner, a remediation plan and a due date.'},
 {hl:['r3'],say:'Look at the plan. Restrict the configuration transaction. That part comes back to you, as a role change.'},
 {go:'m6note',type:{f:'c1',s:'Role assignments at each master data level, connectors and data sources for monitoring, and access to configuration that can switch a control off.'},say:'Write your part. You set up who may act, you keep the monitoring connected, and you protect the configuration.'},
 {type:{f:'c2',s:'Whether a control passes, how serious a deficiency is, and when an issue is closed. Those belong to the control owner and internal control.'},say:'And what you do not decide. You run the tool. The business owns the result. That is the end of unit six.'}]}
]};
window.WD.days[40]=day;})();
