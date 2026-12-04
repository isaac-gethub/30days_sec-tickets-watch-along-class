(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:12,title:'Recertification Campaign: Run the Tide',
screens:{
 d12cfg:{kind:'nw:form',heading:'User access review: configuration',top:[{id:'c1',label:'Scope',value:''},{id:'c2',label:'Reviewer',value:''},{id:'c3',label:'Review period',value:''},{id:'c4',label:'Deadline',value:''}],btns:[{id:'sv',label:'Save'}]},
 d12chase:{kind:'web:notes',app:'Chase ladder',heading:'Reminder schedule, announced in the launch mail',when:'Plan',static:[['Week 1','Automatic reminders'],['Week 2','Your personal email'],['Week 3','Lead escalation'],['Deadline','Consequence, stated in the launch mail']]},
 d12req:{kind:'nw:grid',heading:'Generated review requests',sel:false,cols:['User','Roles','Reviewer','Status'],rows:[{v:['TRN_A1','Z_TRN_DISPLAY, Z_TRN_TEMP','Anil Rao','Open']},{v:['TRN_A2','Z_TRN_DISPLAY','Anil Rao','Open']},{v:['TRN_A3','Z_TRN_DISPLAY','(no manager found)','Open'],cls:'bad'}],btns:[{id:'lnch',label:'Launch campaign'}]},
 d12dec:{kind:'nw:grid',heading:'Manager decisions',sel:false,cols:['Manager','Decision','Time spent','Follow-up'],rows:[{v:['Manager A','Rejected one temp role','24 min','Execute the removal via ARM']},{v:['Manager B','Approved everything','2 min','Callback with usage data'],cls:'bad'},{v:['Manager C','No response','','Ladder escalation']}]},
 d12talk:{kind:'web:talk',app:'Callback',heading:'Manager B approved all in two minutes',when:'Phone call'},
 d12dash:{kind:'nw:grid',heading:'Campaign dashboard, day 3',sel:false,cols:['Measure','Value'],rows:[{v:['Reviews complete','62 percent']},{v:['Rejections processed the same day','100 percent']},{v:['Escalations sent','1']}]},
 d12gate:{kind:'web:notes',app:'Gate preparation',heading:'Before running this in production',when:'Discuss with trainer',static:[['1','Written approval from the process owner'],['2','Scope freeze dates'],['3','Exemption process'],['4','Suspension procedure if the campaign must stop']]}
},
pops:{},
steps:[
{title:'Design the scope',do:'Define the campaign: scope = training roles, reviewer = manager attribute, review period, deadline 5 business days out. Write the chase ladder.',acts:[{go:'d12cfg',say:'Day twelve. Run a recertification campaign, in a practice scope only.'},
 {type:{f:'c1',s:'Training roles Z_TRN_*'},say:'The scope: only the training roles.'},
 {type:{f:'c2',s:'Manager attribute'},say:'The reviewer is the manager from the HR attribute.'},
 {type:{f:'c3',s:'Q4 2026'},say:'The review period.'},
 {type:{f:'c4',s:'5 business days from launch'},say:'And a deadline, five business days out.'},
 {go:'d12chase',say:'Now the chase ladder, announced in the launch mail so nobody is surprised.'},
 {hl:['s0','s1','s2','s3'],say:'Automatic reminders in week one, your personal email in week two, lead escalation in week three, and a stated consequence at the deadline.'}]},
{title:'Launch and check the reviewers',do:'Generate the review requests. Verify each practice user has a request and the reviewer is the correct manager. Wrong manager data is an HR ticket.',acts:[{go:'d12req',say:'Generate the requests and check them before launch.'},
 {hl:['r0','r1'],say:'Each practice user has a request, with the right manager.'},
 {hl:['r2'],say:'One has no manager. If you launch it, the request goes nowhere. Raise an HR ticket instead of guessing a reviewer.'},
 {click:'lnch',then:{status:['s','Campaign launched: 3 requests generated']},say:'Launch once the data is right.'}]},
{title:'Process the three managers',do:'Three trainer-played managers: one reviews properly and rejects a temp role, one approves everything in 2 minutes, one ignores everything. Handle each.',acts:[{go:'d12dec',say:'Three managers, three behaviours.'},
 {hl:['r0'],say:'Manager A did it properly and rejected one temporary role. Execute the removal through the request process, and verify in S U zero one that it is gone.'},
 {hl:['r1'],say:'Manager B approved everything in two minutes. That is not a review.'},
 {go:'d12talk',p:{lines:[]},add:q('You','You approved every line in two minutes. Here is the usage data for each user. Two of these roles were never used, can you confirm they are still needed?'),say:'Call him back with the usage data per user. Facts, not accusation.'},
 {add:q('Manager B','Fair point. Give me until tomorrow to review them properly.'),say:'Give him a date, and write it in the log.'},
 {go:'d12dec',hl:['r2'],say:'Manager C ignored everything. This is where the ladder runs: write the week two and week three emails, then the deadline consequence note.'}]},
{title:'Report the campaign',do:'Each day take a dashboard snapshot: percent complete, rejections processed same-day (target 100 percent), escalations sent. Write a one-paragraph status for your lead.',acts:[{go:'d12dash',say:'Every day, a dashboard snapshot.'},
 {hl:['r0','r1','r2'],say:'Percent complete, same-day rejection processing, and escalations sent. Rejections must be processed the same day, or the review has no teeth.'},
 {say:'Write a one-paragraph status for your lead: where we are, what is late, and what you will do tomorrow.'}]},
{title:'Gate preparation',do:'List what you would need before running this against production: approval, scope freeze dates, exemption process, suspension procedure.',acts:[{go:'d12gate',say:'Production is gated. Prepare the list with your trainer.'},
 {hl:['s0','s1','s2','s3'],say:'Written approval, scope freeze dates, an exemption process, and a way to suspend the campaign if something goes wrong. Without all four, you do not launch.'}]}
]};
window.WD.days[12]=day;if(window.SIM)window.SIM.add(day);})();
