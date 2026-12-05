(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:32,title:'BW/4HANA Analysis Authorizations',
screens:{
 a2req:{kind:'nw:grid',app:'Requirement table',heading:'Group, characteristic, allowed values',sel:false,cols:['Group','Characteristic','Allowed values','Authorization relevant'],rows:[{v:['Sales managers North','Company code','1000','Yes']},{v:['Sales managers South','Company code','2000','Yes']},{v:['Plant controllers','Plant','P100 to P199','No, raise with BW team'],cls:'bad'}]},
 a2build:{kind:'gui:form',title:'Maintain Analysis Authorizations',heading:'RSECADMIN: create ZAA_SALES_1000',top:[{id:'nm',label:'Authorization',value:''}],tabs:[{id:'chr',label:'Characteristics'},{id:'spec',label:'Special items'}],tabFields:{chr:[{id:'cc',label:'Company code',value:''}],spec:[{id:'ip',label:'InfoProvider',value:''},{id:'ac',label:'Activity',value:'Display only'}]},tb:[{id:'save',label:'Save'}]},
 a2role:{kind:'gui:alv',title:'Role: authorizations',heading:'PFCG: S_RS_AUTH in Z_BW_SALES_NORTH',cols:['Object','Field','Value'],rows:[{v:['S_RS_AUTH','BIAUTH','ZAA_SALES_1000']}]},
 a2test:{kind:'nw:grid',app:'Test results',heading:'Run as the test user',sel:false,cols:['Test user','Case','Expected','Result'],rows:[{v:['TRN_BW1','Company code 1000','Sees 1000 only','Pass']},{v:['TRN_BW2','Two company codes','Sees both','Pass']},{v:['TRN_BW3','Hierarchy node','Sees node and children','Pass']},{v:['TRN_BW4','No analysis authorization','No data, not wide access','Pass']}]},
 a2move:{kind:'nw:grid',app:'Transport route',heading:'Same route as roles',sel:false,cols:['System','Action','Evidence'],rows:[{v:['Development','Build and unit test','Screenshot']},{v:['Quality','Test as users','Test log']},{v:['Production','Import by transport','Import log']}]},
 a2rev:{kind:'nw:grid',app:'Audit review',heading:'Users with broad analysis authorizations',sel:false,cols:['User','Authorization','Reason on file'],rows:[{v:['BW_ADMIN1','Full access','Yes, administrator']},{v:['FIN_REPORT9','Full access','No reason found'],cls:'bad'}]}
},
pops:{},
steps:[
{title:'Understand the data to protect',do:'Start with the requirement. Write a small table: group, characteristic, allowed values. Ask the BW team which characteristics are authorization relevant.',acts:[{go:'a2req',say:'Add on two. Protecting data inside a data warehouse. Start with the requirement, not the tool.'},
 {hl:['r0','r1'],say:'Who needs to see which slice: here, company code one thousand, and two thousand.'},
 {hl:['r2'],say:'Only characteristics marked as authorization relevant are checked. If yours is not marked, that is a data model change for the BW developers. Raise it early.'}]},
{title:'Build the analysis authorization',do:'In RSECADMIN create the authorization: the characteristic and its values, the InfoProvider, display only, and the validity.',acts:[{go:'easy',say:'Now build it.'}].concat(TX('RSECADMIN','a2build'),[
 {type:{f:'nm',s:'ZAA_SALES_1000'},say:'A name that tells you what it grants.'},
 {click:'tab-chr',then:{p:{tab:'chr'}},say:'Add the characteristic, and its allowed values.'},
 {type:{f:'cc',s:'1000'},say:'Company code one thousand only.'},
 {click:'tab-spec',then:{p:{tab:'spec'}},say:'Then the special items. The InfoProvider, which data it covers.'},
 {type:{f:'ip',s:'Sales cube'},say:'Be precise. The activity is display only, and the validity dates apply. Never give the full access authorization to ordinary users.'},
 {click:'save',then:{status:['s','Authorization ZAA_SALES_1000 saved']},say:'Save.'}])},
{title:'Assign it to users',do:'Put the analysis authorization inside a PFCG role with S_RS_AUTH so it follows the normal approval, transport and review process.',acts:[{go:'a2role',say:'You can assign it directly, but the better habit is inside a role.'},
 {hl:['r0'],say:'The authorization object S R S underscore A U T H carries the analysis authorization. Now the normal approval, transport and review apply.'},
 {say:'For large groups, generate the authorizations from a table of user, characteristic and values, so approvals follow the organization chart.'}]},
{title:'Test as the user',do:'Run a real query as a test user. Check the user can run it, sees the right values, and not the wrong ones. Test edge cases.',acts:[{go:'a2test',say:'Test as the user would.'},
 {hl:['r0'],say:'Can they run the report, do they see the right values, and not the wrong ones.'},
 {hl:['r1','r2'],say:'Edge cases: a user with two company codes, and a user with a hierarchy node.'},
 {hl:['r3'],say:'If a report fails, use the authorization trace to find the refused value. Fix the authorization, not by widening it to everything.'}]},
{title:'Move it safely',do:'Collect in transports. Build in development, test in quality, move to production, keep evidence.',acts:[{go:'a2move',say:'The same change route as roles.'},
 {hl:['r0','r1','r2'],say:'Build in development, test in quality, import to production, and keep evidence at each step. A new authorization relevant characteristic is a bigger change, because it affects every user of that data.'}]},
{title:'Review and audit',do:'Produce the list of users with broad analysis authorizations and check each has a reason. Plan a separate review, because many SoD rule sets do not look inside analysis authorizations.',acts:[{go:'a2rev',say:'Auditors ask who can see sensitive data, and who has full access.'},
 {hl:['r0'],say:'This one has a reason on file.'},
 {hl:['r1'],say:'This one does not. Chase it. Many segregation of duties rule sets do not look inside analysis authorizations, so plan a separate review.'}]}
]};
window.WD.days[32]=day;if(window.SIM)window.SIM.add(day);})();
