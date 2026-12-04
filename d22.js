(function(){window.WD=window.WD||{days:{}};
var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:22,title:'MSMP Under the Knife: Fallback Paths',
screens:{
 d22base:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',sys:'GDD',heading:'Baseline: MSMP process SAP_GRAC_ACCESS_REQUEST',when:'Exported and dated',sel:false,cols:['Stage','Agent rule','No agent found'],rows:[{v:['Manager approval','Manager from HR attribute','Request stalls']},{v:['Role owner approval','Role owner from role attribute','Request stalls']},{v:['Security review','Security group','n/a']}]},
 d22edit:{kind:'nw:form',app:'NetWeaver Business Client · GRC',sys:'GDD',heading:'Manager stage: agent rule',top:[{id:'ag',label:'No agents found',value:'Do nothing'},{id:'fb',label:'Fallback group',value:''}],btns:[{id:'sv',label:'Save'}]},
 d22sim:{kind:'nw:grid',app:'Workflow simulator',heading:'Three scenarios',sel:false,cols:['Scenario','Expected','Result'],rows:[{v:['a Manager present and active','Primary path','Manager receives']},{v:['b Manager on vacation, with substitute','Substitute acts','Substitute receives']},{v:['c Manager absent, no substitute','Fallback group','Training security team receives']}]},
 d22mail:{kind:'web:notes',app:'Email draft',heading:'Approver community heads-up',when:'Trainer approves first',areas:[{id:'e1',label:'What changes Thursday, what does not, where to ask',h:100}]},
 d22qa:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',sys:'GQP',heading:'GQP: scenario c rerun after import',sel:false,cols:['Scenario','Result'],rows:[{v:['c Manager absent, no substitute','Training security team receives']}]},
 d22rb:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',sys:'GDD',heading:'Rollback rehearsal',sel:false,cols:['Action','Time'],rows:[{v:['Restore baseline in GDD','4 min']},{v:['Verify the stage settings','3 min']},{v:['Re-import','6 min']},{v:['Total time to rollback','13 min, target under 15']}]},
 d22prod:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',sys:'GRP',heading:'GRP read-only: production against GQP',when:'Drift check',sel:false,cols:['Item','GQP','GRP'],rows:[{v:['Manager stage, no agent found','Fallback group','Do nothing'],cls:'bad'},{v:['Role owner stage','Do nothing','Do nothing']}]}
},
pops:{},
steps:[
{title:'Baseline',do:'Export the full MSMP configuration for the access request process, including the BRF+ rules. Store it with a dated change record. Screenshot the current stage and agent settings.',acts:[{go:'d22base',say:'Day twenty two. Edit the approval workflow, with one change, and a way back.'},
 {hl:['r0','r1','r2'],say:'First the baseline: export the whole configuration, store it with a dated change record, and screenshot the stage and agent settings.'},
 {hl:['r0c2'],say:'Notice what the manager stage does today when no manager is found: the request stalls.'}]},
{title:'The minimal edit',do:'In GDD, add ONE fallback: for the manager stage, set the no agents found behavior to route to a fallback group, your training security team. Touch nothing else. Record every screen you changed.',acts:[{go:'d22edit',say:'One edit only.'},
 {type:{f:'ag',s:'Route to fallback group'},say:'When no agents are found, route to a fallback.'},
 {type:{f:'fb',s:'Training security team'},say:'The fallback is your training security team.'},
 {click:'sv',then:{status:['s','Settings saved']},say:'Save. Touch nothing else, and record every screen you changed.'}]},
{title:'Simulate three scenarios',do:'Use the workflow simulator: manager present, manager on vacation with a substitute, manager absent with no substitute. Save the simulation logs for all three.',acts:[{go:'d22sim',say:'Three scenarios, and you save the log for each.'},
 {hl:['r0'],say:'Manager present: the primary path.'},
 {hl:['r1'],say:'Manager on vacation with a substitute: the substitute acts.'},
 {hl:['r2'],say:'Manager absent with no substitute: the fallback group receives it. That is the one you changed.'}]},
{title:'Notify the approvers',do:'Draft the approver community heads up email: what changes Thursday, what does not, where to ask questions. Send it to the trainer for approval.',acts:[{go:'d22mail',type:{f:'e1',s:'On Thursday, requests that cannot find a manager will go to the security team instead of waiting. Nothing else changes: you approve in the same place. Questions: the service desk, ext 4100.'},say:'Say what changes, what does not, and where to ask.'},
 {say:'Send it to your trainer for approval before it goes anywhere else.'}]},
{title:'Promote to GQP',do:'Import to GQP and rerun scenario c there. File the evidence.',acts:[{go:'d22qa',say:'Import into the next system, and rerun the scenario that matters.'},
 {hl:['r0'],say:'The fallback group receives it, just as in development. File the evidence.'}]},
{title:'Rollback rehearsed',do:'Restore the baseline in GDD, verify, and re-import. Document the time to rollback; the target is under 15 minutes.',acts:[{go:'d22rb',say:'Now practise going back.'},
 {hl:['r0','r1','r2'],say:'Restore, verify, re-import.'},
 {hl:['r3'],say:'Thirteen minutes, inside the target of fifteen. Write the time down.'}]},
{title:'Production drift review',do:'Open the production MSMP config read-only and compare with GQP: what differs? Write why parallel configuration drift happens and how your landscape prevents it.',acts:[{go:'d22prod',say:'Last: compare production with what you built, read only.'},
 {hl:['r0'],say:'Production still stalls. That is a drift between the systems.'},
 {say:'Write why drift happens, usually a change made in one system and forgotten in another, and how your landscape prevents it: transports, not manual edits.'}]}
]};
window.WD.days[22]=day;if(window.SIM)window.SIM.add(day);})();
