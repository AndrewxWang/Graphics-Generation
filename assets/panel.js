// Premiere Pro panel mode (CEP). Does nothing on the website.
// Inside Premiere it adds a save-folder picker, writes PNGs straight to that folder,
// and can import them into a "Lower Thirds" bin in the open project.
(function () {
  if (!window.__adobe_cep__ || typeof require !== "function") return;
  const fs = require("fs"), path = require("path");
  const store = {
    get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  };
  let folder = store.get("mc-panel-folder", "");
  let importOn = store.get("mc-panel-import", true);
  let binName = store.get("mc-panel-bin", "Lower Thirds");

  // ---- UI: a bar above the first panel ----
  const bar = document.createElement("section");
  bar.className = "panel";
  bar.innerHTML = `
    <label>Save folder</label>
    <div class="row">
      <input id="pFolder" type="text" readonly style="flex:1;min-width:0" placeholder="Choose where the PNGs go">
      <button class="btn secondary" id="pPick" type="button">Choose folder</button>
      <button class="btn secondary" id="pOpen" type="button">Open</button>
    </div>
    <div class="row" style="margin-top:8px">
      <label style="display:flex;gap:6px;align-items:center;margin:0">
        <input id="pImport" type="checkbox"> Import into the open project, bin:</label>
      <input id="pBin" type="text" style="width:160px">
    </div>
    <p class="status" id="pStatus"></p>`;
  const first = document.querySelector("main section.panel");
  first.parentNode.insertBefore(bar, first);
  const $ = id => document.getElementById(id);
  const status = (msg, warn) => { $("pStatus").textContent = msg; $("pStatus").classList.toggle("warn", !!warn); };
  const show = () => { $("pFolder").value = folder; };
  show();
  $("pImport").checked = importOn;
  $("pBin").value = binName;
  $("pImport").addEventListener("change", e => { importOn = e.target.checked; store.set("mc-panel-import", importOn); });
  $("pBin").addEventListener("input", e => { binName = e.target.value.trim() || "Lower Thirds"; store.set("mc-panel-bin", binName); });

  function pick() {
    const r = window.cep.fs.showOpenDialogEx(false, true, "Folder for lower thirds", folder || undefined);
    if (r && !r.err && r.data && r.data[0]) {
      folder = r.data[0]; store.set("mc-panel-folder", folder); show();
      status("Graphics will save to this folder.");
      return true;
    }
    return false;
  }
  $("pPick").addEventListener("click", pick);
  $("pOpen").addEventListener("click", () => {
    if (!folder) return status("Choose a folder first.", true);
    window.cep.util.openURLInDefaultBrowser("file:///" + folder.replace(/\\/g, "/").replace(/^\//, ""));
  });

  // ---- Premiere import (ExtendScript) ----
  function importFiles(paths) {
    const script = `(function (paths, binName) {
      var root = app.project.rootItem, bin = null;
      for (var i = 0; i < root.children.numItems; i++) {
        var c = root.children[i];
        if (c.name === binName && c.type === 2) { bin = c; break; }
      }
      if (!bin) bin = root.createBin(binName);
      var ok = app.project.importFiles(paths, true, bin, false);
      return ok ? "ok" : "failed";
    })(${JSON.stringify(paths)}, ${JSON.stringify(binName)})`;
    return new Promise(res => window.__adobe_cep__.evalScript(script, res));
  }

  // ---- Saving: replaces the page's download/zip ----
  async function writeAll(files) {           // files: [{blob, name}]
    if (!folder && !pick()) { status("Choose a folder to save into.", true); return false; }
    const paths = [];
    for (const f of files) {
      const p = path.join(folder, f.name);
      fs.writeFileSync(p, Buffer.from(await f.blob.arrayBuffer()));
      paths.push(p);
    }
    let msg = `Saved ${paths.length} PNG${paths.length > 1 ? "s" : ""} to ${folder}.`;
    if (importOn) {
      const r = await importFiles(paths);
      msg += r === "ok" ? ` Imported into the "${binName}" bin.` : " Couldn't import into the project (is one open?).";
      status(msg, r !== "ok");
    } else status(msg);
    return true;
  }
  window.MC_PANEL = { writeAll };

  // Panel wording
  const dl = $("download"); if (dl) dl.textContent = "Save PNG";
  const bb = $("batchBtn"); if (bb) bb.textContent = "Save all";
  document.querySelectorAll(".hint").forEach(h => { h.innerHTML = h.innerHTML.replace("Everything downloads as one zip.", "Each graphic saves to the folder above."); });
  document.body.classList.add("in-panel");
})();
