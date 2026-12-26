import { spawn } from "node:child_process"; import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const shell = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright")).find((d) => d.startsWith("chromium_headless_shell"));
const bin = path.join(os.homedir(), ".cache/ms-playwright", shell, "chrome-linux", "headless_shell");
const url = "file://" + path.resolve("index.html"); let pass = 0, fail = 0;
const check = (n, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", n); };
for (const width of [1280, 390]) {
  const port = width === 1280 ? 9983 : 9984;
  const chrome = spawn(bin, ["--headless", "--no-sandbox", "--disable-gpu", `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
  try {
    let targets; for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await new Promise((r) => setTimeout(r, 200)); } }
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl); await new Promise((r) => ws.onopen = r);
    let id = 0; const pending = new Map(), errors = [], net = [];
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
      if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
      if (m.method === "Network.requestWillBeSent" && /^https?:/.test(m.params.request.url)) net.push(m.params.request.url); };
    const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
    await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
    await send("Page.navigate", { url }); await new Promise((r) => setTimeout(r, 700));
    const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true }); return r.result?.result?.value; };
    await ev(`localStorage.clear();location.reload()`); await new Promise((r) => setTimeout(r, 500));
    check(`${width} title`, await ev(`document.title.includes("Sorghum BD")`));
    check(`${width} 7 tabs`, await ev(`document.querySelectorAll("#tabs button").length===7`));
    check(`${width} bangla visible`, await ev(`document.body.textContent.includes("জোয়ার")`));
    check(`${width} 8 fact cards`, await ev(`document.querySelectorAll(".grid .card").length===8`));
    check(`${width} no overflow`, await ev(`document.documentElement.scrollWidth<=${width}+1`));
    check(`${width} nutrition 60g=197kcal`, await ev(`document.getElementById("nutOut").textContent.includes("197")`));
    await ev(`document.getElementById("nutG").value="-3";document.getElementById("nutBtn").click()`);
    check(`${width} nutrition invalid`, await ev(`document.getElementById("nutOut").textContent.includes("check")`));
    await ev(`document.querySelector('[data-tab="uses"]').click()`);
    check(`${width} uses 6 cards`, await ev(`document.querySelectorAll(".grid .card").length===6`));
    await ev(`document.querySelector('[data-cat="fodder"]').click()`);
    check(`${width} uses fodder filter 1`, await ev(`document.querySelectorAll(".grid .card").length===1`));
    await ev(`document.querySelector('[data-tab="plan"]').click()`);
    check(`${width} plan default`, await ev(`document.getElementById("planOut").textContent.includes("159")||document.getElementById("planOut").textContent.includes("158")`));
    await ev(`document.querySelector('[data-tab="safety"]').click()`);
    check(`${width} safety high default`, await ev(`document.getElementById("safeOut").textContent.includes("HIGH RISK")`));
    await ev(`document.getElementById("h").value="150";document.getElementById("young").checked=false;document.getElementById("form").value="hay";document.getElementById("safeBtn").click()`);
    check(`${width} safety hay lower`, await ev(`document.getElementById("safeOut").textContent.includes("LOWER RISK")`));
    await ev(`document.querySelector('[data-tab="log"]').click()`);
    check(`${width} log empty state`, await ev(`document.body.textContent.includes("No entries yet")`));
    await ev(`document.getElementById("lkg").value="120";document.getElementById("addBtn").click()`);
    check(`${width} log add persisted`, await ev(`JSON.parse(localStorage.getItem("sorghum-bd-log")).length===1`));
    await ev(`document.querySelector('[data-tab="quiz"]').click()`);
    check(`${width} quiz 8 fieldsets`, await ev(`document.querySelectorAll("fieldset").length===8`));
    await ev(`document.getElementById("langBtn").click()`);
    check(`${width} bangla toggle`, await ev(`document.documentElement.lang==="bn"&&document.body.textContent.includes("কুইজ")`));
    check(`${width} no page errors`, errors.length === 0);
    check(`${width} zero network`, net.length === 0);
    ws.close();
  } finally { chrome.kill(); }
}
console.log(`\n${pass}/${pass + fail} passed`); process.exit(fail ? 1 : 0);
