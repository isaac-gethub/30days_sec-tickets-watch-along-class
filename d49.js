/* Module 2, Unit 15: Regulated Industries. */
(function(){window.WD=window.WD||{days:{}};
var day={n:49,title:'Regulated Industries',
screens:{
 x_dsalt:{kind:'shot',src:'C4-10_DSAL_typed',box:[56,50,232,40]},
 x_dsal:{kind:'shot',src:'C4-11_DSAL_screen'},
 m15map:{kind:'nw:grid',app:'Regulation map',heading:'Three rule sets you will meet, and what each adds',sel:false,cols:['Rule set','Applies to','What it adds to SAP security work'],rows:[{v:['GxP, with electronic records rules','Medicines, medical devices, food','Every role change is a validated change; training before access; electronic signatures; no shared accounts']},{v:['DORA','Banks, insurers and other financial firms in the European Union','Strict control of privileged access; fast incident reporting; a register of technology suppliers']},{v:['NIS2','Energy, transport, health, manufacturing and other essential sectors in the European Union','Risk measures the management must approve; incident reporting clocks; supplier security']}]},
 m15cc:{kind:'nw:grid',app:'Change control',heading:'CC-2291: change to role ZS_QM_BATCH_RELEASE',sel:false,cols:['Required step','Status','Evidence'],rows:[{v:['Impact and risk assessment','Done','Signed 18.11.2026']},{v:['Test script executed in the validation system','Done','Script TS-114, signed by tester']},{v:['Quality assurance approval','Missing','None'],cls:'bad'},{v:['Transport to production','Done 25.11.2026','Import log'],cls:'bad'},{v:['Role documentation updated','Not started','None']}]},
 m15tr:{kind:'nw:grid',app:'Access request with training check',heading:'Requests for the role Batch release',sel:false,cols:['User','Manager approval','Training record: batch release procedure','May be assigned'],rows:[{v:['ANOWAK','Approved','Completed 02.10.2026','Yes']},{v:['RSHAH','Approved','Completed 14.11.2026','Yes']},{v:['LBROWN','Approved','Not completed','No, until trained'],cls:'bad'}]},
 m15sig:{kind:'gui:alv',title:'Electronic signatures',heading:'Batch releases signed last week',cols:['Batch','Signed by user','Meaning of the signature','Check'],rows:[{v:['B-77120','ANOWAK','Released by A. Nowak','Valid']},{v:['B-77121','RSHAH','Released by R. Shah','Valid']},{v:['B-77125','QM_SHIFT','Released by: a shared account used by four people','Not valid'],cls:'bad'}]},
 m15fin:{kind:'nw:grid',app:'Financial sector client',heading:'DORA: what the bank expects from SAP security',sel:false,cols:['Expectation','In SAP terms','Your evidence'],rows:[{v:['Privileged access is limited, approved and monitored','Firefighter access; no standing full access','Firefighter log reviews, done on time']},{v:['Strong authentication for administrators','Second factor for privileged users','Identity tenant settings']},{v:['Technology suppliers are registered and assessed','SAP under a RISE contract; the support partner','Their access listed, with end dates']},{v:['Major incidents are reported quickly','Facts available within hours','The first-hour note from unit 13']}]},
 m15clk:{kind:'nw:grid',app:'Reporting clocks',heading:'How fast an incident must be reported',sel:false,cols:['Rule set','First report','Fuller report','Final report'],rows:[{v:['NIS2','Early warning within 24 hours','Notification within 72 hours','Within one month']},{v:['DORA','Within 4 hours of classifying it as major, and no later than 24 hours after becoming aware','Within 72 hours','Within one month']},{v:['Privacy law, for personal data','To the authority within 72 hours','As more is known','']}]},
 m15note:{kind:'web:notes',app:'Your notebook',heading:'First week at a regulated client: questions to ask',when:'End of the unit',areas:[{id:'q1',label:'About role changes',h:50},{id:'q2',label:'About access',h:50},{id:'q3',label:'About incidents',h:50}]}
},
pops:{},
steps:[
{title:'Three rule sets',do:'Read the regulation map. For each rule set note who it applies to and what it adds to SAP security work.',acts:[
 {go:'m15map',say:'Unit fifteen. Some industries are regulated more heavily than others, and the rules change how you do ordinary security work. You will meet three rule sets most often.'},
 {hl:['r0'],say:'The first covers medicines, medical devices and food. Its short name is G x P. Every change to the system, including a role change, must be validated and documented.'},
 {hl:['r1'],say:'The second, called DORA, covers banks and insurers in the European Union. It focuses on privileged access, incidents and suppliers.'},
 {hl:['r2'],say:'The third, N I S two, covers essential sectors such as energy, transport and health. Company management is personally accountable under it.'}]},
{title:'A role change under validation',do:'Open change control CC-2291. Check each required step, its status and its evidence. Find what went wrong.',acts:[
 {go:'m15cc',say:'Start with a medicines company. A role change is a controlled change. Open the record.'},
 {hl:['r0','r1'],say:'The risk assessment is signed. The test script was executed in the validation system and signed by the tester.'},
 {hl:['r2','r3'],say:'But quality assurance approval is missing, and the role was transported to production anyway. In an unregulated company that is a process slip. Here it is a deviation that must be formally reported and investigated.'},
 {hl:['r4'],say:'And the role documentation was never updated. In this world, if it is not documented, it did not happen.'}]},
{title:'Training before access',do:'Open the access requests for the batch release role. For each user check the manager approval and the training record.',acts:[
 {go:'m15tr',say:'A second rule you will not have met. A person must be trained before they receive access.'},
 {hl:['r0','r1'],say:'Two users are approved and trained. They may be assigned.'},
 {hl:['r2'],say:'The third is approved by the manager, but has not completed the training. You may not assign the role, whatever the manager says. Approval answers whether they should have it. Training answers whether they are qualified to use it.'}]},
{title:'Electronic signatures and shared accounts',do:'Read the batch releases signed last week. For each, check which user signed and whether the signature identifies one person.',acts:[
 {go:'x_dsalt',say:'In this industry a release is signed electronically. The user enters their password again, and that counts as a legal signature. To see the signatures, type slash n D S A L in the command field.'},
 {go:'x_dsal',say:'Press Enter. The Digital Signature Logs selection screen opens. Set the dates to last week, and execute.'},
 {go:'m15sig',say:'Here are the batch releases that were signed.'},
 {hl:['r0','r1'],say:'Two batches signed by named people. Valid.'},
 {hl:['r2'],say:'One signed by a shared account that four people use. Nobody can say who released that batch, so the signature is worthless and the batch is in question. This is why shared accounts are forbidden, not just discouraged.'}]},
{title:'What a bank expects',do:'Read the DORA expectations at a financial sector client. For each, note what it means in SAP and what evidence you provide.',acts:[
 {go:'m15fin',say:'Now a bank. Read each expectation in SAP terms.'},
 {hl:['r0','r1'],say:'Privileged access must be limited and monitored. That is firefighter access with log reviews done on time, and a second factor for administrators. You built these skills in module one.'},
 {hl:['r2'],say:'Suppliers must be registered and assessed. SAP itself, under a RISE contract, is a supplier. So is the support partner. You will be asked to list their access.'},
 {hl:['r3'],say:'And major incidents must be reported quickly, which depends on facts you supply.'}]},
{title:'The reporting clocks',do:'Read the reporting clocks. For each rule set note the deadline for the first report.',acts:[
 {go:'m15clk',say:'How quickly? Each rule set has a clock.'},
 {hl:['r0'],say:'Under N I S two: an early warning in twenty four hours, a notification in seventy two, a final report in a month.'},
 {hl:['r1'],say:'Under DORA the first report is due within four hours of the incident being classified as major.'},
 {hl:['r2'],say:'And if personal data is involved, privacy law adds seventy two hours to the authority. You do not file these reports. But the people who do cannot start until you give them facts. That is why the first hour note in unit thirteen matters.'}]},
{title:'Questions for your first week',do:'Write the questions you will ask in your first week at a regulated client: about role changes, about access, and about incidents.',acts:[
 {go:'m15note',type:{f:'q1',s:'Is a role change a validated change here? Who approves, and what test evidence is required?'},say:'You cannot learn every regulation. You can learn what to ask. About role changes.'},
 {type:{f:'q2',s:'Is training required before assignment? Are any shared or generic accounts still in use?'},say:'About access.'},
 {type:{f:'q3',s:'Who reports incidents to the regulator, and how fast do they need facts from me?'},say:'And about incidents. Three questions that show a regulated client you understand their world. That is the end of unit fifteen.'}]}
]};
window.WD.days[49]=day;})();
