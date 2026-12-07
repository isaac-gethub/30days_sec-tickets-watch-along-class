/* Module 2, Unit 3: ABAP and Custom Code Authorization Checks. */
(function(){window.WD=window.WD||{days:{}};
var LC=['Line','Code'];
var day={n:37,title:'ABAP and Custom Code Authorization Checks',
screens:{
 x_easy:{kind:'shot',src:'SX-02_193_start'},
 x_93t:{kind:'shot',src:'S4-09_054_type_tcode',box:[56,50,232,40]},
 x_93:{kind:'shot',src:'S4-09_055_stop_screen'},
 x_24t:{kind:'shot',src:'S4-11_065_type_tcode',box:[56,50,232,40]},
 x_24:{kind:'shot',src:'S4-11_066_stop_screen'},
 x_trt:{kind:'shot',src:'S4-08_045_type_tcode',box:[56,50,232,40]},
 x_tr:{kind:'shot',src:'S4-08_046_stop_screen'},
 m3easy:{kind:'gui:easy',title:'SAP Easy Access',items:[[1,'Tools'],[2,'ABAP Workbench'],[2,'Administration'],[3,'User Maintenance'],[3,'Information System']]},
 m3se38a:{kind:'gui:sel',title:'ABAP Editor: Initial Screen',heading:'ABAP Editor: Initial Screen',fields:[{id:'f1',label:'Program',value:''}],tb:[{id:'b1',label:'Display'}]},
 m3se38b:{kind:'gui:sel',title:'ABAP Editor: Initial Screen',heading:'ABAP Editor: Initial Screen',fields:[{id:'f1',label:'Program',value:''}],tb:[{id:'b1',label:'Display'}]},
 m3se93i:{kind:'gui:sel',title:'Maintain Transaction',heading:'Maintain Transaction',fields:[{id:'f1',label:'Transaction code',value:''}],tb:[{id:'b1',label:'Display'}]},
 m3su24i:{kind:'gui:sel',title:'Maintain Authorization Default Values',heading:'Maintain Authorization Default Values',fields:[{id:'f1',label:'Transaction code',value:''}],tb:[{id:'b1',label:'Execute (F8)'}]},
 m3tri:{kind:'gui:sel',title:'System Trace for Authorization Checks',heading:'System Trace for Authorization Checks',fields:[{id:'f1',label:'Trace for user',value:''}],tb:[{id:'b0',label:'Activate Trace'},{id:'b2',label:'Deactivate Trace'},{id:'b1',label:'Evaluate'}]},
 m3good:{kind:'gui:alv',title:'ABAP Editor: display',heading:'Program ZFI_VENDOR_REPORT',cols:LC,rows:[{v:['10','REPORT zfi_vendor_report.']},{v:['20','PARAMETERS p_bukrs TYPE bukrs.']},{v:['30',"AUTHORITY-CHECK OBJECT 'F_LFA1_BUK'"]},{v:['40',"  ID 'BUKRS' FIELD p_bukrs"]},{v:['50',"  ID 'ACTVT' FIELD '03'."]},{v:['60','IF sy-subrc <> 0.']},{v:['70',"  MESSAGE 'No authorization for this company code' TYPE 'E'."]},{v:['80','ENDIF.']},{v:['90','SELECT * FROM lfb1 INTO TABLE lt_vendors WHERE bukrs = p_bukrs.']}]},
 m3bad:{kind:'gui:alv',title:'ABAP Editor: display',heading:'Program ZMM_STOCK_ADJUST',cols:LC,rows:[{v:['10','REPORT zmm_stock_adjust.']},{v:['20','PARAMETERS: p_werks TYPE werks_d, p_matnr TYPE matnr, p_qty TYPE menge_d.']},{v:['30',"IF sy-uname = 'JSMITH'."],cls:'bad'},{v:['40','  lv_allowed = abap_true.'],cls:'bad'},{v:['50','ENDIF.']},{v:['60',"CALL FUNCTION 'BAPI_GOODSMVT_CREATE' ..."],cls:'bad'},{v:['70','COMMIT WORK.']}]},
 m3se93:{kind:'gui:form',title:'Display Transaction',heading:'SE93: ZMM_STOCK_ADJ',top:[{id:'t1',label:'Transaction code',value:'ZMM_STOCK_ADJ'},{id:'t2',label:'Program',value:'ZMM_STOCK_ADJUST'},{id:'t3',label:'Authorization object',value:'(none)'},{id:'t4',label:'Created by',value:'JSMITH, 2019'}]},
 m3su24:{kind:'gui:alv',title:'SU24',heading:'SU24: proposals for ZMM_STOCK_ADJ after maintenance',cols:['Object','Check','Proposal','Field values proposed'],rows:[{v:['M_MSEG_BWA','Check','Yes','Activity 01; movement types 701, 702']},{v:['M_MSEG_WWA','Check','Yes','Activity 01; plant left open for the derived role']},{v:['S_TCODE','Check','Added by the menu','ZMM_STOCK_ADJ']}]},
 m3scan:{kind:'nw:grid',app:'Custom code scan',heading:'Custom programs that change data, checked for authority checks',sel:false,cols:['Program','Changes data','Authority check','Finding'],rows:[{v:['ZFI_VENDOR_REPORT','No, display','Yes','None']},{v:['ZMM_STOCK_ADJUST','Yes','No','High: no check, and a user name in the code'],cls:'bad'},{v:['ZSD_PRICE_UPLOAD','Yes','Yes, but result ignored','High: the check runs and nothing tests it'],cls:'bad'},{v:['ZHR_BIRTHDAY_LIST','No, display','No','Medium: personal data shown without a check'],cls:'bad'}]},
 m3note:{kind:'web:notes',app:'Review note to the developer',heading:'ZMM_STOCK_ADJUST: what must change',when:'Facts, then the fix',areas:[{id:'n1',label:'What I found',h:60},{id:'n2',label:'What I need changed',h:80}]},
 m3trace:{kind:'gui:alv',title:'Authorization trace',heading:'STAUTHTRACE: test user runs the corrected program',cols:['Object','Field','Value','Result'],rows:[{v:['S_TCODE','TCD','ZMM_STOCK_ADJ','Passed']},{v:['M_MSEG_BWA','BWART','701','Passed']},{v:['M_MSEG_WWA','WERKS','2000','Failed, as designed'],cls:'bad'}]}
},
pops:{},
steps:[
{title:'Read a correct authority check',do:'Open ZFI_VENDOR_REPORT in display. Find the AUTHORITY-CHECK statement. Note the object, the fields, and what the program does when the check fails.',acts:[
 {go:'m3easy',say:'Unit three. You do not need to write programs, but a senior consultant must be able to read one check in the code. Start on SAP Easy Access.'},
 {type:{f:'cmd',s:'/nSE38'},say:'In the command field, type slash n S E three eight. That is the ABAP Editor.'},
 {key:'Enter',then:{go:'m3se38a'},say:'Press Enter.'},
 {type:{f:'f1',s:'ZFI_VENDOR_REPORT'},say:'In Program, type the program name.'},
 {click:'b1',then:{go:'m3good'},say:'Click Display. Never Change. Here is a correct program.'},
 {hl:['r2','r3','r4'],say:'This is the authority check. It names an object, then the fields. Company code from the screen, and activity zero three, which means display.'},
 {hl:['r5','r6','r7'],say:'Then the result is tested. If the return code is not zero, the program stops with a message. Zero means passed. Anything else means failed.'},
 {hl:['r8'],say:'Only after that does the program read the data. Check first, then act. That is the pattern to look for.'}]},
{title:'Find a program with no check',do:'Open ZMM_STOCK_ADJUST. Look for an AUTHORITY-CHECK before the data change. Note what the program uses instead.',acts:[
 {type:{f:'cmd',s:'/nSE38'},say:'Now a custom program that changes stock. Type slash n S E three eight again.'},
 {key:'Enter',then:{go:'m3se38b'},say:'Press Enter.'},
 {type:{f:'f1',s:'ZMM_STOCK_ADJUST'},say:'Type the name of the stock program.'},
 {click:'b1',then:{go:'m3bad'},say:'Click Display. Look for the authority check.'},
 {hl:['r5'],say:'This line posts a goods movement. It changes stock quantities. And there is no authority check anywhere before it.'},
 {hl:['r2','r3'],say:'Instead, the program tests a user name. One named person is allowed. No role controls this, no review will see it, and that person may have left the company.'},
 {hl:['r5'],say:'Anyone who can start this program can change stock in any plant. That is the finding.'}]},
{title:'Check the transaction in SE93',do:'Display transaction ZMM_STOCK_ADJ in SE93. Note the program behind it and whether an authorization object is assigned.',acts:[
 {go:'x_93t',say:'How do people reach the program? Through a custom transaction. In the command field, type slash n S E nine three.'},
 {go:'x_93',say:'Press Enter.'},
 {go:'x_93',say:'Type the transaction code.'},
 {go:'m3se93',say:'Click Display.'},
 {hl:['t2'],say:'The transaction starts the program we just read.'},
 {hl:['t3'],say:'No authorization object is assigned. The system still checks that the user may start the transaction code itself, but nothing more.'},
 {hl:['t4'],say:'It was created in two thousand nineteen. Old custom code is where most of these gaps live.'}]},
{title:'Scan the other custom programs',do:'Read the custom code scan. For each program, note whether it changes data, whether it has an authority check, and the finding.',acts:[
 {go:'m3scan',say:'One bad program usually means more. Here is a scan of custom programs.'},
 {hl:['r1'],say:'Our stock program. High, as we saw.'},
 {hl:['r2'],say:'This one has an authority check, but the result is never tested. The check runs, fails, and the program carries on. That is as bad as no check.'},
 {hl:['r3'],say:'And this one only displays data, but it is personal data. Display without a check can still be a finding.'},
 {hl:['r0'],say:'Record the clean one too. Your scan must show what you checked, not only what failed.'}]},
{title:'Write the review note',do:'Write the review note to the developer for ZMM_STOCK_ADJUST: what you found, as facts, and what you need changed.',acts:[
 {go:'m3note',type:{f:'n1',s:'No AUTHORITY-CHECK before the goods movement. Access is decided by a user name in line 30.'},say:'Write to the developer. Start with facts, with line numbers. No blame.'},
 {type:{f:'n2',s:'1. Remove the user name test.\n2. Add checks on M_MSEG_BWA (movement type) and M_MSEG_WWA (plant) and stop if either fails.\n3. Tell me when it is in S4D so I can maintain SU24.'},say:'Then say exactly what you need. Name the objects. A developer cannot guess which objects security wants.'}]},
{title:'Maintain SU24 for the transaction',do:'After the developer adds the checks, maintain SU24 for ZMM_STOCK_ADJ so that PFCG proposes the objects when the transaction is added to a role.',acts:[
 {go:'x_easy',say:'The code is fixed. Now do your part, so role builders get the right proposals. Start on SAP Easy Access.'},
 {go:'x_24t',say:'In the command field, type slash n S U two four.'},
 {go:'x_24',say:'Press Enter.'},
 {go:'x_24',say:'Type the transaction code.'},
 {go:'m3su24',say:'Click Execute, then open the transaction. These are its proposals after maintenance.'},
 {hl:['r0'],say:'The movement type object, with the two movement types this program posts.'},
 {hl:['r1'],say:'The plant object. Leave the plant open here. The derived role will fill it for each site.'},
 {hl:['r2'],say:'When someone adds this transaction to a role menu, PFCG now pulls these objects in. Without this step, builders add them by hand, and get them wrong.'}]},
{title:'Prove it with a trace',do:'Run STAUTHTRACE while a test user for plant 1000 runs the corrected program for plant 2000. Confirm the program now stops.',acts:[
 {go:'x_easy',say:'Last, prove it with a trace. Start on SAP Easy Access.'},
 {go:'x_trt',say:'In the command field, type slash n S T AUTH TRACE.'},
 {go:'x_tr',say:'Press Enter.'},
 {go:'x_tr',say:'Enter the test user, and click Activate Trace. The test user for plant one thousand now tries plant two thousand.'},
 {go:'m3trace',say:'When the test is done, deactivate the trace and click Evaluate. Here is the result.'},
 {hl:['r0','r1'],say:'The transaction check and the movement type check pass.'},
 {hl:['r2'],say:'The plant check fails, and the program stops. A failure here is the result you wanted. Save the trace as evidence. That is the end of unit three.'}]}
]};
window.WD.days[37]=day;})();
