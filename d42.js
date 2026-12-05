/* Module 2, Unit 8: BTP, Identity Authentication and Identity Provisioning. */
(function(){window.WD=window.WD||{days:{}};
var B='SAP BTP cockpit',A='Identity Authentication: administration',P='Identity Provisioning';
var day={n:42,title:'BTP, Identity Authentication and Identity Provisioning',
screens:{
 m8str:{kind:'nw:grid',app:B,heading:'Halden on the Business Technology Platform',sel:false,cols:['Level','Halden has','Security set here'],rows:[{v:['Global account','Halden Industries','Who may create and delete subaccounts']},{v:['Subaccount','DEV, QAS and PRD','Users, role collections and the trusted identity provider']},{v:['Application','Work Zone launchpad, integration, extensions','The roles each application offers']}]},
 m8chain:{kind:'nw:grid',app:B,heading:'How access is built in a subaccount',sel:false,cols:['Piece','Example','Compare with SAP on premise'],rows:[{v:['Role','Workzone_Admin, delivered by the application','An authorization, delivered by SAP']},{v:['Role collection','ZRC_WORKZONE_ADMIN, built by you','A PFCG role']},{v:['Assignment','To a user, or better, to a group','The user assignment in SU01']}]},
 m8usr:{kind:'nw:grid',app:B,sys:'PRD',heading:'Subaccount PRD: users and their role collections',sel:false,cols:['User','Identity provider','Role collection','Assigned'],rows:[{v:['k.lee@halden.example','Halden identity tenant','ZRC_WORKZONE_ADMIN','Through group']},{v:['d.mensah@halden.example','Halden identity tenant','ZRC_INTEGRATION_MONITOR','Through group']},{v:['j.smith@gmail.example','Default identity provider','Subaccount Administrator','Directly'],cls:'bad'},{v:['p.novak@halden.example','Halden identity tenant','Subaccount Administrator','Directly'],cls:'bad'}]},
 m8trust:{kind:'nw:grid',app:B,sys:'PRD',heading:'Trust configuration',sel:false,cols:['Identity provider','Used for','Status'],rows:[{v:['Halden identity tenant (Identity Authentication)','Business users and administrators','Active']},{v:['Default identity provider (SAP ID service)','Anyone with a personal SAP account','Active for user logon'],cls:'bad'}]},
 m8ias:{kind:'nw:grid',app:A,heading:'Application: BTP subaccount PRD',sel:false,cols:['Setting','Value'],rows:[{v:['Who can log on','Members of the Halden corporate directory']},{v:['Authentication','Forwarded to the corporate identity provider']},{v:['Second factor','Required for the group BTP_PRD_ADMINS']},{v:['Attribute sent to the application','Groups']}]},
 m8map:{kind:'nw:grid',app:B,sys:'PRD',heading:'Role collection mappings',sel:false,cols:['Group sent by the identity tenant','Role collection'],rows:[{v:['BTP_PRD_WORKZONE_ADMIN','ZRC_WORKZONE_ADMIN']},{v:['BTP_PRD_INTEGRATION_MONITOR','ZRC_INTEGRATION_MONITOR']},{v:['BTP_PRD_ADMINS','Subaccount Administrator']}]},
 m8ips:{kind:'nw:grid',app:P,heading:'Job log: SuccessFactors to the identity tenant',sel:false,cols:['Measure','Count','Note'],rows:[{v:['Users read from the source','412','']},{v:['Users written to the target','409','']},{v:['Failed','3','Mandatory attribute e-mail is empty'],cls:'bad'},{v:['Run','Scheduled, every 60 minutes','Last run 13:00']}]},
 m8note:{kind:'web:notes',app:'Your notebook',heading:'BTP PRD: findings and fixes',when:'End of the unit',areas:[{id:'t1',label:'Findings',h:70},{id:'t2',label:'Fixes, in order',h:90}]}
},
pops:{},
steps:[
{title:'How the platform is organised',do:'Read the three levels: global account, subaccount and application. Note what security is set at each.',acts:[
 {go:'m8str',say:'Unit eight. The business technology platform is where SAP cloud extensions, integration and the central launchpad run. Its security model is different from everything in module one.'},
 {hl:['r0'],say:'At the top, the global account. Its administrators can create and delete everything below.'},
 {hl:['r1'],say:'Below it, subaccounts. Halden has three, like a development, quality and production system. Most of your work happens here.'},
 {hl:['r2'],say:'And inside a subaccount, applications. Each application brings its own roles.'}]},
{title:'Role, role collection, assignment',do:'Learn the three pieces of access in a subaccount and the on-premise idea each one matches.',acts:[
 {go:'m8chain',say:'Three pieces, and you can map each one to what you know.'},
 {hl:['r0'],say:'A role is delivered by the application. You do not build it. Think of it as a ready made authorization.'},
 {hl:['r1'],say:'A role collection is what you build. You put roles into it, by job. This is your PFCG role.'},
 {hl:['r2'],say:'Then you assign the role collection. To a user directly, or, much better, to a group.'}]},
{title:'Review the production users',do:'Open the user list of subaccount PRD. For each user note the identity provider and how the role collection is assigned. Mark what is wrong.',acts:[
 {go:'m8usr',say:'Review production. Four users.'},
 {hl:['r0','r1'],say:'These two come from the Halden identity tenant and get their access through a group. This is the pattern you want.'},
 {hl:['r3'],say:'This one is a Halden user, but holds subaccount administrator directly. No group, so no request and no review ever sees it.'},
 {hl:['r2'],say:'And this one is worse. A private e-mail address, logging on through the default provider, as a full administrator. When this person leaves Halden, nothing switches this access off.'}]},
{title:'Check the trust configuration',do:'Open the trust configuration. Note which identity providers the subaccount trusts and which should not be open for logon.',acts:[
 {go:'m8trust',say:'How could a private account log on at all? Open the trust configuration.'},
 {hl:['r0'],say:'The subaccount trusts the Halden identity tenant. Correct.'},
 {hl:['r1'],say:'But the default provider is still open for logon. Anyone with a personal SAP account can be given access. In production it should be closed for user logon, once your own administrators work through the Halden tenant.'}]},
{title:'Read the identity tenant settings',do:'Open the application entry for the subaccount in Identity Authentication. Note who can log on, the second factor rule and the attribute sent.',acts:[
 {go:'m8ias',say:'Now the Halden identity tenant itself. It sits between the users and every SAP cloud application.'},
 {hl:['r0','r1'],say:'It does not hold passwords for employees. It forwards the logon to the corporate directory, so a leaver disabled there is locked out here too.'},
 {hl:['r2'],say:'It demands a second factor for the administrator group.'},
 {hl:['r3'],say:'And it sends the groups of the user to the application. That one attribute is what makes group based access work.'}]},
{title:'Map groups to role collections',do:'Open the role collection mappings. Read which group gives which role collection.',acts:[
 {go:'m8map',say:'Back in the subaccount, the last link. Role collection mappings.'},
 {hl:['r0','r1'],say:'A group name arriving from the identity tenant gives a role collection. Nobody is assigned by hand.'},
 {hl:['r2'],say:'Even the administrator collection is given by a group. Add someone to the group through a request, and access follows. Remove them, and it goes.'}]},
{title:'Check provisioning and write up',do:'Read the Identity Provisioning job log from SuccessFactors to the identity tenant. Then write your findings and fixes for BTP PRD.',acts:[
 {go:'m8ips',say:'Where do the users in the identity tenant come from? Identity provisioning copies them from the HR system, every hour.'},
 {hl:['r0','r1'],say:'Four hundred twelve read, four hundred nine written.'},
 {hl:['r2'],say:'Three failed, because the e-mail is empty in HR. Those three people cannot log on to any cloud application. It looks like a security ticket, and the fix is in HR data.'},
 {go:'m8note',type:{f:'t1',s:'1. Two users hold Subaccount Administrator directly; one is a private account.\n2. Default identity provider is open for logon in PRD.\n3. Three HR records have no e-mail.'},say:'Write the findings.'},
 {type:{f:'t2',s:'1. Put the Halden administrators in group BTP_PRD_ADMINS and remove direct assignments.\n2. Remove the private account.\n3. Close the default provider for logon.\n4. Send the three records to HR.'},say:'And the fixes, in order. Move the real administrators to the group first, or you lock yourself out. That is the end of unit eight.'}]}
]};
window.WD.days[42]=day;})();
