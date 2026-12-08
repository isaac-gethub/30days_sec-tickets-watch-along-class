/* Module 2, Unit 18: AI and Automation. */
(function(){window.WD=window.WD||{days:{}};
var day={n:52,title:'AI and Automation',
screens:{
 x_easy:{kind:'shot',src:'SX-02_193_start'},
 x_suim:{kind:'shot',src:'C4-20_SUIM_users',box:[72,332,330,30]},
 x_suimt:{kind:'shot',src:'S4-06_041_type_tcode',box:[56,50,232,40]},
 x_usel:{kind:'shot',src:'SX-05_207_stop_screen'},
 m18map:{kind:'nw:grid',app:'Three topics',heading:'Where AI and automation meet SAP security',sel:false,cols:['Topic','The question','Your role'],rows:[{v:['AI assistants inside SAP','What can a user reach by asking in plain words?','Control who has the assistant, and fix wide access first']},{v:['Bots and automated users','What may a robot do, and who answers for it?','Give each bot its own user, least privilege and an owner']},{v:['AI in your own work','What may I put into an AI tool?','Use it to work faster, without leaking client data']}]},
 m18as:{kind:'nw:grid',app:'AI assistant in S/4HANA',heading:'Same question, three users',sel:false,cols:['User asks','User already holds','The assistant answers'],rows:[{v:['Show open invoices for supplier 4711','AP clerk role','The list, as in the usual app']},{v:['Show the salaries in department Finance','No HR access','Refused: no authorization']},{v:['Show the salaries in department Finance','Reporting role with display of all tables','The full salary list'],cls:'bad'}]},
 m18en:{kind:'nw:grid',app:'Assistant set-up',heading:'Who has the assistant, and what is recorded',sel:false,cols:['Setting','Value','Assessment'],rows:[{v:['Access given through','Role collection, mapped to a group','Good']},{v:['The group','All users, including external contractors','Too wide'],cls:'bad'},{v:['Requests recorded','Yes','Good']},{v:['Records reviewed by anyone','No','Gap'],cls:'bad'}]},
 m18bt:{kind:'gui:alv',title:'User list',heading:'Automation users in S4P',cols:['User','Does','Roles','Owner','Password'],rows:[{v:['BOT_BANK_01','Loads bank statements','Bank statement upload only','Treasury manager','In the password vault']},{v:['BOT_INVOICE_01','Enters scanned invoices','Invoice entry and payment run','None named','Written in the bot script'],cls:'bad'},{v:['JSMITH','A bot runs under a person\'s own user','All of J. Smith\'s roles','J. Smith','Known to the bot team'],cls:'bad'}]},
 m18au:{kind:'nw:grid',app:'Automating your own tasks',heading:'Mass lock of leavers from the HR file: trial run',sel:false,cols:['Step','Result'],rows:[{v:['Input file from HR','60 leavers']},{v:['Trial run, nothing changed','58 would be locked']},{v:['Rejected by the script','2: user IDs not found'],cls:'bad'},{v:['Reviewed by a second person before the real run','Yes']},{v:['Real run','58 locked; log saved with the ticket']}]},
 m18ok:{kind:'nw:grid',app:'AI tools at a client',heading:'May I put this into an AI tool?',sel:false,cols:['Task','Public AI tool','Why'],rows:[{v:['Explain what an authorization object checks','Yes','Public knowledge. Verify the answer in the system.']},{v:['Draft a role description from my own notes','Yes, with no client names','Nothing confidential leaves']},{v:['Paste a user list with names to find duplicates','No','Personal data'],cls:'bad'},{v:['Paste an audit log extract to summarise it','No','Client security data'],cls:'bad'},{v:['The same two tasks in the tool the client has approved','Yes, if the client policy allows','The client decides where its data may go']}]},
 m18nt:{kind:'web:notes',app:'Your notebook',heading:'AI and automation: findings and rules',when:'End of the unit',areas:[{id:'v1',label:'Findings at Halden',h:70},{id:'v2',label:'My own rule for AI tools',h:50}]}
},
pops:{},
steps:[
{title:'Three topics',do:'Read the three places where AI and automation meet SAP security. For each, note the question and your role.',acts:[
 {go:'m18map',say:'Unit eighteen. Adverts now ask security consultants about artificial intelligence and automation. It sounds new. Most of it is the same security thinking applied to three topics.'},
 {hl:['r0'],say:'Assistants built into SAP, that answer questions in plain words.'},
 {hl:['r1'],say:'Bots and automated users, that do work a person used to do.'},
 {hl:['r2'],say:'And the AI tools you use yourself to work faster.'}]},
{title:'What an assistant can reach',do:'Read the three examples of one question asked by different users. Note what each user already holds and what the assistant answers.',acts:[
 {go:'m18as',say:'An assistant inside SAP works with the authorizations of the person who is asking. It cannot give a user more than their roles allow.'},
 {hl:['r0'],say:'An accounts payable clerk asks for open invoices, and gets what the usual app would show.'},
 {hl:['r1'],say:'A user with no HR access asks for salaries, and is refused.'},
 {hl:['r2'],say:'But a user with display of all tables asks the same question, and gets the full salary list. The assistant did nothing wrong. The access was already too wide, and nobody had noticed, because finding the right table took skill. Now it takes one sentence. An assistant turns every forgotten over access into an easy one.'}]},
{title:'Check who has the assistant',do:'Read the assistant set-up. Note how access is given, to whom, and whether requests are recorded and reviewed.',acts:[
 {go:'m18en',say:'So before an assistant is switched on, two things are your job. First, the wide display roles, which you met in unit fourteen. Second, the set-up.'},
 {hl:['r0'],say:'Access is given through a role collection and a group, as you learned in unit eight. Good.'},
 {hl:['r1'],say:'But the group is everyone, including external contractors. Start with a small group.'},
 {hl:['r2','r3'],say:'Requests are recorded, and nobody reviews the records. A log that nobody reads. You have seen that finding before.'}]},
{title:'Review the bot users',do:'Open the list of automation users. For each, check what it does, its roles, its owner and where its password is kept.',acts:[
 {go:'x_easy',say:'Bots. A bot is a user, and every rule for users applies. To list them, start on SAP Easy Access.'},
 {go:'x_suimt',say:'In the command field, type slash n S U I M.'},
 {go:'x_suim',say:'Press Enter. Open User, then Users by Complex Selection Criteria.'},
 {go:'x_usel',say:'Select the user types System and Service, and execute.'},
 {go:'m18bt',say:'Here are the automation users in production.'},
 {hl:['r0'],say:'This one is right. Its own user, one narrow role, a named owner, and the password in a vault.'},
 {hl:['r1'],say:'This one enters invoices and can also run payments. A segregation of duties conflict inside a robot. It has no owner, and its password is written in the script.'},
 {hl:['r2'],say:'And here a bot runs under a real person\'s user. Every action is recorded as that person. Nobody can tell what the person did and what the bot did. Never allow it.'}]},
{title:'Automate your own task safely',do:'Read the trial run of the mass leaver lock. Note the trial result, the rejected records, the review and the log.',acts:[
 {go:'m18au',say:'You will automate your own work too. Mass changes are powerful, and a mistake hits hundreds of users at once.'},
 {hl:['r0','r1'],say:'Sixty leavers in the file. First a trial run, which changes nothing and shows what would happen.'},
 {hl:['r2'],say:'Two are rejected, because the user was not found. Investigate them. Do not just skip them.'},
 {hl:['r3','r4'],say:'A second person reviews before the real run, and the log is saved with the ticket. Trial run, second pair of eyes, saved log. Three habits for any mass change.'}]},
{title:'What may go into an AI tool',do:'Read the table of tasks. For each, note whether a public AI tool may be used and why.',acts:[
 {go:'m18ok',say:'Last, your own use of AI tools. They are useful. The risk is what you paste into them.'},
 {hl:['r0','r1'],say:'Asking what an authorization object checks is fine. So is drafting a description from your own notes, with no client names. Always verify the answer in the system. These tools can be confidently wrong.'},
 {hl:['r2','r3'],say:'A user list with names is personal data. An audit log extract is client security data. Neither goes into a public tool.'},
 {hl:['r4'],say:'If the client has approved a tool, follow the client policy. The client decides where its data may go. You do not.'}]},
{title:'Write the findings and your rule',do:'Write the AI and automation findings at Halden, and your own rule for using AI tools at a client.',acts:[
 {go:'m18nt',type:{f:'v1',s:'1. Assistant open to all users incl. contractors; logs not reviewed.\n2. BOT_INVOICE_01: SoD conflict, no owner, password in script.\n3. A bot runs under JSMITH.'},say:'Write the findings. Notice that none of them needed new knowledge.'},
 {type:{f:'v2',s:'No client names, user data or logs in a public tool. Verify every answer in the system before I act on it.'},say:'And your own rule, in one line. That is the end of unit eighteen.'}]}
]};
window.WD.days[52]=day;})();
