/* Buyer-facing leadership briefing. Editable figures are assumptions. */
(() => {
  'use strict';
  const refs = {
    hct:['HCT enrolment','https://hct.ac.ae/en/open-data/statistics/'],
    uae:['UAE work experience platform','https://www.mohesr.gov.ae/En/MediaCenter/News/Pages/54-higher-education-institutions-join-the-National-Work-Experience-Platform.aspx'],
    canada:['ESDC programme results','https://www.canada.ca/en/employment-social-development/corporate/reports/departmental-results/2025-2026/transfer-payment-programs.html'],
    waterloo:['Waterloo 2024–25 report','https://uwaterloo.ca/secretariat/sites/default/files/uploads/documents/2026-05-04-senate-meeting-book.pdf'],
    school:['Waterloo School of Accounting and Finance','https://uwaterloo.ca/school-of-accounting-and-finance/students/co-op'],
    rit:['RIT Dubai co-op','https://www.rit.edu/dubai/co-op'],
    yuta:['Yuta by Ametros Learning','https://www.ametroslearning.com/yuta'],
    breakout:['McGraw Hill and Breakout Learning','https://www.mheducation.com/highered/digital-products/breakout-learning.html'],
    cert:['1EdTech certified product listing','https://site.imsglobal.org/certifications/breakout-learning-inc/breakout-learning'],
    announce:['Breakout certification announcement','https://www.breakoutlearning.com/resources/blog/breakout-earns-1edtech-certification-for-lti-advantage'],
    lti:['1EdTech procurement guide','https://www.1edtech.org/standards/lti/suggested-lti-advantage-requirements-rfps'],
    bb:['Blackboard LTI documentation','https://docs.blackboard.com/docs/blackboard/lti/welcome'],
    connect:['McGraw Hill Connect for Blackboard','https://www.mheducation.com/highered/support/knowledge/blackboard-lti-advantage-integration.html'],
    wcag:['WCAG 2.2','https://www.w3.org/TR/WCAG22/'],
    ipc:['Ontario privacy review PI21-00001','https://decisions.ipc.on.ca/ipc-cipvp/privacy/en/521580/1/document.do']
  };
  const a = key => '<a target="_blank" rel="noopener noreferrer" href="'+refs[key][1]+'">'+refs[key][0]+'</a>';
  const p = s => '<p>'+s+'</p>';
  const heading = (k,h,s) => '<header class="ld-intro"><span class="ld-meta">'+k+'</span><h2>'+h+'</h2>'+p(s)+'</header>';
  const section = (h,s) => '<section class="ld-section"><h3>'+h+'</h3>'+s+'</section>';
  const rows = items => '<div class="ld-rows">'+items.map(([h,s])=>'<article><h4>'+h+'</h4>'+p(s)+'</article>').join('')+'</div>';
  const grid = items => '<div class="ld-grid">'+items.map(([h,s])=>'<article><h4>'+h+'</h4>'+p(s)+'</article>').join('')+'</div>';
  const detail = (h,s) => '<details><summary>'+h+'</summary><div>'+p(s)+'</div></details>';
  const menu = [['decision','Decision'],['delivery','Delivery plan'],['budget','Budget & reach'],['integration','Product & LMS'],['evidence','Evidence']];
  const aliases = {market:'budget',cost:'budget',pricing:'budget',plan:'delivery',gates:'delivery',product:'integration',roadmap:'integration',sources:'evidence'};
  const target = key => menu.some(([id])=>id===key) ? key : Object.hasOwn(aliases,key) ? aliases[key] : 'decision';
  const display = n => new Intl.NumberFormat('en-CA',{maximumFractionDigits:2}).format(n);
  const hours = n => display(Math.round(n*10)/10);
  const presets = {
    hct:['HCT pilot',1,150,90,100,65,7500,25,17.5],
    gulf:['Gulf expansion',1,800,95,100,58,15000,25,17.5],
    canada:['Canadian co-op',1,500,90,100,52,10000,25,17.5]
  };
  const inputs = [
    ['programmes','Distinct programmes',1,100,1],['eligible','Annual eligible learners per programme',0,1000000,1],
    ['participation','Participation (%)',0,100,.01],['attach','Paid share of participants (%)',0,100,.01],
    ['price','Annual learner licence ($)',0,1000000,.01],['fee','Setup per programme ($)',0,10000000,.01],
    ['manual','Current review (minutes)',0,1440,.1],['assisted','Pilot review (minutes)',0,1440,.1]
  ];
  const choose = key => Object.fromEntries(inputs.map(([name],i)=>[name,String(presets[key][i+1])]));
  const decisions = ['Proceed with a faculty rehearsal','Request a scoped cohort proposal','Hold live enrolment','Defer expansion'];
  const gates = [
    ['A01 / A10 · Cohort and sponsorship','Regional lead and HCT sponsor. Name the programme, eligible annual count, budget signatory and start window. Record what the dean accepted or requested and obtain a dated charter.'],
    ['A02 · Academic authority','HCT faculty lead with Scott. Approve the seven-domain rubric mapping, four dialogue criteria, fixed baseline, supervisor evidence, override and appeal process.'],
    ['A03 · Data handling','Ametros, Scott and HCT privacy lead. Obtain the data flow, hosting and subprocessors, assurance report, retention, deletion and permitted reuse. The tracker and execution log conflict on clearance.'],
    ['A04 · Blackboard staging','HCT LMS administrator with Scott and Ametros. Demonstrate learner and faculty launches, section isolation, persistent transcript, authorised export and a grade retry or reconciled CSV.'],
    ['A05 · Language and access','HCT reviewers and Ametros. Approve required languages. Run paired English/Arabic responses and test RTL, keyboard, captions, screen reader, zoom and text access. The joint Arabic/French gate failed.'],
    ['A06 · Support and terms','McGraw Hill regional operations and Ametros. Name Gulf-hours triage and Eastern-time escalation. Confirm service continuity, commercial rights, fees and a response window. Under four hours is a proposed target.'],
    ['A07 / A08 · Workload and budget','Faculty coordinator and commercial owner. Time matched reviews and confirm annual paid learners, currency, minimum commitment, delivery cost and approved funds.'],
    ['A09 · Wider rollout','Product and integration owners. Establish second-programme reuse, actual costs and evidence from a second institution. Obtain a separate Connect scope and timing decision.']
  ];
  function decision(id) {
    return heading('Recommendation · 26 November 2026','Rehearse with faculty. Hold live enrolment.','The next decision is whether to fund one placement cycle. A signed cohort, accepted rubric, tested Blackboard path and dated data approval are still needed.')+
      '<div class="ld-controls"><button type="button" data-go="delivery">See launch gates</button><button type="button" data-go="budget">Model a cohort</button></div>'+
      grid([
        ['Who owns it?','HCT faculty own moderation and grade release. The plan names Pascal Krupka as HCT executive sponsor, Maha Fakhry as regional academic lead and Scott Hardie as solutions architect. Confirm the budget and privacy signatories and Ametros delivery lead.'],
        ['What does a learner do?','Bring a résumé and job description to the uncoached baseline. After placement, bring an updated résumé and reflection report. Match the debrief against the baseline and the supervisor’s separate observation.'],
        ['Why trial it?','Faculty can see what a learner actually decided and ask for evidence of an outcome. The trial should measure whether this improves assessment and reduces the time faculty spend reviewing it.'],
        ['How quickly?','The proposal covers 100–150 eligible learners in total across one or two cohorts, over one 16-week cycle. A faculty rehearsal can use approved fictional materials. The funded start date remains open.']
      ])+
      section('What the demo established',p('In September’s retail debrief, Yuta asked which part of an inventory change the learner handled and what changed. The learner could describe the work and could not quantify the impact. This supports document-specific follow-up. Faculty workload, scoring reliability and learner outcomes still require measurement.'))+
      section('After the leadership discussion',p('Capture the decision for the formal register. The downloadable note is a local draft. Enter a role or name and omit learner information.')+
        '<form data-note><div class="ld-fields"><label>Meeting date<input type="date" name="date" required></label><label>Decision owner<input name="owner" maxlength="120" required></label><label>Next review (optional)<input type="date" name="next"></label><label>Outcome<select name="outcome">'+decisions.map(s=>'<option>'+s+'</option>').join('')+'</select></label><label class="ld-wide">Agreed scope, evidence and open conditions<textarea required rows="3" maxlength="2000" name="scope"></textarea></label></div><button type="submit">Download meeting note</button><p role="status" data-note-status></p></form>');
  }
  function delivery() {
    const milestones = [
      ['1–2','Charter and staging','Regional lead, HCT and Scott','Confirm the budget authority and named approvers. Launch both roles in a staging course using fictional accounts.'],
      ['3–4','Uncoached baseline','Faculty coordinator and Scott','Lock four original answers and a rubric version before coaching. Time a comparable manual review.'],
      ['5–12','Placement and calibration','Placement office, supervisors and faculty','Keep workplace hours and supervisor records in the existing system. Calibrate two role packs using 30 transcripts and three blinded assessors.'],
      ['13–14','Debrief and moderation','Learners and faculty','Probe personal actions in updated documents. Moderate the evidence, record overrides and release the agreed final grade.'],
      ['15–16','Continuation decision','HCT sponsor and McGraw Hill leadership','Review completion, reviewer time, quality, costs and reuse. Record a dated proceed, revise or stop decision.']
    ];
    return heading('Proposed cycle','Sixteen weeks, with five decision points','Weeks start when the parties agree a charter and can open a staging course. The 26 November baseline contains no approved calendar start.')+
      '<ol class="ld-road">'+milestones.map(([w,h,o,s])=>'<li><strong>Weeks '+w+'</strong><div><h3>'+h+'</h3><small>'+o+'</small>'+p(s)+'</div></li>').join('')+'</ol>'+
      section('Launch gates',p('Named approvers still need confirmation. Expand a gate for its owner and the evidence required.')+gates.map(([h,s])=>detail(h,s)).join(''))+
      section('What would justify continuation?',rows([
        ['≥85% paired completion','Count unique enrolled learners completing both stages. Report withdrawals separately.'],
        ['≥85% faculty agreement','Use one rubric band for the pilot. The separate 30-transcript calibration uses half a band and requires zero poor responses rated proficient. Challenge at least 90% of seeded unsupported claims.'],
        ['≥30% less review time','Compare matched tasks. A 25-minute manual baseline implies a target of 17.5 minutes. Validate the sample first.'],
        ['≥4 / 5 usefulness','Ask faculty and coordinators for ratings, response counts and one example of an evidence-informed decision.'],
        ['≥99.5% availability','Log the measured interval and launches. Reconcile sessions to retrievable transcripts. The target includes zero lost transcripts.'],
        ['≥70% reuse','Agree a denominator for template components and record configuration hours in a second programme.']
      ]))+
      section('Support and staffing',p('Budget for Gulf-hours first-line support, Ametros escalation, the local LMS administrator, bilingual calibration and faculty review. Rehearse one missed launch and one lost-report escalation. Size the review queue with the cohort calculator. Appeals, training and observation require additional time.'));
  }
  function budget() {
    const sizes = [
      ['25,455','HCT enrolled students','HCT’s public statistics list total student enrolment without a reference year. The October project note used roughly 24,000. Obtain unique placement-eligible learners for the chosen programme.','hct'],
      ['54','UAE institutions on a work experience platform','On 18 May 2026 the ministry reported 740 opportunities, 1,030 student registrations and 414 training starts on the national platform. Demand for a paid assessment requires buyer discovery.','uae'],
      ['25,236','Canadian work placements','In fiscal 2025–26 the federal Student Work Placement Program also supported 35,840 innovative work-integrated learning opportunities. Both counts are programme opportunities.','canada'],
      ['24,254','Waterloo co-op work terms','Waterloo reported 24,254 work terms in 2024–25. Its School of Accounting and Finance lists 1,862 completed terms in its programmes that year. A learner may complete multiple terms.','waterloo']
    ];
    return heading('Illustrative buyer budget','Model the cohort before pricing the rollout','The tracker proposes an annual licence and one-time setup fee. Dollar currency, tax, authorised budget, rates and final commercial terms need confirmation.')+
      '<div class="ld-calc"><div class="ld-controls" role="group" aria-label="Load a planning scenario">'+Object.entries(presets).map(([k,v])=>'<button data-preset="'+k+'" type="button">'+v[0]+'</button>').join('')+'</div><form data-calc novalidate><div class="ld-fields">'+inputs.map(([k,l,min,max,step])=>'<label>'+l+'<input name="'+k+'" type="number" required min="'+min+'" max="'+max+'" step="'+step+'" inputmode="'+(step===1?'numeric':'decimal')+'"></label>').join('')+'</div><p class="ld-error" data-error role="status"></p></form><div class="ld-results" aria-live="polite" aria-atomic="true">'+[['paid','Billable learners'],['total','Buyer budget'],['hours','Faculty review']].map(([k,l])=>'<div><span>'+l+'</span><strong data-result="'+k+'"></strong></div>').join('')+'</div><p data-equation></p><button type="button" data-download>Download scenario CSV</button></div>'+
      detail('How seats, pricing and time are counted','Each programme has a distinct pool of unique annual learners and one setup fee. Paid seats per programme equal eligible learners × participation × paid share, rounded down to a whole seat. Budget equals annual learner licences plus setup per programme. The review estimate covers one final review per participant. Extra languages, integrations, observation, taxes, appeals and premium support require separate costing. Deduplicate overlapping learners before quoting.')+
      section('Market reach',p('These measures have different units and periods. Use them to identify programmes to interview. Summing them would double-count people, work terms and institutions.')+
      '<div class="ld-market">'+sizes.map(([n,h,s,k])=>'<article><strong>'+n+'</strong><h4>'+h+'</h4>'+p(s)+p(a(k)+(k==='waterloo'?' · '+a('school'):''))+'</article>').join('')+'</div>')+
      section('From market reach to paid demand',p('Start with one HCT program. Ask for unique annual placements, mandatory assessment, current faculty minutes, funded budget and LMS fit. Scale only after faculty acceptance and a measured second-programme rollout. RIT Dubai and a named Waterloo programme are discovery candidates. Neither has a recorded purchase commitment. '+a('rit')+' · '+a('school')));
  }
  function integration() {
    return heading('Product decisions','Which assessment belongs where?','Choose the activity that produces the evidence faculty need. Compare competing oral-assessment workflows on the same task before commissioning custom development.')+
      grid([
        ['Yuta for placement evidence','Ametros describes instructor-authored, adaptive dialogue. The HCT proposal ties each learner’s own pre-placement baseline, post-placement report and supervisor observation to a faculty decision. '+a('yuta')],
        ['Breakout for course discussions','McGraw Hill and Breakout partner on group and solo oral assessments using course content. Both products can serve individual oral assessment. A shared case before placement can complement an individual post-placement debrief. '+a('breakout')]
      ])+
      section('The comparison to run',p('Give both products the same fictional résumé, report, rubric and unsupported claim. Compare document-specific probes, matched evidence, assessor time, access and delivered cost. Faculty can choose one activity, combine distinct activities, or retain the existing assessment.'))+
      section('Blackboard and LTI Advantage',p('1EdTech lists Breakout Learning v1 as LTI Advantage Complete, certified on 16 July 2026 for LTI 1.3, Deep Linking 2.0, Names and Role Provisioning Services 2.0 and Assignment and Grade Services 2.0. The HCT Yuta path requires its own staging and acceptance. '+a('cert')+' · '+a('announce'))+
        rows([
          ['Launch and deep link','Open with both roles in HCT Blackboard. Select an approved role pack, add the link and verify its context after course copy.'],
          ['Roster and roles','Use agreed fields in Names and Role Provisioning Services. Test section membership, role changes and access to another section’s transcripts.'],
          ['Grade return','Approve the line item, maximum and faculty-release action. Retry one interrupted Assignment and Grade Services return, reconcile one grade and retain its override reason. Keep a reviewed CSV fallback.'],
          ['Connect','McGraw Hill documents its existing Blackboard–Connect integration. The 9 October note describes Yuta–Connect development. Product owners still need to confirm scope, funding and release timing.']
        ])+p(a('lti')+' · '+a('bb')+' · '+a('connect'))) +
      section('Language and operating cost',grid([
        ['English and Arabic','Use the same evidence descriptors and distinguish language fluency from workplace judgement. Test Gulf terminology, mixed-direction text, captions, keyboard access, screen reader and text responses. Confirm parity with bilingual faculty. '+a('wcag')],
        ['Time and bandwidth','Offer asynchronous text around local placement hours. Confirm equivalent vendor prompts and evidence. Text can avoid media transfer, speech recognition and synthesis when these services are off. Measure bytes, billed minutes, compute and successful completions on the same tasks before quoting savings.']
      ]))+
      section('Human-reviewed remote observation',p('Treat live observation and recording as an optional product workstream. A local rehearsal can illustrate consent and reviewer notes. Institutional use needs a documented purpose and authority, a comparable unrecorded route, named reviewers and a tested retention deadline.')+
      rows([
        ['During the session','A named observer records a time and neutral observation. Let the learner clarify, continue in text or use the agreed alternative if connectivity fails.'],
        ['After the session','Faculty inspect a cited excerpt and any consented clip, record the learner’s explanation, resolve or dismiss a concern and retain their reason. Faculty control grade release and appeal. An alert alone cannot establish misconduct.'],
        ['Before a real cohort','Test visible recording state, stop, deletion, section-level access, audit history, accessibility and escalation with fictional accounts. Ontario’s published case offers a governance reference. HCT privacy owners determine applicable institutional and UAE requirements. '+a('ipc')]
      ]))+
      section('What comes after leadership review?',rows([
        ['Faculty rehearsal','Approve fictional materials and the assessment method. Confirm the budget sponsor and cohort.'],
        ['Bounded paid delivery','Contract baseline, debrief, human moderation and named support. Price optional observation, extra languages and integrations separately.'],
        ['Replication','Record actual effort, support and the ≥70% reusable configuration target with a second HCT programme. Prove portability at a second institution.'],
        ['Product roadmap','Evaluate Connect, portable role packs, optional credential issuance and cross-institution reporting. Each needs a product owner, funding and a separate release decision.']
      ]));
  }
  function evidence() {
    return heading('Sources checked 27 November 2026','What supports the decision?','The 26 November review is the first dated readiness baseline identified. Earlier project records describe a proposal, a staged demonstration and a separate observed retail transcript.')+
      section('Project evidence',rows([
        ['September','The demonstration briefing provides a residence-life rehearsal. A separate retail debrief transcript documents report-specific questioning. Neither establishes observed HCT results for Omar or Marian.'],
        ['9 and 22 October','The strategy note describes an LMS-first path. The evaluation tracker and bounded pilot playbook propose the cohort, buyer scenarios, timing and acceptance measures.'],
        ['26 November','The HCT apprenticeship pilot readiness brief and action and decision register recommend faculty rehearsal, a hold on live enrolment, and deferral of wider rollout pending evidence.']
      ]))+
      section('How to interpret the tracker',p('The tracker reports <strong>86.52/100</strong> for ten weighted platform dimensions, with eight passes and two failures. It reports 88% calibration agreement without a denominator or tolerance. The 100% staging uptime lacks dated logs. The security row passes while assurance documents remain pending. The joint language and commercial rights/support gates fail. Treat the aggregate as a platform evaluation.'))+
      section('Public source notes',rows([
        ['Market denominators','HCT’s undated enrolment page, the UAE ministry’s 18 May 2026 platform counts, ESDC’s fiscal 2025–26 report and Waterloo’s 2024–25 academic-year results use distinct measures. '+a('hct')+' · '+a('uae')+' · '+a('canada')+' · '+a('waterloo')],
        ['Product and conformance','Separate what the publishers describe, what 1EdTech certified and what HCT has tested. '+a('yuta')+' · '+a('breakout')+' · '+a('cert')+' · '+a('connect')],
        ['Access and observation','Proposed access tests refer to WCAG 2.2. The Ontario privacy commissioner’s 28 February 2024 case concerns Ontario and informs the design discussion. '+a('wcag')+' · '+a('ipc')]
      ]));
  }
  function model(input) {
    const v = {};
    for (const [key,label,min,max,step] of inputs) {
      const raw=String(input[key]??'').trim(), n=Number(raw);
      if (!raw || !Number.isFinite(n) || n<min || n>max || Math.abs(n/step-Math.round(n/step))>0.00001)
        return {error:'Enter a valid '+label.toLowerCase()+' value from '+display(min)+' to '+display(max)+'.',key};
      v[key]=n;
    }
    const participation=Math.round(v.participation*100), attach=Math.round(v.attach*100);
    const participants=v.programmes*Math.floor(v.eligible*participation/10000);
    const paid=v.programmes*Math.floor(v.eligible*participation*attach/100000000);
    const total=(paid*Math.round(v.price*100)+v.programmes*Math.round(v.fee*100))/100;
    return {v,participants,paid,total,manual:participants*v.manual/60,assisted:participants*v.assisted/60};
  }
  function download(content,type,name) {
    const url=URL.createObjectURL(new Blob([content],{type}));
    const anchor=document.createElement('a');
    anchor.href=url; anchor.download=name; document.body.appendChild(anchor); anchor.click(); anchor.remove();
    window.setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  const renders={decision,delivery,budget,integration,evidence};
  const mounted=new WeakMap();
  let nextId=0;
  function open(container,options={}) {
    if (!container || container.nodeType!==1) throw new TypeError('LeadershipDesk.open requires an element.');
    const old=mounted.get(container);
    if (old && old.root.parentNode===container) {old.api.showTab(target(options.tab));return old.api;}
    if (old) old.api.destroy();
    const root=document.createElement('div'), id='leadership-'+(++nextId);
    root.className='ld-root';
    root.innerHTML='<nav role="tablist" aria-label="Leadership briefing">'+menu.map(([k,l])=>'<button type="button" role="tab" data-tab="'+k+'" id="'+id+'-'+k+'" aria-controls="'+id+'-panel">'+l+'</button>').join('')+'</nav><div class="ld-panel" role="tabpanel" tabindex="0" id="'+id+'-panel"></div>';
    container.replaceChildren(root);
    const panel=root.querySelector('.ld-panel'), tabs=Array.from(root.querySelectorAll('[data-tab]'));
    let scenario=choose('hct');
    const notes={};
    function recompute() {
      const form=panel.querySelector('[data-calc]'), result=model(scenario);
      form.querySelector('[data-error]').textContent=result.error||'';
      for(const [k] of inputs) form.elements.namedItem(k).setAttribute('aria-invalid',String(k===result.key));
      panel.querySelector('[data-download]').disabled=Boolean(result.error);
      const out=result.error ? {paid:'—',total:'—',hours:'—'} : {paid:display(result.paid),total:'$'+display(result.total),hours:hours(result.assisted)+' h'};
      for(const [k,v] of Object.entries(out)) panel.querySelector('[data-result="'+k+'"]').textContent=v;
      let detail='';
      if(!result.error) {
        const m=result, gap=m.manual-m.assisted;
        detail=display(m.paid)+' licences × $'+display(m.v.price)+' + '+m.v.programmes+' setup fee'+(m.v.programmes===1?'':'s')+' × $'+display(m.v.fee)+'. Across '+display(m.participants)+' participants: '+hours(m.manual)+' h at current review time, '+hours(m.assisted)+' h at pilot time ('+hours(Math.abs(gap))+(gap<0?' h more':' h saved')+' in this scenario).';
      }
      panel.querySelector('[data-equation]').textContent=detail;
      panel.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(inputs.every(([k],i)=>scenario[k]!=='' && Number(scenario[k])===presets[b.dataset.preset][i+1]))));
    }
    function setBudget() {
      const form=panel.querySelector('[data-calc]');
      for(const [k] of inputs) form.elements.namedItem(k).value=scenario[k];
      recompute();
    }
    function show(key,focus=false) {
      const selected=target(key);
      tabs.forEach(b=>{const active=b.dataset.tab===selected;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;if(active&&focus)b.focus();});
      panel.setAttribute('aria-labelledby',id+'-'+selected);
      panel.innerHTML=renders[selected](id);
      if(selected==='budget') setBudget();
      if(selected==='decision') for(const [k,v] of Object.entries(notes)) panel.querySelector('[data-note]').elements.namedItem(k).value=v;
    }
    function csv() {
      const m=model(scenario);
      if(m.error)return;
      const records=[['Field','Value'],['Basis','Planning assumptions; unspecified dollar currency; excludes taxes and options.'],
        ...inputs.map(([k,l])=>[l,String(m.v[k])]),['Participants',String(m.participants)],['Billable annual learners',String(m.paid)],
        ['Buyer budget ($)',m.total.toFixed(2)],['Current faculty hours',m.manual.toFixed(2)],['Pilot faculty hours',m.assisted.toFixed(2)],
        ['Source','22 October 2026 tracker and 26 November 2026 review. Editable inputs.']];
      const quote=value=>'"'+value.replace(/"/g,'""')+'"';
      download('\uFEFF'+records.map(r=>r.map(quote).join(',')).join('\r\n')+'\r\n','text/csv;charset=utf-8','HCT-cohort-planning.csv');
    }
    function click(event) {
      const el=event.target.closest?.('button');
      if(!el || !root.contains(el))return;
      if(el.dataset.tab)show(el.dataset.tab);
      else if(el.dataset.go)show(el.dataset.go,true);
      else if(el.dataset.preset && presets[el.dataset.preset]) {scenario=choose(el.dataset.preset);setBudget();}
      else if(el.hasAttribute('data-download')) csv();
    }
    function input(event) {
      const field=event.target, form=field.form;
      if(!form || !field.name)return;
      if(form.hasAttribute('data-calc')) {scenario[field.name]=field.value;recompute();}
      if(form.hasAttribute('data-note')) {
        for(const k of ['owner','scope','next'])form.elements.namedItem(k).setCustomValidity('');
        notes[field.name]=field.value;
        form.querySelector('[data-note-status]').textContent='';
      }
    }
    function key(event) {
      const i=tabs.indexOf(event.target), steps={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1};
      if(i<0 || !Object.hasOwn(steps,event.key))return;
      event.preventDefault();show(menu[steps[event.key]][0],true);
    }
    function submit(event) {
      const form=event.target;
      if(!form.matches('[data-note], [data-calc]'))return;
      event.preventDefault();
      if(form.hasAttribute('data-calc'))return;
      const value=k=>form.elements.namedItem(k).value.trim();
      for(const k of ['owner','scope']) form.elements.namedItem(k).setCustomValidity(value(k)?'':'Please enter a value.');
      form.elements.namedItem('next').setCustomValidity(value('next') && value('next')<value('date')?'Choose a review on or after the meeting.':'');
      if(!form.reportValidity())return;
      const lines=['HCT × Ametros | Leadership meeting note','Draft for the formal decision register','',
        'Meeting date: '+value('date'),'Decision owner: '+value('owner'),'Outcome: '+value('outcome'),'Next review: '+(value('next')||'To confirm'),'',
        'Agreed scope, evidence and open conditions',value('scope'),'','Reference baseline: 26 November 2026. This local draft has no effect on enrolment approval.'];
      download(lines.join('\n')+'\n','text/plain;charset=utf-8','HCT-leadership-note-'+value('date')+'.txt');
      form.querySelector('[data-note-status]').textContent='Meeting note prepared for download.';
    }
    root.addEventListener('click',click);root.addEventListener('input',input);root.addEventListener('change',input);
    root.addEventListener('keydown',key);root.addEventListener('submit',submit);
    const api={showTab:show,destroy(){
      root.removeEventListener('click',click);root.removeEventListener('input',input);root.removeEventListener('change',input);
      root.removeEventListener('keydown',key);root.removeEventListener('submit',submit);root.remove();
      if(mounted.get(container)?.root===root)mounted.delete(container);
    }};
    mounted.set(container,{root,api});show(target(options.tab));return api;
  }
  window.LeadershipDesk=Object.freeze({open});
})();
