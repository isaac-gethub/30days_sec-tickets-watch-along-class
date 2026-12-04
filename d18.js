(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:18,title:'Ruleset Surgery: Custom Transactions Into the Ruleset',
screens:{
 d18use:{kind:'gui:alv',title:'Transaction usage',heading:'SUIM: usage of the training custom transactions',cols:['Transaction','Description','Executions, 90 days','Pair with'],rows:[{v:['ZMIGO_POST','Post goods receipt','212','Counterpart: ZMIGO_DISP']},{v:['ZMIGO_DISP','Display goods receipt','97','Display only']},{v:['ZVEN_APP','Approve vendor invoice','0','Not used'],cls:'bad'}]},
 d18fn:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',heading:'SoD Rules: function GR01 Post Goods Receipt',sel:false,cols:['Transaction','Authorization object check','Status'],rows:[{v:['MIGO','M_MSEG_BWA','Existing']},{v:['MB01','M_MSEG_BWA','Existing']},{v:['ZMIGO_POST','M_MSEG_BWA','Added today'],cls:'hl'}]},
 d18risk:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',heading:'Risk P004: goods receipt against invoice approval',sel:false,cols:['Risk','Level','Owner','Functions'],rows:[{v:['P004','Medium','Meera Iyer (Procurement)','GR01 and AP02']}]},
 d18test:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',heading:'Risk analysis, the three test users',sel:false,cols:['User','Holds','Expected','Result'],rows:[{v:['TRN_T1','Both sides','Flag','Violation reported']},{v:['TRN_T2','One side only','Silent','No violation']},{v:['TRN_T3','Clean','Silent','No violation']}]},
 d18gqp:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',sys:'GQP',heading:'GQP after ruleset import: same three tests',sel:false,cols:['User','Expected','Result'],rows:[{v:['TRN_T1','Flag','Violation reported']},{v:['TRN_T2','Silent','No violation']},{v:['TRN_T3','Silent','No violation']}]},
 d18cr:{kind:'web:notes',app:'Change request draft',heading:'Production change request',when:'Trainer signs as risk owner',areas:[{id:'q1',label:'Business justification',h:44},{id:'q2',label:'Risk owner approval block',h:30},{id:'q3',label:'Test evidence and fallback plan',h:50}]}
},
pops:{},
steps:[
{title:'Harvest the custom transactions',do:'In S4Q use SUIM to check usage of the training custom transactions. Confirm which are actually used. For display-only ones, note their change counterparts.',acts:[{go:'easy',say:'Day eighteen. Extend the segregation of duties ruleset. First, find out what is really used.'}].concat(TX('SUIM','d18use'),[
 {hl:['r0','r1'],say:'Two custom transactions are used. One posts, one only displays.'},
 {hl:['r2'],say:'The third has no executions. Note it, and do not spend time on it.'},
 {hl:['r1c3'],say:'For the display one, note its change counterpart, so it is paired later.'}])},
{title:'Map to functions',do:'In GDD, open the ruleset workbench. Find the function the Z transaction belongs to and add it with the authorization object check. If a new function is truly needed, draft it and stop for your trainer.',acts:[{go:'d18fn',say:'In the ruleset workbench, find the function this transaction belongs to: post goods receipt.'},
 {hl:['r0','r1'],say:'The standard transactions are already there, with an authorization object check.'},
 {hl:['r2'],say:'Add the custom transaction, with the same check. Without the check, detection would flag people who hold the transaction but have no authority.'},
 {say:'If you decide a new function is needed, only draft it. A new function needs risk owner review in real life, so stop and show your trainer.'}]},
{title:'Assign to a risk',do:'Add the function to an existing Medium risk. Verify the risk has a named owner. No owner, no activation.',acts:[{go:'d18risk',say:'Put the function into an existing medium risk.'},
 {hl:['r0c2'],say:'This risk has a named owner, a person. The rule is simple: no owner, no activation.'}]},
{title:'Three for three test',do:'Build three test users in GQP: both sides of the risk, one side only, and clean. Run risk analysis for each. All three must behave as expected. Screenshot each result.',acts:[{go:'d18test',say:'Three test users, three expectations.'},
 {hl:['r0'],say:'The user with both sides must be flagged.'},
 {hl:['r1','r2'],say:'One side only must stay silent, and a clean user must stay silent.'},
 {say:'All three must behave as expected. If the one side user is flagged, your rule is too broad. Screenshot each result.'}]},
{title:'Transport and retest',do:'Export the ruleset, import it into GQP, and rerun the three tests there. Confirm identical behaviour. Write the transport and import evidence.',acts:[{go:'d18gqp',say:'Export the ruleset and import it into the next system, then rerun the same three tests.'},
 {hl:['r0','r1','r2'],say:'Identical behaviour is the proof. Write the transport and import evidence, with times and the names of the people involved.'}]},
{title:'The real world paper',do:'Draft the change request for production: business justification, risk owner approval block, test evidence and fallback plan. The trainer signs as the risk owner.',acts:[{go:'d18cr',type:{f:'q1',s:'Custom transaction ZMIGO_POST is used 212 times in 90 days but is not in the ruleset, so conflicts go undetected.'},say:'The justification: a transaction people use that the ruleset cannot see.'},
 {type:{f:'q2',s:'Risk owner: Meera Iyer, Procurement. Signature and date.'},say:'The approval block, for the risk owner.'},
 {type:{f:'q3',s:'Three for three test evidence attached. Fallback: re-import the previous ruleset version.'},say:'Test evidence attached, and a fallback plan. Your trainer signs as the pretend risk owner.'}]}
]};
window.WD.days[18]=day;if(window.SIM)window.SIM.add(day);})();
