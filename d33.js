(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:33,title:'SAP BusinessObjects Security',
screens:{
 a3cmc:{kind:'nw:grid',app:'Central Management Console',heading:'Where everything is managed',sel:false,cols:['Area','What you find'],rows:[{v:['Users and Groups','People, groups, who is in them']},{v:['Folders','Reports, with rights set on each folder']},{v:['Access Levels','View, Schedule, View On Demand, Full Control']},{v:['Auditing','Sign in and report action records']}]},
 a3auth:{kind:'nw:grid',app:'Central Management Console',heading:'Authentication',sel:false,cols:['Method','How it works'],rows:[{v:['Enterprise','Users created inside BO']},{v:['Active Directory or LDAP','BO trusts the directory']},{v:['SAP','SAP roles mapped to BO groups']},{v:['Single sign on','SAML or Kerberos. If it fails for everyone, check certificates and trust first']}]},
 a3rights:{kind:'nw:grid',app:'Central Management Console',heading:'Effective rights: user ANNA on folder Sales Reports',sel:false,cols:['Source','Right','Result'],rows:[{v:['Group Sales Readers, on Sales','View: Granted','Flows down']},{v:['Group Contractors, on Sales Reports','View: Denied','Deny wins'],cls:'bad'},{v:['Effective right','View','Denied']}]},
 a3app:{kind:'nw:grid',app:'Central Management Console',heading:'Application rights for Web Intelligence',sel:false,cols:['Group','Edit queries','Export data','Create reports'],rows:[{v:['Readers','No','No','No']},{v:['Authors','Yes','Yes','Yes']},{v:['Administrators','Yes','Yes','Yes']}]},
 a3data:{kind:'nw:grid',app:'Data security',heading:'Which rows does a person see?',sel:false,cols:['Design','Where rows are restricted'],rows:[{v:['Each user passed through to BW as themselves','BW analysis authorizations (see add-on 2)']},{v:['Shared technical user to BW','Must be built in BO: data security profiles in the universe'],cls:'bad'}]},
 a3chk:{kind:'web:talk',app:'Troubleshooting',heading:'I cannot see my report',when:'Work down the checklist'},
 a3hard:{kind:'nw:grid',app:'Hardening checklist',heading:'Administrator and audit',sel:false,cols:['Item','Status'],rows:[{v:['Built in Administrator: strong password, few users','Done']},{v:['Named admin account for each person','Done']},{v:['Administrator group membership reviewed','Done']},{v:['Auditing turned on','Done']}]}
},
pops:{},
steps:[
{title:'What BusinessObjects is',do:'Find the Central Management Console: users and groups, folders, access levels, auditing.',acts:[{go:'a3cmc',say:'Add on three. The reporting platform called BusinessObjects. People open reports in a web portal. Behind it a server stores users, groups, folders and every right.'},
 {hl:['r0','r1','r2'],say:'The Central Management Console is where you manage all of it: users and groups, folders, and access levels.'},
 {hl:['r3'],say:'And auditing, which you will turn on at the end.'}]},
{title:'Users, groups and sign in',do:'Identify how people authenticate and how SAP roles map to BO groups. When single sign on fails for everyone, check certificates and trust first.',acts:[{go:'a3auth',say:'People can be created inside, or the platform can trust another system.'},
 {hl:['r0','r1'],say:'Inside BusinessObjects, or through a directory.'},
 {hl:['r2'],say:'With SAP authentication, SAP roles map to groups, so report access follows the SAP role.'},
 {hl:['r3'],say:'And single sign on. If it fails for everyone, check certificates and trust first, like the single sign on ticket in the course.'}]},
{title:'Folder rights and inheritance',do:'Read the access levels. Use the console to see a person\'s effective rights on an object. Find the deny.',acts:[{go:'a3rights',say:'A right on a folder flows down to what is inside it. That is inheritance.'},
 {hl:['r0'],say:'This group has a grant on the parent folder.'},
 {hl:['r1'],say:'A second group has an explicit deny lower down.'},
 {hl:['r2'],say:'One rule above all: an explicit deny beats a grant. When a user says I cannot see my report, it is nearly always a missing grant, or a deny above.'}]},
{title:'Application rights',do:'Set what each group can do in a tool: edit queries, export data, create reports. Keep groups simple: readers, authors, administrators.',acts:[{go:'a3app',say:'Folder rights say what you can do to an object. Application rights say which features of a tool you may use.'},
 {hl:['r0'],say:'Readers get the smallest toolset. They cannot edit queries or export.'},
 {hl:['r1','r2'],say:'Authors and administrators get more. Keep three groups, and give each the least its work needs.'}]},
{title:'Data security',do:'Find out which design the company uses: BW authorizations per person, or data security profiles in the universe.',acts:[{go:'a3data',say:'Folder and application rights do not decide which rows appear in a report.'},
 {hl:['r0'],say:'If every person reaches BW as themselves, BW analysis authorizations do the job, as in add on two.'},
 {hl:['r1'],say:'If everyone shares one technical user, BW sees only that user, and the row restrictions must be built in BusinessObjects. Always find out which design your company uses.'}]},
{title:'Support checklist and hardening',do:'Work down the checklist for a user problem: sign in, groups, folder rights and deny, data, schedule. Then secure the Administrator account and turn on auditing.',acts:[{go:'a3chk',p:{lines:[]},add:q('User','I cannot see my report.'),say:'Work through a short checklist.'},
 {add:q('You','Can you sign in? Then I check your groups, the folder rights, and any deny. If you see the report but no data, I look at the data security.'),say:'Can they sign in. Can they open the portal but not see a report: groups, folder rights, deny. Can they see it but get no data: data security. Is a schedule not running: the schedule and its account.'},
 {go:'a3hard',hl:['r0','r1','r2','r3'],say:'Then harden: a strong password and few users on the built in administrator, named admin accounts, review the admin groups, and turn on auditing. Auditors ask who can see sensitive folders, who can export, and who is an administrator.'}]}
]};
window.WD.days[33]=day;if(window.SIM)window.SIM.add(day);})();
