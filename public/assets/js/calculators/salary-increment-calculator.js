(function initSalaryIncrementCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const RESULT_IDS = ['resIncVerdict','resIncCurrent','resIncAmount','resIncAra','resIncNew','resIncGainMonthly','resIncGainAnnual','resIncPercent','resIncNote'];
  // Federal BPS chart, Finance Division OM F.1(2)IMP/2026 (21 Jul 2026):
  // [grade, 2022min,2022incr,2022max,stages, 2026min,2026incr,2026max]
  const BPS = [[1,13550,430,26450,30,16280,520,31880],[2,13820,490,28520,30,16600,590,34300],[3,14260,580,31660,30,17130,700,38130],[4,14690,660,34490,30,17650,800,41650],[5,15230,750,37730,30,18300,910,45600],[6,15760,840,40960,30,18930,1010,49230],[7,16310,910,43610,30,19590,1100,52590],[8,16890,1000,46890,30,20290,1210,56590],[9,17470,1090,50170,30,20990,1310,60290],[10,18050,1190,53750,30,21680,1430,64580],[11,18650,1310,57950,30,22410,1580,69810],[12,19770,1430,62670,30,23750,1720,75350],[13,21160,1560,67960,30,25420,1880,81820],[14,22530,1740,74730,30,27060,2090,89760],[15,23920,1980,83320,30,28730,2380,100130],[16,28070,2260,95870,30,33720,2720,115320],[17,45070,3420,113470,20,54140,4110,136340],[18,56880,4260,142080,20,68330,5120,170730],[19,87840,4530,178440,20,105510,5450,214510],[20,102470,6690,196130,14,123090,8040,235650],[21,113790,7420,217670,14,136680,8920,261560],[22,122190,8710,244130,14,146770,10470,293350]];
  const num = (x,d=0)=>U.formatNumber(x,d);
  const rs = (x)=>`Rs ${num(x,2)}`;
  function setTable(title,sub,caption,heads,rows){
    document.getElementById('incTableTitle').textContent=title;
    document.getElementById('incTableSub').textContent=sub;
    document.getElementById('incTableCaption').textContent=caption;
    document.getElementById('incTh1').textContent=heads[0];
    document.getElementById('incTh2').textContent=heads[1];
    document.getElementById('incTh3').textContent=heads[2];
    document.getElementById('incTableBody').innerHTML=rows;
  }
  function fail(msg){ document.getElementById('incTableBody').innerHTML=''; return C.showError(msg,RESULT_IDS); }
  function calculate(){
    const region=document.getElementById('incRegion').value;
    const show=(id,on)=>{const el=document.getElementById(id); if(el){el.hidden=!on; el.style.display=on?'':'none';}};
    show('incGlobalFields',region==='global'||region==='asia');
    show('incBpsFields',region==='pakistan');
    show('incColaFields',region==='us');
    if(region==='pakistan'){
      document.getElementById('incRegionNote').textContent='Pakistan mode: Federal BPS annual increment on 1 December, official BPS-2026 chart. Provincial figures can differ.';
      const v=U.validateFields({grade:['incGrade',{label:'your BPS grade',min:1,max:22}],basic:['incBasic',{label:'your current basic pay',min:1}]});
      if(!v.ok) return fail(v.error);
      const row=BPS[v.values.grade-1]; const scheme=document.getElementById('incScheme').value;
      const min=scheme==='2026'?row[5]:row[1], incr=scheme==='2026'?row[6]:row[2], max=scheme==='2026'?row[7]:row[3], stages=row[4];
      const basic=v.values.basic;
      // Stage matching is a check, not a gate: the entered payslip basic is
      // authoritative (personal pay / provincial / retained-scheme cases may
      // not sit exactly on a federal stage), so warn but still calculate.
      const stageFloat=(basic-min)/incr;
      const stage=Math.round(stageFloat);
      const exactStage=basic>=min&&basic<=max&&Math.abs(stageFloat-stage)<1e-9;
      const atMax=basic>=max;
      const newBasic=basic+incr;
      const araBefore=scheme==='2026'?basic*0.07:0;
      const araAfter=scheme==='2026'?newBasic*0.07:0;
      const araGain=araAfter-araBefore;
      const gain=incr+araGain;
      const startStr=document.getElementById('incStageStart').value;
      const start=new Date(startStr+'T00:00:00Z');
      if(!startStr||Number.isNaN(start.getTime())) return fail('Enter your stage start date (joining or promotion) to check December eligibility.');
      const y=start.getUTCFullYear();
      const eligibleYear=(start<=new Date(Date.UTC(y,5,1)))?y:y+1;
      let matchNote;
      if(exactStage) matchNote=`Matches BPS-${row[0]} stage ${stage} exactly`;
      else if(basic<min) matchNote=`Below BPS-${row[0]} minimum Rs ${num(min)} — check grade/scheme; calculated from your entered basic`;
      else if(atMax) matchNote='At/above scale maximum — increment as personal pay, confirm with accounts';
      else {
        const lo=Math.max(0,Math.floor(stageFloat)), hi=Math.min(stages,lo+1);
        matchNote=`Not an exact BPS-${row[0]} stage (nearest Rs ${num(min+lo*incr)} stage ${lo} / Rs ${num(min+hi*incr)} stage ${hi}) — check payslip, scheme or personal pay; calculated from your entered basic`;
      }
      C.clearError();
      document.getElementById('resIncVerdict').textContent=`Your basic pay ${rs(basic)} + BPS-${row[0]} December increment ${rs(incr)} = new basic ${rs(newBasic)}${scheme==='2026'?`. ARA-2026 on the new basic is ${rs(araAfter)} a month`:''}.`;
      document.getElementById('resIncCurrent').textContent=rs(basic);
      document.getElementById('resIncAmount').textContent=rs(incr);
      document.getElementById('resIncAra').textContent=scheme==='2026'?`${rs(araBefore)} → ${rs(araAfter)}`:'— (retained BPS-2022)';
      document.getElementById('resIncNew').textContent=rs(newBasic);
      document.getElementById('resIncGainMonthly').textContent=rs(gain);
      document.getElementById('resIncGainAnnual').textContent=rs(gain*12);
      document.getElementById('resIncPercent').textContent=`${num(incr/basic*100,2)}% of basic`;
      document.getElementById('resIncNote').textContent=`${matchNote}. Eligible 1 December ${eligibleYear} (six-month rule)`;
      setTable('Pakistan — annual increment chart 2026 (Federal BPS)','Country-wise table: Pakistan only. BPS-2026 basic pay, 1 December increment, Finance Division OM F.1(2)IMP/2026.','Pakistan Federal BPS-2026 annual increment chart by grade.',['Grade','1 December increment','BPS-2026 minimum – maximum'],
        BPS.map(r=>`<tr><td>BPS-${r[0]}</td><td>Rs ${num(r[6])}</td><td>Rs ${num(r[5])} – Rs ${num(r[7])}</td></tr>`).join(''));
      C.showWorking([`Current basic pay (from your payslip) = ${rs(basic)}; BPS-${row[0]} 1 December increment (BPS-${scheme}) = ${rs(incr)}`,
        `New basic pay = ${rs(basic)} + ${rs(incr)} = ${rs(newBasic)}`,
        scheme==='2026'?`ARA-2026 7% of basic: before ${rs(basic)} x 7% = ${rs(araBefore)}; after ${rs(newBasic)} x 7% = ${rs(araAfter)}; ARA gain ${rs(araGain)}; total monthly gain ${rs(incr)} + ${rs(araGain)} = ${rs(gain)}`:'Retained BPS-2022: no ARA-2026 in this scheme',
        `Stage check: (${rs(basic)} - Rs ${num(min)}) / Rs ${num(incr)} = ${num(stageFloat,2)} — ${matchNote}`,
        `Six-month rule: stage start ${startStr} means first eligible increment is 1 December ${eligibleYear}`,
        'Frozen percentage allowances (including house rent) do not rise with this increment']);
      return;
    }
    if(region==='us'){
      document.getElementById('incRegionNote').textContent='United States mode: COLA plus merit raise, checked against inflation for the real raise.';
      const v=U.validateFields({salary:['incColaSalary',{label:'your monthly salary',min:1}],cola:['incColaPct',{label:'COLA percentage',min:0,max:100}],merit:['incMeritPct',{label:'merit percentage',min:0,max:100}],inflation:['incInflation',{label:'inflation percentage',min:0,max:100}]});
      if(!v.ok) return fail(v.error);
      const {salary,cola,merit,inflation}=v.values;
      const combined=((1+cola/100)*(1+merit/100)-1)*100;
      const gain=salary*combined/100, real=((1+combined/100)/(1+inflation/100)-1)*100;
      C.clearError();
      document.getElementById('resIncVerdict').textContent=`A ${num(combined,2)}% raise on USD ${num(salary)} is USD ${num(salary+gain,2)} — USD ${num(gain,2)} more a month.`;
      document.getElementById('resIncCurrent').textContent=`USD ${num(salary,2)}`; document.getElementById('resIncAmount').textContent=`USD ${num(gain,2)}`; document.getElementById('resIncAra').textContent='—'; document.getElementById('resIncNew').textContent=`USD ${num(salary+gain,2)}`;
      document.getElementById('resIncGainMonthly').textContent=`USD ${num(gain,2)}`;
      document.getElementById('resIncGainAnnual').textContent=`USD ${num(gain*12,2)}`;
      document.getElementById('resIncPercent').textContent=`${num(combined,2)}% combined`;
      document.getElementById('resIncNote').textContent=`Real raise vs inflation: ${num(real,2)}%`;
      setTable('United States — COLA raise table','Country-wise table: United States only. COLA percentages applied to your salary; 2.8% is the 2026 Social Security COLA.','US COLA raise table for the entered salary.',['COLA','Monthly gain','New salary'],
        [1,2,2.8,3,5].map(p=>`<tr><td>${p}%</td><td>USD ${num(salary*p/100,2)}</td><td>USD ${num(salary*(1+p/100),2)}</td></tr>`).join(''));
      C.showWorking([`Combined raise = (1 + ${cola}%) x (1 + ${merit}%) - 1 = ${num(combined,2)}%`,
        `Monthly gain = USD ${num(salary)} x ${num(combined,2)}% = USD ${num(gain,2)}; new salary USD ${num(salary+gain,2)}`,
        `Real raise vs ${inflation}% inflation = ${num(real,2)}% — ${real>=0?'ahead of prices':'behind prices'}`]);
      return;
    }
    const asia=region==='asia';
    document.getElementById('incRegionNote').textContent=asia?'Asia mode: salary hike percentage, common wording in Pakistan and India private-sector appraisals. For government BPS use Pakistan mode above.':'Global mode: enter salary and increment percentage. Pakistan BPS, Asia hike and US COLA tables are labelled by country — pick your region at the top.';
    const v=U.validateFields({salary:['incSalary',{label:'your current monthly salary',min:1}],percent:['incPercent',{label:'increment percentage',min:0,max:1000}]});
    if(!v.ok) return fail(v.error);
    const {salary,percent}=v.values; const gain=salary*percent/100;
    C.clearError();
    document.getElementById('resIncVerdict').textContent=`A ${num(percent,2).replace(/\.?0+$/,'')}% increment on ${num(salary)} is ${num(salary+gain)} — ${num(gain)} more a month.`;
    document.getElementById('resIncCurrent').textContent=num(salary); document.getElementById('resIncAmount').textContent=num(gain); document.getElementById('resIncAra').textContent='—'; document.getElementById('resIncNew').textContent=num(salary+gain);
    document.getElementById('resIncGainMonthly').textContent=num(gain);
    document.getElementById('resIncGainAnnual').textContent=num(gain*12);
    document.getElementById('resIncPercent').textContent=`${num(percent,2)}%`;
    document.getElementById('resIncNote').textContent='Gross, before tax';
    setTable(asia?'Asia — salary hike percentage table':'Global — increment percentage table',
      asia?'Country-wise table: Asia hike percentages applied to your salary. Pakistan government employees: use Pakistan BPS mode for the official chart.':'Country-wise table: Global percentages. Select Pakistan, Asia or United States at the top for country figures.',
      asia?'Asia salary hike table.':'Global increment percentage table.',['Increment','Monthly gain','New salary'],
      [3,5,10,15,20,30].map(p=>`<tr><td>${p}%</td><td>${num(salary*p/100)}</td><td>${num(salary*(1+p/100))}</td></tr>`).join(''));
    C.showWorking([`Increment amount = ${num(salary)} x ${percent}% / 100 = ${num(gain)} a month`,
      `New salary = ${num(salary)} + ${num(gain)} = ${num(salary+gain)}; annual gain = ${num(gain)} x 12 = ${num(gain*12)}`,
      'Gross salary before tax — take-home depends on your country tax and deductions']);
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyIncResult',()=>`SitPanda Salary Increment\n${document.getElementById('resIncVerdict').textContent}\nhttps://sitpanda.com/finance/salary-increment-calculator/`);
  C.bindReset('resetIncForm',{incRegion:'global',incSalary:60000,incPercent:10,incGrade:16,incBasic:33720,incScheme:'2026',incStageStart:'2026-01-01',incColaSalary:5000,incColaPct:2.8,incMeritPct:0,incInflation:3},calculate);
  calculate();
})();
