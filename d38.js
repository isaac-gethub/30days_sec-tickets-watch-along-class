/* Module 2, Unit 4: HANA Database Security. */
(function(){window.WD=window.WD||{days:{}};
var day={n:38,title:'HANA Database Security',
screens:{
 m4lay:{kind:'nw:grid',app:'Two layers',heading:'The same system has two sets of users',sel:false,cols:['Layer','Who logs on','Managed with','Controls'],rows:[{v:['Application (S/4HANA)','Business users, through SAP GUI and Fiori','SU01 and PFCG','What a person may do in SAP']},{v:['Database (HANA)','Administrators, the SAP system itself, reporting tools','HANA cockpit and SQL','What a connection may read or change in the tables']}]},
 m4usr:{kind:'nw:grid',app:'SAP HANA cockpit',heading:'Database users in the S4Q tenant',sel:false,cols:['User','Kind','Purpose','Status'],rows:[{v:['SYSTEM','Built-in superuser','Initial setup only','Active'],cls:'bad'},{v:['SAPHANADB','Schema owner','The S/4HANA system connects with this user','Active']},{v:['_SYS_REPO','Internal','Owned by the database itself','Active']},{v:['JBROWN_DBA','Named administrator','Database administration','Active']},{v:['RPT_FINANCE','Restricted reporting user','Finance reporting tool','Active']}]},
 m4prv:{kind:'nw:grid',app:'Privilege types',heading:'Five kinds of privilege in HANA',sel:false,cols:['Kind','Controls','Example'],rows:[{v:['System privilege','Administration tasks','USER ADMIN, ROLE ADMIN, AUDIT ADMIN, BACKUP ADMIN']},{v:['Object privilege','Tables, views and schemas','SELECT on schema SAPHANADB']},{v:['Analytic privilege','Which rows a user sees in a view','Company code 1000 only']},{v:['Package privilege','Repository content','Read a development package']},{v:['Application privilege','Functions of a HANA application','Start a monitoring application']}]},
 m4rol:{kind:'nw:grid',app:'SAP HANA cockpit',heading:'Roles: grant roles, never single privileges',sel:false,cols:['Role','Contains','Granted to'],rows:[{v:['Z_HANA_SECURITY_ADMIN','USER ADMIN, ROLE ADMIN','Security team']},{v:['Z_HANA_AUDITOR','AUDIT ADMIN, read on the audit log','Internal audit']},{v:['Z_HANA_MONITOR','CATALOG READ, monitoring views','Basis team']},{v:['Z_HANA_FIN_REPORT','SELECT on finance views, analytic privilege for company code 1000','RPT_FINANCE']}]},
 m4eff:{kind:'gui:alv',title:'SQL console',heading:"SELECT * FROM EFFECTIVE_PRIVILEGES WHERE USER_NAME = 'RPT_FINANCE'",cols:['Privilege','Kind','Comes from','Granted by'],rows:[{v:['SELECT on finance views','Object','Role Z_HANA_FIN_REPORT','Security team']},{v:['Company code 1000','Analytic','Role Z_HANA_FIN_REPORT','Security team']},{v:['DATA ADMIN','System','Granted directly to the user','SYSTEM'],cls:'bad'}]},
 m4pol:{kind:'nw:grid',app:'SAP HANA cockpit',heading:'Audit policies in the S4Q tenant',sel:false,cols:['Policy','Records','Status'],rows:[{v:['Z_AUD_USER_CHANGES','Create, change and drop user','Enabled']},{v:['Z_AUD_PRIVILEGE_GRANTS','Grant and revoke of privileges and roles','Enabled']},{v:['Z_AUD_SYSTEM_LOGON','Every connection by user SYSTEM','Enabled']},{v:['Z_AUD_AUDIT_CONFIG','Changes to the audit settings themselves','Disabled'],cls:'bad'}]},
 m4log:{kind:'gui:alv',title:'Audit trail',heading:'Audit trail: policy Z_AUD_PRIVILEGE_GRANTS, last 30 days',cols:['Time','Acting user','Statement','Policy'],rows:[{v:['18.11.2026 22:41','SYSTEM','GRANT DATA ADMIN TO RPT_FINANCE','Z_AUD_PRIVILEGE_GRANTS'],cls:'bad'},{v:['20.11.2026 09:12','JBROWN_DBA','GRANT Z_HANA_MONITOR TO KLEE_BASIS','Z_AUD_PRIVILEGE_GRANTS']}]},
 m4fnd:{kind:'web:notes',app:'Finding',heading:'HANA database security: finding and fix',when:'Fact, risk, fix',areas:[{id:'f1',label:'Fact',h:60},{id:'f2',label:'Risk',h:44},{id:'f3',label:'Fix, in order',h:90}]}
},
pops:{},
steps:[
{title:'Two layers of users',do:'Read the two-layer table. Note who logs on to each layer, which tool manages it, and what it controls.',acts:[
 {go:'m4lay',say:'Unit four. Under every S slash four hana system sits a hana database, and the database has its own users. Adverts ask for this by name.'},
 {hl:['r0'],say:'The application layer is what you know. Business users, managed with S U zero one and PFCG.'},
 {hl:['r1'],say:'The database layer is separate. Administrators, reporting tools, and the SAP system itself connect here. A person with database access can read tables directly, and your roles do not stop them.'}]},
{title:'The users that exist',do:'Open the user list of the S4Q tenant in the HANA cockpit. For each user note the kind, the purpose and whether it should be active.',acts:[
 {go:'m4usr',say:'Open the database user list in the hana cockpit.'},
 {hl:['r1','r2'],say:'The schema owner is the user the SAP system connects with. The internal user belongs to the database. You do not change either of them.'},
 {hl:['r3','r4'],say:'A named administrator, and a restricted user for a reporting tool. Named users are what you want: one person, or one tool, each.'},
 {hl:['r0'],say:'And the built-in superuser, still active. It is for initial setup only. After setup it should be deactivated, because nobody can tell who used it.'}]},
{title:'The five kinds of privilege',do:'Learn the five privilege kinds. For each, note what it controls and one example.',acts:[
 {go:'m4prv',say:'Hana does not use authorization objects. It uses privileges, and there are five kinds.'},
 {hl:['r0'],say:'System privileges are for administration. User admin, role admin, audit admin.'},
 {hl:['r1'],say:'Object privileges control tables, views and schemas. Select on a schema lets a user read every table in it.'},
 {hl:['r2'],say:'Analytic privileges control which rows a user sees. This is how a finance user sees one company code and not another.'},
 {hl:['r3','r4'],say:'Package and application privileges cover development content and hana applications. You will meet them less often.'}]},
{title:'Roles, not single privileges',do:'Read the role list. Check that each role fits one job and that privileges reach users only through roles.',acts:[
 {go:'m4rol',say:'The rule is the same as in SAP. Put privileges into roles, and grant roles to users. Never grant a single privilege to a person.'},
 {hl:['r0','r1'],say:'Security administration and auditing are separate roles. The people who grant access should not be able to change the audit log.'},
 {hl:['r2'],say:'The monitoring role lets the basis team look, without changing data.'},
 {hl:['r3'],say:'The reporting role gives the finance tool select on finance views, limited to one company code by an analytic privilege.'}]},
{title:'Find the excessive privilege',do:'Query the effective privileges of RPT_FINANCE. Compare them with the role. Find anything granted directly and note who granted it.',acts:[
 {go:'m4eff',say:'Now test a user. Effective privileges show everything a user really has, from every source.'},
 {hl:['r0','r1'],say:'Two entries come from the reporting role. These are expected.'},
 {hl:['r2'],say:'The third does not. Data admin, granted directly to the user, by the superuser. Data admin can change table structures. A reporting tool must never have it.'}]},
{title:'Read the audit set-up and the trail',do:'Open the audit policies. Check which actions are recorded and which policy is disabled. Then find the grant in the audit trail.',acts:[
 {go:'m4pol',say:'Who did it, and when? That depends on auditing. Open the audit policies.'},
 {hl:['r0','r1','r2'],say:'User changes, privilege grants, and every logon by the superuser are recorded. Good.'},
 {hl:['r3'],say:'But changes to the audit settings are not recorded. Someone could switch a policy off and leave no trace. That is a second finding.'},
 {go:'m4log',hl:['r0'],say:'Now the trail. Here is the grant: late in the evening, by the superuser. The log proves it happened, but not which person did it, because the account is shared.'},
 {hl:['r1'],say:'Compare it with a normal grant: a named administrator, granting a role. That is what every line should look like.'}]},
{title:'Write the finding and the fix',do:'Write the finding: the fact, the risk, and the fix in the order it must be done.',acts:[
 {go:'m4fnd',type:{f:'f1',s:'RPT_FINANCE holds DATA ADMIN, granted directly by SYSTEM on 18.11.2026 at 22:41. SYSTEM is active and shared.'},say:'Write it up. The fact first, with the date and the statement from the log.'},
 {type:{f:'f2',s:'A reporting account can change table structures, and the grant cannot be traced to a person.'},say:'Then the risk, in one sentence a manager understands.'},
 {type:{f:'f3',s:'1. Revoke DATA ADMIN from RPT_FINANCE.\n2. Deactivate SYSTEM; keep an emergency procedure to reactivate it.\n3. Enable the audit policy for audit configuration changes.'},say:'And the fix, in order. Remove the privilege, deactivate the shared superuser, and close the audit gap. That is the end of unit four, and of part A.'}]}
]};
window.WD.days[38]=day;})();
