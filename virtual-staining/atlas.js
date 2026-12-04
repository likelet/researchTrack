(() => {
  "use strict";
  const en = window.ResearchTrackLanguage?.lang === "en";
  const word = (zh, english) => en ? english : zh;
  const labels = {
    he: word("无标记 → H&E / 特殊染色", "Label-free → H&E / special stains"),
    ihc: word("H&E → IHC", "H&E → IHC"),
    multi: word("H&E → 多重蛋白图", "H&E → multiplex protein maps"),
    qc: word("伪影与质控", "Artifacts and QA"),
    paired: word("实染 / 方法对照", "Stain / method comparison"),
    reader: word("病理医生判读", "Pathologist reader study"),
    external: word("外部队列 / 跨平台", "External cohort / cross-platform"),
    qa: word("质量控制", "Quality control")
  };
  const $ = id => document.getElementById(id);
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const data = [...(window.VIRTUAL_STAINING_STUDIES || [])].sort((a, b) => a.date.localeCompare(b.date));
  const details = $("paper");
  let trigger;
  const fields = p => p[en ? "en" : "zh"];
  const addOption = (select, key, label) => {
    const option = element("option", label);
    option.value = key;
    select.append(option);
  };
  for (const [id, keys] of [["kind", ["he","ihc","multi","qc"]], ["level", ["paired","reader","external","qa"]]]) {
    addOption($(id), "", word("全部","All"));
    keys.forEach(k => addOption($(id), k, labels[k]));
    $(id).addEventListener("change", render);
  }
  $("q").placeholder = word("癌种、作者、模型或 DOI", "Cancer, author, model or DOI");
  $("q").addEventListener("input", render);
  $("timeline").setAttribute("aria-label", word("横向文献时间轴", "Horizontal research timeline"));

  function openStudy(p, button) {
    const d = fields(p);
    trigger = button;
    $("paper-title").textContent = p.name;
    $("paper-meta").textContent = p.venue + " · " + p.date;
    $("paper-author").textContent = p.author + " · " + d.cancer;
    $("paper-details").replaceChildren(...[
      [word("研究组 / 通讯作者","Research group / correspondence"), d.team],
      [word("输入、目标与参照","Input, target and reference"), d.method],
      [word("验证重点","Evidence focus"), labels[p.level]],
      [word("关键发现","Key finding"), d.finding],
      [word("研究意义","Why it matters"), d.significance],
      [word("证据边界","Evidence limit"), d.limit]
    ].flatMap(([k,v]) => [element("dt", k), element("dd", v)]));
    $("paper-doi").href = "https://doi.org/" + p.doi;
    details.showModal();
  }
  details.addEventListener("close", () => { if (trigger?.isConnected) trigger.focus(); });
  function render() {
    const q = $("q").value.trim().toLowerCase();
    const kind = $("kind").value;
    const level = $("level").value;
    const visible = data.filter(p =>
      (!kind || p.kind === kind) && (!level || p.level === level) &&
      (!q || JSON.stringify(p).toLowerCase().includes(q))
    );
    $("count").textContent = en ? visible.length + " / " + data.length + " studies" : visible.length + " / " + data.length + " 篇";
    const latest = Math.max(new Date().getFullYear(), ...data.map(p => Number(p.date.slice(0,4))));
    const cutoff = latest - 4;
    const periods = [word("早期 · ≤","Early · ≤") + (cutoff-1), ...Array.from({length:5},(_,i)=>String(cutoff+i))];
    $("timeline").replaceChildren(...periods.map((period,i) => {
      const col = element("section", null, "vsperiod");
      const stack = element("div", null, "vsstack");
      const matching = visible.filter(p => i === 0 ? Number(p.date.slice(0,4)) < cutoff : p.date.startsWith(period));
      col.append(element("h3", period), stack);
      if (!matching.length) stack.append(element("span", word("暂无匹配","No matches"),"vsnone"));
      matching.forEach(p => {
        const b = element("button",null,"vspaper");
        b.type = "button";
        b.dataset.kind = p.kind;
        b.setAttribute("aria-haspopup", "dialog");
        b.append(element("em",labels[p.kind]),element("b",p.name),element("small",p.author + " · " + fields(p).cancer),element("small",p.venue + " · " + p.date));
        b.addEventListener("click", () => openStudy(p, b));
        stack.append(b);
      });
      return col;
    }));
  }
  render();
})();
