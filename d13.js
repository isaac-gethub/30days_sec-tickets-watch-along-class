(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:13,title:'Technical Users and RFC Hygiene',
screens:{
 d13sm59:{kind:'gui:alv',title:'RFC Destinations',heading:'SM59: destinations in S4Q',cols:['Destination','Type','Target','Stored user'],rows:[{v:['GRC_RFC_QAS','3','halden-grcq','RFC_GRC_QAS']},{v:['MM_FEED_RFC','3','halden-mmq','RFC_MM_FEED']},{v:['BW_EXTRACT','3','halden-bwq','TPATEL']}]},
 d13prod:{kind:'gui:alv',title:'Users by Complex Selection',sys:'S4P',heading:'S4P (read-only): user type of stored RFC users',cols:['Destination','User','User type','Verdict'],rows:[{v:['GRC_RFC_PRD','RFC_GRC_PRD','System','Correct']},{v:['MM_FEED_PRD','RFC_MM_PRD','System','Correct']},{v:['BW_EXTRACT_PRD','TPATEL','Dialog','Red flag: dialog user in an RFC'],cls:'bad'}]},
 d13find:{kind:'web:notes',app:'Finding list for Basis',heading:'RFC finding',when:'Do not fix production today',areas:[{id:'f1',label:'Destination, user, type',h:36},{id:'f2',label:'Recommended fix and owner',h:48}]},
 d13su01:{kind:'gui:form',title:'Maintain Users',heading:'SU01: create TRN_RFC_USER',top:[{id:'u',label:'User',value:'TRN_RFC_USER'}],tabs:[{id:'logd',label:'Logon data'},{id:'role',label:'Roles'}],tabFields:{logd:[{id:'ut',label:'User type',value:''},{id:'pw',label:'Initial password',value:''}],role:[{id:'ro',label:'Role',value:'Z_TRN_RFC_MIN'}]},tb:[{id:'save',label:'Save'}]},
 d13srfc:{kind:'gui:alv',title:'Role: authorizations',heading:'PFCG: S_RFC in Z_TRN_RFC_MIN',cols:['Object','Field','Value'],rows:[{v:['S_RFC','RFC_TYPE','FUGR']},{v:['S_RFC','RFC_NAME','Z_TRN_FUNCS (one function group)']},{v:['S_RFC','ACTVT','16 (execute)']}]},
 d13new:{kind:'gui:form',title:'RFC Destination',heading:'SM59: create TRN_RFC_QAS',top:[{id:'dn',label:'RFC destination',value:''},{id:'dt',label:'Connection type',value:'3  ABAP connection'}],tabs:[{id:'tech',label:'Technical settings'},{id:'logon',label:'Logon & security'}],tabFields:{tech:[{id:'th',label:'Target host',value:''}],logon:[{id:'lu',label:'User',value:''}]},tb:[{id:'ct',label:'Connection test'},{id:'at',label:'Authorization test'},{id:'sv',label:'Save'}]},
 d13at:{kind:'gui:log',title:'Authorization test',heading:'Authorization test TRN_RFC_QAS',head:['Result'],lines:[{t:'Missing authorization: S_RFC, FUGR, Z_TRN_FUNCS, execute',cls:'bad'}]},
 d13pfud:{kind:'gui:sel',title:'PFUD',heading:'PFUD: user master comparison',fields:[{id:'pu',label:'User',value:''}],tb:[{id:'exec',label:'Execute (F8)'}]},
 d13job:{kind:'gui:alv',title:'Job Overview',heading:'SM37: scheduled PFUD job',cols:['Job','Frequency','Last run','Status'],rows:[{v:['SAP_USER_COMPARE_PFUD','Daily','Missing for 12 days','Not scheduled'],cls:'bad'}]}
},
pops:{d13ok:{title:'Connection tests',lines:['Connection test: OK','Authorization test: OK'],buttons:[{id:'okp',label:'Close'}]}},
steps:[
{title:'Inventory the destinations',do:'S4Q, SM59: list destinations. For each, note the RFC type, target and stored user. Export the list.',acts:[{go:'easy',say:'Day thirteen. Technical users. First, know what exists.'}].concat(TX('SM59','d13sm59'),[
 {hl:['r0','r1'],say:'Each destination has a technical user stored, one user per connection.'},
 {hl:['r2c3'],say:'This one stores a named person, a dialog user. Note it. We will see why it matters.'},
 {say:'Export the list: destination, type, target, stored user.'}])},
{title:'The dialog-user hunt',do:'S4P read-only: for stored users on production destinations, check the user TYPE. Dialog in an RFC is a red flag; System is correct. Write the finding list for Basis. Do not fix production.',acts:[{go:'d13prod',say:'Now production, read-only. Check the user type of every stored user.'},
 {hl:['r0c2','r1c2'],say:'System users. That is correct for a connection between systems.'},
 {hl:['r2'],say:'A dialog user stored in a connection. When that person leaves, or changes their password, the connection breaks. Or worse, the connection runs with a human level of access.'},
 {go:'d13find',type:{f:'f1',s:'BW_EXTRACT_PRD, stored user TPATEL, user type Dialog'},say:'Write the finding: destination, user, type.'},
 {type:{f:'f2',s:'Replace with a system user, least privilege. Owner: Basis team.'},say:'The recommended fix and an owner. You do not fix production today.'}]},
{title:'Build the compliant pattern',do:'Create system user TRN_RFC_USER: User type System, password per policy, a least-privilege role. Read the S_RFC restrictions in PFCG and understand why S_RFC breadth is remote SAP_ALL.',acts:[{go:'easy',say:'Now build the correct pattern, with a new training user.'}].concat(TX('SU01','d13su01'),[
 {type:{f:'ut',s:'System'},say:'User type: system. No interactive logon, so nobody can sign in as this user.'},
 {type:{f:'pw',s:'••••••••'},say:'A password that follows policy, stored where your trainer designates, not in an email.'},
 {click:'tab-role',then:{p:{tab:'role'}},say:'And a least-privilege role from your trainer.'},
 {click:'save',then:{status:['s','User TRN_RFC_USER saved']},say:'Save.'},
 {go:'d13srfc',say:'Read the S_RFC object in that role.'},
 {hl:['r1'],say:'The role allows one function group, not star. A broad S RFC allows any function to be called remotely. That is remote S A P all.'}])},
{title:'Create the destination and test it',do:'SM59: create a type 3 destination to your QAS, enter the Technical Settings and Logon data with TRN_RFC_USER, save, then Connection Test and Authorization Test. Both green.',acts:[{go:'d13new',say:'Create the destination.'},
 {type:{f:'dn',s:'TRN_RFC_QAS'},say:'The name.'},
 {type:{f:'th',s:'halden-s4q.internal'},say:'The target host.'},
 {click:'tab-logon',then:{p:{tab:'logon'}},say:'On the logon tab, enter the new technical user.'},
 {type:{f:'lu',s:'TRN_RFC_USER'},say:'The system user we just built.'},
 {click:'sv',then:{status:['s','Destination saved']},say:'Save.'},
 {click:'ct',then:{popup:'d13ok'},say:'Run the connection test, and then the authorization test. Both must be green.'}]},
{title:'Least-privilege demo',do:'With your trainer, temporarily remove one needed authorization from the role, regenerate, re-run the Authorization Test, watch it fail. Restore. Write the lesson.',acts:[{go:'d13at',say:'Now see what least privilege feels like when it bites.'},
 {hl:['l0'],say:'Your trainer removed the function group from the role. The authorization test fails and names exactly the missing object.'},
 {say:'Restore it, retest, and write the lesson: this is why RFC roles are scoped one function group at a time. When something is missing, the error tells you exactly what.'}]},
{title:'PFUD mastery',do:'SU01 on a test user with a stale profile: run PFUD, verify the buffer refreshed after log off and on. Find the scheduled PFUD job in SM37, or write the recommendation if it is missing.',acts:[{go:'easy',say:'Last: stale user buffers. A role change that does not seem to take effect.'}].concat(TX('PFUD','d13pfud'),[
 {type:{f:'pu',s:'TRAIN02'},say:'Enter the test user your trainer prepared.'},
 {click:'exec',then:{status:['s','User master comparison completed']},say:'Execute the comparison, then have the user log off and on.'},
 {go:'d13job',hl:['r0'],say:'Then look for the scheduled job in S M thirty-seven. Here it has not run for twelve days. Write the recommendation: schedule it daily.'}])}
]};
window.WD.days[13]=day;if(window.SIM)window.SIM.add(day);})();
