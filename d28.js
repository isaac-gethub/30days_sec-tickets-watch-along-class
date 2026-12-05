(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:28,title:'Reverse Shadowing: You Drive, I am Quiet',
screens:{
 d28call:{kind:'web:talk',app:'Ticket A, unlock class',heading:'Identity verification call',when:'Mentor observes and timestamps'},
 d28su01:{kind:'gui:form',title:'Maintain Users',sys:'S4Q',heading:'SU01: unlock user',top:[{id:'u',label:'User',value:'TRN_USER9'}],tabs:[{id:'logd',label:'Logon data'}],tabFields:{logd:[{id:'pw',label:'Initial password',value:''}]},tb:[{id:'unl',label:'Unlock'},{id:'save',label:'Save'}]},
 d28doc:{kind:'web:notes',app:'Ticket A, documentation',heading:'Close the loop',when:'User confirmation',areas:[{id:'d1',label:'Ticket notes',h:70}]},
 d28diag:{kind:'web:notes',app:'Ticket B, diagnostic class',heading:'Hypothesis before every action',when:'Mentor intervenes only on safety',areas:[{id:'h1',label:'Hypothesis',h:44},{id:'h2',label:'Evidence and next action',h:56}]},
 d28hint:{kind:'web:talk',app:'Twenty minute rule',heading:'Stalled',when:'Knowing when to ask scores higher'},
 d28deb:{kind:'nw:grid',app:'Debrief within the hour',heading:'Structured feedback',sel:false,cols:['Item','Count','Content'],rows:[{v:['Self-assessment','Written first','Compared afterwards']},{v:['Praise','One','A specific decision you made']},{v:['Correction','One only','The single most useful change']},{v:['Evidence note','One','Quality of your ticket evidence']}]},
 d28flip:{kind:'web:notes',app:'Half a page',heading:'The gap I discovered today',when:'Next week study target',areas:[{id:'g1',label:'A gap I could not have explained to someone else',h:110}]}
},
pops:{},
steps:[
{title:'Ticket A: the unlock class',do:'Full lifecycle yourself: identity verification call, SU01 unlock and password policy, ticket documentation, user confirmation. The mentor observes and timestamps.',acts:[{go:'d28call',p:{lines:[]},add:q('You','Before I unlock anything, please confirm your employee number and your manager name.'),say:'Day twenty eight. You drive, your mentor stays quiet. First, the identity check, always before the unlock.'},
 {add:q('Caller','Employee 40871, my manager is Anil Rao.'),say:'Check the answers against the HR record.'}].concat([{go:'easy',say:'Verified. Now unlock.'}],TX('SU01','d28su01'),[
 {click:'unl',then:{status:['s','User TRN_USER9 unlocked']},say:'Unlock, and set a one time password within the password policy.'},
 {go:'d28doc',type:{f:'d1',s:'Identity verified by phone, employee number and manager. Unlocked 10:05, one time password set. User confirmed logon at 10:08.'},say:'Document it, and get the user to confirm they can sign in.'}])},
{title:'Ticket B: the diagnostic class',do:'Your choice of method, but state your hypothesis and evidence before each action. The mentor intervenes only on safety. If you stall for more than 20 minutes, say I need a hint.',acts:[{go:'d28diag',type:{f:'h1',s:'The user lacks the catalog for the app, so the tile is missing.'},say:'State your hypothesis before you touch anything.'},
 {type:{f:'h2',s:'SU53 shows no authorization failure; the launchpad shows no tile. Next: check the catalog assignment on the role.'},say:'Then the evidence, and the next action that tests it.'},
 {go:'d28hint',p:{lines:[]},add:q('You','I have been stuck for twenty minutes. I need a hint.'),say:'If you stall for twenty minutes, say it. Knowing when to ask scores higher than knowing the answer.'}]},
{title:'The debrief',do:'Within the hour the mentor delivers structured feedback: one praise, one correction, one evidence quality note. Write your own self assessment first, then compare.',acts:[{go:'d28deb',say:'Write your own assessment before you hear the mentor.'},
 {hl:['r1'],say:'One praise, a specific decision you made.'},
 {hl:['r2'],say:'One correction, only one, so it sticks.'},
 {hl:['r3'],say:'And a note on the quality of your evidence. Then compare it with what you wrote.'}]},
{title:'The training mindset flip',do:'Write half a page: which gap you discovered today that you could not have explained to someone else. That gap is next week\'s study target.',acts:[{go:'d28flip',type:{f:'g1',s:'I could not explain why the catalog assignment sits on the role and not on the user. Study target for next week: the Fiori authorization chain, from role to catalog to tile.'},say:'Which gap showed up today that you could not have explained to someone else?'},
 {say:'That gap is next week\'s study target. This is the lesson of reverse shadowing, seen from the inside.'}]}
]};
window.WD.days[28]=day;if(window.SIM)window.SIM.add(day);})();
