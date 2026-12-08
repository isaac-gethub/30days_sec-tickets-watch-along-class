/* Real SAP navigation: wherever a lesson types a transaction code, show the real captured SAP screens
   (the code typed in the command field, then the screen SAP opens) before the lesson's own practice screen.
   The spoken text and the number of actions do not change, so the voice files stay in step. */
(function(){var M={"SM37":["S4-02_008_type_tcode","S4-02_009_stop_screen"],"SU01":["S4-05_033_type_tcode","S4-05_034_stop_screen"],"SUIM":["S4-06_041_type_tcode","S4-06_042_stop_screen"],"SU53":["S4-07_043_type_tcode","S4-07_stop_screen_manual"],"SM59":["S4-03_017_type_tcode","S4-03_018_stop_screen"],"ST22":["S4-04_025_type_tcode","S4-04_026_stop_screen"],"SM12":["S4-15_090_type_tcode","S4-15_091_stop_screen"],"SM21":["S4-16_098_type_tcode","S4-16_099_stop_screen"],"PFCG":["S4-10_063_type_tcode","S4-10_064_stop_screen"],"SU25":["S4-12_067_type_tcode","S4-12_068_stop_screen"],"PFUD":["S4-21_136_type_tcode","S4-21_137_stop_screen"],"SM19":["S4-19_125_type_tcode","S4-19_126_stop_screen"],"MM03":["S4-24_150_type_tcode","S4-24_151_stop_screen"],"IW31":["S4-25_159_type_tcode","S4-25_160_stop_screen"],"/UI2/FLIA":["FI-02_163_type_tcode","FI-02_164_stop_screen"],"/IWFND/ERROR_LOG":["FI-05_167_type_tcode","FI-05_168_stop_screen"]};
var START='SX-02_193_start',BOX=[56,50,232,40];
function easy(d,a){if(!a||!a.go)return false;for(var k in a)if(k!=='go'&&k!=='say'&&k!=='d')return false;var sc=d.screens[a.go]||(window.SIM&&window.SIM.screens&&window.SIM.screens[a.go]);return !!sc&&sc.kind==='gui:easy'}
window.realNav=function(d){if(!d||d._rn)return;d._rn=1;
 d.steps.forEach(function(s){var A=s.acts;for(var j=0;j<A.length;j++){var a=A[j];if(!a.type||a.type.f!=='cmd')continue;
  var c=String(a.type.s).replace(/^\/[no]/,'').toUpperCase(),m=M[c];if(!m)continue;
  var kt='rn_'+m[0],ks='rn_'+m[1];d.screens[kt]={kind:'shot',src:m[0],box:BOX};d.screens[ks]={kind:'shot',src:m[1]};
  if(easy(d,A[j-1])){d.screens.rn_start={kind:'shot',src:START};A[j-1].go='rn_start'}
  delete a.type;a.go=kt;
  var e=A[j+1];if(!e||e.key!=='Enter')continue;var to=e.then&&e.then.go,n2=A[j+2];
  if(to&&!n2){delete e.key;delete e.then;e.go=to;continue}
  delete e.key;delete e.then;e.go=ks;
  if(to&&n2&&!n2.go)n2.go=to}})};
})();
