(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:34,title:'FUE and SAP Licensing Basics',
screens:{
 a4su01:{kind:'gui:form',title:'Maintain Users',heading:'SU01: licence data of a user',top:[{id:'u',label:'User',value:'TRN_FIN7'}],tabs:[{id:'lic',label:'Licence data'}],tabFields:{lic:[{id:'ut',label:'Contractual user type',value:'Professional'},{id:'sp',label:'Special version',value:''}]},tb:[]},
 a4use:{kind:'nw:grid',app:'Use types',heading:'What is one FUE?',sel:false,cols:['Use type','Who','Users per FUE'],rows:[{v:['Advanced','Broad access to the system','1']},{v:['Core','Narrower operational access','5']},{v:['Self-service','Only their own data: timesheets, expenses','30']}]},
 a4role:{kind:'nw:grid',app:'Role against licence type',heading:'Classification follows what is authorized',sel:false,cols:['User','Role','What they do','Counted as'],rows:[{v:['FIN_ONE','Wide finance role','Views three reports','Advanced'],cls:'bad'},{v:['FIN_TWO','Display finance role','Views three reports','Core']},{v:['EMP_A','Timesheet role','Own timesheet','Self-service']}]},
 a4do:{kind:'web:notes',app:'Your notebook',heading:'What the security team can do',when:'Practical list',static:[['1','Design roles by function and keep them tight'],['2','Separate light user roles from heavy user roles'],['3','Remove access nobody uses'],['4','Keep the licence data on each user correct'],['5','Review role changes for their licence effect before approving']]},
 a4ex:{kind:'nw:grid',app:'Worked example, illustrative numbers',heading:'1,000 users expected in S/4HANA',sel:false,cols:['Case','Advanced','Core','Self-service','FUE needed'],rows:[{v:['All classed Advanced','1000','0','0','1000'],cls:'bad'},{v:['After review','150','350','500','150 + 70 + 17 = about 237']}]},
 a4care:{kind:'web:notes',app:'Be careful',heading:'Four things not to do',when:'Awareness, not advice',static:[['1','Do not guess a licence type from a job title'],['2','Do not change a contractual type without asking the licence owner'],['3','Do not give your own opinion on what the company owes SAP'],['4','Keep an audit record of any licence data change you make']]}
},
pops:{},
steps:[
{title:'What a licence is based on',do:'Find the contractual user type in the licence data tab of the user in SU01. The system is measured with USMM. The contract wording always wins.',acts:[{go:'easy',say:'Add on four. A short module on licensing, for awareness, not advice. What a company owes SAP is decided by its contract, and the contract wins.'}].concat(TX('SU01','a4su01'),[
 {hl:['f0'],say:'Each user has a contractual user type on the licence data tab.'},
 {say:'The system is measured with the transaction U S M M. With subscription S slash four hana, the measure is a pooled one called the Full Use Equivalent.'}])},
{title:'The three use types and the ratio',do:'Learn the ratio: 1 advanced, 5 core or 30 self service users make one FUE.',acts:[{go:'a4use',say:'Each use type is worth a fixed part of one F U E.'},
 {hl:['r0'],say:'Advanced: one user is one F U E.'},
 {hl:['r1'],say:'Core: five users make one.'},
 {hl:['r2'],say:'Self service: thirty users make one. An advanced user costs five times a core user, and thirty times a self service user.'}]},
{title:'Roles and licence type are linked',do:'See how a broad role can push a user into a higher use type, even if they only view a few reports.',acts:[{go:'a4role',say:'The classification follows what a person is authorized to do, not what they usually do.'},
 {hl:['r0'],say:'A wide finance role makes this person count as advanced, though they only view three reports.'},
 {hl:['r1'],say:'A tight display role counts as core, for the same work.'},
 {say:'Old ECC roles that are too wide often move into S slash four hana unchanged, and push the cost up.'}]},
{title:'What the security team can do',do:'Design tight roles, separate light and heavy roles, remove unused access, keep licence data correct, and review role changes for licence effect.',acts:[{go:'a4do',hl:['s0','s1','s2','s3','s4'],say:'Five practical things. Design roles by function and keep them tight. Separate light roles from heavy ones. Remove access nobody uses. Keep the licence data correct. And review role changes for their licence effect before approving.'},
 {say:'Before a move to S slash four hana, ask the licence owner to estimate the F U E need from your role design. A clean up often saves more than it costs.'}]},
{title:'A worked example and the cautions',do:'Work the example: 1,000 users, classed all Advanced against after review. Then read the four cautions.',acts:[{go:'a4ex',say:'A company expects one thousand users.'},
 {hl:['r0'],say:'If all are classed advanced, it needs one thousand F U E.'},
 {hl:['r1'],say:'After review: one hundred fifty advanced, three hundred fifty core, five hundred self service. That is about two hundred thirty seven. Only the matching of users to roles changed. The numbers are illustrations, the contract decides.'},
 {go:'a4care',hl:['s0','s1','s2','s3'],say:'Four cautions. Do not guess a licence type from a job title. Do not change a contractual type without the licence owner. Give no opinion on what the company owes SAP. And keep an audit record of any change you make.'}]}
]};
window.WD.days[34]=day;if(window.SIM)window.SIM.add(day);})();
