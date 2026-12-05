(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:31,title:'ECC to S/4HANA Security Migration',
screens:{
 a1list:{kind:'nw:grid',app:'Simplification items',heading:'Sorted into three piles',sel:false,cols:['Item','Pile','Touches security'],rows:[{v:['Customer and vendor master','Replaced by Business Partner','Yes, roles and SoD']},{v:['Classic vendor creation','Removed, redirected','Yes']},{v:['Credit management','Replaced by a new component','Yes, authorization checks changed']},{v:['Report layout change','Replaced','No']}]},
 a1imp:{kind:'nw:grid',app:'Impact list',heading:'Role, changed item, users holding it',sel:false,cols:['Role','Changed item','Users'],rows:[{v:['Z_FI_VENDOR_MAINT','XK01, XK02 replaced by BP','14']},{v:['Z_SD_CUSTOMER_MAINT','XD01, XD02 replaced by BP','22']},{v:['Z_FI_REPORTS','No change','60']}]},
 a1bp:{kind:'gui:alv',title:'Business Partner',heading:'Roles that must grant transaction BP',cols:['Role','Grants BP','BP role and grouping'],rows:[{v:['Z_FI_VENDOR_MAINT','No, rebuild','Supplier, grouping to be set'],cls:'bad'},{v:['Z_SD_CUSTOMER_MAINT','No, rebuild','Customer, grouping to be set'],cls:'bad'}]},
 a1fiori:{kind:'nw:grid',app:'Fiori Apps Library',heading:'A Fiori app needs three things',sel:false,cols:['Need','For the app Manage Business Partner'],rows:[{v:['Role with catalog and group','SAP_BR_AP_MANAGER style catalog in the role']},{v:['OData service','Active, authorized']},{v:['Back-end authorizations','The objects the app calls']}]},
 a1su25:{kind:'gui:alv',title:'Customizing: SU25',heading:'SU25: update proposals, then regenerate roles',cols:['Step','Status'],rows:[{v:['Initial fill of SU24 proposals','Done']},{v:['Adjust against the new release','Done']},{v:['Regenerate and test roles','Next']}]},
 a1grc:{kind:'nw:grid',app:'NetWeaver Business Client · GRC',sys:'GQP',heading:'Risk analysis on the new role before go-live',sel:false,cols:['Role','Check','Result'],rows:[{v:['Z_FI_VENDOR_BP','Business Partner in the ruleset','Added']},{v:['Z_FI_VENDOR_BP and Z_FI_PAY','Create vendor and pay','Conflict found, mitigate before access'],cls:'bad'},{v:['Firefighter roles','New transactions present','Checked']}]},
 a1trace:{kind:'gui:alv',title:'Authorization trace',heading:'STAUTHTRACE for the test user',cols:['Object','Field','Value','Result'],rows:[{v:['F_LFA1_BUK','BUKRS','1000','Missing'],cls:'bad'}]}
},
pops:{},
steps:[
{title:'Learn what SAP says changed',do:'Read the simplification list. Sort the items into three piles: removed, replaced, and changed authorization checks. Ask the project team for the readiness check output.',acts:[{go:'a1list',say:'Add on one. A move from the old SAP suite to S slash four hana, seen through security. First, learn what SAP says has changed.'},
 {hl:['r0','r1','r2'],say:'Items that touch security: replaced transactions, removed ones, and changed authorization checks. Sort them into three piles.'},
 {hl:['r3'],say:'Items that do not touch security can be set aside. Ask the project team for the readiness check, it saves weeks of guessing.'}]},
{title:'Find the affected roles',do:'Use usage data from the old system to find the transactions people really run. List which roles contain replaced or removed transactions: role, changed item, number of users.',acts:[{go:'a1imp',say:'Compare what people actually run with what was replaced.'},
 {hl:['r0','r1'],say:'These roles contain replaced transactions, and fourteen and twenty two people hold them. That is your impact list.'},
 {hl:['r2'],say:'A role with no changed items needs no work. Ignore transactions nobody uses, and focus on what people use daily.'}]},
{title:'Business Partner',do:'Customers and vendors become Business Partners. Review and rebuild roles so they grant the Business Partner transaction with the right business partner roles and groupings. Update the segregation of duties rules.',acts:[{go:'a1bp',say:'Customers and vendors are now maintained as business partners. One party can be both.'},
 {hl:['r0','r1'],say:'These roles still grant the old transactions. Rebuild them to grant the business partner transaction, with the right partner role and grouping.'},
 {say:'Update the segregation of duties rules too. Creating a vendor and paying it is still the classic fraud risk.'}]},
{title:'Fiori becomes the way in',do:'For each app, use the Fiori Apps Library to find its catalog, its service, and its back end authorizations.',acts:[{go:'a1fiori',say:'Users can still run many classic transactions, but the direction is Fiori apps.'},
 {hl:['r0'],say:'First, a role that contains the catalog and group, so the tile appears.'},
 {hl:['r1','r2'],say:'Second, the O Data service activated and authorized. Third, the back end authorizations the app calls. Embedded deployment keeps the Fiori and back end work in one system.'}]},
{title:'Rebuild or adjust the roles',do:'After conversion, update the authorization defaults with SU25 and regenerate the roles. In a new implementation, start from the delivered business roles and trim.',acts:[{go:'easy',say:'After a conversion, roles come across, but they are not guaranteed to be right.'}].concat(TX('SU25','a1su25'),[
 {hl:['r0','r1'],say:'Update the S U twenty four proposals, then regenerate and test the roles.'},
 {say:'In a new implementation, rebuild from the delivered S A P B R business roles and trim. Whichever route: change in development, test with real users, transport, and keep evidence.'}])},
{title:'Update the GRC risk rules',do:'Check the SoD ruleset includes the Business Partner transaction and replacement Fiori apps. Run risk analysis on the new roles before go live. Check the firefighter roles.',acts:[{go:'a1grc',say:'Risk analysis only works if the rules know the new transactions.'},
 {hl:['r0'],say:'The ruleset now includes the business partner transaction.'},
 {hl:['r1'],say:'Run risk analysis on the new roles before go live. This conflict is fixed or mitigated before users have the access, not after.'},
 {hl:['r2'],say:'And check that the firefighter roles contain the new transactions the support team will need.'}]},
{title:'Test, cut over and support',do:'Test in quality with named test users. Use STAUTHTRACE and SU53 to find gaps. Fix in the role. At cutover run hypercare. Never hand out a super role.',acts:[{go:'a1trace',say:'Test in the quality system with named users who carry the real roles.'},
 {hl:['r0'],say:'The trace shows the missing authorization quickly. Fix it in the role, not by adding broad access.'},
 {say:'At cutover, expect a rush of access denied calls. Run hypercare: a short period with a team grouping failures and fixing the common cause once. Never hand out a super role to stop the calls.'}]}
]};
window.WD.days[31]=day;if(window.SIM)window.SIM.add(day);})();
