/* Module 2, Unit 2: Business Process Depth. */
(function(){window.WD=window.WD||{days:{}};
var PC=['Step','What could go wrong','Control point'];
var day={n:27,title:'Business Process Depth',
screens:{
 p1:{kind:'nw:grid',app:'Process map',when:'Procure to pay',heading:'Procure to pay: where the controls sit',sel:false,cols:PC,rows:[{v:['Set up or change a supplier','A supplier that does not exist; bank details changed by a fraudster','Changes approved by a second person; bank changes confirmed by a call back']},{v:['Raise the purchase order','A purchase nobody authorised','Approval by spending limit']},{v:['Receive the goods','Paying for goods that never came','Order, receipt and invoice must agree before payment']},{v:['Enter the invoice','The same invoice paid twice','Duplicate invoice check']},{v:['Pay','Payment to the wrong account','Payment run reviewed and approved']}]},
 p2:{kind:'xl:sheet',file:'M2_U02_P2P',tab:'Invoices',cols:['Invoice no.','Supplier','Amount','Invoice date','Same supplier and amount?'],rows:[['INV-1001','S100','4,250.00','2026-09-02',''],['7734','S220','980.00','2026-09-03',''],['INV1001','S100','4,250.00','2026-09-02',''],['A-551','S310','12,000.00','2026-09-05',''],['A-552','S310','12,000.00','2026-10-05',''],['88120','S415','640.00','2026-09-09',''],['7734','S225','980.00','2026-09-03',''],['Q-19','S220','1,310.00','2026-09-11','']],stat:'Population: 8 invoices paid in September and October'},
 p3:{kind:'nw:grid',app:'Process map',when:'Order to cash',heading:'Order to cash: where the controls sit',sel:false,cols:PC,rows:[{v:['Accept the order','Selling to a customer who cannot pay','Credit limit check']},{v:['Price the order','A wrong or unapproved price','Price changes approved']},{v:['Ship','Goods shipped and never billed','Report of deliveries not yet billed, reviewed weekly']},{v:['Bill and collect','Cash applied to the wrong customer','Unmatched cash reviewed']},{v:['Credit the customer','Money owed written off without reason','Credit memos approved by limit']}]},
 p4:{kind:'xl:sheet',file:'M2_U02_O2C',tab:'Deliveries',cols:['Delivery','Shipped on','Billing document','Days since shipping','Result'],rows:[['D-501','2026-11-03','B-9001','32',''],['D-502','2026-11-05','','30',''],['D-503','2026-11-20','B-9040','15',''],['D-504','2026-11-28','','7',''],['D-505','2026-12-02','','3',''],['D-506','2026-11-11','B-9012','24','']],stat:'Rule: a delivery must be billed within 5 days'},
 p5:{kind:'nw:grid',app:'Process map',when:'Record to report, and hire to retire',heading:'Finance and payroll: where the controls sit',sel:false,cols:PC,rows:[{v:['Post a manual journal','An entry that hides an error or a fraud','Approved by a second person above a limit']},{v:['Close the month','Entries posted into a closed month','Posting periods opened and closed by the controller']},{v:['Reconcile accounts','Differences left unexplained','Reconciliations prepared and reviewed monthly']},{v:['Hire an employee','An employee who does not exist','Hiring and payroll done by different people']},{v:['Change pay','An unapproved pay rise','Pay changes approved; change report reviewed']}]},
 p6:{kind:'xl:sheet',file:'M2_U02_R2R',tab:'Manual journals',cols:['Journal','Amount','Posted by','Approved by','Result'],rows:[['J-3001','18,400','M.Shah','R.Lal',''],['J-3002','250,000','R.Lal','R.Lal',''],['J-3003','7,900','T.Okoro','M.Shah',''],['J-3004','96,000','M.Shah','',''],['J-3005','41,300','T.Okoro','R.Lal','']],stat:'Rule: every manual journal is approved by a second person'},
 p7:{kind:'web:notes',app:'Your notebook',when:'End of the unit',heading:'The control I would test first, and why',areas:[{id:'n1',label:'Procure to pay',h:44},{id:'n2',label:'Order to cash',h:44},{id:'n3',label:'Record to report',h:44},{id:'n4',label:'Hire to retire',h:44}]}
},
pops:{},
steps:[
{title:'Procure to pay',do:'Read the procure to pay map. For each step note what could go wrong and the control point that answers it.',acts:[
 {go:'p1',say:'Unit two. In module one you walked through one process. A senior tester knows all four well enough to say, at each step, what could go wrong and what should stop it. We start with buying.'},
 {hl:['r0'],say:'Setting up a supplier. The risk is a supplier that does not exist, or real bank details swapped for a fraudster\'s. The control is a second approver, and a call back to a known number.'},
 {hl:['r1','r2'],say:'The order needs approval by spending limit. And before payment, the order, the goods receipt and the invoice must agree.'},
 {hl:['r3','r4'],say:'The same invoice must not be paid twice, and the payment run is reviewed before the money leaves.'}]},
{title:'Test for duplicate invoices',do:'Open the Invoices tab. Flag invoices that share a supplier and an amount, then decide which pairs are real duplicates.',acts:[
 {go:'p2',say:'Test one of those controls. The system checks for the same invoice number. People get round it by accident, with a dash or a space. So test by supplier and amount.'},
 {type:{f:'E2',s:'=IF(COUNTIFS(B:B,B2,C:C,C2)>1,"Check","")'},say:'Count how often each supplier and amount pair appears.'},
 {fill:{E2:'Check',E4:'Check',E5:'Check',E6:'Check'},hl:['A2','A4'],say:'Four rows flagged. The first pair: the same supplier, amount and date, and the invoice number differs only by a dash. That is a duplicate payment.'},
 {hl:['A5','A6','D5','D6'],say:'The second pair: the same supplier and amount, one month apart, with running numbers. That looks like a monthly charge. Not a duplicate. A flag is a question, not an answer.'},
 {hl:['A3','A8'],say:'And these two share an invoice number and amount, but the suppliers differ. Your formula rightly did not flag them.'}]},
{title:'Order to cash',do:'Read the order to cash map. Note the risk and the control point at each step.',acts:[
 {go:'p3',say:'The selling side.'},
 {hl:['r0','r1'],say:'A credit limit check stops sales to customers who cannot pay. Price changes need approval.'},
 {hl:['r2'],say:'Goods shipped and never billed. This is revenue the company earned and did not record. The control is a weekly report of deliveries not yet billed.'},
 {hl:['r3','r4'],say:'Cash must be applied to the right customer, and credit memos, which reduce what a customer owes, need approval by limit.'}]},
{title:'Test for shipped and not billed',do:'Open the Deliveries tab. Flag each delivery with no billing document after more than 5 days.',acts:[
 {go:'p4',say:'Test the shipping control. The rule: billed within five days.'},
 {type:{f:'E2',s:'=IF(AND(C2="",D2>5),"Not billed","OK")'},say:'No billing document, and more than five days since shipping.'},
 {fill:{E2:'OK',E3:'Not billed',E4:'OK',E5:'Not billed',E6:'OK',E7:'OK'},hl:['E3','E5'],say:'Two exceptions. One has been open thirty days, one seven.'},
 {hl:['E6'],say:'This one has no billing document either, but only three days have passed. It is inside the rule. Read the rule before you count exceptions.'}]},
{title:'Finance and payroll',do:'Read the map for record to report and hire to retire. Note the risk and control point at each step.',acts:[
 {go:'p5',say:'Finance and payroll together.'},
 {hl:['r0','r1'],say:'A manual journal can hide an error or a fraud, so a second person approves it. And nobody posts into a month the controller has closed.'},
 {hl:['r2'],say:'Reconciliations are prepared and reviewed every month.'},
 {hl:['r3','r4'],say:'In payroll, the person who hires does not run payroll, and pay changes are approved. These are the controls behind the access rules a security team enforces.'}]},
{title:'Test manual journals',do:'Open the Manual journals tab. Flag each journal with no approver, or approved by the person who posted it.',acts:[
 {go:'p6',say:'Test the journal control.'},
 {type:{f:'E2',s:'=IF(D2="","No approval",IF(C2=D2,"Self-approved","OK"))'},say:'No approver, or the same person in both columns.'},
 {fill:{E2:'OK',E3:'Self-approved',E4:'OK',E5:'No approval',E6:'OK'},hl:['E3','E5'],say:'Two exceptions. One was approved by the person who posted it. One has no approval at all.'},
 {hl:['B3'],say:'And look at the amount on the self approved one. Two hundred fifty thousand, the largest in the file. When you report exceptions, say how large they are.'}]},
{title:'Choose what to test first',do:'For each process, write the control you would test first and why.',acts:[
 {go:'p7',type:{f:'n1',s:'Supplier bank changes: one false change sends real money to a fraudster.'},say:'For each process, name the control you would test first. Buying.'},
 {type:{f:'n2',s:'Deliveries not billed: revenue earned and not recorded.'},say:'Selling.'},
 {type:{f:'n3',s:'Manual journals: the easiest way to change the accounts directly.'},say:'Finance.'},
 {type:{f:'n4',s:'Hiring separate from payroll: stops payments to a person who does not exist.'},say:'And payroll. If you can give a reason like these, you understand the process. That is the end of unit two.'}]}
]};
window.WD.days[27]=day;})();
