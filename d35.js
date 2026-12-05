/* Module 2, Unit 1: Business Processes for Role Design. Screens are data; each step is a short script with narration. */
(function(){window.WD=window.WD||{days:{}};
var PC=['Step in the process','Transaction','Who does it at Halden'];
var day={n:35,title:'Business Processes for Role Design',
screens:{
 m1p2p:{kind:'nw:grid',app:'Process map',heading:'Procure to pay: from a need to a paid invoice',sel:false,cols:PC,rows:[{v:['Maintain the vendor','BP','Master data team']},{v:['Raise a purchase requisition','ME51N','Requester in the plant']},{v:['Create the purchase order','ME21N','Buyer']},{v:['Post the goods receipt','MIGO','Warehouse clerk']},{v:['Enter the vendor invoice','MIRO','Accounts payable clerk']},{v:['Run the payment','F110','Treasury']}]},
 m1o2c:{kind:'nw:grid',app:'Process map',heading:'Order to cash: from an order to money in the bank',sel:false,cols:PC,rows:[{v:['Maintain the customer','BP','Master data team']},{v:['Create the sales order','VA01','Sales office']},{v:['Create the delivery','VL01N','Shipping']},{v:['Create the billing document','VF01','Billing clerk']},{v:['Post the incoming payment','F-28','Accounts receivable clerk']},{v:['Issue a credit memo','VA01, credit memo request','Sales office, with approval']}]},
 m1r2r:{kind:'nw:grid',app:'Process map',heading:'Record to report and hire to retire',sel:false,cols:PC,rows:[{v:['Post a journal entry','FB50','General ledger accountant']},{v:['Open and close posting periods','OB52','Finance controller']},{v:['Create an asset','AS01','Asset accountant']},{v:['Hire an employee','PA40','HR administrator']},{v:['Change pay data','PA30','HR administrator']},{v:['Run payroll','PC00_M99_CALC','Payroll officer']}]},
 m1sod:{kind:'nw:grid',app:'Conflict list',heading:'Pairs that must never sit with one person',sel:false,cols:['Process','Task one','Task two','What could go wrong'],rows:[{v:['Procure to pay','Maintain the vendor','Run the payment','Pay a vendor that does not exist'],cls:'bad'},{v:['Procure to pay','Create the purchase order','Post the goods receipt','Order goods and confirm a delivery that never came'],cls:'bad'},{v:['Order to cash','Maintain the customer','Issue a credit memo','Write off money owed by a friend'],cls:'bad'},{v:['Record to report','Post a journal entry','Open and close periods','Change a closed month without anyone seeing'],cls:'bad'},{v:['Hire to retire','Hire an employee','Run payroll','Pay an employee who does not exist'],cls:'bad'}]},
 m1roles:{kind:'gui:alv',title:'Role design sheet',heading:'Procure to pay at Halden: one role for one task',cols:['Role','Task','Transaction','Held by'],rows:[{v:['Z_MD_VENDOR_MAINT','Maintain the vendor','BP','Master data team']},{v:['Z_P2P_REQUESTER','Raise a purchase requisition','ME51N','Requesters']},{v:['Z_P2P_BUYER','Create the purchase order','ME21N','Buyers']},{v:['Z_P2P_GR_CLERK','Post the goods receipt','MIGO','Warehouse clerks']},{v:['Z_P2P_AP_CLERK','Enter the vendor invoice','MIRO','Accounts payable']},{v:['Z_P2P_PAYMENTS','Run the payment','F110','Treasury']}]},
 m1req:{kind:'nw:grid',app:'Service Desk',heading:'REQ-7731: access request from the Leeds plant',sel:false,cols:['Field','Value'],rows:[{v:['Requested by','Plant manager, Leeds']},{v:['For user','DWALSH, stores supervisor']},{v:['Roles requested','Z_P2P_BUYER and Z_P2P_GR_CLERK']},{v:['Reason given','Small site, only one person in stores']},{v:['Your check against the conflict list','Purchase order and goods receipt together'],cls:'bad'}]},
 m1reply:{kind:'web:notes',app:'Reply to the plant manager',heading:'REQ-7731: your answer',when:'Write it before you call',areas:[{id:'rp1',label:'The risk, in business words',h:70},{id:'rp2',label:'What you can offer instead',h:90}]},
 m1sheet:{kind:'web:notes',app:'Your process sheet',heading:'One page you keep on your desk',when:'End of the unit',areas:[{id:'ps1',label:'Procure to pay in one line',h:44},{id:'ps2',label:'Order to cash in one line',h:44},{id:'ps3',label:'The two conflicts I will check first on every request',h:60}]}
},
pops:{},
steps:[
{title:'Walk procure to pay',do:'Read the procure to pay map from top to bottom. For each step, note the task, the transaction and the job that performs it at Halden.',acts:[
 {go:'m1p2p',say:'Module two, unit one. Before you design a role, you must know the work the role is for. We start with procure to pay: how the company buys something and pays for it.'},
 {hl:['r0'],say:'It begins with the vendor. Someone must create and maintain the vendor record. At Halden that is the master data team.'},
 {hl:['r1','r2'],say:'A requester in the plant raises a purchase requisition. A buyer turns it into a purchase order and sends it to the vendor.'},
 {hl:['r3'],say:'When the goods arrive, the warehouse clerk posts the goods receipt. This tells the system the delivery really came.'},
 {hl:['r4','r5'],say:'Accounts payable enters the vendor invoice, and treasury runs the payment. Six steps, and at Halden, six different jobs.'}]},
{title:'Walk order to cash',do:'Read the order to cash map. Note where money can be reduced or written off: those steps matter most for security.',acts:[
 {go:'m1o2c',say:'Now the selling side. Order to cash: from a customer order to money in the bank.'},
 {hl:['r0','r1'],say:'The customer record is maintained by master data. The sales office creates the sales order.'},
 {hl:['r2','r3'],say:'Shipping creates the delivery, and the billing clerk creates the billing document, which is the invoice to the customer.'},
 {hl:['r4'],say:'Accounts receivable posts the incoming payment against the invoice.'},
 {hl:['r5'],say:'Look closely at the credit memo. It reduces what a customer owes. Any step that reduces or writes off money needs a second person.'}]},
{title:'Record to report and hire to retire',do:'Read the finance and HR map. Note the steps that change the books or change what a person is paid.',acts:[
 {go:'m1r2r',say:'Two more processes, shown together. Record to report is how finance keeps the books. Hire to retire is how HR manages people and pay.'},
 {hl:['r0','r1'],say:'An accountant posts journal entries. The controller opens and closes posting periods. Closing a period locks the month.'},
 {hl:['r2'],say:'The asset accountant creates assets, such as machines and vehicles.'},
 {hl:['r3','r4','r5'],say:'In HR, an administrator hires employees and changes pay data. A separate payroll officer runs payroll.'}]},
{title:'Find the conflicts',do:'Open the conflict list. For each pair, say aloud what one person could do if they held both tasks. This is the business reason behind every SoD rule.',acts:[
 {go:'m1sod',say:'Now the reason this matters. Some pairs of tasks must never sit with one person. This is segregation of duties, and it comes straight from the process maps.'},
 {hl:['r0'],say:'If one person can maintain the vendor and run the payment, they can pay a vendor that does not exist.'},
 {hl:['r1'],say:'If one person can create the purchase order and post the goods receipt, they can order goods and confirm a delivery that never came.'},
 {hl:['r2','r3'],say:'A customer change with a credit memo can write off money owed. A journal entry with period control can change a closed month.'},
 {hl:['r4'],say:'And hiring with payroll can pay an employee who does not exist. Learn these five pairs. Auditors ask about them first.'}]},
{title:'Turn the map into roles',do:'Open the role design sheet for procure to pay. Check that each role holds one task, and that no role combines a pair from the conflict list.',acts:[
 {go:'m1roles',say:'Here is how the map becomes roles. The rule is simple: one role for one task.'},
 {hl:['r0','r5'],say:'Vendor maintenance and payments are separate roles, held by separate teams. The first conflict cannot happen inside a role.'},
 {hl:['r2','r3'],say:'The buyer role and the goods receipt role are separate too. The conflict can now only appear when someone asks for both roles.'},
 {hl:['r1','r4'],say:'Requesters and accounts payable complete the set. Six tasks, six roles. Combining them for a person is a decision, and it is checked each time.'}]},
{title:'Check a request against the map',do:'A plant manager asks for the buyer role and the goods receipt role for one user. Check the request against the conflict list, then write your reply: the risk in business words, and what you can offer instead.',acts:[
 {go:'m1req',say:'A real request arrives. The Leeds plant manager wants one stores supervisor to hold two roles, because the site is small.'},
 {hl:['r2','r3'],say:'The roles are buyer and goods receipt clerk. The reason given is honest: there is only one person in stores.'},
 {hl:['r4'],say:'You check the conflict list. Purchase order and goods receipt together. That is pair number two.'},
 {go:'m1reply',type:{f:'rp1',s:'One person could order goods and confirm a delivery that never arrived, and nobody else would see it.'},say:'Write the risk in business words, not security words. The manager must understand what could go wrong at his own plant.'},
 {type:{f:'rp2',s:'Option 1: the buyer in Manchester creates the orders, DWALSH receives.\nOption 2: DWALSH holds both, and the plant manager reviews a monthly report of his orders and receipts, as a documented control.'},say:'Then offer a way forward. Either split the work with another site, or allow both roles with a documented review by the manager. Never answer with only a no.'}]},
{title:'Write your process sheet',do:'Write your one page process sheet: each process in one line, and the two conflicts you will check first on every request. Keep it on your desk.',acts:[
 {go:'m1sheet',type:{f:'ps1',s:'Vendor, requisition, order, goods receipt, invoice, payment.'},say:'Finish by writing your own process sheet. Procure to pay in one line.'},
 {type:{f:'ps2',s:'Customer, order, delivery, billing, incoming payment, credit memo.'},say:'Order to cash in one line.'},
 {type:{f:'ps3',s:'1. Vendor maintenance with payments.\n2. Purchase order with goods receipt.'},say:'And the two conflicts you will check first on every request. When you can explain a request in process words, role design becomes much easier. That is the end of unit one.'}]}
]};
window.WD.days[35]=day;})();
