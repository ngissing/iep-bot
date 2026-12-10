/* Live driver for the showcase (Act 2). Injected by the show page into this copy of the app.
   It plays the fictional scenario (scenario.js) at a watchable pace: types into the real
   inputs, fills the real form, and calls the app's own functions. Nothing leaves the
   browser: scenario.js answers the AI calls with scripted replies. */
(function(){
  const $ = id => document.getElementById(id);
  // every pause in the replay counts only while the show isn't paused (P in the show)
  window.LIVE_PAUSED = false;
  const tick = () => new Promise(r => setTimeout(r, 40));
  const wait = async ms => { let t = 0; while (t < ms){ await tick(); if (!window.LIVE_PAUSED) t += 40; } };
  window.SHOWCASE_DELAY = 1700;   // how long the "AI" thinks, so the typing dots are seen

  // Where .docx files can't be served (a published artifact), load the same DET template from
  // its base64 copy. Reassigns the app's own getTemplate(), so fill() is otherwise unchanged.
  getTemplate = async function(){
    if (templateBuf) return templateBuf;
    try { const r = await fetch('template/iep-template.docx'); if (r.ok){ templateBuf = await r.arrayBuffer(); return templateBuf; } } catch (e) {}
    const j = await (await fetch('template/iep-template.json')).json();
    templateBuf = Uint8Array.from(atob(j.docx_base64), c => c.charCodeAt(0)).buffer;
    return templateBuf;
  };

  const style = document.createElement('style');
  style.textContent = `.live-hl{box-shadow:0 0 0 4px rgba(216,174,110,.9)!important;transition:box-shadow .2s}
    textarea.cell{overflow:hidden}`;
  document.head.appendChild(style);

  async function typeInto(el, text, cps = 42){
    el.focus(); el.value = '';
    for (let i = 1; i <= text.length; i++){
      el.value = text.slice(0, i);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      await wait(1000 / cps + (text[i-1] === ' ' ? 18 : 0));
    }
  }
  const grow = () => document.querySelectorAll('textarea.cell').forEach(t => { t.style.height = 'auto'; t.style.height = (t.scrollHeight + 4) + 'px'; });

  window.LIVE = {
    ready: () => typeof SHOWCASE !== 'undefined',
    async unlock(){
      await typeInto($('gateInput'), '••••••••••', 14);
      await wait(350);
      $('gateInput').value = '';
      SHOWCASE.unlock();
    },
    async fillForm(){
      const steps = [['sf_year','Year 9'],['sf_lit','Level 6'],['sf_num','Level 5'],['sf_when','End of Term 3']];
      for (const [id, v] of steps){
        const el = $(id); el.classList.add('live-hl'); await wait(380);
        el.value = v; await wait(420); el.classList.remove('live-hl');
      }
      $('sf_dx').classList.add('live-hl');
      await typeInto($('sf_dx'), 'Dyslexia', 16);
      $('sf_dx').classList.remove('live-hl');
    },
    async submitForm(){ document.querySelector('.sf-go').classList.add('live-hl'); await wait(500); SHOWCASE.submitForm(); await wait(SHOWCASE_DELAY + 500); },
    async say(i){
      const box = $('in');
      await typeInto(box, SHOWCASE.teacher[i], 30);
      await wait(1800);   // hold the finished message so the room can read it
      box.value = ''; box.style.height = 'auto';
      await ask(SHOWCASE.teacher[i]);
      grow();
    },
    // scroll only the plan panel (scrollIntoView would also scroll the show page around the app)
    scrollTo(sel, block = 'center'){
      const el = document.querySelector(sel), box = document.getElementById('form'); if (!el || !box) return;
      const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
      box.scrollTop = block === 'start' ? top - 16 : top - (box.clientHeight - el.offsetHeight) / 2;
    },
    rect(sel){
      const el = document.querySelector(sel); if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.left, y: r.top, w: r.width, h: r.height };
    },
    inventCode(){ plan.areas.literacy.ltg = plan.areas.literacy.ltg.replace('VC2E6LA03', 'VC2E6LA99'); render(); grow(); },
    fixCode(){ plan.areas.literacy.ltg = plan.areas.literacy.ltg.replace('VC2E6LA99', 'VC2E6LA03'); render(); grow(); },
    async privacy(){
      const t = 'Jordan Smith was born 12/03/2011';
      await typeInto($('in'), t, 22); await wait(1800);
      $('in').value = '';
      await ask(t);
    },
    // Act 3: show one drafted area exactly as the app renders it (its own form, checks and rubric)
    showArea(area, a, assess){
      SHOWCASE.unlock(); removeStartForm();
      plan = blankPlan(); plan.year_level = '9'; plan.assess = assess || '';
      Object.assign(plan.areas[area], a);
      phase = 4; rail(); render(); grow();
    },
    // the same .docx the Build button makes, as bytes for the show to render
    async docBytes(){ const b = await fill(personify(plan)); return b.arrayBuffer(); },
    async build(){ $('build').classList.add('live-hl'); await wait(500); $('build').click(); await wait(1200); $('build').classList.remove('live-hl'); },
    grow,
  };
})();
