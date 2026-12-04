(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:7,title:'Study Day (No System Changes)',
screens:{
 d7read:{kind:'web:notes',app:'Study list',heading:'Today you read, you do not change anything',when:'Study day',static:[['1. Security notes','Your landscape security-relevant SAP Notes list, which your trainer provides.'],['2. Fiori launchpad caching','Search for: SAP Fiori launchpad cache invalidation, plus your front-end server version.'],['3. Team knowledge base','Read your team top five articles, and note what is missing.']]},
 d7ten:{kind:'web:notes',app:'Your notebook',heading:'Landscape summary: ten lines',when:'Write it',areas:[{id:'w1',label:'What changed recently (support packages, certificates, notes applied)',h:120},{id:'w2',label:'Questions I have',h:70}]},
 d7quiz:{kind:'web:talk',app:'Verbal quiz',heading:'Ten questions, pass mark eight',when:'15 minutes'}
},
pops:{},
steps:[
{title:'Read the three sources',do:'Read the security notes list, one Fiori caching note, and your team top five KB articles.',acts:[{go:'d7read',say:'Day seven is a study day. No system changes. Reading is the work.'},{hl:['s0'],say:'First, the security notes list for your landscape. Which notes were applied, and which were not?'},{hl:['s1'],say:'Second, one note about Fiori launchpad caching. You will need it on day ten.'},{hl:['s2'],say:'Third, the top five articles in your team knowledge base. Notice what style a good article has.'}]},
{title:'Write the ten-line summary',do:'In your notebook write ten lines: what changed recently in your landscape, and what questions you have.',acts:[{go:'d7ten',say:'Now write ten lines about your landscape.'},{type:{f:'w1',s:'Support package applied to S4Q last month. Certificate on F4Q renewed. Two security notes pending in S4Q.'},say:'What changed recently: support packages, certificates, notes applied.'},{type:{f:'w2',s:'Why are two notes pending? Who decides the timing?'},say:'Then your questions. A good question is more valuable than a confident guess. Bring these to your trainer.'}]},
{title:'The verbal quiz',do:'Your trainer asks ten questions from the journal so far. Pass is eight out of ten.',acts:[
 {go:'d7quiz',p:{lines:[]},add:q('Priya (trainer)','Name the order you triage a queue.'),say:'The quiz is spoken. The first question: how do you triage a queue?'},
 {add:q('You','Priority first, then age, then SLA breach. Count them, then write it down.'),say:'Priority, then age. Say it in one breath.'},
 {add:q('Priya (trainer)','What are the four legs of emergency access?'),say:'Second: the four legs of emergency access.'},
 {add:q('You','Firefighter ID, reason code, controller approval, log review.'),say:'Firefighter ID, reason code, controller approval, log review.'},
 {add:q('Priya (trainer)','What does SU53 not show you?'),say:'Third: what does SU53 not show?'},
 {add:q('You','Only the first failure. A trace shows the rest.'),say:'Only the first failure. The trace shows the rest.'},
 {add:q('Priya (trainer)','Remediation versus mitigation?'),say:'Fourth: remediation versus mitigation.'},
 {add:q('You','Remediation removes the conflict. Mitigation keeps it, with a control, an owner and an expiry.'),say:'The sixth to tenth questions cover the five gates, SU24, agent rules, handoff and the SM12 checks. Eight right answers pass. If you miss, re-read the briefing for that day and try again.'}]}
]};
window.WD.days[7]=day;if(window.SIM)window.SIM.add(day);})();
