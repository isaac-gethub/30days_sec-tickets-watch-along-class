(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:6,title:'On-Call Craft: Jobs, Locks, Dumps',
screens:{
 d6sweep:{kind:'gui:alv',title:'Job Overview',heading:'SM37: failed jobs, last 24 hours',cols:['Job name','User','Status','Start','Duration (s)'],rows:[{v:['ZFI_ACCRUAL_POST','BATCH_FI','Canceled','07.12.2026 01:10','212'],cls:'bad'},{v:['ZMM_STOCK_FEED','BATCH_MM','Canceled','07.12.2026 03:40','14'],cls:'bad'}],tb:[{id:'jlog',label:'Job log'}]},
 d6log1:{kind:'gui:log',title:'Job Log',heading:'Job log: ZFI_ACCRUAL_POST',head:['Date','Message'],lines:[{a:'01:10:02',t:'Job started'},{a:'01:12:20',t:'Runtime error TIME_OUT occurred in program ZFI_ACCRUAL_MAIN',cls:'bad'},{a:'01:12:20',t:'Job canceled after system exception ABAP/4 processor: TIME_OUT',cls:'bad'}]},
 d6log2:{kind:'gui:log',title:'Job Log',heading:'Job log: ZMM_STOCK_FEED',head:['Date','Message'],lines:[{a:'03:40:01',t:'Job started'},{a:'03:40:14',t:'Destination MM_FEED_RFC: connection failed (user check error)',cls:'bad'},{a:'03:40:14',t:'Job canceled after system exception ERROR_MESSAGE',cls:'bad'}]},
 d6sm59:{kind:'gui:form',title:'RFC Destination',heading:'SM59: MM_FEED_RFC',top:[{id:'rd',label:'RFC destination',value:'MM_FEED_RFC'}],tabs:[{id:'t',label:'Logon & security'}],tabFields:{t:[{id:'lu',label:'User',value:'RFC_MM_FEED'},{id:'lp',label:'Password',value:'********'}]},tb:[{id:'ct',label:'Connection test'},{id:'at',label:'Authorization test'}]},
 d6st22:{kind:'gui:alv',title:'ABAP dumps',heading:'ST22: dumps today',cols:['Time','Category','Runtime error','Program'],rows:[{v:['01:12','Resource shortage','TIME_OUT','ZFI_ACCRUAL_MAIN'],cls:'bad'}],tb:[{id:'dd',label:'Display'}]},
 d6dump:{kind:'gui:log',title:'ABAP Runtime Error',heading:'TIME_OUT in ZFI_ACCRUAL_MAIN',lines:[{a:'Category',t:'Resource shortage'},{a:'Analysis',t:'Maximum dialog runtime of 600 seconds exceeded'},{a:'Where terminated',t:'Program ZFI_ACCRUAL_MAIN, include ZFI_ACCRUAL_F01, line 214',cls:'bad'}]},
 d6sm12:{kind:'gui:alv',title:'Lock Entries',heading:'SM12: lock entries',cols:['Client','User','Time','Table','Transaction'],rows:[{v:['100','TPATEL','09:02','MARA','MM02']},{v:['100','OLDUSER','Yesterday 17:40','BKPF','FB01'],cls:'bad'},{v:['100','MRAO','09:20','EQUI','IE02']}],tb:[{id:'del',label:'Delete lock'}]},
 d6sm21:{kind:'gui:log',title:'System Log',heading:'SM21: system log, last hour',head:['Time','Type','Message'],lines:[{a:'09:01 Info',t:'Dialog user TPATEL logged on'},{a:'09:14 Warning',t:'Update task delayed, 3 requests waiting'},{a:'09:22 Error',t:'Logon failure for user OLDUSER, 3 attempts',cls:'bad'}]},
 d6sm04:{kind:'gui:alv',title:'User List',heading:'SM04: sessions for user OLDUSER',cols:['User','Terminal','Transaction','Time'],rows:[]},
 d6kb:{kind:'web:notes',app:'Team knowledge base',heading:'New article: TIME_OUT in accrual posting',when:'Template',areas:[{id:'k1',label:'Symptoms and environment',h:42},{id:'k2',label:'Root cause',h:42},{id:'k3',label:'Fix and prevention',h:42},{id:'k4',label:'Owner and last verified',h:28}]}
},
pops:{d6ctok:{title:'Connection test MM_FEED_RFC',lines:['Connection test: OK (0.12 s)'],buttons:[{id:'okp',label:'Close'}]},d6atbad:{title:'Authorization test MM_FEED_RFC',lines:['Authorization test: Logon not possible (error in user check)'],buttons:[{id:'okp',label:'Close'}]}},
steps:[
{title:'The morning job sweep (SM37)',do:'S4Q, SM37, your user, last 24 hours, failed jobs only. For each: job log first, then ST22 if there is a dump. Write each root cause in a plain sentence.',acts:[{go:'easy',say:'Day six, your on-call craft. Start with the morning sweep of failed jobs.'}].concat(TX('SM37','d6sweep','Type S M thirty-seven.'),[
 {hl:['r0','r1'],say:'Two jobs failed overnight. For each one, read the job log first, before anything else.'},
 {click:'jlog',then:{go:'d6log1'},say:'The first log shows a time out error, which means the program ran too long. A dump will confirm it.'},
 {go:'d6log2',hl:['l1'],say:'The second job failed on an RFC connection, with a user check error. Write each cause as one plain sentence.'}])},
{title:'Fix the planted RFC failure (SM59)',do:'SM59 on the calling system: select the RFC, run Connection Test and Authorization Test. Decide which fails and what it means. Fix as the trainer says, then repeat the job and check the spool.',acts:[{go:'easy',say:'Now diagnose the RFC failure properly, with both tests.'}].concat(TX('SM59','d6sm59'),[
 {click:'ct',then:{popup:'d6ctok'},say:'Run the connection test first. It passes, so the network path is fine.'},
 {click:'okp',then:{popup:null},say:'Close it.'},
 {click:'at',then:{popup:'d6atbad'},say:'Now the authorization test. It fails. That means the connection works but the credentials do not.'},
 {click:'okp',then:{popup:null},say:'So the problem is the technical user, not the network. Fix it as your trainer instructs.'},
 {go:'d6sweep',hl:['r1'],say:'Then in S M thirty-seven select the job and choose Repeat scheduling. Finally check the spool, to prove it finished, not just started.'}])},
{title:'The ST22 drill',do:'Open one dump. Read the runtime error category, the first lines of the analysis, and where it terminated. State it in one sentence: X failed in Y because Z.',acts:[{go:'easy',say:'Next, read one dump from start to finish.'}].concat(TX('ST22','d6st22'),[
 {click:'dd',then:{go:'d6dump'},say:'Open it.'},
 {hl:['l0'],say:'The category: resource shortage.'},
 {hl:['l1'],say:'The analysis: the maximum run time was exceeded.'},
 {hl:['l2'],say:'And where it terminated: the program, the include and the line. Now say it in one sentence: the accrual posting failed in its main program because it exceeded the maximum run time.'}])},
{title:'Read the locks (SM12), without deleting',do:'SM12: list locks, identify user, terminal and transaction. Find the stale lock. DO NOT delete. Write what you would check first.',acts:[{go:'easy',say:'Locks. Today the rule is: read, but do not delete.'}].concat(TX('SM12','d6sm12'),[
 {hl:['r0','r2'],say:'Two locks are recent, from active users.'},
 {hl:['r1'],say:'This one is from yesterday evening, by a user who has gone. This is the stale lock. Do not touch it yet.'},
 {say:'Write what you would check first: is the job dead, is the user gone, is the session still valid? Only after all three do you consider deleting.'}])},
{title:'Glance at the system log (SM21)',do:'SM21: system log for the last hour. Learn to spot errors versus warnings. Write one paragraph in your notebook.',acts:[{go:'easy',say:'A quick look at the system log.'}].concat(TX('SM21','d6sm21'),[
 {hl:['l0'],say:'Information. Normal activity.'},
 {hl:['l1'],say:'A warning. Something is slow, but nothing is broken.'},
 {hl:['l2'],say:'An error. Failed logons for the stale user. It all fits the stale lock story. Write one paragraph that connects them.'}])},
{title:'Supervised SM12 delete drill',do:'QAS only, trainer watching. Verify owner and transaction, confirm in SM04 and SM50 that no live session exists, then delete and verify the lock is gone. Narrate each check aloud.',acts:[{go:'d6sm12',say:'The delete drill. Your trainer watches, in QAS only. Narrate every check aloud.'},
 {hl:['r1c1','r1c4'],say:'Check one: the owner and the transaction on the lock.'},
 {go:'d6sm04',say:'Check two: is there a live session for that user? Look at the user list.'},
 {say:'Empty. No live session, so the lock is orphaned.'},
 {go:'d6sm12',click:'r1',then:{p:{sel:1}},say:'Select the lock.'},
 {click:'del',then:{status:['s','Lock entry deleted']},say:'Delete it, then reopen the list to verify the lock is gone.'}]},
{title:'Write a KB article',do:'One KB article from today using the template: symptoms, environment, root cause, fix, prevention, owner, last-verified date.',acts:[{go:'d6kb',say:'Finish the day with a knowledge base article. Tomorrow, somebody else will hit the same failure.'},
 {type:{f:'k1',s:'ZFI_ACCRUAL_POST canceled with TIME_OUT. S4Q, batch, overnight.'},say:'Symptoms and environment.'},
 {type:{f:'k2',s:'Maximum dialog runtime exceeded in ZFI_ACCRUAL_MAIN.'},say:'The root cause.'},
 {type:{f:'k3',s:'Run as background job. Review selection range for volume.'},say:'The fix, and the prevention.'},
 {type:{f:'k4',s:'Security support team, verified 07.12.2026'},say:'Owner and last verified date. An article with no owner goes stale.'}]}
]};
window.WD.days[6]=day;if(window.SIM)window.SIM.add(day);})();
