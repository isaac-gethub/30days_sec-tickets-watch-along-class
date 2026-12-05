/* Module 2, Unit 7: Cloud Identity Access Governance. */
(function(){window.WD=window.WD||{days:{}};
var I='SAP Cloud Identity Access Governance';
var day={n:41,title:'Cloud Identity Access Governance',
screens:{
 m7land:{kind:'nw:grid',app:'Halden landscape',heading:'Which tool governs access to which system',sel:false,cols:['System','Runs','Access governed by'],rows:[{v:['S/4HANA (S4P)','On premise','GRC Access Control']},{v:['BW','On premise','GRC Access Control']},{v:['SuccessFactors','Cloud','Nothing yet'],cls:'bad'},{v:['Ariba','Cloud','Nothing yet'],cls:'bad'},{v:['Business Technology Platform','Cloud','Nothing yet'],cls:'bad'}]},
 m7svc:{kind:'nw:grid',app:I,heading:'Five services, and what you already know them as',sel:false,cols:['IAG service','Does','In Access Control you called it'],rows:[{v:['Access Analysis','Finds SoD and critical access risks','Access Risk Analysis']},{v:['Access Request','Request, approve and provision access','Access Request Management']},{v:['Role Design','Builds and optimises business roles','Business Role Management']},{v:['Access Certification','Periodic review of who has what','User Access Review']},{v:['Privileged Access Management','Logged emergency access','Emergency Access Management']}]},
 m7sys:{kind:'nw:grid',app:I,heading:'Systems: what IAG is connected to',sel:false,cols:['System','Type','Connected through','Last repository sync'],rows:[{v:['SuccessFactors','Cloud application','Identity Provisioning','Today 02:00, successful']},{v:['Ariba','Cloud application','Identity Provisioning','Today 02:10, successful']},{v:['S/4HANA S4P','On premise','Cloud Connector','28.11.2026, failed'],cls:'bad'}]},
 m7job:{kind:'nw:grid',app:I,heading:'Job history',sel:false,cols:['Job','Target','Last run','Status'],rows:[{v:['Repository sync','SuccessFactors','Today 02:00','Completed']},{v:['Repository sync','S/4HANA S4P','28.11.2026 02:20','Failed: destination not reachable'],cls:'bad'},{v:['Access analysis, all users','All systems','Today 03:00','Completed with stale data for S4P'],cls:'bad'}]},
 m7ana:{kind:'nw:grid',app:I,heading:'Access Analysis: user KPATEL',sel:false,cols:['Risk','Function one','Function two','Level'],rows:[{v:['Maintain supplier and process payments','Maintain supplier, in Ariba','Run payments, in S/4HANA','High'],cls:'bad'},{v:['Maintain employee and run payroll','Change pay data, in SuccessFactors','(not held)','No risk']}]},
 m7brg:{kind:'nw:grid',app:'IAG bridge',heading:'One request, two engines',sel:false,cols:['Step','Where it happens'],rows:[{v:['1. User requests an S/4HANA role and an Ariba group','GRC Access Control, the usual request screen']},{v:['2. Risk analysis for the on-premise role','GRC Access Control']},{v:['3. Risk analysis for the cloud access','Sent to IAG']},{v:['4. Approval workflow','GRC Access Control (MSMP)']},{v:['5. Provisioning to S/4HANA','GRC Access Control']},{v:['6. Provisioning to Ariba','IAG, through Identity Provisioning']}]},
 m7note:{kind:'web:notes',app:'Reply to the IT manager',heading:'Do we replace GRC with IAG?',when:'Three sentences',areas:[{id:'i1',label:'Your answer',h:110}]}
},
pops:{},
steps:[
{title:'See the gap',do:'Read the landscape table. Note which systems GRC Access Control governs and which have no access governance at all.',acts:[
 {go:'m7land',say:'Unit seven. Halden now runs cloud applications next to its on premise SAP systems. Look at who governs access to each.'},
 {hl:['r0','r1'],say:'The on premise systems are covered by access control, as you learned in module one.'},
 {hl:['r2','r3','r4'],say:'The cloud applications are covered by nothing. Access is granted by each application team, with no risk check and no review. This is the gap that cloud identity access governance fills.'}]},
{title:'Five services you already know',do:'Read the five IAG services. For each, note what it does and the Access Control component it corresponds to.',acts:[
 {go:'m7svc',say:'The good news. You already know what it does, under different names.'},
 {hl:['r0','r1'],say:'Access analysis is risk analysis. Access request is request management.'},
 {hl:['r2','r3'],say:'Role design is business role management, from unit five. Access certification is the user access review.'},
 {hl:['r4'],say:'And privileged access management is firefighter access. Same five ideas, delivered as a cloud service.'}]},
{title:'Check the connected systems',do:'Open the Systems list. Note how each system is connected and when its repository was last synchronised. Find the failed one.',acts:[
 {go:'m7sys',say:'The service only knows what it is connected to. Open the systems list.'},
 {hl:['r0','r1'],say:'The cloud applications connect through identity provisioning. Both synchronised this morning.'},
 {hl:['r2'],say:'The on premise system connects through the cloud connector, and its last sync failed a week ago. Everything the service knows about that system is a week old.'}]},
{title:'Read the job history',do:'Open the job history. Find the failed synchronisation and its reason, and note which other job is affected.',acts:[
 {go:'m7job',say:'Confirm it in the job history.'},
 {hl:['r1'],say:'The repository sync failed. Destination not reachable. That is a connection problem, so it goes to the basis team with this exact message.'},
 {hl:['r2'],say:'And the nightly access analysis completed, but with stale data. A report that finishes is not always a report you can trust. Check the sync first, every time.'}]},
{title:'Read a cross-system risk',do:'Open the access analysis for user KPATEL. Note which two systems the risk spans and why neither system could see it alone.',acts:[
 {go:'m7ana',say:'Now what the service is really for. An access analysis for one user.'},
 {hl:['r0'],say:'A high risk. Maintain supplier, held in Ariba. Run payments, held in the on premise system. It is the first pair from unit one, split across two systems.'},
 {hl:['r0'],say:'Neither system could see it alone. Ariba sees only a supplier administrator. The finance system sees only a payments clerk. Only a tool that reads both can find it.'},
 {hl:['r1'],say:'The second rule finds no risk, because the user holds only one side.'}]},
{title:'Follow a request through the bridge',do:'Read the bridge flow. For each step note whether it happens in GRC Access Control or in IAG.',acts:[
 {go:'m7brg',say:'Companies that already run access control do not throw it away. They connect the two. This is called the bridge.'},
 {hl:['r0','r3'],say:'The user requests in the screen they already know, and the approval workflow stays where it is.'},
 {hl:['r1','r2'],say:'Risk analysis is split. The on premise role is analysed locally. The cloud access is sent to the cloud service.'},
 {hl:['r4','r5'],say:'Provisioning is split the same way. One request, two engines. When a bridge request is stuck, your first question is: which side?'}]},
{title:'Answer the manager',do:'The IT manager asks whether IAG replaces GRC Access Control. Write your answer in three sentences.',acts:[
 {go:'m7note',type:{f:'i1',s:'No. Access Control stays for the on-premise systems and keeps the request screen and workflow. IAG adds risk analysis and provisioning for the cloud applications, connected through the bridge. First we must fix the failed S4P sync, or the cross-system analysis is unreliable.'},say:'Finish with the question every manager asks. Do we replace one with the other? Answer in three sentences: what stays, what is added, and what must be fixed first. That is the end of unit seven, and of part B.'}]}
]};
window.WD.days[41]=day;})();
