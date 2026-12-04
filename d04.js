(function(){window.WD=window.WD||{days:{}};
var day={n:4,title:'The Authorization Detective: SU53 to Production',
screens:{
 d4tkt:{kind:'web:notes',app:'Service Desk',heading:'INC-48230: Not authorized to run ZPM_WORKORDER',when:'Priority P3',static:[['Reported by','TRAIN02 (test user, QAS), plant maintenance'],['Symptom','User cannot run transaction ZPM_WORKORDER. Error: You have no authorization for transaction ZPM_WORKORDER.'],['Environment','S4Q']],areas:[{id:'t1',label:'Your first note: what you will check',h:60}]},
 d4logon:{kind:'logon',title:'S4Q logon',fields:[{id:'lcl',label:'Client',value:'100',sm:true},{id:'lus',label:'User',value:''},{id:'lpw',label:'Password',value:''}]},
 d4easy:{kind:'gui:easy',title:'SAP Easy Access',items:[[1,'Plant Maintenance'],[2,'Work orders']]},
 d4su53:{kind:'gui:log',title:'Authorization Check',heading:'SU53: last failed authorization check',head:['Object','Field','Value'],lines:[{a:'S_TCODE',t:'TCD = ZPM_WORKORDER   (missing)',cls:'bad'},{a:'',t:'Only the first failed check is shown here.'}]},
 d4trsel:{kind:'gui:sel',title:'Authorization Trace',heading:'STAUTHTRACE: authorization trace',fields:[{id:'tu',label:'Trace by user',value:'TRAIN02'}],tb:[{id:'tstart',label:'Start trace'},{id:'tstop',label:'Deactivate'},{id:'teval',label:'Evaluate'}]},
 d4treval:{kind:'gui:alv',title:'Authorization Trace',heading:'Trace result: TRAIN02',cols:['Object','Field','Value','Result'],rows:[{v:['S_TCODE','TCD','ZPM_WORKORDER','Failed'],cls:'bad'},{v:['I_IWERK','TCD / IWERK','1010','Failed'],cls:'bad'},{v:['S_TABU_NAM','TABLE','AFIH','OK']}]},
 d4se93:{kind:'gui:form',title:'Display Transaction',heading:'SE93: ZPM_WORKORDER',top:[{id:'tc',label:'Transaction code',value:'ZPM_WORKORDER'},{id:'tp',label:'Program',value:'ZPM_WORKORDER_MAIN'}],fields:null,tabs:[{id:'a',label:'Attributes'}],tabFields:{a:[{id:'tx',label:'Description',value:'Maintain PM work orders'}]}},
 d4pfcg:{kind:'gui:form',title:'Role Maintenance',heading:'PFCG: Z_PM_PLANNER_QAS',top:[{id:'ro',label:'Role',value:'Z_PM_PLANNER_QAS'}],tabs:[{id:'menu',label:'Menu'},{id:'auth',label:'Authorizations'}],tabFields:{menu:[{id:'m1',label:'Transactions',value:'IW21, IW31, IW32 (ZPM_WORKORDER missing)'}],auth:[{id:'a1',label:'Status',value:'Authorization data: stale'},{id:'a2',label:'S_TCODE',value:'IW21, IW31, IW32'},{id:'a3',label:'I_IWERK',value:'(not maintained)'}]},tb:[{id:'gen',label:'Generate (Shift+F7)'}]},
 d4su24:{kind:'gui:alv',title:'SU24',heading:'SU24: proposals for ZPM_WORKORDER',cols:['Object','Field','Proposal','Check'],rows:[{v:['S_TCODE','TCD','ZPM_WORKORDER','Check']},{v:['I_IWERK','IWERK','(org level)','Check']}]},
 d4se09:{kind:'gui:alv',title:'Transport Organizer',heading:'SE09: S4DK900417',cols:['Object','Type','Change','Reviewer'],rows:[{v:['Z_PM_PLANNER_QAS','ROLE','Menu + auth data','Markus (peer)']}],tb:[{id:'rel',label:'Release'}]},
 d4stms:{kind:'gui:alv',title:'STMS Import Queue: S4Q',heading:'STMS import queue, S4Q',cols:['Transport','Owner','Description','Status'],rows:[{v:['S4DK900417','TRAIN02-DEV','Add ZPM_WORKORDER to planner role','Waiting']}],tb:[{id:'imp',label:'Import'}]},
 d4uat:{kind:'web:notes',app:'Service Desk: UAT',heading:'INC-48230: user acceptance',when:'Written confirmation required',areas:[{id:'u1',label:'Your request to the user',h:48},{id:'u2',label:'User confirmation (paste here)',h:48}]},
 d4prd:{kind:'web:notes',app:'Change record',heading:'★ Production gate: standard change CHG-1180',when:'Trainer initials required',areas:[{id:'p1',label:'Change summary',h:48},{id:'p2',label:'Post-import check',h:48},{id:'p3',label:'Close note',h:48}]}
},
pops:{
 d4err:{title:'Error',lines:['You have no authorization for transaction ZPM_WORKORDER.'],buttons:[{id:'okp',label:'OK'}]}
},
steps:[
{title:'Read the ticket',do:'Your trainer gives you the ticket: user cannot run a Z transaction, not authorized. The user is TRAIN02 with a planted defective role in QAS.',acts:[
 {go:'d4tkt',say:'Day four. The ticket says: user cannot run a custom transaction, not authorized. The user is a test user, in the QA system.'},
 {hl:['s1'],say:'Read the symptom exactly. The transaction code and the error text are your first clues.'},
 {type:{f:'t1',s:'SU53 first, then trace in S4Q, then check the role in PFCG.'},say:'Write your plan in one line before you click anything. Authorization problems reward the patient detective.'}]},
{title:'Reproduce and run SU53',do:'Logon as TRAIN02, reproduce the error, then immediately SU53. Record the object, field and missing value. SU53 shows only the first failure.',acts:[
 {go:'d4logon',say:'Logon as the affected user, or have your trainer do it, then reproduce the error.'},
 {type:{f:'lus',s:'TRAIN02'},say:'The test user.'},
 {go:'d4easy',popup:'d4err',say:'Run the transaction, and the error appears. Do not close the session yet.'},
 {click:'okp',then:{popup:null},say:'Close the message, and go straight to SU53, before anything else resets the check.'},
 {type:{f:'cmd',s:'/nSU53'},say:'Type S U fifty-three.'},
 {key:'Enter',then:{go:'d4su53'},say:'Press Enter.'},
 {hl:['l0'],say:'The missing object is S TCODE, with the value of our transaction. Write down the object, the field and the value.'},
 {hl:['l1'],say:'Now say this sentence to your trainer, word for word: SU53 shows only the first failure. There may be more.'}]},
{title:'Trace it (STAUTHTRACE)',do:'In S4Q run STAUTHTRACE: start the trace, reproduce the error, then Evaluate. Record every failed object. Turn the trace OFF afterward.',acts:[
 {go:'d4trsel',say:'Because SU53 shows only the first failure, run a trace. Transaction S T A U T H T R A C E.'},
 {click:'tstart',then:{status:['s','Trace active for user TRAIN02']},say:'Start the trace for the test user.'},
 {say:'Now reproduce the error again, as the user. Then come back here.'},
 {click:'teval',then:{go:'d4treval'},say:'Click Evaluate.'},
 {hl:['r0','r1'],say:'Two failures, not one. The transaction code, which SU53 showed us, and a second object: the maintenance plant. SU53 would have hidden this.'},
 {go:'d4trsel',click:'tstop',then:{status:['s','Trace deactivated']},say:'Finally, turn the trace off. A forgotten trace fills the logs.'}]},
{title:'Find the gap in the role',do:'SE93 on the transaction. PFCG: the role, Authorizations tab, search for the failed objects. Confirm what is missing and why.',acts:[
 {go:'d4se93',say:'First confirm the transaction exists. S E ninety-three shows its program and description.'},
 {go:'d4pfcg',say:'Now the role in PFCG. This is the role assigned to the test user.'},
 {hl:['m1'],say:'The menu lists three transactions. Our transaction is not among them.'},
 {click:'tab-auth',then:{p:{tab:'auth'}},say:'Open the Authorizations tab.'},
 {hl:['a1','a2','a3'],say:'The status says authorization data is stale. The transaction is missing from the transaction object, and the maintenance plant object is not maintained at all. That is the planted defect.'}]},
{title:'Check SU24 and fix the role',do:'SU24 for the transaction: compare proposals with the role. Ask why before fixing. Then add the transaction on the Menu tab and maintain the new object values.',acts:[
 {go:'d4su24',say:'Before changing anything, check S U twenty-four. These are the standard proposals for this transaction.'},
 {hl:['r0','r1'],say:'The role should contain both objects. If the role differs from the proposal, someone made a decision. Ask your trainer why, before fixing.'},
 {go:'d4pfcg',p:{tab:'menu'},type:{f:'m1',s:'IW21, IW31, IW32, ZPM_WORKORDER'},say:'Now fix it. Add the transaction on the Menu tab.'},
 {click:'tab-auth',then:{p:{tab:'auth'}},say:'Then on the Authorizations tab, the new object appears with the proposed fields. Maintain the plant value: one zero one zero.'},
 {type:{f:'a3',s:'1010'},say:'Maintain the organizational value, per the approved design.'}]},
{title:'Generate and release',do:'PFCG Generate; status must go green. Note the transport. Peer review the role diff in SE09, then release.',acts:[
 {go:'d4pfcg',p:{tab:'auth'},say:'Generate the profile.'},
 {click:'gen',then:{status:['s','Profile generated: status green. Transport S4DK900417 created']},say:'The status goes green. Write down the transport number.'},
 {go:'d4se09',say:'Do not release alone. Have your trainer or a peer review the role difference in S E zero nine.'},
 {hl:['r0c3'],say:'Their name and the time go in your notebook.'},
 {click:'rel',then:{status:['s','Transport S4DK900417 released']},say:'Release the transport.'}]},
{title:'Import to QAS and verify',do:'STMS import queue (or your trainer imports). Verify: logon TRAIN02, user comparison, log off and on, transaction runs clean, SU53 shows nothing.',acts:[
 {go:'d4stms',say:'Now into the QA system. S T M S, the import queue.'},
 {click:'imp',then:{status:['s','Import of S4DK900417 finished: return code 0']},say:'Import. Return code zero means clean.'},
 {go:'d4easy',say:'Verify as the user. Log off and on, so the new profile is picked up.'},
 {type:{f:'cmd',s:'/nZPM_WORKORDER'},say:'Run the transaction again.'},
 {key:'Enter',then:{status:['s','Work order screen opened']},say:'It opens clean. And SU53 now returns nothing. Both tests pass.'}]},
{title:'Get written UAT',do:'Email or call the user. They must test and confirm in writing in the ticket. Practice writing it.',acts:[
 {go:'d4uat',say:'The user must test and confirm in writing. A verbal yes is not evidence.'},
 {type:{f:'u1',s:'Please test ZPM_WORKORDER in QAS and confirm in this ticket.'},say:'Ask clearly, naming the system and the transaction.'},
 {type:{f:'u2',s:'Tested in QAS, 07.12.2026 11:20. Works as expected. Approved for production.'},say:'This is the confirmation you want back, with the date, the system and an explicit approval. Without it, do not proceed.'}]},
{title:'★ Production gate',do:'Raise a standard change, import in the scheduled window, verify after import (a real affected user), call the user to test, close with transport numbers and UAT evidence. Trainer initials required.',acts:[
 {go:'d4prd',say:'The gate. Production is touched only through a standard change, in the scheduled window, with your trainer initialing.'},
 {type:{f:'p1',s:'CHG-1180: import S4DK900417 (role Z_PM_PLANNER_QAS) to production, window Sat 22:00. UAT on file.'},say:'The change summary: the transport, the role, the window and the evidence.'},
 {type:{f:'p2',s:'Imported. Role present for affected user. User tested by phone: works.'},say:'After the import, verify with a real user, and call them to test while you are on the phone.'},
 {type:{f:'p3',s:'Closed. Transport S4DK900417, UAT 11:20, CHG-1180. Trainer initials: P.'},say:'Close the ticket with the transport number and the UAT evidence. If your landscape has no path to production today, you stop after QAS and schedule the import.'}]}
]};
window.WD.days[4]=day;if(window.SIM)window.SIM.add(day);})();
