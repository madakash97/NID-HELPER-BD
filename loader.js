(() => {
  /* আগে থেকে বক্স থাকলে রিমুভ করবে */
  let old = document.getElementById('fc-box');
  if (old) old.remove();

  /* ফ্লোটিং প্যানেল তৈরি */
  let box = document.createElement('div');
  box.id = 'fc-box';
  box.style.cssText = 'position:fixed;top:15px;right:15px;z-index:999999;background:#fff;border:2px solid #006a4e;border-radius:8px;padding:12px;width:250px;box-shadow:0 4px 12px rgba(0,0,0,0.25);font-family:sans-serif;font-size:13px;';
  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;margin-bottom:8px;border-bottom:1px solid #ddd;padding-bottom:4px;">
      <b>FC Auto-Fill</b>
      <span id="fc-x" style="color:red;cursor:pointer;font-weight:bold;">✕</span>
    </div>
    <input id="fc-n" placeholder="NID Number" style="width:100%;box-sizing:border-box;padding:5px;margin-bottom:6px;border:1px solid #ccc;border-radius:4px;">
    <input id="fc-d" placeholder="DOB (YYYY-MM-DD)" style="width:100%;box-sizing:border-box;padding:5px;margin-bottom:8px;border:1px solid #ccc;border-radius:4px;">
    <button id="fc-b" style="width:100%;background:#006a4e;color:#fff;border:none;padding:6px;border-radius:4px;cursor:pointer;font-weight:bold;">Fill Form</button>
  `;
  document.body.appendChild(box);

  document.getElementById('fc-x').onclick = () => box.remove();

  /* ইনপুট ভ্যালু সেট করার ফাংশন */
  let setVal = (el, val) => {
    if (!el) return;
    let last = el.value;
    el.value = val;
    let tracker = el._valueTracker;
    if (tracker) tracker.setValue(last);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    el.dispatchEvent(new Event('blur', { bubbles: true }));
  };

  document.getElementById('fc-b').onclick = () => {
    let nv = document.getElementById('fc-n').value.trim();
    let dv = document.getElementById('fc-d').value.trim();
    let nf = document.querySelector('input[name*="nid" i],input[id*="nid" i],input[placeholder*="NID" i],input[placeholder*="জাতীয়" i]');
    let df = document.querySelector('input[name*="dob" i],input[id*="dob" i],input[name*="birth" i],input[id*="birth" i],input[type="date"]');
    
    if (nf && nv) setVal(nf, nv);
    if (df && dv) setVal(df, dv);
    if (!nf && !df) alert('NID or DOB input field not found');
  };
})();
