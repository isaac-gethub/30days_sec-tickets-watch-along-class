/* Module 2, Unit 11: Cloud Line-of-Business Applications. */
(function(){window.WD=window.WD||{days:{}};
var S='SuccessFactors: Admin Center';
var day={n:45,title:'Cloud Line-of-Business Applications',
screens:{
 m11q:{kind:'nw:grid',app:'Three questions',heading:'The same three questions in every application',sel:false,cols:['Question','SuccessFactors','Ariba','Concur'],rows:[{v:['Who?','Permission group','User and group','User and role']},{v:['May do what?','Permission role','Group permissions','Role']},{v:['To whom, or to what data?','Target population','Purchasing unit and approval limits','Expense group and approval hierarchy']}]},
 m11rbp:{kind:'nw:grid',app:S,heading:'Role-based permissions: HR business partner, UK',sel:false,cols:['Part','Value','Meaning'],rows:[{v:['Permission role','HR Business Partner','View and edit job and pay information']},{v:['Granted to','Group: HRBP UK','The people who receive the permissions']},{v:['Target population','Group: Employees UK','The employees they may use them on']},{v:['Exclude own record','Yes','They cannot edit their own pay']}]},
 m11grp:{kind:'nw:grid',app:S,heading:'Permission groups',sel:false,cols:['Group','Members chosen by','Members'],rows:[{v:['HRBP UK','Job code HR business partner and country UK','6']},{v:['Employees UK','Country UK','412']},{v:['Compensation admins','Named individually','3']},{v:['Everyone','All users','2,150']}]},
 m11chk:{kind:'nw:grid',app:S,heading:'View user permission: T. Adeyemi',sel:false,cols:['Permission role','Target population','Own record excluded','Finding'],rows:[{v:['Employee self-service','Self','Not applicable','None']},{v:['Compensation Administrator','Everyone','No','Can change own pay, and that of 2,150 people'],cls:'bad'},{v:['Proxy management','Everyone','Not applicable','Can act as any user, including the head of HR'],cls:'bad'}]},
 m11ari:{kind:'nw:grid',app:'Ariba: user administration',heading:'Groups of user GFERREIRA',sel:false,cols:['Group','Lets the user','Finding'],rows:[{v:['Purchasing Agent','Create and change purchase orders','None alone']},{v:['Supplier Registration Manager','Start and manage supplier registrations','None alone']},{v:['Payment Manager','Manage payments','With Supplier Registration Manager: register a supplier and pay it'],cls:'bad'}]},
 m11con:{kind:'nw:grid',app:'Concur: user administration',heading:'Expense set-up of user HWILSON',sel:false,cols:['Setting','Value','Finding'],rows:[{v:['Role','Expense User','None']},{v:['Role','Expense Approver','None alone']},{v:['Default approver','HWILSON','Approves own expense reports'],cls:'bad'},{v:['Delegate for','Finance director, can submit and approve','Wide delegation with no end date'],cls:'bad'}]},
 m11note:{kind:'web:notes',app:'Your notebook',heading:'One finding per application',when:'End of the unit',areas:[{id:'l1',label:'SuccessFactors',h:50},{id:'l2',label:'Ariba',h:50},{id:'l3',label:'Concur',h:50}]}
},
pops:{},
steps:[
{title:'Three questions for any application',do:'Read the three questions and how SuccessFactors, Ariba and Concur each answer them.',acts:[
 {go:'m11q',say:'Unit eleven. You will be asked to review access in cloud applications you have never opened. You do not need to know every screen. You need three questions.'},
 {hl:['r0'],say:'Who? Every application has users and some kind of group.'},
 {hl:['r1'],say:'May do what? A role, or a set of permissions.'},
 {hl:['r2'],say:'And the one people forget. To whom, or to what data? In HR that is a population of employees. In purchasing and expenses, it is a unit and an approval limit.'}]},
{title:'Read a permission role in SuccessFactors',do:'Open the role-based permission set-up for the UK HR business partners. Note the role, who it is granted to, the target population and the own-record rule.',acts:[
 {go:'m11rbp',say:'Start with SuccessFactors. Its model is called role based permissions.'},
 {hl:['r0'],say:'A permission role says what. View and edit job and pay information.'},
 {hl:['r1','r2'],say:'It is granted to a group, and it applies to a target population. The U K business partners, on U K employees only.'},
 {hl:['r3'],say:'And their own record is excluded. Nobody edits their own pay. Always look for this setting.'}]},
{title:'Read the permission groups',do:'Open the permission groups. Note how the members of each group are chosen and how many there are.',acts:[
 {go:'m11grp',say:'Groups do two jobs here. They say who receives permissions, and they say who the permissions apply to.'},
 {hl:['r0','r1'],say:'Good groups are built from HR attributes. Job code and country. When someone moves, they leave the group automatically.'},
 {hl:['r2'],say:'A group of named individuals must be maintained by hand. Keep these few.'},
 {hl:['r3'],say:'And everyone. Useful for self service. Dangerous as a target for anything else.'}]},
{title:'Test one user',do:'Run View user permission for T. Adeyemi. For each permission role note the target population and whether the own record is excluded.',acts:[
 {go:'m11chk',say:'Now test a user. The view user permission report shows everything one person holds.'},
 {hl:['r0'],say:'Self service, on their own record. Fine.'},
 {hl:['r1'],say:'Compensation administrator, on everyone, own record not excluded. This person can change their own pay, and that of the whole company.'},
 {hl:['r2'],say:'And proxy management on everyone. A proxy acts as another user. This person can become the head of HR, and the log will show the head of HR. Proxy rights are the most sensitive permission in the product.'}]},
{title:'Check a user in Ariba',do:'Open the groups of GFERREIRA in Ariba. Note what each group allows and which pair is a conflict.',acts:[
 {go:'m11ari',say:'Ariba. Same three questions. This user is in three groups.'},
 {hl:['r0','r1'],say:'Purchasing agent, and supplier registration manager. Each is harmless alone.'},
 {hl:['r2'],say:'Payment manager, together with supplier registration manager. Register a supplier, and pay it. Pair number one again, in a different application with different words. The process knowledge from unit one is what lets you see it.'}]},
{title:'Check a user in Concur',do:'Open the expense set-up of HWILSON in Concur. Check the roles, the default approver and the delegations.',acts:[
 {go:'m11con',say:'Concur, for travel expenses. Here the risk is rarely in the roles.'},
 {hl:['r0','r1'],say:'Expense user and expense approver. Normal for a manager.'},
 {hl:['r2'],say:'But the default approver is the user themselves. Their own expense reports come to them for approval.'},
 {hl:['r3'],say:'And they are a delegate for the finance director, able to submit and approve, with no end date. In expense tools, check approvers and delegates before you check roles.'}]},
{title:'Write one finding per application',do:'Write one finding for each application, with the fix.',acts:[
 {go:'m11note',type:{f:'l1',s:'T. Adeyemi: compensation admin and proxy on Everyone. Limit the target population, exclude own record, remove proxy.'},say:'One finding for each. SuccessFactors.'},
 {type:{f:'l2',s:'GFERREIRA: Supplier Registration Manager with Payment Manager. Remove one group after asking the process owner.'},say:'Ariba.'},
 {type:{f:'l3',s:'HWILSON: is own approver; open-ended delegation. Set the line manager as approver; give the delegation an end date and remove approve.'},say:'And Concur. Three applications, one method. That is the end of unit eleven, and of part C.'}]}
]};
window.WD.days[45]=day;})();
