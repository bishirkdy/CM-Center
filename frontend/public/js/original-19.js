
let v229ReportCategory=false;
const v229OldReports=v104Reports;
v104Reports=function(){v229OldReports();const sel=document.getElementById('r104Type'),old=sel.onchange;sel.onchange=function(){if(sel.value!=='category224')return old?.call(sel);v229ReportCategory=true;document.body.classList.add('v229ReportCategory');const root=document.getElementById('v104Reports');root.innerHTML='<button type="button" class="v229back">← Back to Reports</button><div id="v113Category"></div>';root.querySelector('button').onclick=v229Back;v113Category();};};
function v229Back(){v229ReportCategory=false;document.body.classList.remove('v229ReportCategory');v104Reports();}
const v229GoTab=goTab;goTab=function(name){if(v229ReportCategory)return;return v229GoTab(name);};

