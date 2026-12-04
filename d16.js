(function(){window.WD=window.WD||{days:{}};var TX=function(a,b,c,d){return window.SIM.tx(a,b,c,d)};
var day={n:16,title:'SSO Certificate Renewal (Staged Cutover)',
screens:{
 d16plan:{kind:'web:notes',app:'Your notebook',heading:'The seven steps, and the rollback',when:'Write on paper first',static:[['1','Generate the CSR'],['2','New certificate at the identity provider'],['3','Upload the metadata to SAML2 without activating it'],['4','Pilot test'],['5','Cutover'],['6','Monitor'],['7','Rollback window, with the old trust kept valid']],areas:[{id:'rb',label:'Rollback: what exactly do I flip, and for how long is the old config valid?',h:60}]},
 d16cfg:{kind:'gui:alv',title:'SAML 2.0 Configuration of ABAP Systems',sys:'F4Q',heading:'SAML2: local provider and trusted providers',cols:['Provider','Role','Certificate valid to','Status'],rows:[{v:['F4Q local provider','Service provider','14.03.2027','Active']},{v:['IdP production trust','Identity provider','08.01.2027','Active'],cls:'bad'}]},
 d16stage:{kind:'gui:alv',title:'SAML 2.0 Configuration of ABAP Systems',sys:'F4Q',heading:'SAML2: trusted providers after staging',cols:['Provider','Certificate valid to','Status'],rows:[{v:['IdP production trust (old)','08.01.2027','Active']},{v:['IdP renewed trust (new)','08.01.2028','Inactive']}]},
 d16pilot:{kind:'web:notes',app:'Pilot test sheet',heading:'Two test users through the new trust',when:'Trainer coordinates',static:[['Logon works','Both users reach the launchpad'],['Launchpad loads','Tiles appear'],['Gateway error log','Clean'],['SM20','Clean SAML events']]},
 d16mon:{kind:'gui:alv',title:'Audit Log Evaluation',sys:'F4Q',heading:'SM20: SAML events after cutover',cols:['Time','User','Event','Result'],rows:[{v:['09:02','TEST01','SAML logon','OK']},{v:['09:04','TEST02','SAML logon','Looping on stale session'],cls:'bad'},{v:['09:06','TEST02','SAML logon','OK after cookies cleared']}]},
 d16msg:{kind:'web:notes',app:'Broadcast draft',heading:'Message to users',when:'Draft',areas:[{id:'m1',label:'Broadcast message',h:70},{id:'m2',label:'Config fix, for the record',h:44}]},
 d16back:{kind:'gui:alv',title:'SAML 2.0 Configuration of ABAP Systems',sys:'F4Q',heading:'SAML2: after rollback',cols:['Provider','Status'],rows:[{v:['IdP production trust (old)','Active']},{v:['IdP renewed trust (new)','Passive, kept']}]},
 d16gap:{kind:'web:notes',app:'Gap check',heading:'QAS procedure against production, read-only',when:'Findings',areas:[{id:'g1',label:'Differences found',h:56},{id:'g2',label:'Production certificate expiry, and calendar entry',h:44}]}
},
pops:{},
steps:[
{title:'The plan on paper',do:'Write the seven steps from the journal, then the rollback: what exactly you flip, and for how long the old config stays valid.',acts:[{go:'d16plan',say:'Day sixteen. Renew a single sign on certificate without breaking logon for anyone. Plan on paper first.'},
 {hl:['s0','s1','s2'],say:'Generate the request, get the new certificate from the identity provider, and upload it without activating it.'},
 {hl:['s3','s4','s5','s6'],say:'Pilot, cut over, monitor, and keep a rollback window open.'},
 {type:{f:'rb',s:'Flip the active trust back to the old provider. Keep the old trust valid for 7 days after cutover.'},say:'Write the rollback now: what you flip, and how long the old trust stays valid.'}]},
{title:'Locate the config',do:'In SAML2 display the service provider settings, the trusted provider list and the signing certificate details. Note the expiry dates in your calendar with a 30 day warning.',acts:[{go:'easy',say:'Now find where the trust lives.'}].concat(TX('SAML2','d16cfg'),[
 {hl:['r0','r1'],say:'The local provider, and the identity provider trust, each with a certificate expiry date.'},
 {hl:['r1c2'],say:'This one expires on the eighth of January. Put it in your calendar now, with a thirty day warning.'}])},
{title:'Stage the new trust',do:'Upload the renewed certificate or second test provider config in QAS. Verify it sits INACTIVE alongside the active one. Screenshot both states.',acts:[{go:'d16stage',say:'Upload the renewed trust the way your landscape procedure says, but do not activate it.'},
 {hl:['r0'],say:'The old trust is still active, so nobody notices anything.'},
 {hl:['r1'],say:'The new trust sits inactive beside it. Take a screenshot of both states as evidence.'}]},
{title:'Pilot test',do:'Two test users authenticate via the new trust. Verify logon, launchpad load, the gateway error log, and SM20.',acts:[{go:'d16pilot',say:'Two test users go through the new trust, coordinated by your trainer.'},
 {hl:['s0','s1','s2','s3'],say:'Four checks: logon works, the launchpad loads, the gateway error log is clean, and S M twenty shows clean S A M L events.'},
 {say:'Only if all four pass do you move on to cutover.'}]},
{title:'Cutover and monitor',do:'Flip the active config. Monitor SM20 and the gateway log. Simulate the stale cookie loop, apply the workaround, write the broadcast and note the config fix.',acts:[{go:'d16mon',say:'After the flip, watch the audit log and the gateway log.'},
 {hl:['r1'],say:'One test user loops at logon. This is the stale session cookie failure from the journal.'},
 {hl:['r2'],say:'Clear the cookies and it works. That is the workaround.'},
 {go:'d16msg',type:{f:'m1',s:'Sign in is being refreshed. If you see a loop at logon, clear your browser cookies for this site and retry.'},say:'Write the broadcast message you would send.'},
 {type:{f:'m2',s:'Set the old config to passive, not deleted, so it can be restored.'},say:'And the config fix: passive, never deleted.'}]},
{title:'Rollback rehearsal',do:'Flip back to the old trust, verify recovery and write the rollback verification evidence.',acts:[{go:'d16back',say:'Rehearse the rollback, so it is not the first time on a bad day.'},
 {hl:['r0'],say:'The old trust is active again.'},
 {hl:['r1'],say:'The new one is kept as passive. Verify a test user can sign in, and write the evidence.'}]},
{title:'Real world gap check',do:'Compare your QAS procedure against the production SAML2 config, read-only: differences, production certificate expiry, calendar entry.',acts:[{go:'d16gap',say:'Last, compare what you practised with what production really has. Read only.'},
 {type:{f:'g1',s:'Production has two identity provider entries; QAS has one. Signing algorithm differs.'},say:'Write the differences.'},
 {type:{f:'g2',s:'Production certificate expires 08.01.2027. Calendar entry created, 30 day warning.'},say:'And the production expiry date, with the calendar entry created.'}]}
]};
window.WD.days[16]=day;if(window.SIM)window.SIM.add(day);})();
