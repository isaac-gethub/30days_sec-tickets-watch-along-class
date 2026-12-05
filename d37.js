/* Module 2, Unit 12: Frameworks and Other Regimes. */
(function(){window.WD=window.WD||{days:{}};
var day={n:37,title:'Frameworks and Other Regimes',
screens:{
 w1:{kind:'nw:grid',app:'Frameworks',when:'Five names you will hear',heading:'What each one is for',sel:false,cols:['Name','What it is','Who asks for it'],rows:[{v:['COSO','A framework for internal control over the whole company','SOX: you used it in module one']},{v:['COBIT','A framework for governing and managing IT','IT auditors and IT management']},{v:['ISO 27001','A standard for managing information security, which a company can be certified against','Customers and partners']},{v:['NIST Cybersecurity Framework','A way to organise cybersecurity work into functions','Boards, regulators, and many companies in the United States']},{v:['SOC 2','An assurance report on security and related criteria','Customers of service providers']}]},
 w2:{kind:'nw:grid',app:'NIST Cybersecurity Framework',when:'Six functions',heading:'Every control fits one of six verbs',sel:false,cols:['Function','Means','Thornfield example'],rows:[{v:['Govern','Set direction, roles and supplier rules','Security policy; supplier reviews']},{v:['Identify','Know your systems and risks','List of systems in scope']},{v:['Protect','Stop bad things happening','Access approval, leaver removal, change approval, backups']},{v:['Detect','Notice when something happens','Log review, monitoring']},{v:['Respond','Act on an incident','Incident procedure']},{v:['Recover','Get back to normal','Restore test']}]},
 w3:{kind:'xl:sheet',file:'M2_U12_Frameworks',tab:'Crosswalk',cols:['Thornfield control','SOX general control area','ISO 27001 topic','NIST function','Frameworks served'],rows:[['Leavers removed within 2 business days','Access','Access control','Protect',''],['Changes tested and approved','Change','Change management','Protect',''],['Daily backup, yearly restore test','Operations','Backup','Protect and Recover',''],['Security log reviewed weekly','Not a SOX key control','Logging and monitoring','Detect',''],['Supplier assurance report reviewed','Third party','Supplier relationships','Govern','']],stat:'One row for each control, one column for each framework'},
 w4:{kind:'nw:grid',app:'Test once, use many times',when:'Leaver control',heading:'One test, three audiences',sel:false,cols:['Audience','Asks for','Can your SOX test be reused?'],rows:[{v:['SOX external auditor','Leavers in the financial year','Yes: it is the SOX test']},{v:['ISO 27001 certification auditor','Evidence that access is removed when people leave','Yes, if the period and the systems match their scope']},{v:['A customer\'s security questionnaire','Do you remove leaver access promptly?','Yes: answer from the test result']}]},
 w5:{kind:'xl:sheet',file:'M2_U12_Frameworks',tab:'ISO gap check',cols:['ISO 27001 topic','Thornfield control exists?','Tested this year?','Gap?'],rows:[['Access control','Yes','Yes',''],['Change management','Yes','Yes',''],['Backup','Yes','Yes',''],['Security awareness training','No','No',''],['Physical security of the server room','Yes','No',''],['Supplier relationships','Yes','Yes','']],stat:'Thornfield is considering ISO 27001 certification'},
 w6:{kind:'nw:grid',app:'Other regimes',when:'Does it apply to Thornfield?',heading:'Three rule sets, and what triggers each',sel:false,cols:['Rule set','Applies when','Thornfield'],rows:[{v:['Payment card standard (PCI DSS)','You store, process or transmit card data','Web shop takes cards: find out whether card data touches Thornfield systems']},{v:['Privacy law','You hold personal data','Yes: employees, and web shop customers']},{v:['SOC 2','You provide a service and customers want assurance','No: Thornfield is not a service provider']}]},
 w7:{kind:'web:notes',app:'Your notebook',when:'End of the unit',heading:'What I can now tell a manager',areas:[{id:'z1',label:'How our SOX testing helps with ISO 27001',h:60},{id:'z2',label:'What ISO would need that SOX does not cover',h:50},{id:'z3',label:'One question to ask about the web shop',h:44}]}
},
pops:{},
steps:[
{title:'Five names you will hear',do:'Read the five frameworks. For each note what it is and who asks for it.',acts:[
 {go:'w1',say:'Unit twelve. In module one you worked with one framework, C O S O, for one law. Nearly half the controls adverts list others, and five names come up again and again.'},
 {hl:['r0'],say:'C O S O you know. It covers internal control across the whole company.'},
 {hl:['r1','r2'],say:'COBIT is about governing and managing IT. I S O twenty seven thousand and one is a security standard a company can be certified against, usually because customers ask.'},
 {hl:['r3','r4'],say:'The N I S T cybersecurity framework organises security work into functions. And a S O C two report, which you met in unit five, gives assurance to customers of a service provider.'}]},
{title:'Six functions',do:'Read the six functions of the NIST Cybersecurity Framework with the Thornfield example of each.',acts:[
 {go:'w2',say:'Take one of them further, because it is simple and widely used. Six functions, six verbs.'},
 {hl:['r0','r1'],say:'Govern: set direction and rules. Identify: know your systems and risks.'},
 {hl:['r2'],say:'Protect: stop bad things happening. Most of what you tested in module one sits here.'},
 {hl:['r3','r4','r5'],say:'Detect, respond and recover: notice an incident, act on it, and get back to normal. SOX testing says little about these three. Remember that. It matters later in this unit.'}]},
{title:'Build a crosswalk',do:'Open the Crosswalk tab. For each control read the matching area in each framework and count how many frameworks it serves.',acts:[
 {go:'w3',say:'The working tool is a crosswalk. One row for each control, one column for each framework.'},
 {hl:['B2','C2','D2'],say:'The leaver control is an access control under SOX, access control under the security standard, and protect under the cybersecurity framework. One control, three labels.'},
 {type:{f:'E2',s:'=COUNTA(B2:D2)-COUNTIF(B2:D2,"Not a SOX key control")'},say:'Count the frameworks each control serves.'},
 {fill:{E2:'3',E3:'3',E4:'3',E5:'2',E6:'3'},hl:['E5','B5'],say:'Four controls serve all three. The weekly log review serves two. It is not a SOX key control, but the other frameworks expect it. A control can matter even when SOX does not ask for it.'}]},
{title:'Test once, use many times',do:'Read the three audiences for the leaver control. Note when your SOX test can be reused.',acts:[
 {go:'w4',say:'Why bother? Because you can test once and use the result many times.'},
 {hl:['r0'],say:'Your leaver test was done for the SOX auditor.'},
 {hl:['r1'],say:'A certification auditor wants evidence that access is removed when people leave. The same test serves, if the period and the systems match their scope. Check that before you offer it.'},
 {hl:['r2'],say:'And a customer\'s security questionnaire asks the same question. Answer from the test result. Companies waste a great deal of effort testing the same control three times for three audiences.'}]},
{title:'Find what SOX does not cover',do:'Open the ISO gap check tab. For each topic decide whether there is a gap: no control, or a control that was not tested.',acts:[
 {go:'w5',say:'Thornfield is considering certification. What would be missing?'},
 {type:{f:'D2',s:'=IF(B2="No","No control",IF(C2="No","Not tested","None"))'},say:'No control, or a control nobody tested.'},
 {fill:{D2:'None',D3:'None',D4:'None',D5:'No control',D6:'Not tested',D7:'None'},hl:['D5'],say:'Security awareness training. There is no control at all.'},
 {hl:['D6'],say:'Physical security of the server room. A control exists, but it has never been tested, because SOX did not ask. The areas you tested for SOX are strong. The gaps are where SOX never looked.'}]},
{title:'Other rule sets',do:'Read the three other rule sets. For each note what triggers it and whether it applies to Thornfield.',acts:[
 {go:'w6',say:'Three more rule sets, each with a trigger.'},
 {hl:['r0'],say:'The payment card standard applies if you store, process or transmit card data. The web shop takes cards. The question is whether card data ever touches Thornfield\'s own systems, or goes straight to a payment company.'},
 {hl:['r1'],say:'Privacy law applies wherever you hold personal data. Employees, and now web shop customers.'},
 {hl:['r2'],say:'And a S O C two report is for service providers. Thornfield is not one. Knowing what does not apply is as useful as knowing what does.'}]},
{title:'Tell a manager',do:'Write three short notes a manager could use: how SOX testing helps with ISO 27001, what is missing, and one question about the web shop.',acts:[
 {go:'w7',type:{f:'z1',s:'Access, change, backup and supplier controls are already tested each year. That evidence can be reused if the scope matches.'},say:'Write what you can now tell a manager. How the SOX work helps.'},
 {type:{f:'z2',s:'Security awareness training does not exist. Physical security of the server room has never been tested. Detection and incident response are thin.'},say:'What is missing.'},
 {type:{f:'z3',s:'Does card data ever reach our systems, or does the payment company handle all of it?'},say:'And the one question to ask about the web shop. You do not need to be an expert in every framework. You need to place a control, and to see a gap. That is the end of unit twelve.'}]}
]};
window.WD.days[37]=day;})();
