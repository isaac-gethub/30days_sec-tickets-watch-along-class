/* Module 2, Unit 4: S/4HANA and Fiori Control Points. */
(function(){window.WD=window.WD||{days:{}};
var day={n:29,title:'S/4HANA and Fiori Control Points',
screens:{
 f1:{kind:'nw:grid',app:'What changes',when:'Thornfield moved to S/4HANA in 2026',heading:'Six things that change for the tester',sel:false,cols:['Area','Before','Now'],rows:[{v:['How people work','Transactions in the classic screens','Transactions and Fiori apps, often both for the same task']},{v:['Suppliers and customers','Separate supplier and customer records','One business partner record']},{v:['Where the data is','Many separate tables','Fewer, larger tables, with new names']},{v:['Reports','Classic reports','Classic reports and analytical apps']},{v:['The database','Reached only through the application','Can also be reached directly']},{v:['Releases','Rare, large upgrades','More frequent releases']}]},
 f2:{kind:'xl:sheet',file:'M2_U04_S4',tab:'Access',cols:['User','Has the invoice transaction','Has the invoice app','Old test counts','New test counts'],rows:[['U401','Yes','Yes','',''],['U402','Yes','No','',''],['U403','No','Yes','',''],['U404','No','No','',''],['U405','No','Yes','',''],['U406','Yes','No','',''],['U407','No','Yes','','']],stat:'Question: who can enter a supplier invoice?'},
 f3:{kind:'nw:grid',app:'Segregation of duties',when:'Rule: maintain supplier and pay',heading:'The same rule, before and after it was updated',sel:false,cols:['Version of the rule','Looks for','Users found'],rows:[{v:['Old rule, carried over','The old supplier transactions, with payment','0'],cls:'bad'},{v:['Updated rule','The business partner transaction and the supplier app, with payment','9']}]},
 f4:{kind:'xl:sheet',file:'M2_U04_S4',tab:'Extraction request',cols:['Evidence needed','Old request named','New request must name','Checked with IT?'],rows:[['Journal entry lines','The old line item table','The universal journal table',''],['Goods movements','The old material document tables','The new material document table',''],['Supplier master data','The supplier tables','The business partner tables, with the supplier tables',''],['Users and roles','The user and role tables','No change','']],stat:'Draft request for the 2026 audit'},
 f5:{kind:'nw:grid',app:'Key reports',when:'Receivables review',heading:'A classic report and an analytical app',sel:false,cols:['Question','Classic ageing report','Analytical app'],rows:[{v:['Who chooses the selection?','The person running it','Filters set on screen, and saved views']},{v:['Where is the logic?','In the report program','In a data view behind the app']},{v:['What do you test?','Selection, completeness, accuracy','The same three, plus who can change the data view']}]},
 f6:{kind:'nw:grid',app:'General controls',when:'Additions for S/4HANA',heading:'What to add to the general controls test plan',sel:false,cols:['Area','Add this test','Why'],rows:[{v:['Access','Who can log on to the database directly','Direct access goes around every application control']},{v:['Change','Changes to apps, tiles and catalogs','Screen content now moves through its own transports']},{v:['Change','Each release in the year','New features can alter how a control works']},{v:['Operations','No change','']}]},
 f7:{kind:'web:notes',app:'Your notebook',when:'End of the unit',heading:'Updates to my test programme',areas:[{id:'u1',label:'Access tests',h:50},{id:'u2',label:'Data requests',h:50},{id:'u3',label:'General controls',h:50}]}
},
pops:{},
steps:[
{title:'Six things that change',do:'Read the six areas that change for a tester when a company moves to S/4HANA.',acts:[
 {go:'f1',say:'Unit four. Thornfield moved to the newer SAP system, S slash four hana, this year. The controls are the same. The way you test several of them is not. Seven in ten adverts mention this system.'},
 {hl:['r0'],say:'People now work in two ways: the classic transactions, and Fiori apps in a browser. Often both exist for the same task.'},
 {hl:['r1','r2'],say:'Suppliers and customers became one record, called a business partner. And the data moved into fewer, larger tables with new names.'},
 {hl:['r3','r4','r5'],say:'Reports now include analytical apps. The database can be reached directly. And releases come more often.'}]},
{title:'Count access both ways',do:'Open the Access tab. Count who can enter a supplier invoice by the old test, then by the new test, and compare.',acts:[
 {go:'f2',say:'Start with an access test. Who can enter a supplier invoice?'},
 {type:{f:'D2',s:'=IF(B2="Yes","Yes","No")'},say:'The old test asks one question: does the user have the transaction?'},
 {fill:{D2:'Yes',D3:'Yes',D4:'No',D5:'No',D6:'No',D7:'Yes',D8:'No'},hl:['D2','D3','D7'],say:'Three users.'},
 {type:{f:'E2',s:'=IF(OR(B2="Yes",C2="Yes"),"Yes","No")'},say:'The new test asks: the transaction, or the app?'},
 {fill:{E2:'Yes',E3:'Yes',E4:'Yes',E5:'No',E6:'Yes',E7:'Yes',E8:'Yes'},hl:['E4','E6','E8'],say:'Six users. Three people can enter invoices through the app alone, and the old test never saw them. Every access test you inherit must be checked for this.'}]},
{title:'Check the SoD rule',do:'Read the two versions of the SoD rule. Note what each looks for and how many users each finds.',acts:[
 {go:'f3',say:'The same problem, in the segregation of duties rules.'},
 {hl:['r0'],say:'The old rule looks for the old supplier transactions, together with payment. It finds nobody. That looks like a clean result.'},
 {hl:['r1'],say:'The updated rule looks for the business partner transaction and the supplier app. It finds nine users.'},
 {hl:['r0'],say:'A rule that finds nothing is not proof that nothing is there. After a system change, ask when the rules were last updated, before you trust a clean report.'}]},
{title:'Rewrite the data request',do:'Open the Extraction request tab. For each piece of evidence compare what the old request named with what the new one must name, and mark it checked with IT.',acts:[
 {go:'f4',say:'Your data requests change too. Last year\'s request names tables that are no longer the main source.'},
 {hl:['B2','C2'],say:'Journal entry lines now come from one large table, the universal journal.'},
 {hl:['B3','C3','B4','C4'],say:'Goods movements moved to a new table. Supplier data now sits in the business partner tables as well.'},
 {fill:{D2:'Yes',D3:'Yes',D4:'Yes',D5:'Yes'},hl:['D2','D3','D4','D5'],say:'You do not need to memorise table names. You need to ask IT, for each request, whether the source is still right. If you send last year\'s request, you may receive a file that looks complete and is not.'}]},
{title:'Key reports and analytical apps',do:'Read the comparison of a classic report and an analytical app. Note what stays the same in your testing and what is added.',acts:[
 {go:'f5',say:'Reports. Managers now use analytical apps where they used a classic report.'},
 {hl:['r0'],say:'Filters are set on screen, and can be saved as a view. So the selection can differ from person to person.'},
 {hl:['r1'],say:'The logic sits in a data view behind the app.'},
 {hl:['r2'],say:'You test the same three things as in unit three: selection, completeness and accuracy. And one more: who can change the data view. A changed view changes the report for everyone.'}]},
{title:'Additions to general controls',do:'Read what to add to the general controls test plan for S/4HANA, and why.',acts:[
 {go:'f6',say:'Last, the general controls from module one need three additions.'},
 {hl:['r0'],say:'Access: who can log on to the database directly. That access goes around every control in the application.'},
 {hl:['r1'],say:'Change: apps, tiles and catalogs are changed and moved like programs. They belong in your change sample.'},
 {hl:['r2'],say:'And each release in the year. A release can alter how an automated control works, so ask what was reviewed after each one.'}]},
{title:'Update your test programme',do:'Write the updates to your test programme: access tests, data requests and general controls.',acts:[
 {go:'f7',type:{f:'u1',s:'Count access by transaction and by app. Confirm SoD rules were updated for business partner and apps.'},say:'Write the updates. Access tests.'},
 {type:{f:'u2',s:'Confirm every source table with IT before sending the request.'},say:'Data requests.'},
 {type:{f:'u3',s:'Add direct database access, app and catalog changes, and a review after each release.'},say:'And general controls. A tester who makes these changes without being told is working at senior level. That is the end of unit four.'}]}
]};
window.WD.days[29]=day;})();
