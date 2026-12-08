(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:26,title:'Mass Provisioning: 60 Temps Without Regrets',
screens:{
 d26dirty:{kind:'nw:grid',app:'HR extract, dirty on purpose',heading:'Validate before anything else',sel:false,cols:['Employee','Manager','Contract end','Problem'],rows:[{v:['TMP_001','Anil Rao','31.01.2027','None']},{v:['TMP_017','Anil Rao','31.01.2027','Duplicate of TMP_016'],cls:'bad'},{v:['TMP_033','(blank)','31.01.2027','Missing manager'],cls:'bad'},{v:['TMP_041','Meera Iyer','(blank)','Missing end date'],cls:'bad'}]},
 d26ver:{kind:'nw:grid',app:'File store',heading:'Both versions filed',sel:false,cols:['File','Content','Date'],rows:[{v:['temps_v1_raw.xlsx','As received, 60 rows','04.12.2026']},{v:['temps_v2_corrected.xlsx','Corrected, 57 rows, 3 fixed','04.12.2026']},{v:['error_list.xlsx','Returned to HR','04.12.2026']}]},
 d26role:{kind:'nw:grid',app:'Role design',heading:'One composite role for all temps',when:'Trainer signs off before requests',sel:false,cols:['Item','Design'],rows:[{v:['Role','Z_TEMP_COMPOSITE, derived from the Day 8 pattern']},{v:['Content','Display heavy']},{v:['Scope','One plant']},{v:['Validity','Contract end date']}]},
 d26up:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',sys:'GQP',heading:'Request upload: one request per user',sel:false,cols:['Users','Evidence attached','Status'],rows:[{v:['57','Roster certification email','Submitted, in practice workflow']}]},
 d26diff:{kind:'nw:grid',app:'Mechanical verification',heading:'Extract against SUIM export',sel:false,cols:['Check','Result'],rows:[{v:['Count in extract','57']},{v:['Count in SUIM users by roles','57']},{v:['Sample of 5 compared','5 of 5 match']},{v:['Mismatches','0, proceed']}]},
 d26cliff:{kind:'nw:grid',app:'Expiry list',heading:'The cliff: every temp has an end',sel:false,cols:['Check','Result'],rows:[{v:['Temps without end validity','0']},{v:['Expiry list exported','Yes, 57 users, 31.01.2027']},{v:['Auto removal at validity end','Verified in config']},{v:['Calendar entry','Removals, 29.01.2027']}]},
 d26mail:{kind:'web:notes',app:'Welcome mail',heading:'Draft',when:'Before day one',areas:[{id:'w1',label:'Welcome mail',h:110}]}
},
pops:{},
steps:[
{title:'Validate the source data',do:'The trainer gives you a deliberately dirty HR extract: duplicates, missing managers, missing end dates. Validate, return the error list, get a corrected version. File both versions.',acts:[{go:'d26dirty',say:'Day twenty six. Sixty temporary workers arrive Monday. Never load what you have not validated.'},
 {hl:['r1'],say:'A duplicate.'},{hl:['r2'],say:'A missing manager.'},{hl:['r3'],say:'A missing end date. An access with no end date is access forever.'},
 {go:'d26ver',say:'Return the error list to HR, and file both versions, raw and corrected. Versioning is evidence.'}]},
{title:'Design the role',do:'One composite role for temps, display heavy, plant scoped, validity equal to contract end. Get the trainer sign off before building requests. Write the rule: no per user hand picking.',acts:[{go:'d26role',say:'One role for all of them.'},
 {hl:['r0','r1','r2','r3'],say:'Derived from the pattern you learned on day eight, display heavy, one plant, and valid until the contract ends.'},
 {say:'Get your trainer to sign off before you build a single request, and write the rule: no per user hand picking.'}]},
{title:'Upload the requests',do:'Create the ARM requests with the request upload mechanism: one per user, the roster certification email attached as evidence. Submit and process through the practice workflow.',acts:[{go:'d26up',say:'One request per user, created from the corrected file.'},
 {hl:['r0'],say:'The certification email from the roster owner is attached as evidence. Submit, and process through the practice workflow. On a real system, the bulk upload link depends on how G R C is set up. Where it is missing, requests are entered one at a time.'}]},
{title:'Execute and verify mechanically',do:'Provision, export SUIM users by roles, and diff against the extract: the count and a sample of five. Zero mismatches means proceed. Any mismatch means stop, find it, fix it, re diff.',acts:[{go:'d26diff',say:'Never trust that it worked. Compare it.'},
 {hl:['r0','r1'],say:'The count in your extract against the count in the user and role export.'},
 {hl:['r2','r3'],say:'Then a sample of five. Zero mismatches, you proceed. One mismatch, you stop, find it, fix it, and compare again.'}]},
{title:'The cliff',do:'Confirm every temp has an end validity, export the expiry list, and calendar the January removals. Verify ARM auto removal; if not configured, the calendar entries are the removal process.',acts:[{go:'d26cliff',say:'Sixty people arrive. In January, sixty accesses must disappear.'},
 {hl:['r0','r1'],say:'Every temp has an end date, and the expiry list is exported.'},
 {hl:['r2','r3'],say:'Verify the automatic removal is configured. If it is not, your calendar entries are the removal process.'}]},
{title:'The welcome mail',do:'Draft the welcome mail: a logon guide, the line that access expires on the contract end date, and who to call.',acts:[{go:'d26mail',type:{f:'w1',s:'Welcome. Your logon guide is attached. Your access expires on your contract end date, 31 January 2027. For help, call the service desk on ext 4100.'},say:'A logon guide, the expiry line, and who to call. Tell them on day one that it ends, so nobody is surprised.'}]}
]};
window.WD.days[26]=day;if(window.SIM)window.SIM.add(day);})();
