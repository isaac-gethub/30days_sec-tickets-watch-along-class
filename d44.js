/* Module 2, Unit 10: RISE and Cloud ERP Security. */
(function(){window.WD=window.WD||{days:{}};
var F='S/4HANA Cloud: Fiori launchpad';
var day={n:44,title:'RISE and Cloud ERP Security',
screens:{
 m10resp:{kind:'nw:grid',app:'Responsibility matrix',heading:'Who does what, in three ways of running S/4HANA',sel:false,cols:['Task','On premise','RISE, private cloud','Public cloud'],rows:[{v:['Servers, operating system, database','You','SAP','SAP']},{v:['Kernel, patches, technical basis','You','SAP, on request','SAP']},{v:['Roles and authorizations','You','You','You']},{v:['Users, joiners and leavers','You','You','You']},{v:['SoD rules and access reviews','You','You','You']},{v:['Reading the security audit log','You','You','You']}]},
 m10srv:{kind:'nw:grid',app:'RISE: service requests',heading:'Things you now ask SAP to do',sel:false,cols:['Need','On premise you would','Under RISE'],rows:[{v:['Change a security profile parameter','Change it in RZ10','Raise a service request; SAP applies it']},{v:['Read an operating system log','Log on to the server','Not available; ask for an extract']},{v:['Direct database access','Create a database user','Restricted; request with a reason']},{v:['Apply security notes','Plan and apply them','Agree a schedule with SAP; you still test']}]},
 m10map:{kind:'nw:grid',app:'Vocabulary',heading:'Public cloud: the same ideas with new names',sel:false,cols:['On premise','Public cloud','Difference'],rows:[{v:['PFCG role','Business role','Built in a Fiori app, from catalogs']},{v:['Transactions and authorization objects','Business catalog','Delivered by SAP; you cannot change what is inside']},{v:['Organisation levels','Restrictions','Set for read and for write, separately']},{v:['SU01','Maintain Business Users','A user must first exist as an employee or business partner']},{v:['Technical user','Communication user','Used only inside a communication arrangement']}]},
 m10role:{kind:'nw:grid',app:F,heading:'Maintain Business Roles: BR_AP_ACCOUNTANT',sel:false,cols:['Part','Value','Check'],rows:[{v:['Business catalog','Accounts payable: supplier invoice processing','Fits the job']},{v:['Business catalog','Accounts payable: payments','Conflict with invoice processing'],cls:'bad'},{v:['Write restriction, company code','1000','Fits the job']},{v:['Read restriction, company code','Unrestricted','Sees every company code'],cls:'bad'}]},
 m10dep:{kind:'nw:grid',app:F,heading:'After the release upgrade: deprecated business catalogs',sel:false,cols:['Deprecated catalog','Successor','Business roles affected'],rows:[{v:['Accounts payable: manage payment blocks (old)','Accounts payable: payment blocks','BR_AP_ACCOUNTANT, BR_AP_MANAGER'],cls:'bad'},{v:['Master data: supplier display (old)','Master data: business partner display','BR_BUYER'],cls:'bad'}]},
 m10com:{kind:'nw:grid',app:F,heading:'Communication arrangements',sel:false,cols:['Arrangement','Communication user','Authentication','Last used'],rows:[{v:['Bank statement import','CU_BANK_IN','Certificate','Today']},{v:['Payroll posting from HR','CU_HR_POSTING','Certificate','Yesterday']},{v:['Legacy sales upload','CU_LEGACY_SD','Password, set 2023','14 months ago'],cls:'bad'}]},
 m10note:{kind:'web:notes',app:'Your notebook',heading:'What changes for me under RISE and in public cloud',when:'End of the unit',areas:[{id:'r1',label:'What stays my job',h:50},{id:'r2',label:'What I can no longer do myself',h:50},{id:'r3',label:'What I must do after every upgrade',h:50}]}
},
pops:{},
steps:[
{title:'Who does what',do:'Read the responsibility matrix. For each task note who owns it on premise, under RISE, and in public cloud.',acts:[
 {go:'m10resp',say:'Unit ten. Many companies now run S slash four hana under a RISE contract, or in the public cloud. People assume SAP then handles security. Look at who really does what.'},
 {hl:['r0','r1'],say:'Servers, database, kernel and patches move to SAP. That part is true.'},
 {hl:['r2','r3'],say:'Roles and users do not move. They are yours in all three models.'},
 {hl:['r4','r5'],say:'So are SoD rules, access reviews, and reading the audit log. The auditor still comes to you. Learn this table. Clients get it wrong, and you will have to correct them politely.'}]},
{title:'What you now request from SAP',do:'Read the service request table for RISE. For each need, note what you would do on premise and what you do now.',acts:[
 {go:'m10srv',say:'Under RISE in the private cloud, PFCG and S U zero one work as before. What changes is everything below the application.'},
 {hl:['r0'],say:'A security profile parameter. You no longer change it. You raise a service request, and SAP applies it.'},
 {hl:['r1','r2'],say:'Operating system logs and direct database access are closed or restricted. Plan for that before an audit asks for them.'},
 {hl:['r3'],say:'Security notes are applied on a schedule agreed with SAP. You still test your roles afterwards. Allow lead time. A request is not instant.'}]},
{title:'Public cloud vocabulary',do:'Learn the five public cloud terms and the on-premise idea each replaces. Note the difference for each.',acts:[
 {go:'m10map',say:'The public cloud is a bigger change. There is no PFCG and no S U zero one. But the ideas are the ones you know.'},
 {hl:['r0','r1'],say:'A business role replaces the PFCG role. You build it from business catalogs, which SAP delivers. You cannot open a catalog and change what is inside.'},
 {hl:['r2'],say:'Restrictions replace organisation levels. They are set separately for reading and for writing.'},
 {hl:['r3','r4'],say:'Business users replace S U zero one users, and communication users replace technical users.'}]},
{title:'Review a business role',do:'Open BR_AP_ACCOUNTANT in Maintain Business Roles. Check the catalogs for a conflict and the read and write restrictions.',acts:[
 {go:'m10role',say:'Review a business role the way you would review a PFCG role.'},
 {hl:['r0','r1'],say:'Two catalogs. Invoice processing, and payments. Entering invoices and paying them, in one role. That is a conflict, built in.'},
 {hl:['r2'],say:'The write restriction is company code one thousand. Good.'},
 {hl:['r3'],say:'But the read restriction is unrestricted. The accountant can display every company code. People set the write side carefully and forget the read side.'}]},
{title:'Handle deprecated catalogs',do:'After the release upgrade, open the list of deprecated business catalogs. For each, note the successor and the roles you must change.',acts:[
 {go:'m10dep',say:'In the public cloud, SAP upgrades the system on a fixed schedule. Each upgrade can replace business catalogs.'},
 {hl:['r0','r1'],say:'Two catalogs are now deprecated, each with a successor. Three business roles still use the old ones.'},
 {hl:['r0'],say:'A deprecated catalog still works for a while, then it is removed, and users lose the apps. This check is a fixed task after every upgrade. Put it in your calendar.'}]},
{title:'Check the communication users',do:'Open the communication arrangements. For each, note the user, the authentication method and when it was last used.',acts:[
 {go:'m10com',say:'Last, the integrations. In module one you hunted technical users with passwords. Here they are called communication users.'},
 {hl:['r0','r1'],say:'Two arrangements use certificates, and are used every day.'},
 {hl:['r2'],say:'One uses a password set three years ago, and has not been used for fourteen months. Unused, with an old password. Ask the owner, then deactivate the arrangement.'}]},
{title:'Write what changes for you',do:'Write three notes: what stays your job, what you can no longer do yourself, and what you must do after every upgrade.',acts:[
 {go:'m10note',type:{f:'r1',s:'Roles, users, SoD rules, access reviews and reading the audit log.'},say:'Write it in your own words. What stays your job.'},
 {type:{f:'r2',s:'Profile parameters, operating system and database access, and applying notes. These go through SAP by service request.'},say:'What you can no longer do yourself.'},
 {type:{f:'r3',s:'Check deprecated catalogs, update the business roles, and retest the key jobs.'},say:'And what you do after every upgrade. That is the end of unit ten.'}]}
]};
window.WD.days[44]=day;})();
