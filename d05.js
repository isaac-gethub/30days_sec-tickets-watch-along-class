(function(){window.WD=window.WD||{days:{}};
var day={n:5,title:'SoD Diplomacy: Risk Analysis and Mitigating Controls',
screens:{
 d5sel:{kind:'nw:form',heading:'Risk Analysis: online',top:[{id:'cn',label:'Connector',value:''},{id:'or',label:'Org rule',value:'Default'},{id:'rt',label:'Report type',value:'Permission level'}],btns:[{id:'run',label:'Execute'}]},
 d5res:{kind:'nw:grid',heading:'Violations (sorted by risk rating)',cols:['Risk ID','Description','Rating','Users','Role pair'],rows:[{v:['F001','Create vendor and post payment','High','3','Z_AP_VENDOR + Z_AP_PAY'],cls:'bad'},{v:['P004','Maintain PO and release PO','High','2','Z_MM_BUYER + Z_MM_RELEASE'],cls:'bad'},{v:['F010','Post journal and approve journal','Medium','1','Z_GL_POST + Z_GL_APPROVE']}],btns:[{id:'det',label:'Open violation'}]},
 d5det:{kind:'nw:form',heading:'Violation F001: Create vendor and post payment',top:[{id:'v1',label:'Risk ID',value:'F001'},{id:'v2',label:'Rating',value:'High'},{id:'v3',label:'Function 1',value:'AP01 Maintain vendor master'},{id:'v4',label:'Function 2',value:'AP02 Post vendor payment'},{id:'v5',label:'Users affected',value:'3'},{id:'v6',label:'First appeared',value:'Request GRQ-0955, granted 14 days ago'}],btns:[{id:'asg',label:'Assign status'}]},
 d5rm:{kind:'nw:form',heading:'New request: role removal',top:[{id:'q1',label:'User',value:'JMEYER'},{id:'q2',label:'Role to remove',value:'Z_AP_PAY'},{id:'q3',label:'Request type',value:'Change: remove role'}],areas:[{id:'qc',label:'Reason',h:44}],btns:[{id:'sub',label:'Submit'}]},
 d5rmv:{kind:'gui:alv',title:'Display User: JMEYER',heading:'SU01 on S4Q: roles of JMEYER',cols:['Role','Valid to'],rows:[{v:['Z_AP_VENDOR','31.12.9999']}]},
 d5easy:{kind:'gui:easy',title:'SAP Easy Access',items:[[1,'Tools'],[2,'Administration'],[3,'User Maintenance']]},
 d5res2:{kind:'nw:form',heading:'Violation F001: set status',top:[{id:'st',label:'Status',value:''},{id:'ev',label:'Evidence',value:''}],btns:[{id:'sv',label:'Save'}]},
 d5mit:{kind:'nw:form',heading:'Mitigating control: create',top:[{id:'c1',label:'Control name',value:''},{id:'c2',label:'Risk',value:''},{id:'c3',label:'Users',value:''},{id:'c4',label:'Control owner',value:''},{id:'c5',label:'Valid',value:''}],btns:[{id:'sv',label:'Save'}]},
 d5grp:{kind:'nw:grid',app:'NetWeaver Business Client · GRC (read-only)',when:'GRP, read-only',heading:'Production risk analysis vs mitigations',sel:false,cols:['Measure','QAS (practice)','GRP (production)'],rows:[{v:['High violations','5','41']},{v:['Violations mitigated','2','37']},{v:['Mitigations expiring in 60 days','0','6'],cls:'bad'}]},
 d5talk:{kind:'web:talk',app:'Role-play',heading:'He needs both roles',when:'Manager conversation'}
},
pops:{},
steps:[
{title:'Run the scan',do:'GQP, Access Management, Risk Analysis. Pick your practice connector, default org rule, execute online. Sort by risk rating, High first.',acts:[
 {go:'d5sel',say:'Day five. Segregation of duties. Open Risk Analysis in the practice system.'},
 {type:{f:'cn',s:'S4Q_PRACTICE'},say:'Choose your practice connector.'},
 {hl:['or'],say:'The default org rule is fine for practice.'},
 {click:'run',then:{go:'d5res'},say:'Execute. The scan runs online.'},
 {hl:['r0','r1'],say:'The result is sorted with High risks first. Two high risks, one medium. Today we will deal with one of each kind of answer.'}]},
{title:'Read a violation',do:'Open one violation. Record: risk ID, description, rating, the two functions, users affected, and when it appeared (open the assignment request).',acts:[
 {go:'d5res',say:'Your trainer points to the first violation. Open it.'},
 {click:'r0',then:{go:'d5det',p:{sel:0}},say:'Click the row, then Open violation.'},
 {hl:['v1','v2'],say:'The risk ID and the rating. Write them down.'},
 {hl:['v3','v4'],say:'The two business activities in conflict. One person can create a vendor and also pay that vendor. That is the fraud risk.'},
 {hl:['v5'],say:'Three users have it.'},
 {hl:['v6'],say:'And when it appeared: it came from request GRQ 0955, fourteen days ago. Open that request to see who approved the combination.'}]},
{title:'Remediate (ARM)',do:'For the selected violation, decide which side goes away. In ARM, create a role removal request, approve it, and verify in SU01 and SUIM.',acts:[
 {go:'d5rm',say:'The risk owner decided to split the duties. So one of the two roles must go.'},
 {hl:['q2'],say:'The payment role is removed for this user. One role away, the conflict is gone.'},
 {type:{f:'qc',s:'SoD F001: remove payment role per risk owner decision.'},say:'Say why, with the risk ID.'},
 {click:'sub',then:{status:['s','Request GRQ-1051 created and approved through the practice workflow']},say:'Submit. It goes through the workflow like any other request.'},
 {go:'d5easy',say:'Verify on the target system, as on day two.'},
 {type:{f:'cmd',s:'/nSU01'},say:'S U zero one.'},
 {key:'Enter',then:{go:'d5rmv'},say:'And the user now has only the vendor role. The payment role is gone.'}]},
{title:'Mark it resolved',do:'In RAR, set the violation to Remediated with the request ID as evidence. Rule: the fix happens in ARM, the record happens in RAR.',acts:[
 {go:'d5res2',say:'Now the record. Go back to the violation in risk analysis.'},
 {type:{f:'st',s:'Remediated'},say:'Set the status to Remediated.'},
 {type:{f:'ev',s:'GRQ-1051'},say:'And the request ID as evidence.'},
 {click:'sv',then:{status:['s','Violation F001 marked Remediated']},say:'Save. Say the rule aloud: the fix happens in ARM, the record happens in RAR. Never fix in SU01 and forget the record.'}]},
{title:'Mitigate a second violation',do:'For a violation the business genuinely needs: create or find the control, assign it to the risk, to the users, to an owner (a person) and a validity (12 months). Set the status to Mitigated with the control ID.',acts:[
 {go:'d5mit',say:'The second violation is a risk the business genuinely needs. You cannot remove it, so you mitigate it.'},
 {type:{f:'c1',s:'Monthly review of journal entries by controller'},say:'Name the control clearly.'},
 {type:{f:'c2',s:'F010 Post journal and approve journal'},say:'Assign it to the risk.'},
 {type:{f:'c3',s:'GLEDGER1'},say:'Assign it to the user who holds the conflict.'},
 {type:{f:'c4',s:'Meera Iyer, Finance controller'},say:'An owner, and a person, not a team.'},
 {type:{f:'c5',s:'12 months'},say:'And a validity. Missing any one of these four assignments leaves the mitigation incomplete.'},
 {click:'sv',then:{status:['s','Control MC-077 saved; violation F010 set to Mitigated']},say:'Save, and set the violation to Mitigated with the control ID.'}]},
{title:'Reality check (GRP, read-only)',do:'Run the production risk analysis, read-only. Compare counts with QAS. How many mitigations expire in the next 60 days?',acts:[
 {go:'d5grp',say:'The reality check, in production, read-only. Compare it with your practice numbers.'},
 {hl:['r0','r1'],say:'Production has many more violations, and most are mitigated.'},
 {hl:['r2'],say:'Here is the line to watch: six mitigations expire in the next sixty days. An expired mitigation silently turns a covered risk into an open finding. Write this number in your notebook.'}]},
{title:'Role-play the manager',do:'Trainer plays a manager arguing he needs both roles. Respond: empathy, the risk owner\'s authority, the legitimate alternative. Redo until policy-voiced.',acts:[
 {go:'d5talk',p:{lines:[]},add:{who:'Manager',text:'He needs both roles to do his job. Just leave them.'},say:'The manager says his person needs both roles.'},
 {add:{who:'You',me:true,text:'I hear you, and I want to keep him productive. The risk owner decides on combinations like this.'},say:'Empathy first, then the authority: it is the risk owner decision, not yours.'},
 {add:{who:'You',me:true,text:'We have three options: split the work, delegate, or a mitigating control with an owner and an expiry date.'},say:'Then the alternatives. Split, delegate, or a control with an owner and an expiry.'},
 {add:{who:'Manager',text:'The control option sounds workable.'},say:'Redo it until you sound like the policy speaking, not like you.'}]}
]};
window.WD.days[5]=day;if(window.SIM)window.SIM.add(day);})();
