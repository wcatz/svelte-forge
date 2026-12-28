<script>
	import { onMount } from 'svelte';

	const holotableCss = ":root{\n  --hull:#232931;--hull2:#171c22;--bone:#b9ad9a;--taupe:#8c8274;--pew:#6d6a66;\n  --holo:#00d8ff;--holo2:#7af0ff;--well:#031a20;\n  --amber:#ffb23a;--pers:#ff6a2b;--emer:#2fe08f;--red:#ff4b3a;\n  --mono:ui-monospace,\"SF Mono\",Menlo,Consolas,\"Liberation Mono\",monospace;\n  --cond:\"Helvetica Neue\",\"Arial Narrow\",Impact,sans-serif;\n  --serif:Charter,Georgia,serif;\n  --grain:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .72  0 0 0 0 .66  0 0 0 0 .58  0 0 0 .09 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\");\n  --organic:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><filter id='o'><feTurbulence type='turbulence' baseFrequency='.004 .012' numOctaves='2' seed='7' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .74  0 0 0 0 .69  0 0 0 0 .62  1.8 0 0 0 -.95'/></filter><rect width='100%' height='100%' filter='url(%23o)'/></svg>\");\n}\n*{box-sizing:border-box}\nhtml{scroll-behavior:smooth}\nbody{margin:0;color:#d9d2c6;font:14px/1.55 var(--mono);background:#0d1115;\n  background-image:radial-gradient(ellipse at 50% -10%,rgba(0,216,255,.10),transparent 55%),radial-gradient(ellipse at 10% 100%,rgba(255,106,43,.07),transparent 45%),var(--grain)}\na{color:var(--amber)}\nimg{max-width:100%;display:block}\n\n/* ---------- top strip ---------- */\n.topbar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding:9px 22px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#8c8274;\n  background:linear-gradient(180deg,#262c34,#14181d);border-bottom:1px solid #000;box-shadow:0 1px 0 rgba(185,173,154,.25)}\n.topbar a{color:var(--amber);text-decoration:none;font-weight:800}\n.topbar a:hover{color:#fff}\n.dnav{display:flex;gap:6px;align-items:center;font-size:10px;letter-spacing:.14em;color:#5f5950}\n.dnav a{color:#8c8274;font-weight:800;padding:3px 6px;border-radius:999px}\n.dnav a:first-child{color:var(--holo2)}\n.dnav a[aria-current=\"page\"]{color:#2a0c00;background:var(--amber)}\n.fleet{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center}\n.pill{display:inline-block;width:20px;height:9px;border-radius:5px;background:radial-gradient(ellipse at 50% 30%,#ffe2c0,var(--pers) 55%,#4a1600);box-shadow:0 0 8px var(--pers),inset 0 1px 0 rgba(255,255,255,.5)}\n.pill.g{background:radial-gradient(ellipse at 50% 30%,#d8ffe9,var(--emer) 55%,#04351f);box-shadow:0 0 8px var(--emer),inset 0 1px 0 rgba(255,255,255,.5)}\n.pill.b{background:radial-gradient(ellipse at 50% 30%,#e4fbff,var(--holo) 55%,#003a46);box-shadow:0 0 8px var(--holo)}\n.blink{animation:blink 1.9s ease-in-out infinite}\n@keyframes blink{50%{opacity:.3}}\n\n.wrap{max-width:1320px;margin:0 auto;padding:26px 18px 60px}\n.gap{height:26px}\n\n/* ---------- sculpted console housing ---------- */\n.cowl{position:relative;min-width:0;padding:22px 24px 24px;border-radius:38px 38px 28px 28px/30px 30px 22px 22px;\n  background:var(--organic),radial-gradient(ellipse at 50% 0%,rgba(185,173,154,.18),transparent 60%),linear-gradient(180deg,var(--hull),var(--hull2));\n  background-blend-mode:soft-light,normal,normal;\n  box-shadow:0 0 0 1px #05070a,0 0 0 5px #3b3832,0 0 0 6px #0b0d10,inset 0 3px 2px rgba(225,213,192,.16),inset 0 -8px 18px rgba(0,0,0,.6),0 26px 60px rgba(0,0,0,.7)}\n.cowl::before{content:\"\";position:absolute;left:8%;right:8%;top:7px;height:10px;border-radius:0 0 50% 50%;background:linear-gradient(180deg,rgba(0,0,0,.45),transparent);pointer-events:none}\n.head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin:0 6px 16px}\n.head h2{margin:0;font:900 17px/1 var(--cond);letter-spacing:.26em;text-transform:uppercase;color:#e7ddcc;text-shadow:0 1px 0 #000}\n.tag{font-size:10px;letter-spacing:.22em;line-height:1.4;color:#9a8f80;text-transform:uppercase;display:flex;flex-wrap:wrap;align-items:center;gap:8px}\n.alcove{position:relative;min-width:0;border-radius:18px;padding:18px 20px;background:linear-gradient(180deg,#0f1317,#161b20);\n  box-shadow:inset 0 4px 12px rgba(0,0,0,.85),inset 0 -1px 0 rgba(225,213,192,.08),0 1px 0 rgba(225,213,192,.06)}\n.holo{color:var(--holo2);text-shadow:-1px 0 rgba(255,60,120,.4),1px 0 rgba(0,255,220,.5),0 0 10px rgba(0,216,255,.7)}\n.flick{animation:flick 5s infinite}\n@keyframes flick{0%,100%{opacity:1}3%{opacity:.6}4%{opacity:1}43%{opacity:.75}44%{opacity:1}72%{opacity:.55}73%{opacity:1}}\n\n/* ---------- mast ---------- */\n.mast{display:grid;grid-template-columns:1fr auto;gap:22px;align-items:center}\n.mast-brand{display:flex;align-items:center;gap:20px;min-width:0}\n.mast h1{margin:0;font:900 clamp(30px,5vw,60px)/.95 var(--cond);letter-spacing:.07em;text-transform:uppercase;color:#efe6d6;text-shadow:0 2px 0 #000,0 0 22px rgba(255,178,58,.12)}\n.mast h1 b{color:var(--pers);text-shadow:0 0 16px rgba(255,106,43,.55);margin-left:.18em}\n.mast p{margin:9px 0 0;font-size:12px;letter-spacing:.17em;text-transform:uppercase;color:#a89d8c}\n.mast p b{color:var(--emer)}\n.insig{width:88px;height:88px;flex:none;object-fit:contain;filter:drop-shadow(0 3px 8px rgba(0,0,0,.78)) drop-shadow(0 0 18px rgba(255,178,58,.32))}\n.mast .paddle{width:auto;min-width:272px;padding:15px 22px}\n@media (max-width:900px){.mast{grid-template-columns:minmax(0,1fr)}.mast .paddle{width:100%;min-width:0}}\n@media (max-width:560px){.mast-brand{align-items:flex-start;gap:14px}.mast h1{font-size:clamp(26px,8vw,38px)}.insig{width:60px;height:60px}}\n\n/* ---------- hero ---------- */\n.hero{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(290px,.8fr);gap:22px;align-items:stretch}\n.camrail{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px;align-items:center}\n.camrail .lbl{font:800 10px var(--cond);letter-spacing:.24em;color:#8c8274;margin-right:4px}\n.loz{font:800 10px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;padding:9px 14px;border-radius:999px;cursor:pointer;color:#b8f5d6;\n  background:linear-gradient(180deg,rgba(47,224,143,.22),rgba(4,53,31,.55));border:1px solid rgba(47,224,143,.5);\n  box-shadow:inset 0 1px 0 rgba(216,255,233,.35),inset 0 -3px 6px rgba(0,0,0,.4),0 2px 0 #05070a;transition:box-shadow .12s,background .12s}\n.loz:hover{color:#fff}\n.loz:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(216,255,233,.2),0 0 0 #000}\n.loz[aria-pressed=\"true\"]{color:#032215;background:radial-gradient(ellipse at 50% 35%,#e6fff1,var(--emer) 60%,#0d7a4a);box-shadow:0 0 14px rgba(47,224,143,.6),inset 0 1px 0 #fff}\n.well{position:relative;border-radius:46% 46% 18px 18px/22% 22% 18px 18px;min-height:572px;overflow:hidden;\n  background:radial-gradient(ellipse at 50% 88%,rgba(0,216,255,.2),transparent 50%),radial-gradient(ellipse at 50% 40%,#04262e,#020b0e 72%);\n  box-shadow:inset 0 0 0 2px #000,inset 0 14px 40px rgba(0,0,0,.95),inset 0 0 90px rgba(0,30,40,.9),0 0 0 4px #2d2b27,0 0 0 6px #0b0d10,0 1px 0 7px rgba(225,213,192,.1)}\n.well canvas{position:absolute;left:0;top:0;width:100%;height:calc(100% - 118px);display:block}\n.well .cone{position:absolute;left:50%;bottom:106px;width:62%;height:72%;transform:translateX(-50%);pointer-events:none;\n  background:linear-gradient(0deg,rgba(0,216,255,.22),rgba(0,216,255,.03) 85%,transparent);clip-path:polygon(42% 100%,58% 100%,100% 0,0 0);filter:blur(2px);will-change:opacity}\n.well .scan{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 1px,transparent 1px 4px);mix-blend-mode:multiply}\n.well .band{position:absolute;left:0;right:0;height:30px;top:-30px;pointer-events:none;background:linear-gradient(180deg,transparent,rgba(0,216,255,.12),transparent);animation:band 7s linear infinite}\n@keyframes band{to{top:110%}}\n.lens{position:absolute;left:50%;bottom:60px;transform:translateX(-50%);width:min(380px,74%);height:60px;pointer-events:none}\n.lens i{position:absolute;left:50%;top:50%;border-radius:50%;transform:translate(-50%,-50%);border:1.5px solid rgba(0,216,255,.55);box-shadow:0 0 10px rgba(0,216,255,.45),inset 0 0 8px rgba(0,216,255,.3)}\n.lens i:nth-child(1){width:100%;height:100%;border-color:rgba(185,173,154,.35);box-shadow:0 6px 12px rgba(0,0,0,.8),inset 0 0 0 4px #15191d,inset 0 0 0 6px rgba(225,213,192,.1)}\n.lens i:nth-child(2){width:78%;height:76%;animation:ring 3.2s ease-in-out infinite}\n.lens i:nth-child(3){width:56%;height:52%;animation:ring 3.2s ease-in-out .6s infinite}\n.lens i:nth-child(4){width:34%;height:30%;animation:ring 3.2s ease-in-out 1.2s infinite}\n.lens i:nth-child(5){width:14%;height:13%;background:radial-gradient(ellipse,#eaffff,var(--holo) 45%,#004a5c);box-shadow:0 0 30px 10px rgba(0,216,255,.55),0 0 80px 22px rgba(0,216,255,.22)}\n@keyframes ring{50%{opacity:.35}}\n.hud{position:absolute;font-size:10px;letter-spacing:.18em;text-transform:uppercase;pointer-events:none}\n.hud.tl{top:40px;left:18%}.hud.tr{top:40px;right:18%;text-align:right}.hud.bl{bottom:124px;left:16px}.hud.br{bottom:124px;right:16px;text-align:right}\n.vv{text-transform:none}\n.hud.drill{top:84px;left:50%;transform:translateX(-50%);text-align:center;padding:7px 12px;border-radius:999px;border:1px solid rgba(255,106,43,.7);background:rgba(30,8,0,.55);color:#ffc49a;display:none;white-space:nowrap}\n.hud.drill.on{display:block}\n.hud.drill.ok{border-color:var(--emer);color:#b8f5d6;background:rgba(0,30,16,.55)}\n.rot{position:absolute;right:14px;bottom:66px;display:flex;gap:6px;z-index:3}\n.rot button{font:800 10px var(--mono);letter-spacing:.12em;color:var(--holo2);background:rgba(0,30,40,.6);border:1px solid rgba(0,216,255,.45);border-radius:999px;padding:6px 10px;cursor:pointer}\n.rot button:active{transform:translateY(1px);background:rgba(0,216,255,.25)}\n.rot button[aria-pressed=\"true\"]{background:rgba(0,216,255,.25)}\n.keys{position:absolute;left:10px;right:10px;bottom:10px;z-index:4;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;padding:6px;border-radius:24px;\n  background:linear-gradient(180deg,#2a3038,#14181d);box-shadow:0 0 0 1px #000,inset 0 1px 0 rgba(225,213,192,.15),0 -2px 10px rgba(0,0,0,.6)}\n.rk{display:flex;align-items:center;justify-content:center;text-align:center;min-width:0;min-height:38px;font:800 9px/1.2 var(--mono);letter-spacing:.04em;text-transform:uppercase;color:#b8f4ff;padding:6px 3px;border-radius:18px;cursor:pointer;white-space:normal;overflow-wrap:anywhere;\n  background:linear-gradient(180deg,rgba(0,216,255,.2),rgba(4,24,34,.82));border:1px solid rgba(0,216,255,.44);\n  box-shadow:inset 0 1px 0 rgba(190,250,255,.28),inset 0 -4px 6px rgba(0,0,0,.5),0 2px 0 #05070a;transition:background .12s,box-shadow .12s,color .12s}\n.rk:hover{color:#fff;border-color:var(--holo2)}\n.rk:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(190,250,255,.2)}\n.rk[aria-pressed=\"true\"]{color:#021821;background:radial-gradient(ellipse at 50% 30%,#e6fcff,var(--holo) 50%,#008cb8);border-color:#b8f9ff;box-shadow:0 0 16px rgba(0,216,255,.6),inset 0 1px 0 #fff}\n@media (max-width:720px){.keys{grid-template-columns:repeat(4,minmax(0,1fr));border-radius:20px}.well{min-height:630px}.well canvas{height:calc(100% - 160px)}.well .cone{bottom:150px}.lens,.rot{bottom:108px}.hud.bl,.hud.br{bottom:170px}.hud.tl,.hud.tr{left:16px;right:auto}.hud.tr{top:50px;text-align:left}.hud.drill{top:92px;white-space:normal;width:88%}}\n\n/* ---------- side telemetry modules ---------- */\n.side{display:flex;flex-direction:column;gap:12px;min-width:0}\n.mods{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.mod{position:relative;padding:12px 14px 11px;border-radius:14px;background:linear-gradient(180deg,#0e1216,#14191e);box-shadow:inset 0 3px 8px rgba(0,0,0,.85),inset 0 -1px 0 rgba(225,213,192,.08),inset 0 0 0 1px rgba(0,216,255,.1)}\n.mod.w{grid-column:1/-1}\n.mod .k{font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:#8c8274}\n.mod .v{font:800 22px/1.2 var(--mono);color:var(--holo2);text-shadow:0 0 8px rgba(0,216,255,.55);white-space:nowrap}\n.mod .v.a{color:var(--amber);text-shadow:0 0 8px rgba(255,138,0,.5)}\n.trio{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}\n.trio .mod .v{font-size:16px}\n.dossier{min-height:96px;font-size:12px;line-height:1.6;flex:1}\n.dossier b{display:block;font:900 11px var(--cond);letter-spacing:.24em;color:var(--amber);margin-bottom:4px}\n.drillbtn{display:flex;align-items:center;gap:12px;width:100%;cursor:pointer;padding:12px 16px;border-radius:999px;border:1px solid rgba(255,106,43,.7);text-align:left;\n  font:900 12px/1.25 var(--cond);letter-spacing:.16em;text-transform:uppercase;color:#ffd1b0;background:linear-gradient(180deg,rgba(255,106,43,.22),rgba(60,16,0,.75));\n  box-shadow:inset 0 1px 0 rgba(255,220,190,.3),0 3px 0 #05070a}\n.drillbtn small{display:block;font:700 9.5px var(--mono);letter-spacing:.14em;color:#c39a80}\n.drillbtn:hover{color:#fff}\n.drillbtn:active{transform:translateY(3px);box-shadow:none}\n.drillbtn[disabled]{cursor:progress;opacity:.75}\n.drillbtn .pill{flex:none}\n.paddle{position:relative;display:block;width:100%;cursor:pointer;border:0;padding:17px 18px;border-radius:999px;font:900 15px/1.2 var(--cond);letter-spacing:.2em;text-transform:uppercase;color:#021f13;\n  background:radial-gradient(ellipse at 50% 26%,#dcffed,var(--emer) 46%,#0c8853 92%);\n  box-shadow:0 0 0 2px #000,0 0 0 5px #263532,0 6px 0 5px #0b0d10,0 0 26px rgba(47,224,143,.42),inset 0 2px 0 rgba(255,255,255,.72);transition:transform .07s,filter .12s}\n.paddle small{display:block;font:700 10px/1.6 var(--mono);letter-spacing:.18em;color:#053b24}\n.paddle:hover{filter:brightness(1.08)}\n.paddle:active{transform:translateY(5px);box-shadow:0 0 0 2px #000,0 0 0 5px #263532,0 1px 0 5px #0b0d10,0 0 16px rgba(47,224,143,.35)}\nbutton:focus-visible{outline:2px solid var(--holo);outline-offset:3px}\n.mod .sub{font-size:9px;letter-spacing:.16em;color:#8c8274;text-transform:uppercase;margin-top:2px}\n\n/* ---------- live telemetry strip ---------- */\n.tel{display:grid;grid-template-columns:1fr 1.1fr;gap:22px}\n.tgrp h3{margin:0 0 12px;display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px 12px;font:900 13px/1.2 var(--cond);letter-spacing:.22em;text-transform:uppercase;color:#e7ddcc}\n.tgrp h3 small{font:700 9px var(--mono);letter-spacing:.18em;color:#8c8274}\n.vcards{display:grid;gap:10px}\n.vcard{position:relative;padding:12px 15px;border-radius:14px;background:linear-gradient(180deg,#0e1216,#14191e);box-shadow:inset 0 3px 8px rgba(0,0,0,.85),inset 0 -1px 0 rgba(225,213,192,.08),inset 0 0 0 1px rgba(0,216,255,.1)}\n.vcard .t{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#c9bfae;margin-bottom:8px}\n.vcard .t b{color:var(--amber);margin-right:6px}\n.kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(152px,1fr));gap:8px 16px}\n.kv span{display:block;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:#8c8274}\n.kv b{display:block;font:800 15px/1.25 var(--mono);color:var(--holo2);text-shadow:0 0 8px rgba(0,216,255,.5);white-space:nowrap}\n.kv b.a{color:var(--amber);text-shadow:0 0 8px rgba(255,138,0,.45)}\n.kv b.g{color:var(--emer);text-shadow:0 0 8px rgba(47,224,143,.45)}\n.soc{height:8px;margin-top:10px}\n.soc i{background:repeating-linear-gradient(90deg,rgba(47,224,143,.9) 0 6px,rgba(47,224,143,.5) 6px 8px);box-shadow:0 0 12px rgba(47,224,143,.7)}\n.pgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}\n.pgrid .mod .v{font-size:17px}\n.crows{margin-top:12px;display:grid;gap:0}\n.crow{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;padding:9px 4px;border-bottom:1px solid rgba(0,216,255,.12);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#a89d8c}\n.crow b{font:800 12.5px var(--mono);letter-spacing:.06em;color:var(--holo2);text-transform:none;text-align:right}\n.crow b.g{color:var(--emer)}\n.relays{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}\n.relays code{font-size:11px;padding:7px 12px;border-radius:999px;color:#b8f5d6;background:rgba(4,53,31,.4);box-shadow:inset 0 0 0 1px rgba(47,224,143,.35);word-break:break-all}\n@media (max-width:600px){.pgrid{grid-template-columns:1fr 1fr}}\n\n/* ---------- chrono + HA ---------- */\n.two{display:grid;grid-template-columns:1fr 1.15fr;gap:22px}\n.chrono{display:grid;grid-template-columns:auto 1fr;gap:20px;align-items:center}\n.dial{width:150px;height:150px}\n.num{font:900 60px/1 var(--mono)}\n.num small{display:block;font:700 10px/1.8 var(--mono);letter-spacing:.3em;color:#8c8274}\n.rows{margin-top:14px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;line-height:2.1;color:#a89d8c}\n.rows b{color:var(--amber);font-weight:800}\n.hbar{position:relative;height:14px;border-radius:7px;background:#051418;box-shadow:inset 0 0 0 1px rgba(0,216,255,.35);overflow:hidden;margin-top:12px}\n.hbar i{position:absolute;left:0;top:0;bottom:0;width:0;background:repeating-linear-gradient(90deg,rgba(0,216,255,.85) 0 6px,rgba(0,216,255,.45) 6px 8px);box-shadow:0 0 14px rgba(0,216,255,.8)}\n#ha svg text{font-family:ui-monospace,Menlo,Consolas,monospace}\n.halog{margin-top:12px;padding:10px 12px;border-radius:12px;background:#071216;box-shadow:inset 0 0 0 1px rgba(0,216,255,.25);font-size:11.5px;min-height:44px;color:var(--holo2);letter-spacing:.06em}\n.halog.ok{color:var(--emer);box-shadow:inset 0 0 0 1px rgba(47,224,143,.5)}\n.halog.err{color:#ffb08a;box-shadow:inset 0 0 0 1px rgba(255,106,43,.5)}\n.hacta{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;align-items:stretch;margin-top:12px}\n.hacta .loz{display:flex;align-items:center;justify-content:center;text-align:center;font-size:9px;letter-spacing:.1em;line-height:1.2;padding:9px 6px;color:#b8f4ff;background:linear-gradient(180deg,rgba(0,216,255,.22),rgba(4,26,36,.82));border-color:rgba(0,216,255,.48);box-shadow:inset 0 1px 0 rgba(190,250,255,.3),inset 0 -3px 6px rgba(0,0,0,.45),0 2px 0 #05070a}\n.hacta .loz:hover{color:#fff;border-color:var(--holo2)}\n@media (max-width:720px){.hacta{grid-template-columns:1fr 1fr}}\n\n/* ---------- log ---------- */\n.story p{margin:0 0 12px;font:16px/1.7 var(--serif);color:#e3dbcd}\n.story code{font:12.5px var(--mono);color:var(--holo2);word-break:break-all}\n.story b{color:var(--amber)}\n.story .q{font:900 17px/1.4 var(--cond);letter-spacing:.12em;text-transform:uppercase;margin-bottom:14px}\n.manifest{list-style:none;margin:0;padding:0;display:grid;gap:8px}\n.manifest li{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:12px;background:linear-gradient(180deg,#0e1216,#13181d);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#d8cfc0;box-shadow:inset 0 0 0 1px rgba(0,216,255,.14)}\n.manifest li .pill{display:none}\n.creed{margin-top:16px;padding:14px;text-align:center;border-radius:22px;color:var(--amber);font:900 13px/1.5 var(--cond);letter-spacing:.2em;text-transform:uppercase;background:rgba(40,16,0,.3);box-shadow:inset 0 0 0 1px rgba(255,178,58,.45)}\n\n/* ---------- video / ledger ---------- */\n.vid{display:grid;grid-template-columns:1fr 220px;gap:22px;align-items:center}\n.vframe{padding:14px;border-radius:30px 30px 18px 18px;background:linear-gradient(180deg,#3a3731,#1a1d21);box-shadow:0 0 0 1px #000,inset 0 2px 1px rgba(225,213,192,.18),inset 0 -6px 12px rgba(0,0,0,.6)}\n.vframe video{width:100%;display:block;border-radius:18px 18px 8px 8px;background:#000;box-shadow:0 0 0 2px #000,0 0 30px rgba(0,216,255,.22)}\n.vmeta{font-size:11px;letter-spacing:.16em;text-transform:uppercase;line-height:2.1;color:#a89d8c}\n.vmeta b{color:var(--holo2)}\ntable.ledger{width:100%;border-collapse:collapse;font-size:13px}\ntable.ledger th{font:800 10px/1 var(--cond);letter-spacing:.22em;text-transform:uppercase;color:#8c8274;text-align:right;padding:10px 12px;border-bottom:1px solid rgba(255,140,80,.35)}\ntable.ledger td{text-align:right;padding:11px 12px;border-bottom:1px solid rgba(0,216,255,.1)}\ntable.ledger th:first-child,table.ledger td:first-child{text-align:left}\ntable.ledger td:first-child{color:var(--amber);font-weight:800}\ntable.ledger tr:hover td{background:rgba(0,216,255,.06)}\n.bar{display:inline-block;height:8px;vertical-align:middle;margin-right:8px;border-radius:4px;background:linear-gradient(90deg,var(--pers),var(--amber));box-shadow:0 0 6px rgba(255,106,43,.6)}\n\n/* ---------- archive ---------- */\n.tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}\n.tabs button{font:800 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;padding:10px 15px;border-radius:999px;cursor:pointer;color:#b8f5d6;background:rgba(4,53,31,.4);border:1px solid rgba(47,224,143,.35)}\n.tabs button:hover{background:rgba(47,224,143,.16)}\n.tabs button:active{transform:translateY(1px)}\n.tabs button[aria-selected=\"true\"]{color:#032215;background:var(--emer);box-shadow:0 0 14px rgba(47,224,143,.55)}\n.archive{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px}\n.card{position:relative;padding:0;border:0;border-radius:16px;overflow:hidden;cursor:zoom-in;background:#05090b;font:inherit;color:inherit;text-align:left;box-shadow:0 0 0 1px #000,0 0 0 3px #2d2b27}\n.card img{width:100%;aspect-ratio:4/3;object-fit:cover;filter:grayscale(.8) sepia(.35) hue-rotate(160deg) saturate(2.2) brightness(.9);transition:filter .25s,transform .25s}\n.card:hover img,.card:focus-visible img{filter:none;transform:scale(1.03)}\n.card .cap{display:block;padding:8px 12px;font-size:10.5px;letter-spacing:.06em;color:#c9bfae;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#14181d}\n.card .cap b{color:var(--pers);margin-right:6px}\n\n/* ---------- footer ---------- */\n.links{display:flex;flex-wrap:wrap;gap:10px}\n.links a{text-decoration:none;font:900 12px/1 var(--cond);letter-spacing:.2em;text-transform:uppercase;color:#b8f4ff;padding:12px 18px;border-radius:999px;\n  background:linear-gradient(180deg,rgba(0,216,255,.22),rgba(5,28,38,.84));border:1px solid rgba(0,216,255,.46);box-shadow:inset 0 1px 0 rgba(190,250,255,.3),0 3px 0 #05070a}\n.links a:nth-child(even){background:linear-gradient(180deg,rgba(47,224,143,.22),rgba(4,48,29,.8));border-color:rgba(47,224,143,.46);color:#b8f5d6}\n.links a:hover{filter:brightness(1.1)}\n.links a:active{transform:translateY(3px);box-shadow:0 0 0 1px #000}\n.fine{margin-top:16px;font-size:10px;letter-spacing:.16em;color:#8c8274;text-transform:uppercase;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}\n.fine code{color:#c9bfae;word-break:break-all}\n\n/* ---------- modal / lightbox ---------- */\n.overlay{position:fixed;inset:0;z-index:50;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(3,6,9,.86);backdrop-filter:blur(3px)}\n.overlay.open{display:flex}\n.modal{width:min(660px,100%);max-height:92vh;overflow:auto}\n.modal .head{padding-right:92px}\n.x{position:absolute;top:18px;right:22px;z-index:3;font:900 11px var(--cond);letter-spacing:.16em;color:#b8f4ff;background:#101c24;border:1px solid rgba(0,216,255,.4);border-radius:999px;padding:8px 12px;cursor:pointer}\n.x:active{transform:translateY(2px)}\n.pid{display:flex;gap:8px;align-items:stretch;margin:10px 0;flex-wrap:wrap}\n.pid code{flex:1;min-width:220px;padding:12px;border-radius:12px;background:#051014;box-shadow:inset 0 0 0 1px rgba(0,216,255,.35);font-size:12px;word-break:break-all}\n.btn{min-height:42px;padding:0 18px;border:0;border-radius:999px;cursor:pointer;font:900 12px/1 var(--cond);letter-spacing:.16em;text-transform:uppercase;color:#021f13;background:radial-gradient(ellipse at 50% 30%,#dcffed,var(--emer) 56%,#0c8853);box-shadow:0 0 0 1px #000,0 3px 0 #05070a}\n.btn:active{transform:translateY(3px);box-shadow:0 0 0 1px #000}\n.btn.done{background:radial-gradient(ellipse at 50% 30%,#e6fff1,var(--emer) 70%)}\n.wl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:10px}\n.wbtn{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;cursor:pointer;font:700 12px var(--mono);color:#d9d2c6;text-align:left;background:rgba(20,24,29,.9);border:1px solid rgba(185,173,154,.25)}\n.wbtn:active{transform:translateY(1px)}\n.wbtn.found{border-color:var(--emer);box-shadow:0 0 10px rgba(47,224,143,.35)}\n.wbtn[disabled]{opacity:.42;cursor:not-allowed}\n.wbtn .dot{width:10px;height:10px;border-radius:50%;background:#3a2a1a;flex:none}\n.wbtn.found .dot{background:var(--emer);box-shadow:0 0 8px var(--emer)}\n.wbtn img{width:20px;height:20px}\n.status{margin-top:12px;padding:11px 12px;border-radius:12px;background:#051014;box-shadow:inset 0 0 0 1px rgba(0,216,255,.25);font-size:12px;color:var(--holo2);min-height:42px}\n.status.ok{color:var(--emer)}.status.err{color:#ffb08a}\n.steps{margin:12px 0 0;padding-left:18px;font-size:12px;color:#a89d8c;line-height:1.8}\n.lb{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;padding:24px;background:rgba(2,4,6,.93);cursor:zoom-out}\n.lb.open{display:flex}\n.lb figure{margin:0;max-width:min(1100px,96vw);cursor:default}\n.lb .f{padding:10px;border-radius:24px;background:linear-gradient(180deg,#3a3731,#1a1d21);box-shadow:0 0 0 1px #000,0 0 50px rgba(0,216,255,.22)}\n.lb img{max-height:78vh;width:auto;margin:0 auto;border-radius:16px}\n.lb figcaption{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-top:10px;font-size:12px;letter-spacing:.1em;text-transform:uppercase}\n.lb .ctl{display:flex;gap:8px}\n.lb .ctl button{font:800 11px var(--mono);letter-spacing:.12em;color:#b8f5d6;background:rgba(4,53,31,.6);border:1px solid rgba(47,224,143,.45);border-radius:999px;padding:8px 12px;cursor:pointer}\n\n@media (max-width:1000px){.hero,.two,.vid,.tel{grid-template-columns:minmax(0,1fr)}.well{min-height:500px}}\n@media (max-width:600px){.insig{width:60px;height:60px}.cowl{padding:18px 14px;border-radius:26px}.alcove{padding:15px 15px}.chrono{grid-template-columns:minmax(0,1fr);text-align:center}.dial{margin:0 auto}.mod .v{font-size:18px}}\n@media (max-width:480px){.wrap{padding:16px 10px 44px}.cowl{padding:16px 12px;border-radius:24px}.alcove{padding:14px 13px}.ctr4{gap:7px 10px}.ctr4 b{font-size:11px}.side .ep-top{grid-template-columns:80px minmax(0,1fr);gap:12px}.side .ep-top .dial{width:80px;height:80px}.side .ep-top .num{font-size:34px}}\n@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}html{scroll-behavior:auto}}\n\n/* ===================== DESIGN 7B \u00b7 merged power/epoch console + timeline + column chart + mosaic ===================== */\n.merge7b{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.2fr);gap:18px;align-items:stretch}\n.stack{display:flex;flex-direction:column;gap:14px;min-width:0}\n.stack > .grow{flex:1}\n.ep7b{display:grid;grid-template-columns:112px 1fr;gap:16px;align-items:center}\n.ep7b .dial{width:112px;height:112px}\n.ep7b .num{font-size:44px}\n.ep7b .hbar{margin-top:8px}\n.side .ep-top{display:grid;grid-template-columns:96px minmax(0,1fr);gap:14px;align-items:center}\n.side .ep-top .dial{width:96px;height:96px}\n.side .ep-top .num{font-size:42px}\n.side .ep-top .hbar{margin-top:8px}\n.ctr4{display:grid;grid-template-columns:1fr 1fr;gap:7px 14px;margin-top:12px}\n.ctr4 div{font-size:8.5px;letter-spacing:.2em;text-transform:uppercase;color:#8c8274}\n.ctr4 b{display:block;font:800 12.5px var(--mono);letter-spacing:.02em;color:var(--holo2);text-transform:none;white-space:nowrap}\n.ctr4 div:nth-child(3) b{color:var(--amber)}\n.stack .tgrp h3{margin-bottom:10px}\n.stack .vcards{gap:8px}\n.stack .vcard{padding:10px 14px}\n.stack .crows{margin-top:4px}\n.stack .crow{padding:8px 4px}\n.topo7b{display:flex;flex-direction:column;gap:12px}\n.topo7b .halog{margin-top:0}\n.topo7b .hacta{margin-top:0}\n.stack .pgrid .mod{padding:10px 12px 9px}\n@media (max-width:1000px){.merge7b{grid-template-columns:minmax(0,1fr)}}\n@media (max-width:600px){.ep7b{grid-template-columns:1fr;text-align:center}.ep7b .dial{margin:0 auto}}\n\n.tline{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;padding-top:34px;margin-bottom:18px}\n.tline::after{content:\"\";position:absolute;left:4%;right:4%;top:13px;height:3px;border-radius:2px;background:linear-gradient(90deg,rgba(255,178,58,.25),var(--amber) 45%,var(--holo));box-shadow:0 0 12px rgba(0,216,255,.45)}\n.ms{position:relative;padding:16px 18px 14px;border-radius:18px;background:linear-gradient(180deg,#0f1317,#161b20);box-shadow:inset 0 4px 12px rgba(0,0,0,.85),inset 0 0 0 1px rgba(0,216,255,.12)}\n.ms::before{content:\"\";position:absolute;left:22px;top:-28px;width:16px;height:16px;border-radius:50%;z-index:1;background:radial-gradient(circle at 40% 35%,#fff1de,var(--amber) 55%,var(--pers));box-shadow:0 0 0 3px #0b0d10,0 0 14px rgba(255,178,58,.7)}\n.ms.now::before{background:radial-gradient(circle at 40% 35%,#eaffff,var(--holo) 55%,#004a5c);box-shadow:0 0 0 3px #0b0d10,0 0 18px rgba(0,216,255,.9)}\n.ms .yr{font:900 11px var(--cond);letter-spacing:.24em;color:var(--amber);text-transform:uppercase}\n.ms.now .yr{color:var(--holo2)}\n.ms h3{margin:6px 0 8px;font:900 15px/1.25 var(--cond);letter-spacing:.1em;text-transform:uppercase;color:#e7ddcc}\n.ms p{margin:0;font:14px/1.6 var(--serif);color:#d8cfc0}\n.matrix{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-bottom:18px}\n.mx h4{margin:0 0 10px;font:900 12px var(--cond);letter-spacing:.22em;text-transform:uppercase;color:var(--amber)}\n.mx dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:0}\n.mx dt,.mx dd{margin:0;padding:7px 2px;border-bottom:1px solid rgba(0,216,255,.1);font-size:10.5px;letter-spacing:.1em;text-transform:uppercase}\n.mx dt{color:#8c8274;padding-right:12px}\n.mx dd{color:var(--holo2);font-weight:800;text-align:right}\n.mx dl > :nth-last-child(-n+2){border-bottom:0}\n.cine{position:relative}\n.cine video{max-height:620px;object-fit:cover}\n.cine-cap{display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px 18px;margin:12px 8px 2px;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#a89d8c}\n.cine-cap b{color:var(--holo2)}\n.cine-cap .q{color:var(--amber);font-weight:800}\n@media (max-width:900px){.tline,.matrix{grid-template-columns:1fr}.tline::after{left:29px;right:auto;top:20px;bottom:20px;width:3px;height:auto}.tline{padding-top:0;padding-left:44px}.ms::before{left:-38px;top:20px}}\n\n.chart7b{position:relative;display:grid;gap:14px;padding:8px 4px 0}\n.c7{display:flex;flex-direction:column;min-width:0}\n.plot{position:relative;height:260px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;border-bottom:2px solid rgba(255,140,80,.45);\n  background:repeating-linear-gradient(0deg,rgba(0,216,255,.07) 0 1px,transparent 1px 50px)}\n.c7 .val{text-align:center;margin-bottom:8px}\n.c7 .val b{display:block;font:900 24px/1 var(--mono);color:#efe6d6}\n.c7 .val span{display:inline-block;margin-top:5px;font:800 11px var(--mono);padding:4px 9px;border-radius:999px;background:rgba(0,40,52,.55);box-shadow:inset 0 0 0 1px rgba(0,216,255,.5),0 0 10px rgba(0,216,255,.25)}\n.c7 .colbar{width:min(64px,62%);border-radius:10px 10px 0 0;min-height:4px;\n  background:linear-gradient(180deg,rgba(122,240,255,.95),rgba(0,216,255,.55) 40%,rgba(0,90,110,.5)),repeating-linear-gradient(0deg,transparent 0 6px,rgba(0,0,0,.25) 6px 8px);background-blend-mode:multiply;\n  box-shadow:0 0 18px rgba(0,216,255,.55),inset 0 1px 0 rgba(234,255,255,.8);transition:filter .15s}\n.c7:hover .colbar{filter:brightness(1.25)}\n.c7.best .colbar{background:linear-gradient(180deg,#fff1de,var(--amber) 35%,var(--pers));box-shadow:0 0 18px rgba(255,106,43,.6),inset 0 1px 0 #fff}\n.dock{text-align:center;padding:10px 4px 2px}\n.dock .e{font:900 17px var(--cond);letter-spacing:.08em;color:var(--amber)}\n.dock div{font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#8c8274;margin-top:3px}\n.dock div b{display:block;font:800 12.5px var(--mono);letter-spacing:0;color:var(--holo2);text-transform:none}\n.chart-key{display:flex;gap:18px;flex-wrap:wrap;margin-top:14px;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:#8c8274}\n.chart-key i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-2px;background:var(--holo);box-shadow:0 0 8px var(--holo)}\n.chart-key i.am{background:var(--amber);box-shadow:0 0 8px var(--amber)}\n.chart-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}@media (max-width:760px){.chart-scroll{margin:0 -4px;padding:0 4px 6px}.chart7b{min-width:560px}}\n\n.mosaic{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));grid-auto-rows:160px;grid-auto-flow:dense;gap:10px}\n.tile{position:relative;padding:0;border:0;border-radius:16px;overflow:hidden;cursor:zoom-in;background:#05090b;font:inherit;color:inherit;text-align:left;box-shadow:0 0 0 1px #000,0 0 0 3px #2d2b27}\n.tile.big{grid-column:span 2;grid-row:span 2}\n.tile.wide{grid-column:span 2}\n.tile.tall{grid-row:span 2}\n.tile img{width:100%;height:100%;object-fit:cover;transition:transform .35s}\n.tile:hover img,.tile:focus-visible img{transform:scale(1.045)}\n.tile .ov{position:absolute;left:0;right:0;bottom:0;padding:30px 13px 11px;background:linear-gradient(0deg,rgba(3,6,9,.92),rgba(3,6,9,.4) 60%,transparent);font-size:11.5px;line-height:1.35;color:#efe6d6;letter-spacing:.03em}\n.tile .ov b{display:block;font:900 9px var(--cond);letter-spacing:.22em;color:var(--amber);margin-bottom:3px}\n.tile.big .ov{font-size:14px;padding:44px 18px 16px}\n.tile:hover,.tile:focus-visible{box-shadow:0 0 0 1px #000,0 0 0 3px var(--amber),0 0 18px rgba(255,178,58,.35)}\n@media (max-width:520px){.mosaic{grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-auto-rows:158px;gap:8px}.tile .ov{padding:22px 10px 9px;font-size:10.5px;line-height:1.25}.tile.big .ov{font-size:12.5px;padding:30px 14px 12px}}\n\n/* ===================== EPOCH LUCK CHART (scheduled vs forged \u00b7 ideal line \u00b7 luck pill) ===================== */\n.lsum{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:baseline;margin:0 0 14px;padding:11px 14px;border-radius:14px;background:#071216;box-shadow:inset 0 0 0 1px rgba(0,216,255,.25);font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#a89d8c}\n.lsum b{font:800 14px var(--mono);letter-spacing:.02em;color:var(--holo2);text-transform:none}\n.lsum b.g{color:var(--emer);text-shadow:0 0 8px rgba(47,224,143,.45)}\n.lsum b.a{color:var(--amber);text-shadow:0 0 8px rgba(255,178,58,.45)}\n.lsum .sep{color:#5f5950}\n.c7 .val .fs{display:block;font:900 22px/1 var(--mono);color:#efe6d6;white-space:nowrap}\n.c7 .val .luck{display:inline-block;margin-top:6px;font:800 10px/1 var(--mono);letter-spacing:.06em;padding:5px 8px;border-radius:999px;white-space:nowrap}\n.c7 .val .luck.hi{color:#d8ffe9;background:rgba(4,53,31,.6);box-shadow:inset 0 0 0 1px rgba(47,224,143,.75),0 0 12px rgba(255,178,58,.35),0 0 8px rgba(47,224,143,.45)}\n.c7 .val .luck.lo{color:var(--holo2);background:rgba(0,40,52,.55);box-shadow:inset 0 0 0 1px rgba(0,216,255,.5),0 0 10px rgba(0,216,255,.25)}\n.c7 .val .luck.na{color:#8c8274;background:transparent;box-shadow:inset 0 0 0 1px rgba(140,130,116,.4)}\n.colwrap{position:relative;z-index:1;width:min(64px,62%);display:flex;flex-direction:column;min-height:4px}\n.colwrap .colbar{width:100%;min-height:0}\n.ghostcap{width:100%;border-radius:10px 10px 0 0;border:1.5px dashed rgba(122,240,255,.6);border-bottom:0;background:repeating-linear-gradient(135deg,rgba(0,216,255,.14) 0 4px,transparent 4px 8px)}\n.ghostcap.battle{border-color:rgba(255,178,58,.88);background:repeating-linear-gradient(135deg,rgba(255,178,58,.24) 0 4px,transparent 4px 8px)}\n.ghostcap + .colbar{border-radius:0}\n.c7 .val{position:relative;z-index:3}\n.ideal-line{position:absolute;left:3%;right:3%;height:0;border-top:1.5px dashed rgba(255,178,58,.8);pointer-events:none;z-index:2;box-shadow:0 0 6px rgba(255,178,58,.35)}\n.chart-key i.gh{background:transparent;border:1.5px dashed rgba(255,178,58,.88);box-shadow:none}\n.chart-key i.id{height:0;width:16px;border-top:2px dashed var(--amber);background:transparent;box-shadow:none;border-radius:0;vertical-align:3px}\n.dock div b.btl{color:var(--amber)}\n.dock div b.ok{color:var(--emer)}\n.blist{margin-top:14px;padding:12px 15px;border-radius:14px;background:#071216;box-shadow:inset 0 0 0 1px rgba(0,216,255,.22)}\n.blist h3{margin:0 0 9px;display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:6px 12px;font:900 11.5px/1.2 var(--cond);letter-spacing:.22em;text-transform:uppercase;color:var(--amber)}\n.blist h3 small{font:700 9px var(--mono);letter-spacing:.16em;color:#8c8274}\n.brows{display:grid;gap:7px}\n.brow{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 14px;padding:8px 11px;border-radius:10px;background:rgba(14,20,26,.85);box-shadow:inset 0 0 0 1px rgba(255,178,58,.24);font-size:11px;letter-spacing:.08em;color:#d8cfc0}\n.brow b{color:var(--holo2);font-weight:800}\n.brow .opp{color:var(--amber);font-weight:800}\n.brow .zero{color:var(--emer);font-weight:800}\n\n/* ===================== HOLOGRAM ROCKER BAR \u00b7 9 SUBSYSTEM KEYS ===================== */\n.keys{grid-template-columns:repeat(9,minmax(0,1fr))}\n.rk{font-size:8.6px}\n@media (max-width:1240px){.keys{grid-template-columns:repeat(5,minmax(0,1fr))}.well{min-height:620px}.well canvas{height:calc(100% - 160px)}.well .cone{bottom:150px}.lens,.rot{bottom:108px}.hud.bl,.hud.br{bottom:170px}}\n@media (max-width:720px){.keys{grid-template-columns:repeat(3,minmax(0,1fr));border-radius:20px}.well{min-height:556px;border-radius:34px 34px 18px 18px/28px 28px 18px 18px}.well canvas{top:74px;height:calc(100% - 270px)}.well .cone{bottom:204px;height:52%;width:72%}.lens{bottom:188px;height:36px;width:min(230px,66%)}.rot{bottom:152px;left:50%;right:auto;transform:translateX(-50%)}.hud.bl{top:14px;bottom:auto;left:14px;right:14px;text-align:center;font-size:9.5px;line-height:1.35}.hud.br{top:44px;bottom:auto;left:14px;right:14px;text-align:center;font-size:9px;line-height:1.35;opacity:.88}.hud.drill{top:76px;width:90%;white-space:normal;font-size:9px;z-index:5}}\n\n/* ===================== EMBEDDED ELECTRICAL + NETWORK SCHEMATICS (scoped to .schem-sec) ===================== */\n.dnav{flex-wrap:wrap}\n.schem-sec .head h2{line-height:1.3}\n.schem-sec .schem-tabs{display:flex;flex-wrap:wrap;gap:10px;padding:12px 22px;background:linear-gradient(180deg,#0f151b,#0a0e12);border-bottom:1px solid rgba(0,216,255,.16)}\n.schem-sec .stab{cursor:pointer;border:0;font:900 14px/1 var(--cond);letter-spacing:.18em;text-transform:uppercase;padding:13px 22px;border-radius:999px;\n  color:#c9bfae;background:linear-gradient(180deg,#182028,#0e1318);box-shadow:inset 0 0 0 1px rgba(185,173,154,.22);transition:all .18s}\n.schem-sec .stab:hover{color:#fff;box-shadow:inset 0 0 0 1px var(--holo)}\n.schem-sec .stab[aria-selected=\"true\"]{color:#04131a;background:linear-gradient(180deg,#9bf6ff,var(--holo) 58%,#00a6d6);\n  box-shadow:0 0 0 1px #002b38,0 0 18px rgba(0,216,255,.42)}\n.schem-sec .schem-pane[hidden]{display:none}\n.schem-sec .busbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}\n.schem-sec .filters{display:flex;flex-wrap:wrap;gap:7px}\n.schem-sec .fbtn{cursor:pointer;border:0;font:800 11.5px/1 var(--mono);letter-spacing:.13em;text-transform:uppercase;padding:10px 15px;border-radius:999px;\n  color:#cfc6b6;background:#141a20;box-shadow:inset 0 0 0 1px rgba(185,173,154,.24),0 2px 0 #05070a;transition:all .15s}\n.schem-sec .fbtn:hover{color:#fff;box-shadow:inset 0 0 0 1px var(--holo)}\n.schem-sec .fbtn[aria-pressed=\"true\"]{color:#021821;background:radial-gradient(ellipse at 50% 25%,#e6fcff,var(--holo) 55%,#008cb8);box-shadow:0 0 0 1px #000,0 0 16px rgba(0,216,255,.42)}\n.schem-sec .legend{display:flex;flex-wrap:wrap;gap:14px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#c9bfae}\n.schem-sec .leg{display:inline-flex;align-items:center;gap:6px}\n.schem-sec .sw{display:inline-block;width:24px;height:4.5px;border-radius:2px}\n.schem-sec .sw.dash{background:repeating-linear-gradient(90deg,currentColor 0 5px,transparent 5px 8px);height:3.5px}\n.schem-sec .schem-well{position:relative;border-radius:20px;padding:12px;overflow-x:auto;\n  background:radial-gradient(ellipse at 50% 45%,#072833,#031117 70%,#02090c);\n  box-shadow:inset 0 0 0 2px rgba(0,216,255,.24),inset 0 10px 28px rgba(0,0,0,.9)}\n.schem-sec .schem-svg{display:block;width:100%;min-width:1100px;height:auto}\n.schem-sec .wire{fill:none;stroke-linecap:round;stroke-linejoin:round;transition:opacity .22s,stroke-width .22s}\n.schem-sec .flow{stroke-dasharray:8 10;animation:schemflow 1.35s linear infinite}\n.schem-sec .acflow{stroke-dasharray:12 7;animation:schemflow 1.15s linear infinite}\n@keyframes schemflow{to{stroke-dashoffset:-38}}\n.schem-sec .schem-svg.filtered .wire{opacity:.09}\n.schem-sec .schem-svg.filtered .swl{opacity:.16}\n.schem-sec .schem-svg.filtered .node-g{opacity:.32}\n.schem-sec .schem-svg.filter-dc .wire.bus-dc,.schem-sec .schem-svg.filter-pv .wire.bus-pv,.schem-sec .schem-svg.filter-ac .wire.bus-ac,\n.schem-sec .schem-svg.filter-ve .wire.bus-ve,.schem-sec .schem-svg.filter-net .wire.bus-net{opacity:1}\n.schem-sec .schem-svg.filter-dc .swl.bus-dc,.schem-sec .schem-svg.filter-pv .swl.bus-pv,.schem-sec .schem-svg.filter-ac .swl.bus-ac,\n.schem-sec .schem-svg.filter-ve .swl.bus-ve,.schem-sec .schem-svg.filter-net .swl.bus-net{opacity:1}\n.schem-sec .schem-svg.filter-dc .node-g.bus-dc,.schem-sec .schem-svg.filter-pv .node-g.bus-pv,.schem-sec .schem-svg.filter-ac .node-g.bus-ac,\n.schem-sec .schem-svg.filter-ve .node-g.bus-ve,.schem-sec .schem-svg.filter-net .node-g.bus-net{opacity:1}\n.schem-sec .node-g{cursor:pointer;transition:opacity .2s,filter .18s}\n.schem-sec .node-g:focus{outline:none}\n.schem-sec .node-g:hover .nbox,.schem-sec .node-g:focus-visible .nbox,.schem-sec .node-g.active .nbox{stroke:#ffb23a;stroke-width:2.6;filter:drop-shadow(0 0 10px rgba(255,178,58,.48))}\n.schem-sec .zone-box{fill:rgba(8,24,32,.48);stroke:rgba(0,216,255,.22);stroke-width:1.2;stroke-dasharray:5 5;rx:14}\n.schem-sec .zone-lbl{font:900 12.5px var(--cond);letter-spacing:.2em;fill:#7af0ff;text-transform:uppercase}\n.schem-sec .nbox{fill:#0c171e;stroke:rgba(0,216,255,.45);stroke-width:1.7;rx:10}\n.schem-sec .nbox.dc{fill:#1a0d11;stroke:#ff3b3b}\n.schem-sec .nbox.pv{fill:#1c1608;stroke:#ffd23f}\n.schem-sec .nbox.ac{fill:#190f28;stroke:#c26bff}\n.schem-sec .nbox.emer{fill:#0a1d17;stroke:#2fe08f}\n.schem-sec .nbox.vic{fill:#092136;stroke:#2aa7ff}\n.schem-sec .ntitle{font:900 13.5px var(--cond);letter-spacing:.08em;fill:#f4ecde;text-transform:uppercase}\n.schem-sec .nsub{font:600 11.5px var(--mono);fill:#b8cbd6}\n.schem-sec .nval{font:800 12px var(--mono);fill:#7af0ff}\n.schem-sec .nval.dc{fill:#ff7676}\n.schem-sec .nval.pv{fill:#ffd23f}\n.schem-sec .nval.ac{fill:#d79bff}\n.schem-sec .nval.ok{fill:#2fe08f}\n.schem-sec .swl{font:700 10.8px var(--mono);fill:#dcd3c3;letter-spacing:.03em;transition:opacity .2s}\n.schem-sec .swl.ac-lbl{fill:#dfb0ff}\n.schem-sec .swl.dc-lbl{fill:#ff9494}\n.schem-sec .swl.pv-lbl{fill:#ffe074}\n.schem-sec .inspect{display:grid;grid-template-columns:1.2fr .8fr;gap:18px;margin-top:16px}\n.schem-sec .icard{border-radius:16px;padding:18px 20px;background:linear-gradient(180deg,#11161c,#0c1014);\n  box-shadow:inset 0 2px 8px rgba(0,0,0,.8),inset 0 0 0 1px rgba(185,173,154,.14)}\n.schem-sec .icard h3{margin:0 0 6px;font:900 18.5px/1.2 var(--cond);letter-spacing:.18em;text-transform:uppercase;color:#efe6d6}\n.schem-sec .izone{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--holo2);margin-bottom:10px}\n.schem-sec .ispec{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin:12px 0}\n.schem-sec .skv{padding:10px 12px;border-radius:10px;background:#090d11;box-shadow:inset 0 0 0 1px rgba(0,216,255,.16)}\n.schem-sec .skv span{display:block;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#8c8274}\n.schem-sec .skv b{display:block;margin-top:3px;font-size:13px;color:#efe6d6}\n.schem-sec .ilinks{margin:10px 0 0;padding-left:18px;color:#c9bfae;font-size:13.5px}\n.schem-sec .ilinks li{margin-bottom:5px}\n.schem-sec .ilinks b{color:var(--amber)}\n.schem-sec .photo-box{display:flex;flex-direction:column;gap:8px}\n.schem-sec .photo-box img{width:100%;height:240px;object-fit:cover;border-radius:12px;border:1px solid rgba(0,216,255,.28);background:#05080b}\n.schem-sec .pcap{font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:#9a8f80}\n@media (max-width:940px){.schem-sec .inspect{grid-template-columns:minmax(0,1fr)}}@media (max-width:600px){.schem-sec .schem-tabs{padding:10px 12px}.schem-sec .stab{width:100%;text-align:center;padding:12px 14px;font-size:12.5px}.schem-sec .icard{padding:14px 14px}.schem-sec .photo-box img{height:190px}}";

	onMount(() => {
"use strict";
var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function $(id){ return document.getElementById(id); }

/* ---------- hologram state (declared before anything can call draw) ---------- */
var cv = $("holo"), ctx = cv.getContext("2d"), W = 1, H = 1, DPR = 1;
var yaw = 0.6, pitch = 0.52, spin = 1, paused = false, lastT = 0;
var yawTween = null, pitchTween = null, highlight = 10, linkLoss = 0;
function redraw(){ if (reduce || paused) draw(lastT); }

/* ---------- shared telemetry state: verified defaults, overwritten by /api/telemetry ---------- */
var T = {
  // Victron VRM
  socPct: 98.1, voltageV: 13.33, currentA: 0.0, batteryTempF: 60.8,
  solarWatts: 0, solarState: "Off", yieldTodayKwh: 0.0, yieldYesterdayKwh: 0.53,
  dcLoadWatts: 60, consumptionWatts: 196,
  multiplusState: "Sustain", acOutWatts: 1569, acOutVolts: 112.4, multiplusTempF: 64.4, acInWatts: 1646,
  // Koios (public pool data)
  lifetimeBlocks: 5510, activeStakeM: 8.87, delegators: 771, saturationPct: 11.34, opCertCounter: 31,
  publicRelays: ["otg-relay-1.adamantium.online:6001", "otg-relay-2.adamantium.online:6002"],
  // Prometheus (Dingo + Bursa)
  blockHeight: 14375082, dingoVersion: "v0.101.0", blockDelayMs: 453, cdfUnder5sPct: 99.94,
  kesCurrent: 1594, kesMax: 1654, kesRemaining: 60, kesDaysLeft: 90, opCertIssue: 31,
  bursaReplicasHealthy: 2, slotGuardRefusals: 0
};
function n0(v){ return Math.round(+v).toLocaleString("en-US"); }
function fx(v, d){ return (+v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
function kesText(){ return "Age-Sealed In-Memory KES · Period " + T.kesCurrent + "/" + T.kesMax + " (" + T.kesRemaining + " Left) · OpCert #" + T.opCertIssue; }
function guardText(){ return T.bursaReplicasHealthy + "/2 Replicas Armed · 0 Equivocations"; }
function drawShort(){ return T.dcLoadWatts !== null && T.dcLoadWatts >= 0 ? n0(T.dcLoadWatts) + "W DC · " + n0(T.consumptionWatts) + "W" : n0(T.consumptionWatts) + " W"; }

/* ---------- epoch ---------- */
var SHELLEY = Date.UTC(2020, 6, 29, 21, 44, 51), EP0 = 208, LEN = 432000, SLOT0 = 4492800, CIRC = 2*Math.PI*62;
var ticks = $("dial-ticks");
for (var i = 0; i < 60; i++){
  var a = i/60*Math.PI*2, r1 = 50, r2 = i % 5 === 0 ? 43 : 47;
  var l = document.createElementNS("http://www.w3.org/2000/svg", "line");
  l.setAttribute("x1", 75 + Math.cos(a)*r1); l.setAttribute("y1", 75 + Math.sin(a)*r1);
  l.setAttribute("x2", 75 + Math.cos(a)*r2); l.setAttribute("y2", 75 + Math.sin(a)*r2);
  ticks.appendChild(l);
}
function pad2(n){ return (n < 10 ? "0" : "") + n; }
function absSlot(){ return SLOT0 + Math.floor((Date.now() - SHELLEY)/1000); }
function tick(){
  var secs = (Date.now() - SHELLEY)/1000, n = EP0 + Math.floor(secs/LEN), into = secs % LEN, pct = into/LEN*100, left = LEN - into;
  var d = Math.floor(left/86400), h = Math.floor(left%86400/3600), m = Math.floor(left%3600/60), s = Math.floor(left%60);
  $("ep-n").textContent = n;
  $("dial-pct").textContent = pct.toFixed(1) + "%";
  $("dial-arc").setAttribute("stroke-dasharray", (CIRC*pct/100).toFixed(1) + " " + CIRC.toFixed(1));
  $("ep-slot").textContent = Math.floor(into).toLocaleString("en-US") + " / 432,000";
  $("ep-abs").textContent = absSlot().toLocaleString("en-US");
  $("ep-left").textContent = d + "d " + pad2(h) + ":" + pad2(m) + ":" + pad2(s);
  $("ep-at").textContent = new Date(Date.now() + left*1000).toISOString().slice(0, 16).replace("T", " ") + " UTC";
  var bar = $("ep-bar"); bar.firstElementChild.style.width = pct.toFixed(2) + "%"; bar.setAttribute("aria-valuenow", pct.toFixed(1));
}
tick(); var _tickIv = setInterval(tick, 1000);

/* ---------- ledger: scheduled vs forged, slot battles, ideal expected blocks, epoch luck ---------- */
var LEDGER = [
  { epoch: 675, stakeM: "8.87M ₳", scheduled: 10, blocks: 9,  battles: 1, missed: 0,
    battleList: [{ epoch: 675, epochSlot: 309616, absSlot: 206546416, kind: "Same-Slot VRF Tiebreaker", winnerTicker: "FBA", blockHeight: 14370591 }],
    ideal: 8.93, luckPct: 100.8, delegRewards: "Settling", roa: "Settling" },
  { epoch: 674, stakeM: "8.87M ₳", scheduled: 6,  blocks: 6,  battles: 0, missed: 0, battleList: [], ideal: 8.91, luckPct: 67.3,  delegRewards: "1,472 ₳",  roa: "1.22%" },
  { epoch: 673, stakeM: "8.87M ₳", scheduled: 8,  blocks: 8,  battles: 0, missed: 0, battleList: [], ideal: 8.95, luckPct: 89.4,  delegRewards: "1,952 ₳",  roa: "1.62%" },
  { epoch: 672, stakeM: "8.86M ₳", scheduled: 15, blocks: 15, battles: 0, missed: 0, battleList: [], ideal: 8.88, luckPct: 168.9, delegRewards: "3,849 ₳",  roa: "3.22%" },
  { epoch: 671, stakeM: "8.89M ₳", scheduled: 6,  blocks: 5,  battles: 1, missed: 0,
    battleList: [{ epoch: 671, epochSlot: 110888, absSlot: 204619688, kind: "Same-Slot VRF Tiebreaker", winnerTicker: "STR8", blockHeight: 14275194 }],
    ideal: 8.91, luckPct: 56.1,  delegRewards: "1,179 ₳",  roa: "0.97%" },
  { epoch: 670, stakeM: "8.99M ₳", scheduled: 13, blocks: 13, battles: 0, missed: 0, battleList: [], ideal: 9.02, luckPct: 144.1, delegRewards: "3,322 ₳",  roa: "2.73%" }
];
/* column chart is built with textContent: live rows come from the network */
function mk(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = String(text); return e; }
function finiteOrNull(v){ return v !== null && v !== undefined && v !== "" && isFinite(+v) ? +v : null; }
function normRow(r){
  var blocks = Math.max(0, Math.round(finiteOrNull(r.blocks) || 0));
  var sched = finiteOrNull(r.scheduled), ideal = finiteOrNull(r.ideal), luck = finiteOrNull(r.luckPct);
  var battles = finiteOrNull(r.battles), missed = finiteOrNull(r.missed);
  if (sched !== null) sched = Math.max(0, Math.round(sched));
  if (battles !== null) battles = Math.max(0, Math.round(battles));
  if (missed !== null) missed = Math.max(0, Math.round(missed));
  if (ideal !== null && ideal <= 0) ideal = null;
  if (luck === null && ideal !== null) luck = blocks/ideal*100;
  return { epoch: r.epoch, stakeM: r.stakeM || "—", blocks: blocks, scheduled: sched, battles: battles, missed: missed,
           battleList: Array.isArray(r.battleList) ? r.battleList : [], ideal: ideal, luckPct: luck,
           delegRewards: r.delegRewards || "—", roa: r.roa || "—" };
}
/* pure 6-epoch totals: forged-of-scheduled, slot battles, missed slots, summed ideal, rolling luck (forged ÷ ideal) */
function ledgerTotals(rows){
  var t = { blocks: 0, sched: 0, schedBlocks: 0, battles: 0, missed: 0, hasBattles: false, ideal: 0, idealBlocks: 0 };
  rows.forEach(function(raw){
    var r = normRow(raw);
    t.blocks += r.blocks;
    if (r.scheduled !== null){ t.sched += r.scheduled; t.schedBlocks += r.blocks; }
    if (r.battles !== null){ t.battles += r.battles; t.hasBattles = true; }
    if (r.missed !== null) t.missed += r.missed;
    if (r.ideal !== null){ t.ideal += r.ideal; t.idealBlocks += r.blocks; }
  });
  t.winPct = t.sched > 0 ? t.schedBlocks/t.sched*100 : null;
  t.luckPct = t.ideal > 0 ? t.idealBlocks/t.ideal*100 : null;
  return t;
}
function renderLedgerSummary(rows){
  var t = ledgerTotals(rows), s = $("ledger-sum");
  while (s.firstChild) s.removeChild(s.firstChild);
  function part(label, val, cls){ var sp = mk("span"); sp.appendChild(mk("b", cls || null, val)); sp.appendChild(document.createTextNode(" " + label)); s.appendChild(sp); }
  function sep(){ s.appendChild(mk("span", "sep", "·")); }
  s.appendChild(mk("span", null, rows.length + "-EPOCH TOTALS"));
  sep();
  if (t.sched > 0){
    var sp = mk("span");
    sp.appendChild(mk("b", "g", t.schedBlocks + " / " + t.sched));
    sp.appendChild(document.createTextNode(" Forged"));
    s.appendChild(sp);
  } else part("Forged", String(t.blocks), "g");
  if (t.hasBattles){
    sep(); part(t.battles === 1 ? "Slot Battle" : "Slot Battles", String(t.battles), t.battles > 0 ? "a" : "g");
    sep(); part("Missed", String(t.missed), t.missed === 0 ? "g" : "a");
  }
  if (t.ideal > 0){ sep(); part("Ideal", fx(t.ideal, 2)); sep(); part("Rolling Luck", fx(t.luckPct, 1) + "%", t.luckPct >= 100 ? "g" : "a"); }
}
function renderBattleList(normRows){
  var bl = $("battle-list");
  if (!bl) return;
  while (bl.firstChild) bl.removeChild(bl.firstChild);
  var items = [];
  normRows.forEach(function(r){
    (r.battleList || []).forEach(function(b){ items.push(b); });
  });
  if (!items.length){
    var empty = mk("div", "brow");
    empty.appendChild(mk("span", "zero", "0 SLOT BATTLES IN THIS 6-EPOCH WINDOW · 100% OF SCHEDULED SLOTS FORGED ON MAINNET"));
    bl.appendChild(empty);
    return;
  }
  items.forEach(function(b){
    var row = mk("div", "brow");
    row.setAttribute("role", "listitem");
    var left = mk("span");
    left.appendChild(mk("b", null, "EPOCH " + b.epoch + " · SLOT " + n0(b.epochSlot)));
    left.appendChild(document.createTextNode(" (" + (b.kind || "Same-Slot VRF Tiebreaker") + ")"));
    var right = mk("span");
    if (b.blockHeight) right.appendChild(document.createTextNode("Block #" + n0(b.blockHeight) + " · "));
    right.appendChild(document.createTextNode("Won on-chain by "));
    right.appendChild(mk("span", "opp", "[" + (b.winnerTicker || "POOL") + "]"));
    right.appendChild(document.createTextNode(" · "));
    right.appendChild(mk("span", "zero", "Node Online (VRF Tiebreak)"));
    row.appendChild(left); row.appendChild(right);
    bl.appendChild(row);
  });
}
function renderLedger(rows){
  rows = rows.slice(0, 6);
  var norm = rows.map(normRow);
  var body = $("ledger");
  while (body.firstChild) body.removeChild(body.firstChild);
  var maxB = 0, scaleMax = 0;
  norm.forEach(function(r){
    maxB = Math.max(maxB, r.blocks);
    scaleMax = Math.max(scaleMax, r.blocks, r.scheduled || 0, r.ideal || 0);
  });
  body.style.gridTemplateColumns = "repeat(" + Math.max(1, norm.length) + ",minmax(0,1fr))";
  norm.slice().reverse().forEach(function(r){            /* oldest left → newest right */
    var blocks = r.blocks, sched = r.scheduled, ideal = r.ideal, luck = r.luckPct;
    var battles = r.battles, missed = r.missed;
    var settling = r.roa === "Settling" || r.delegRewards === "Settling";
    var col = mk("div", "c7" + (maxB > 0 && blocks === maxB ? " best" : ""));
    col.setAttribute("role", "listitem");
    col.setAttribute("aria-label", "Epoch " + r.epoch + ": " + blocks + (sched !== null ? " of " + sched + " scheduled" : "") + " blocks forged" +
      (battles !== null ? ", " + battles + " slot battles, " + (missed || 0) + " missed" : "") +
      (ideal !== null ? ", ideal " + fx(ideal, 2) : "") + (luck !== null ? ", luck " + fx(luck, 1) + "%" : "") +
      ", ROA " + r.roa + ", rewards " + r.delegRewards + ", stake " + r.stakeM);
    var plot = mk("div", "plot"), val = mk("div", "val");
    val.appendChild(mk("b", "fs", sched !== null ? blocks + " / " + sched : blocks));
    val.appendChild(mk("span", "luck " + (luck === null ? "na" : luck >= 100 ? "hi" : "lo"), luck === null ? "— LUCK" : fx(luck, 1) + "% LUCK"));
    var top = Math.max(blocks, sched || 0);
    var wrapEl = mk("div", "colwrap");
    wrapEl.style.height = (scaleMax > 0 ? Math.max(1.5, top/scaleMax*68) : 1.5).toFixed(1) + "%";
    if (sched !== null && sched > blocks){
      var isBattle = battles !== null && battles >= (sched - blocks);
      var cap = mk("div", "ghostcap" + (isBattle ? " battle" : ""));
      cap.style.flex = (sched - blocks) + " 1 0";
      cap.title = isBattle ? (battles + " same-slot VRF battle" + (battles > 1 ? "s" : "") + " (0 missed)") : ((sched - blocks) + " scheduled slot" + (sched - blocks > 1 ? "s" : "") + " not forged");
      wrapEl.appendChild(cap);
    }
    var bar = mk("div", "colbar");
    bar.style.flex = blocks > 0 ? blocks + " 1 0" : "0 0 4px";
    wrapEl.appendChild(bar);
    plot.appendChild(val); plot.appendChild(wrapEl);
    if (ideal !== null && scaleMax > 0){
      var il = mk("div", "ideal-line");
      il.style.bottom = (ideal/scaleMax*68).toFixed(2) + "%";
      il.title = "Ideal expected · " + fx(ideal, 2) + " blocks";
      plot.appendChild(il);
    }
    var dock = mk("div", "dock");
    var sd = mk("div", null, "Scheduled / Ideal"), sb = mk("div", null, "Battles / Missed"), rr = mk("div", null, "ROA · Rewards"), st = mk("div", null, "Active Stake");
    sd.appendChild(mk("b", null, (sched !== null ? sched + " sched" : "— sched") + " · " + (ideal !== null ? fx(ideal, 2) + " exp" : "— exp")));
    var btxt = battles === null ? "—" : (battles > 0 ? battles + (battles === 1 ? " battle" : " battles") + " · " + (missed || 0) + " miss" : "0 battles · " + (missed || 0) + " miss");
    sb.appendChild(mk("b", battles > 0 ? "btl" : "ok", btxt));
    rr.appendChild(mk("b", null, settling ? "Settling" : r.roa + " · " + r.delegRewards));
    st.appendChild(mk("b", null, r.stakeM));
    dock.appendChild(mk("div", "e", "EPOCH " + r.epoch)); dock.appendChild(sd); dock.appendChild(sb); dock.appendChild(rr); dock.appendChild(st);
    col.appendChild(plot); col.appendChild(dock);
    body.appendChild(col);
  });
  renderLedgerSummary(rows);
  renderBattleList(norm);
  if (norm.length && norm[0].ideal !== null) $("ideal-key").textContent = "Dashed line = ideal expected (~" + fx(norm[0].ideal, 1) + " blk)";
  if (norm.length){
    var eps = norm.map(function(r){ return +r.epoch; }).filter(function(x){ return x > 0; });
    if (eps.length) $("ledger-src").textContent = "KOIOS POOL HISTORY · EPOCHS " + Math.min.apply(null, eps) + "–" + Math.max.apply(null, eps);
  }
}
renderLedger(LEDGER);

/* ---------- subsystem rocker keys (info() reads live telemetry state T) ---------- */
var PART_META = {
  0: { hud: "DINGO + OPENWRT ROUTER<br>UPPER CUBBY ABOVE FRIDGE", lbl: "DINGO + ROUTER + SE050 ARMORY", yaw: 0.55,
       info: function(){ return "Upper cubby above the refrigerator: the mobile ARM64 Dingo " + T.dingoVersion + " producer runs on direct 12V DC from a wall-mounted 12-circuit 12V blade fuse block, next to the 4-antenna OpenWrt multi-WAN router (mwan3 + Travelmate) on the same fuse block. The USB Armory Mk II (NXP SE050 secure chip) is plugged straight into the producer for automated OpCert rotation · zero KES keys on disk."; } },
  1: { hud: "900Ah LiFePO4 BANK · 70\"<br>DRIVER-SIDE LENGTHWISE", lbl: "3× 300Ah LiFePO4 · 900Ah", yaw: 2.45,
       info: function(){ return "3× Ampere Time 12V 300Ah LiFePO4 Plus batteries (900 Ah) bolted 70\" lengthwise on the driver side on floor L-brackets, tied by a 4/0 busbar · SoC " + fx(T.socPct, 1) + "% · " + fx(T.voltageV, 2) + " V · " + fx(T.currentA, 2) + " A."; } },
  2: { hud: "STARLINK + MWAN3<br>TRAVELMATE WIRELESS FAILOVER", lbl: "STARLINK + MWAN3 FAILOVER", yaw: 0.72,
       info: function(){ return "Single flat-panel High Performance Starlink mounted on two aluminum rails under the cabover moonroof. Direct 12V DC rises straight up behind the forward 60A DC-DC backboard and crosses the roof to the PoE box above the passenger entry door, feeding the dish forward while Ethernet runs straight back along the passenger kitchen upper wall into the refrigerator cubby's OpenWrt mwan3 + Travelmate router."; } },
  3: { hud: "3-PANEL SOLAR ROOF · 700W<br>2 LENGTHWISE + 1 TRANSVERSE", lbl: "3-PANEL SOLAR · 700W", yaw: 0.60,
       info: function(){ return "700W rated rooftop solar (2 lengthwise front panels flanking the A/C + 1 full-width transverse rear panel) · live draw " + drawShort() + " · solar now " + n0(T.solarWatts) + " W · " + T.solarState + "."; } },
  6: { hud: "VICTRON MULTIPLUS<br>DRIVER SIDE · 30A SHORE AC-IN", lbl: "VICTRON MULTIPLUS + SHORE AC", yaw: 2.58,
       info: function(){ return "Victron MultiPlus 12/3000/120-50 inverter/charger and lower WFCO AC/DC breaker panel in the mid-coach driver-side cabinet opposite the refrigerator, fed by a short 30A 120V AC shore-power run from the exterior driver-side inlet right beside it plus the rear 3.6kW LP generator · " + T.multiplusState + " · " + n0(T.acOutWatts) + " W AC out @ " + fx(T.acOutVolts, 1) + " V."; } },
  7: { hud: "3.6kW PROPANE GENERATOR<br>PASSENGER REAR BOTTOM BAY", lbl: "3.6kW LP GENERATOR", yaw: -0.45,
       info: function(){ return "Onboard 3,600W propane generator in the lower rear passenger-side compartment behind the dual rear wheels, for multi-day storm backup."; } },
  9: { hud: "VICTRON + 60A DC-DC<br>BACKBOARD ABOVE BATTERIES", lbl: "VICTRON + 60A DC-DC", yaw: 2.50,
       info: function(){ return "Backboard above the 900Ah bank, aft to forward: MK3-USB service tap + manual thermal PV breaker, SmartSolar MPPT 150/35, Himinbjörg BMV-712 Smart 500A shunt, Lynx Distributor 1000 DC, red rotary battery disconnect, 300A ANL main fuse, and a Renogy 60A DC-DC alternator charger."; } },
  10: { hud: "3D X-RAY WIRING SCHEMATIC<br>CRIMSON 12V · VIOLET AC · GOLD PV", lbl: "3D X-RAY WIRING HARNESS", yaw: 0.60,
       info: function(){ return "Full 3D harness · Gold: 700W rooftop PV into SmartSolar MPPT + 60A PowerStroke alternator feed through the under-seat battery into the Renogy DC-DC · Crimson 12V DC: 900Ah LiFePO4 diagonal 4/0 bus, MultiPlus trunk, and overhead bundle rising behind the 60A DC-DC over the roof to the above-door PoE box and back along the kitchen into the fridge cubby · Violet 120V AC: short 30A shore-power run right beside the MultiPlus + rear 3.6kW LP generator · Emerald/Cyan: Starlink Ethernet + VE telemetry · bank now " + fx(T.socPct, 1) + "% @ " + fx(T.voltageV, 2) + " V."; } },
  11: { hud: "3.2L I-5 POWERSTROKE DIESEL<br>DRIVETRAIN + UNDER-SEAT BATTERY", lbl: "3.2L POWERSTROKE I-5 + DRIVETRAIN", yaw: 2.15,
       info: function(){ return "Ford Transit 350 HD 3.2L PowerStroke inline-5 turbo-diesel, mounted lengthwise under the hood, drives a 6-speed 6R80 SelectShift transmission and a two-piece driveshaft (center carrier bearing) back to the full-floating DRW rear differential. Its high-output alternator charges the under-driver-seat chassis battery, which feeds the Renogy 60A DC-DC charger that tops up the 900Ah LiFePO4 bank while driving."; } }
};
var BASE_PITCH = 0.52;
var rks = document.querySelectorAll(".rk"), lozs = document.querySelectorAll("[data-cam]");
function shortest(target, from){ return from + Math.atan2(Math.sin(target - from), Math.cos(target - from)); }
function aimAt(y, p){
  yawTween = { to: shortest(y, yaw) }; pitchTween = { to: p };
  if (reduce){ yaw = yawTween.to; pitch = p; yawTween = pitchTween = null; draw(lastT); }
}
/* dossier body uses textContent: info() can include network-sourced state strings */
function renderDossier(){
  var meta = PART_META[highlight] || PART_META[3], d = $("dossier"), b = document.createElement("b");
  b.textContent = "SELECTED SUBSYSTEM · " + meta.lbl;
  while (d.firstChild) d.removeChild(d.firstChild);
  d.appendChild(b); d.appendChild(document.createTextNode("› " + meta.info()));
}
function selectPart(p, rotateTo){
  highlight = p;
  var meta = PART_META[p] || PART_META[3];
  rks.forEach(function(b){ b.setAttribute("aria-pressed", +b.dataset.part === p ? "true" : "false"); });
  $("hud-part").innerHTML = "PART · " + meta.hud;
  renderDossier();
  if (rotateTo){
    lozs.forEach(function(z){ z.setAttribute("aria-pressed", "false"); });
    aimAt(meta.yaw, BASE_PITCH);
  } else if (reduce) draw(lastT);
}
rks.forEach(function(b){ b.addEventListener("click", function(){ selectPart(+b.dataset.part, true); }); });

/* camera angle lozenges: Front (+x), Aft (-x), Port (driver -z), Starboard (passenger +z), Roof (top-down), 3/4 Orbit
   Switching camera angles does NOT clear or override the active subsystem/wiring selection; 3/4 Orbit restores full 3D Wiring overview */
var CAMS = [
  { yaw: Math.PI/2,  pitch: 0.28, spinPause: true,  msg: "FRONT VIEW · CABOVER MOONROOF, STARLINK + TRANSIT CAB" },
  { yaw: -Math.PI/2, pitch: 0.26, spinPause: true,  msg: "AFT / REAR VIEW · J-HOOK LADDER + 3.6kW LP GENERATOR" },
  { yaw: Math.PI,    pitch: 0.18, spinPause: true,  msg: "PORT (DRIVER) · 900Ah BANK, VICTRON / DC-DC + MULTIPLUS" },
  { yaw: 0.0,        pitch: 0.18, spinPause: true,  msg: "STARBOARD (ENTRY) · DOOR, FRIDGE + DINGO / ARMORY CUBBY" },
  { yaw: 0.0,        pitch: 1.36, spinPause: true,  msg: "ROOF VIEW · 700W 3-PANEL SOLAR ARRAY + MOONROOF" },
  { yaw: 0.60,       pitch: 0.52, spinPause: false, msg: "3/4 ORBIT · FULL 3D RIG + WIRING OVERVIEW" }
];
lozs.forEach(function(z){
  z.addEventListener("click", function(){
    var idx = +z.dataset.cam, c = CAMS[idx];
    if (idx === 5) selectPart(10, false);
    lozs.forEach(function(o){ o.setAttribute("aria-pressed", o === z ? "true" : "false"); });
    paused = !!c.spinPause;
    $("rot-p").setAttribute("aria-pressed", paused ? "true" : "false");
    $("rot-p").textContent = paused ? "SPIN" : "PAUSE";
    aimAt(c.yaw, c.pitch);
    $("hud-part").innerHTML = "VIEW · " + c.msg.replace(" · ", "<br>");
  });
});

/* ---------- Starlink & topology failover demo (HA topology SVG + 3D rig HUD) ---------- */
var drillTimers = [], drillRunning = false, packetRafs = [];
var drillBtns = document.querySelectorAll("[data-drill]");
var hudD = $("hud-drill"), haLog = $("ha-log");
function svgAttr(id, k, v){ $(id).setAttribute(k, v); }
function hud(msg, cls){ hudD.textContent = msg; hudD.className = "hud drill on" + (cls ? " " + cls : ""); }
function log(msg, cls){ haLog.textContent = msg; haLog.className = "halog" + (cls ? " " + cls : ""); }
function movePacket(id, x0, y0, x1, y1, ms){
  var c = $(id); c.setAttribute("opacity", "1");
  if (reduce){ c.setAttribute("cx", x1); c.setAttribute("cy", y1); return; }
  var start = performance.now();
  (function step(now){
    var k = Math.min(1, (now - start)/ms), e = k*k*(3 - 2*k);
    c.setAttribute("cx", x0 + (x1 - x0)*e); c.setAttribute("cy", y0 + (y1 - y0)*e);
    if (k < 1 && drillRunning) packetRafs.push(requestAnimationFrame(step));
  })(start);
}
/* packet home positions in the 500×390 topology SVG */
var PKT_HOME = { "ha-pa": [122, 170], "ha-pb": [378, 170], "ha-ps": [330, 206], "ha-pc": [410, 104], "ha-pd": [330, 104], "ha-pm": [152, 104] };
var MESH = ["ha-r1m", "ha-r1f", "ha-r2m", "ha-r2f"];
function resetSchematic(){
  svgAttr("ha-mob", "stroke", "#2fe08f"); svgAttr("ha-fail", "stroke", "#2fe08f"); svgAttr("ha-bursa", "stroke", "#7af0ff");
  svgAttr("ha-rel1", "stroke", "#2fe08f"); svgAttr("ha-rel2", "stroke", "#2fe08f");
  svgAttr("ha-r1n", "stroke", "#2fe08f"); svgAttr("ha-r2n", "stroke", "#2fe08f");
  svgAttr("ha-mn", "stroke", "rgba(47,224,143,0.45)"); svgAttr("ha-mn", "stroke-width", "1.3");
  svgAttr("ha-mm", "stroke", "rgba(47,224,143,0.38)"); svgAttr("ha-fm", "stroke", "rgba(47,224,143,0.38)");
  svgAttr("ha-mesh-box", "stroke", "rgba(47,224,143,0.55)"); svgAttr("ha-mesh-box", "stroke-width", "1");
  svgAttr("ha-la", "stroke", "#00d8ff"); svgAttr("ha-lb", "stroke", "#00d8ff");
  MESH.forEach(function(id){ svgAttr(id, "stroke", "#2fe08f"); });
  $("ha-rel1-st").textContent = "Geo-Distributed · Public DNS"; svgAttr("ha-rel1-st", "fill", "#2fe08f");
  $("ha-rel2-st").textContent = "Geo-Distributed · Public DNS"; svgAttr("ha-rel2-st", "fill", "#2fe08f");
  $("ha-mesh").textContent = "MULTI-CLIENT RELAY MESH · ~" + n0(T.blockDelayMs) + "ms BLOCK DELAY"; svgAttr("ha-mesh", "fill", "#b8f5d6");
  $("ha-mob-st").textContent = "Active Co-Producer · Starlink + mwan3"; svgAttr("ha-mob-st", "fill", "#2fe08f");
  $("ha-fail-st").textContent = "Active Co-Producer · No Local KES"; svgAttr("ha-fail-st", "fill", "#2fe08f");
  $("ha-guard").textContent = "SYNCHRONOUS SLOT GUARD · 1 SIGNATURE / SLOT"; svgAttr("ha-guard", "fill", "#ffb23a");
  $("ha-kes").textContent = kesText(); $("ha-res").textContent = guardText();
  Object.keys(PKT_HOME).forEach(function(id){
    svgAttr(id, "opacity", "0"); svgAttr(id, "cx", PKT_HOME[id][0]); svgAttr(id, "cy", PKT_HOME[id][1]);
  });
}
function at(ms, fn){ drillTimers.push(setTimeout(fn, ms)); }
function runDrill(mode){
  if (typeof mode !== "string") mode = (this && this.getAttribute && this.getAttribute("data-drill")) || "mob-down";
  if (!mode || mode === "") mode = "mob-down";
  if (drillRunning) return;
  drillTimers.forEach(clearTimeout); drillTimers = []; packetRafs.forEach(cancelAnimationFrame); packetRafs = [];
  drillRunning = true; resetSchematic();
  drillBtns.forEach(function(b){ b.disabled = true; });
  var slot = absSlot();
  var slotS = slot.toLocaleString("en-US"), oc = "OPCERT #" + T.opCertIssue;

  if (mode === "both"){
    // Scenario 1: Both active-active green producers present candidate blocks; Bursa signs first arrival & refuses duplicate
    $("ha-mob-st").textContent = "BLOCK PRESENTED · mTLS SIGN REQ";
    $("ha-fail-st").textContent = "BLOCK PRESENTED · mTLS SIGN REQ";
    movePacket("ha-pa", 122, 170, 170, 206, 850);
    movePacket("ha-pb", 378, 170, 330, 206, 1150);
    hud("BOTH ACTIVE PRODUCERS PRESENT BLOCK FOR SLOT " + slotS);
    log("T+0.0s · Both green active-active producers assemble slot " + slotS + " and present mTLS sign requests to HA Bursa.");
    at(1050, function(){
      svgAttr("ha-bursa", "stroke", "#2fe08f");
      $("ha-guard").textContent = "SLOT " + slotS + " · SIGNED MOBILE PRODUCER · " + oc; svgAttr("ha-guard", "fill", "#2fe08f");
      movePacket("ha-ps", 170, 206, 122, 170, 500);
      hud("BURSA SIGNS FIRST AVAILABLE BLOCK · " + oc, "ok");
      log("T+1.0s · HA Bursa issues 1 KES signature for slot " + slotS + " to the Mobile Dingo Producer (" + oc + ").", "ok");
    });
    at(1750, function(){
      svgAttr("ha-ps", "opacity", "0");
      $("ha-fail-st").textContent = "DUPLICATE SLOT · REFUSED BY GUARD"; svgAttr("ha-fail-st", "fill", "#ffb23a");
      $("ha-guard").textContent = "SLOT " + slotS + " LOCKED · 2ND SIGN REFUSED (0 EQUIVOCATIONS)";
      $("ha-mob-st").textContent = "SIGNED · BROADCASTING VIA RELAYS";
      svgAttr("ha-r1m", "stroke", "#7dffbf"); svgAttr("ha-r2m", "stroke", "#7dffbf");
      $("ha-rel1-st").textContent = "RELAYING BLOCK TO MAINNET"; $("ha-rel2-st").textContent = "RELAYING BLOCK TO MAINNET";
      movePacket("ha-pd", 90, 104, 90, 62, 500);
      hud("DUPLICATE REFUSED · 1 BLOCK BROADCAST TO MAINNET", "ok");
      log("T+1.8s · Bursa's 1-sig/slot guard cleanly refuses the Fixed Producer's duplicate request. Mobile broadcasts its signed block to Mainnet.", "ok");
    });
    at(2350, function(){
      movePacket("ha-pd", 190, 34, 225, 34, 480);
    });
    at(2900, function(){ svgAttr("ha-pd", "opacity", "0"); });
    at(3400, function(){
      $("ha-fail-st").textContent = "Active Co-Producer · No Local KES"; svgAttr("ha-fail-st", "fill", "#2fe08f");
      hud("SLOT " + slotS + " FORGED · 0 EQUIVOCATIONS", "ok");
      log("T+3.4s · Slot " + slotS + " forged on Mainnet · 1 KES signature issued, 1 duplicate refused, 0 equivocations.", "ok");
    });
  } else if (mode === "mob-down"){
    // Scenario 2: Mobile rig completely unreachable (canyon/tunnel); Fixed green producer presents block & Bursa signs it immediately
    linkLoss = 1; redraw();
    svgAttr("ha-mob", "stroke", "#ff4b3a"); svgAttr("ha-la", "stroke", "#552222");
    svgAttr("ha-r1m", "stroke", "#ff4b3a"); svgAttr("ha-r2m", "stroke", "#ff4b3a");
    $("ha-mob-st").textContent = "UNREACHABLE · CANYON / WAN BLACKOUT"; svgAttr("ha-mob-st", "fill", "#ff4b3a");
    hud("MOBILE PRODUCER UNREACHABLE · FIXED TWIN ACTIVE");
    log("T+0.0s · Mobile producer is unreachable in a canyon blackout during leader slot " + slotS + ". Fixed producer is already active.", "err");
    at(950, function(){
      $("ha-fail-st").textContent = "BLOCK PRESENTED · mTLS SIGN REQ";
      movePacket("ha-pb", 378, 170, 330, 206, 800);
      hud("FIXED PRODUCER PRESENTS BLOCK TO HA BURSA");
      log("T+1.0s · Fixed Dingo Producer presents its candidate block for slot " + slotS + " directly to HA Bursa over mTLS.");
    });
    at(1850, function(){
      svgAttr("ha-bursa", "stroke", "#2fe08f");
      $("ha-guard").textContent = "SLOT " + slotS + " · SIGNED AVAILABLE FIXED PRODUCER · " + oc; svgAttr("ha-guard", "fill", "#2fe08f");
      movePacket("ha-ps", 330, 206, 378, 170, 500);
      hud("BURSA SIGNS AVAILABLE PRODUCER · ZERO DELAY", "ok");
      log("T+1.9s · HA Bursa picks the available Fixed Producer and issues 1 KES signature immediately (" + oc + ") — zero failover wait.", "ok");
    });
    at(2450, function(){
      svgAttr("ha-ps", "opacity", "0");
      $("ha-fail-st").textContent = "SIGNED · BROADCASTING VIA RELAYS";
      svgAttr("ha-r1f", "stroke", "#7dffbf"); svgAttr("ha-r2f", "stroke", "#7dffbf");
      $("ha-rel1-st").textContent = "RELAYING BLOCK TO MAINNET"; $("ha-rel2-st").textContent = "RELAYING BLOCK TO MAINNET";
      movePacket("ha-pc", 410, 104, 410, 62, 500);
      hud("BLOCK BROADCAST TO MAINNET · 0 MISSED SLOTS", "ok");
      log("T+2.5s · Fixed Dingo Producer broadcasts slot " + slotS + " to Mainnet while mobile rig is still offline.", "ok");
    });
    at(3000, function(){
      movePacket("ha-pc", 310, 34, 275, 34, 480);
    });
    at(3520, function(){ svgAttr("ha-pc", "opacity", "0"); });
    at(3700, function(){
      linkLoss = 0; redraw();
      svgAttr("ha-mob", "stroke", "#2fe08f"); svgAttr("ha-la", "stroke", "#00d8ff");
      svgAttr("ha-r1m", "stroke", "#2fe08f"); svgAttr("ha-r2m", "stroke", "#2fe08f");
      $("ha-mob-st").textContent = "ONLINE · RESUMED CO-PRODUCING"; svgAttr("ha-mob-st", "fill", "#2fe08f");
      hud("MOBILE BACK ONLINE · 0 MISSED SLOTS · 0 EQUIVOCATIONS", "ok");
      log("T+3.7s · Mobile rig exits canyon and rejoins mesh. Zero missed blocks, zero operator intervention.", "ok");
    });
  } else if (mode === "fix-down"){
    // Scenario 3: Fixed producer unreachable; Mobile solar producer presents block & Bursa signs it
    svgAttr("ha-fail", "stroke", "#ff4b3a"); svgAttr("ha-lb", "stroke", "#552222");
    svgAttr("ha-r1f", "stroke", "#ff4b3a"); svgAttr("ha-r2f", "stroke", "#ff4b3a");
    $("ha-fail-st").textContent = "UNREACHABLE · FIXED LINK / HOST DOWN"; svgAttr("ha-fail-st", "fill", "#ff4b3a");
    hud("FIXED PRODUCER UNREACHABLE · MOBILE RIG ACTIVE");
    log("T+0.0s · Fixed producer is unreachable during slot " + slotS + ". Mobile solar Dingo producer is actively forging over Starlink.", "err");
    at(950, function(){
      $("ha-mob-st").textContent = "BLOCK PRESENTED · mTLS SIGN REQ";
      movePacket("ha-pa", 122, 170, 170, 206, 800);
      hud("MOBILE SOLAR PRODUCER PRESENTS BLOCK TO HA BURSA");
      log("T+1.0s · Mobile Dingo Producer presents its candidate block for slot " + slotS + " to HA Bursa over Starlink mTLS.");
    });
    at(1850, function(){
      svgAttr("ha-bursa", "stroke", "#2fe08f");
      $("ha-guard").textContent = "SLOT " + slotS + " · SIGNED AVAILABLE MOBILE PRODUCER · " + oc; svgAttr("ha-guard", "fill", "#2fe08f");
      movePacket("ha-ps", 170, 206, 122, 170, 500);
      hud("BURSA SIGNS MOBILE SOLAR PRODUCER · " + oc, "ok");
      log("T+1.9s · HA Bursa signs the available Mobile Producer's block (" + oc + ").", "ok");
    });
    at(2450, function(){
      svgAttr("ha-ps", "opacity", "0");
      $("ha-mob-st").textContent = "SIGNED · BROADCASTING VIA RELAYS";
      svgAttr("ha-r1m", "stroke", "#7dffbf"); svgAttr("ha-r2m", "stroke", "#7dffbf");
      $("ha-rel1-st").textContent = "RELAYING BLOCK TO MAINNET"; $("ha-rel2-st").textContent = "RELAYING BLOCK TO MAINNET";
      movePacket("ha-pd", 90, 104, 90, 62, 500);
      hud("SOLAR BLOCK BROADCAST TO MAINNET", "ok");
      log("T+2.5s · Mobile Dingo Producer broadcasts slot " + slotS + " to Mainnet on 100% off-grid 12V DC solar power.", "ok");
    });
    at(3000, function(){
      movePacket("ha-pd", 190, 34, 225, 34, 480);
    });
    at(3520, function(){ svgAttr("ha-pd", "opacity", "0"); });
    at(3700, function(){
      svgAttr("ha-fail", "stroke", "#2fe08f"); svgAttr("ha-lb", "stroke", "#00d8ff");
      svgAttr("ha-r1f", "stroke", "#2fe08f"); svgAttr("ha-r2f", "stroke", "#2fe08f");
      $("ha-fail-st").textContent = "ONLINE · RESUMED CO-PRODUCING"; svgAttr("ha-fail-st", "fill", "#2fe08f");
      hud("BOTH PRODUCERS GREEN · 0 MISSED SLOTS", "ok");
      log("T+3.7s · Fixed producer back online. Both green producers co-producing again.", "ok");
    });
  } else if (mode === "relays-down"){
    // Scenario 4: Both public DNS relays (otg-relay-1 & otg-relay-2) down; signed block propagates directly out via the Multi-Client P2P Relay Mesh!
    svgAttr("ha-rel1", "stroke", "#ff4b3a"); svgAttr("ha-rel2", "stroke", "#ff4b3a");
    svgAttr("ha-r1n", "stroke", "#552222"); svgAttr("ha-r2n", "stroke", "#552222");
    MESH.forEach(function(id){ svgAttr(id, "stroke", "#ff4b3a"); });
    svgAttr("ha-mm", "stroke", "#2fe08f"); svgAttr("ha-fm", "stroke", "#2fe08f");
    svgAttr("ha-mn", "stroke", "#2fe08f"); svgAttr("ha-mn", "stroke-width", "2");
    svgAttr("ha-mesh-box", "stroke", "#2fe08f"); svgAttr("ha-mesh-box", "stroke-width", "1.6");
    $("ha-rel1-st").textContent = "OFFLINE · PUBLIC RELAY 1 DOWN"; svgAttr("ha-rel1-st", "fill", "#ff4b3a");
    $("ha-rel2-st").textContent = "OFFLINE · PUBLIC RELAY 2 DOWN"; svgAttr("ha-rel2-st", "fill", "#ff4b3a");
    $("ha-mesh").textContent = "PUBLIC RELAYS DOWN · P2P RELAY MESH ACTIVE"; svgAttr("ha-mesh", "fill", "#7dffbf");
    hud("BOTH PUBLIC RELAYS DOWN · P2P RELAY MESH ARMED");
    log("T+0.0s · Both public DNS relays (otg-relay-1 and otg-relay-2) are offline during slot " + slotS + ". Multi-client P2P relay mesh stays connected.", "err");
    at(900, function(){
      $("ha-mob-st").textContent = "BLOCK PRESENTED · mTLS SIGN REQ";
      $("ha-fail-st").textContent = "BLOCK PRESENTED · mTLS SIGN REQ";
      movePacket("ha-pa", 122, 170, 170, 206, 800);
      movePacket("ha-pb", 378, 170, 330, 206, 1050);
      hud("PRODUCERS PRESENT SLOT " + slotS + " TO HA BURSA");
      log("T+0.9s · Both green producers present candidate blocks for slot " + slotS + " to HA Bursa over mTLS.");
    });
    at(1800, function(){
      svgAttr("ha-bursa", "stroke", "#2fe08f");
      $("ha-guard").textContent = "SLOT " + slotS + " · SIGNED MOBILE PRODUCER · " + oc; svgAttr("ha-guard", "fill", "#2fe08f");
      $("ha-fail-st").textContent = "DUPLICATE SLOT · REFUSED BY GUARD"; svgAttr("ha-fail-st", "fill", "#ffb23a");
      movePacket("ha-ps", 170, 206, 122, 170, 480);
      hud("BURSA SIGNS 1 BLOCK · DUPLICATE REFUSED", "ok");
      log("T+1.8s · HA Bursa signs the Mobile Producer's block (" + oc + ") and refuses the duplicate.", "ok");
    });
    at(2350, function(){
      svgAttr("ha-ps", "opacity", "0");
      $("ha-mob-st").textContent = "SIGNED · ROUTING VIA P2P RELAY MESH";
      $("ha-mesh").textContent = "BROADCASTING BLOCK THROUGH RELAY MESH → MAINNET";
      svgAttr("ha-mm", "stroke", "#7dffbf");
      movePacket("ha-pm", 152, 104, 216, 92, 480);
      hud("ROUTING BLOCK THROUGH MULTI-CLIENT RELAY MESH", "ok");
      log("T+2.4s · Bypassing both downed public relays, the forged block routes directly into the multi-client P2P relay mesh.", "ok");
    });
    at(2900, function(){
      movePacket("ha-pm", 250, 75, 250, 59, 480);
    });
    at(3450, function(){ svgAttr("ha-pm", "opacity", "0"); });
    at(3800, function(){
      hud("SLOT " + slotS + " DELIVERED VIA RELAY MESH · 0 MISSED SLOTS", "ok");
      log("T+3.8s · Slot " + slotS + " reaches Cardano Mainnet through the P2P relay mesh while both public relays are down.", "ok");
    });
  } else {
    // Scenario 5 ("wan-shift"): Mobile Starlink drops -> mwan3 shifts to Travelmate Wi-Fi -> both present -> Bursa signs first & refuses late duplicate
    linkLoss = 1; redraw();
    svgAttr("ha-mob", "stroke", "#ffb23a"); svgAttr("ha-la", "stroke", "#ffb23a");
    svgAttr("ha-r1m", "stroke", "#ff4b3a"); svgAttr("ha-r2m", "stroke", "#ff4b3a");
    $("ha-mob-st").textContent = "STARLINK LOST · SHIFTING TO MWAN3 WIFI"; svgAttr("ha-mob-st", "fill", "#ffb23a");
    hud("STARLINK DROPPED · MWAN3 SHIFTING TO TRAVELMATE");
    log("T+0.0s · Primary Starlink drops on the mobile rig during slot " + slotS + "; OpenWrt mwan3 shifts to Travelmate wireless WAN.", "err");
    at(1000, function(){
      linkLoss = 2; redraw();
      svgAttr("ha-r1m", "stroke", "#ffb23a"); svgAttr("ha-r2m", "stroke", "#ffb23a");
      $("ha-fail-st").textContent = "BLOCK PRESENTED · mTLS SIGN REQ";
      $("ha-mob-st").textContent = "MWAN3 + TRAVELMATE WIFI · SIGN REQ";
      movePacket("ha-pb", 378, 170, 330, 206, 900);
      movePacket("ha-pa", 122, 170, 170, 206, 1500);
      hud("BOTH ACTIVE PRODUCERS TO HA BURSA SLOT GUARD");
      log("T+1.0s · Fixed producer and wireless-failover mobile producer both present slot " + slotS + " to HA Bursa.");
    });
    at(2000, function(){
      svgAttr("ha-bursa", "stroke", "#2fe08f");
      $("ha-guard").textContent = "SLOT " + slotS + " · SIGNED FOR FIXED PRODUCER · " + oc; svgAttr("ha-guard", "fill", "#2fe08f");
      movePacket("ha-ps", 330, 206, 378, 170, 500);
      hud("SLOT GUARD · 1 KES SIGNATURE ISSUED · " + oc, "ok");
      log("T+2.0s · Bursa signs the faster Fixed Producer request (" + oc + ").", "ok");
    });
    at(2600, function(){
      svgAttr("ha-ps", "opacity", "0");
      $("ha-mob-st").textContent = "LATE DUPLICATE · REFUSED BY GUARD";
      $("ha-guard").textContent = "SLOT " + slotS + " ALREADY SIGNED · DUPLICATE REFUSED";
      $("ha-fail-st").textContent = "SIGNED · BROADCASTING VIA RELAYS";
      svgAttr("ha-r1f", "stroke", "#7dffbf"); svgAttr("ha-r2f", "stroke", "#7dffbf");
      $("ha-rel1-st").textContent = "RELAYING BLOCK TO MAINNET"; $("ha-rel2-st").textContent = "RELAYING BLOCK TO MAINNET";
      movePacket("ha-pc", 410, 104, 410, 62, 500);
      hud("DUPLICATE REFUSED · BLOCK BROADCAST TO MAINNET", "ok");
      log("T+2.6s · Mobile's delayed wireless duplicate is refused by the slot guard. Fixed producer broadcasts slot " + slotS + " to Mainnet.", "ok");
    });
    at(3100, function(){
      movePacket("ha-pc", 310, 34, 275, 34, 480);
    });
    at(3620, function(){ svgAttr("ha-pc", "opacity", "0"); });
    at(3700, function(){
      linkLoss = 0; redraw();
      svgAttr("ha-mob", "stroke", "#2fe08f"); svgAttr("ha-la", "stroke", "#00d8ff");
      svgAttr("ha-r1m", "stroke", "#2fe08f"); svgAttr("ha-r2m", "stroke", "#2fe08f");
      $("ha-mob-st").textContent = "STARLINK REACQUIRED · CO-PRODUCING"; svgAttr("ha-mob-st", "fill", "#2fe08f");
      hud("0 EQUIVOCATIONS · BOTH PRODUCERS GREEN", "ok");
      log("T+3.7s · Mobile Starlink reacquired. 1 signature issued, 0 equivocations.", "ok");
    });
  }

  at(5100, function(){
    drillRunning = false;
    drillBtns.forEach(function(b){ b.disabled = false; });
    resetSchematic();
    hudD.className = "hud drill";
  });
}
drillBtns.forEach(function(b){ b.addEventListener("click", runDrill); });

/* ---------- delegation modal (real CIP-30 + @lucid-evolution/lucid transaction builder) ---------- */
var POOL = "pool1eqj3dzpkcklc2r0v8pt8adrhrshq8m4zsev072ga7a52uj5wv5c";
var WALLETS = [["eternl","Eternl"],["lace","Lace"],["vespr","VESPR"],["begin","Begin"],["typhon","Typhon"],["yoroi","Yoroi"],["nami","Nami"]];
var BLOCKED_WALLETS = { brave: 1 };
var dlg = $("dlg"), wl = $("wallets"), wst = $("wst"), lastFocus = null, lucidModPromise = null, delegating = false;
function status(msg, cls){ wst.textContent = msg; wst.className = "status" + (cls ? " " + cls : ""); }
function loadLucidBundle(){
  if (!lucidModPromise){
    lucidModPromise = import("$lib/delegate.js").then(function(m){
      var DelegateCls = m.default;
      return {
        createDelegator: async function(api){
          var inst = new DelegateCls(api);
          return {
            checkDelegation: async function(){
              var poolId = await inst.checkDelegation();
              return { poolId: poolId || null };
            },
            delegate: async function(poolId){
              var txHash = await inst.delegate(poolId);
              return {
                txHash: txHash,
                awaitTx: function(){ return inst.awaitTx(); }
              };
            }
          };
        }
      };
    });
  }
  return lucidModPromise;
}
function scan(){
  wl.innerHTML = "";
  var c = window.cardano || {}, seen = {}, list = [], found = 0;
  // First add any installed CIP-30 wallet extensions dynamically (matches svelte-forge delegate-btn.svelte)
  Object.keys(c).forEach(function(k){
    if (BLOCKED_WALLETS[k.toLowerCase()]) return;
    var w = c[k];
    if (w && typeof w === "object" && typeof w.enable === "function"){
      seen[k.toLowerCase()] = 1;
      list.push({ id: k, name: w.name || k, icon: typeof w.icon === "string" ? w.icon : "", ok: true });
      found++;
    }
  });
  // Then list common Cardano wallets that aren't installed yet as disabled reference entries
  WALLETS.forEach(function(w){
    if (!seen[w[0].toLowerCase()]) list.push({ id: w[0], name: w[1], icon: "", ok: false });
  });
  list.forEach(function(w){
    var b = document.createElement("button");
    b.type = "button"; b.className = "wbtn" + (w.ok ? " found" : ""); b.disabled = !w.ok;
    var dot = document.createElement("span"); dot.className = "dot"; b.appendChild(dot);
    if (w.ok && w.icon){
      var img = document.createElement("img"); img.alt = ""; img.src = w.icon; b.appendChild(img);
    }
    var sp = document.createElement("span");
    sp.textContent = w.name;
    sp.appendChild(document.createElement("br"));
    var sm = document.createElement("small"); sm.style.color = "#8c8274"; sm.textContent = w.ok ? "Detected · Click to Delegate" : "Not Installed";
    sp.appendChild(sm);
    b.appendChild(sp);
    if (w.ok) b.addEventListener("click", function(){ connect(w); });
    wl.appendChild(b);
  });
  if (found) status(found + " CIP-30 wallet" + (found > 1 ? "s" : "") + " detected. Select a wallet to delegate on-chain to Star Forge [OTG].");
  else status("No CIP-30 wallet extension detected in this browser. Install Eternl, Lace, VESPR, Begin, Typhon or Yoroi, or copy the Pool ID above.", "err");
}
async function connect(w){
  if (delegating) return;
  var connector = window.cardano && window.cardano[w.id];
  if (!connector){ status("Wallet extension not found.", "err"); return; }
  delegating = true;
  try {
    status("Connecting… approve access in your " + w.name + " popup.");
    var api = await connector.enable();
    if (api && typeof api.getNetworkId === "function"){
      var net = await api.getNetworkId();
      if (net !== 1){
        status("Connected on testnet (network " + net + ") · switch " + w.name + " to Cardano Mainnet to delegate to [OTG].", "err");
        return;
      }
    }
    status("Loading Cardano transaction builder & checking current delegation…");
    var mod = await loadLucidBundle();
    var del = await mod.createDelegator(api);
    var cur = await del.checkDelegation();
    if (cur && cur.poolId === POOL){
      status("Already delegated to Star Forge [OTG] on Mainnet!", "ok");
      return;
    }
    status("Building delegation certificate… approve & sign in " + w.name + ".");
    var res = await del.delegate(POOL);
    status("Delegation submitted on Mainnet! Tx: " + String(res.txHash).slice(0, 16) + "… awaiting confirmation.", "ok");
    res.awaitTx().then(function(ok){
      if (ok) status("Delegation to Star Forge [OTG] confirmed on Cardano Mainnet!", "ok");
    }).catch(function(){});
  } catch (e){
    var msg = String((e && (e.info || e.message)) || e || "");
    if ((e && e.code === 2) || /declin|cancel|reject|refus/i.test(msg)){
      status("Signature cancelled in " + w.name + " — no transaction was submitted.", "err");
    } else if (/insufficient|utxo|balance/i.test(msg)){
      status("Insufficient balance: need ~2.5 ADA in " + w.name + " for refundable stake deposit + network fee.", "err");
    } else {
      status("Delegation error: " + (msg || "wallet request failed") + ".", "err");
    }
  } finally {
    delegating = false;
  }
}
function openDlg(){ lastFocus = document.activeElement; dlg.classList.add("open"); scan(); setTimeout(scan, 700); $("copy").focus(); }
function closeDlg(){ dlg.classList.remove("open"); if (lastFocus) lastFocus.focus(); }
document.querySelectorAll("[data-open-delegate]").forEach(function(b){ b.addEventListener("click", openDlg); });
dlg.querySelector("[data-close]").addEventListener("click", closeDlg);
dlg.addEventListener("click", function(e){ if (e.target === dlg) closeDlg(); });
var copyBtn = $("copy");
function copied(ok){
  copyBtn.textContent = ok ? "✓ Copied" : "Select & Copy";
  copyBtn.classList.toggle("done", ok);
  setTimeout(function(){ copyBtn.textContent = "Copy Pool ID"; copyBtn.classList.remove("done"); }, 1800);
}
function fallbackCopy(){
  var ta = document.createElement("textarea");
  ta.value = POOL; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta); copied(ok);
}
copyBtn.addEventListener("click", function(){
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(POOL).then(function(){ copied(true); }, fallbackCopy);
  else fallbackCopy();
});

/* ---------- archive ---------- */
var ARCH = [
  ["Mobile Forge","/assets/images/fleet-sunset.jpg","Mobile stake pool rig at sunset"],
  ["Mobile Forge","/assets/images/mobile-lifepo4-bank.jpg","900Ah LiFePO4 battery bank with Victron MPPT"],
  ["Mobile Forge","/assets/images/mobile-victron-multiplus.jpg","Victron MultiPlus inverter install"],
  ["Mobile Forge","/assets/images/mobile-starlink.jpg","Mobile Starlink deployment"],
  ["Mobile Forge","/assets/images/victron-install.jpg","Victron wiring in progress"],
  ["Node Hardware","/assets/images/current-bare-metal.jpg","Upper fridge cubby: 12V fuse block, OpenWrt router & direct-12V Dingo host"],
  ["Node Hardware","/assets/images/cabinet-cluster-closeup.webp","Pi stack & desktop cluster hardware closeup"],
  ["Node Hardware","/assets/images/cabinet-eagle-wide.webp","Stationary wooden node cabinet with carved eagle"],
  ["Original Pi-Pool","/assets/images/cabinet-voltmeters.webp","Node cabinet with 13.8V LED voltmeters & Cardano medallion"],
  ["Original Pi-Pool","/assets/images/pipool-night-glow.jpg","Pi-Pool at night — Cardano medallion & voltage displays"],
  ["Original Pi-Pool","/assets/images/pipool-full-view.jpg","Full Pi-Pool cabinet with Victron gear"],
  ["Original Pi-Pool","/assets/images/original-pipool-cabinet.jpg","Original cabinet with 18650 packs"],
  ["Original Pi-Pool","/assets/images/pi-cluster-watt-meter.jpg","Pi cluster watt-meter reading"],
  ["Power Systems","/assets/images/solar-panel-ground-mount.jpg","Ground-mount solar array"],
  ["Power Systems","/assets/images/original-18650-victron.jpg","18650 pack with Victron MPPT"],
  ["Power Systems","/assets/images/18650-powerwall.webp","DIY 18650 powerwall"],
  ["Power Systems","/assets/images/soldering-powerwall-18650.webp","Soldering 18650 cells"],
  ["Power Systems","/assets/images/completed-packs.webp","Completed battery packs"],
  ["The Farm","/assets/images/strawberry-cardano.webp","Off-grid strawberry farm"],
  ["The Farm","/assets/images/ducks-on-grass.webp","Farm ducks on grass"],
  ["The Farm","/assets/images/baby-ducks.webp","Ducklings"]
];
var CATS = ["All","Mobile Forge","Node Hardware","Original Pi-Pool","Power Systems","The Farm"];
/* magazine mosaic: featured rig shots span 2×2, a few wide / tall accents, dense packing */
var FEATURE = {
  "/assets/images/fleet-sunset.jpg": "big", "/assets/images/mobile-lifepo4-bank.jpg": "big",
  "/assets/images/pipool-night-glow.jpg": "wide", "/assets/images/solar-panel-ground-mount.jpg": "wide",
  "/assets/images/mobile-starlink.jpg": "tall", "/assets/images/strawberry-cardano.webp": "tall"
};
var tabs = $("tabs"), archive = $("archive"), shown = [];
function render(cat){
  shown = ARCH.filter(function(x){ return cat === "All" || x[0] === cat; });
  while (archive.firstChild) archive.removeChild(archive.firstChild);
  shown.forEach(function(x, idx){
    var b = document.createElement("button");
    b.type = "button"; b.className = "tile" + (FEATURE[x[1]] ? " " + FEATURE[x[1]] : "");
    b.setAttribute("aria-label", "Open " + x[2]);
    var im = document.createElement("img"); im.loading = "lazy"; im.src = x[1]; im.alt = x[2];
    var ov = document.createElement("span"); ov.className = "ov";
    var c = document.createElement("b"); c.textContent = x[0];
    ov.appendChild(c); ov.appendChild(document.createTextNode(x[2]));
    b.appendChild(im); b.appendChild(ov);
    b.addEventListener("click", function(){ openLb(idx); });
    archive.appendChild(b);
  });
  $("arch-count").textContent = shown.length + " PHOTOS · " + cat.toUpperCase();
  tabs.querySelectorAll("button").forEach(function(t){ t.setAttribute("aria-selected", t.dataset.cat === cat ? "true" : "false"); });
}
CATS.forEach(function(c){
  var t = document.createElement("button");
  t.type = "button"; t.setAttribute("role", "tab"); t.dataset.cat = c;
  t.textContent = c + " (" + (c === "All" ? ARCH.length : ARCH.filter(function(x){ return x[0] === c; }).length) + ")";
  t.addEventListener("click", function(){ render(c); });
  tabs.appendChild(t);
});
render("All");

/* ---------- lightbox ---------- */
var lbx = $("lb"), lbImg = $("lb-img"), lbCap = $("lb-cap"), lbIdx = 0, lbFocus = null;
function showLb(){ var x = shown[lbIdx]; lbImg.src = x[1]; lbImg.alt = x[2]; lbCap.textContent = x[0] + " · " + (lbIdx + 1) + "/" + shown.length + " · " + x[2]; }
function openLb(i){ lbFocus = document.activeElement; lbIdx = i; showLb(); lbx.classList.add("open"); $("lb-close").focus(); }
function closeLb(){ lbx.classList.remove("open"); if (lbFocus) lbFocus.focus(); }
function stepLb(d){ lbIdx = (lbIdx + d + shown.length) % shown.length; showLb(); }
$("lb-close").addEventListener("click", closeLb);
$("lb-prev").addEventListener("click", function(){ stepLb(-1); });
$("lb-next").addEventListener("click", function(){ stepLb(1); });
lbx.addEventListener("click", function(e){ if (e.target === lbx) closeLb(); });
function _docKeyFn(e){
  if (e.key === "Escape"){ if (lbx.classList.contains("open")) closeLb(); else if (dlg.classList.contains("open")) closeDlg(); }
  if (lbx.classList.contains("open")){ if (e.key === "ArrowLeft") stepLb(-1); if (e.key === "ArrowRight") stepLb(1); }
}
document.addEventListener("keydown", _docKeyFn);

/* ---------- hologram renderer ---------- */
/* model: 1:1 proportioned, photo-sculpted 2017 Thor Motor Coach Gemini (23'6" / 156" WB Ford Transit 350 HD DRW Class B+)
   parts: 0 Dingo + router cubby, 1 LiFePO4 bank, 2 starlink (cabover moonroof), 3 solar array, 4 coach body/chassis, 5 pad,
          6 MultiPlus, 7 LP generator, 8 refrigerator, 9 Victron / 60A DC-DC backboard,
          10 3D wiring harness (MODEL.wires), 11 3.2L PowerStroke I-5 + drivetrain + under-seat chassis battery */
var MODEL = (function(){
  var M = [];
  function poly(pts, part){ M.push({p: pts, part: part}); }
  function quad(a, b, c, d, part){ M.push({p: [a, b, c, d, a], part: part}); }
  function box(x0, y0, z0, x1, y1, z1, part){
    var v = [[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
    quad(v[0],v[1],v[2],v[3],part); quad(v[4],v[5],v[6],v[7],part);
    poly([v[0],v[4]], part); poly([v[1],v[5]], part); poly([v[2],v[6]], part); poly([v[3],v[7]], part);
  }
  function bezier3(p0, p1, p2, p3, n){
    var pts = [];
    for (var i = 0; i <= n; i++){
      var t = i/n, u = 1 - t;
      var b0 = u*u*u, b1 = 3*u*u*t, b2 = 3*u*t*t, b3 = t*t*t;
      pts.push([
        b0*p0[0] + b1*p1[0] + b2*p2[0] + b3*p3[0],
        b0*p0[1] + b1*p1[1] + b2*p2[1] + b3*p3[1],
        b0*p0[2] + b1*p1[2] + b2*p2[2] + b3*p3[2]
      ]);
    }
    return pts;
  }
  // Rounded-corner window/door in X-Y plane (sidewalls)
  function roundRectXY(x0, y0, x1, y1, z, r, part, topOnly){
    var rr = Math.min(r, (x1 - x0)*0.45, (y1 - y0)*0.45), rb = topOnly ? 0.005 : rr, pts = [], s = 4, i, a;
    for (i = 0; i <= s; i++){ a = Math.PI + (Math.PI/2)*(i/s); pts.push([x0 + rb + Math.cos(a)*rb, y0 + rb + Math.sin(a)*rb, z]); }
    for (i = 0; i <= s; i++){ a = 1.5*Math.PI + (Math.PI/2)*(i/s); pts.push([x1 - rb + Math.cos(a)*rb, y0 + rb + Math.sin(a)*rb, z]); }
    for (i = 0; i <= s; i++){ a = (Math.PI/2)*(i/s); pts.push([x1 - rr + Math.cos(a)*rr, y1 - rr + Math.sin(a)*rr, z]); }
    for (i = 0; i <= s; i++){ a = 0.5*Math.PI + (Math.PI/2)*(i/s); pts.push([x0 + rr + Math.cos(a)*rr, y1 - rr + Math.sin(a)*rr, z]); }
    pts.push(pts[0]);
    poly(pts, part);
  }
  // Rounded-corner window on rear wall (Y-Z plane at x)
  function roundRectYZ(x, y0, z0, y1, z1, r, part){
    var rr = Math.min(r, (z1 - z0)*0.45, (y1 - y0)*0.45), pts = [], s = 4, i, a;
    for (i = 0; i <= s; i++){ a = Math.PI + (Math.PI/2)*(i/s); pts.push([x, y0 + rr + Math.sin(a)*rr, z0 + rr + Math.cos(a)*rr]); }
    for (i = 0; i <= s; i++){ a = 1.5*Math.PI + (Math.PI/2)*(i/s); pts.push([x, y0 + rr + Math.sin(a)*rr, z1 - rr + Math.cos(a)*rr]); }
    for (i = 0; i <= s; i++){ a = (Math.PI/2)*(i/s); pts.push([x, y1 - rr + Math.sin(a)*rr, z1 - rr + Math.cos(a)*rr]); }
    for (i = 0; i <= s; i++){ a = 0.5*Math.PI + (Math.PI/2)*(i/s); pts.push([x, y1 - rr + Math.sin(a)*rr, z0 + rr + Math.cos(a)*rr]); }
    pts.push(pts[0]);
    poly(pts, part);
  }
  // Streamlined aerodynamic rooftop shroud (rounded nose, domed top, tapered tail — replaces boxy bricks)
  function aeroPod(x0, x1, yBase, z0, z1, h, noseSlant, part){
    var cx = (x0 + x1)/2, cz = (z0 + z1)/2, rx = (x1 - x0)/2, rz = (z1 - z0)/2;
    var base = [], mid = [], n = 20, i, a;
    for (i = 0; i <= n; i++){
      a = (i/n)*Math.PI*2;
      // superellipse rounded footprint (n=3.2) so corners are smoothly radiused
      var ca = Math.cos(a), sa = Math.sin(a);
      var sx = Math.sign(ca)*Math.pow(Math.abs(ca), 0.65), sz = Math.sign(sa)*Math.pow(Math.abs(sa), 0.65);
      base.push([cx + sx*rx, yBase, cz + sz*rz]);
      mid.push([cx + sx*rx*0.82 - noseSlant*0.18, yBase + h*0.72, cz + sz*rz*0.80]);
    }
    poly(base, part); poly(mid, part);
    // Longitudinal & transverse dome profile arcs
    var spine = [], cross = [];
    for (i = 0; i <= 12; i++){
      var u = -1 + 2*(i/12); // -1 rear .. +1 front
      var skew = 1 - noseSlant*0.22*u;
      var prof = Math.sqrt(Math.max(0, 1 - u*u)) * skew;
      spine.push([cx + u*rx, yBase + h*Math.pow(prof, 0.78), cz]);
      cross.push([cx - noseSlant*0.10, yBase + h*Math.pow(Math.sqrt(Math.max(0, 1 - u*u)), 0.75), cz + u*rz]);
    }
    poly(spine, part); poly(cross, part);
  }
  // Horizontal ring (ground emitter pad / roof domes)
  function hRing(cx, cy, cz, r, n, part){
    var pts = [];
    for (var i = 0; i <= n; i++){ var a = i/n*Math.PI*2; pts.push([cx + Math.cos(a)*r, cy, cz + Math.sin(a)*r]); }
    poly(pts, part);
  }
  // Vertical 3D wheel cylinder in X-Y plane with hubcap spokes & tire width
  function wheel3D(cx, cy, zInner, zOuter, r, part){
    var n = 20, pIn = [], pOut = [], pHub = [];
    for (var i = 0; i <= n; i++){
      var a = i/n*Math.PI*2, c = Math.cos(a), s = Math.sin(a);
      pIn.push([cx + c*r, cy + s*r, zInner]);
      pOut.push([cx + c*r, cy + s*r, zOuter]);
      pHub.push([cx + c*r*0.56, cy + s*r*0.56, zOuter]);
    }
    poly(pIn, part); poly(pOut, part); poly(pHub, part);
    for (var k = 0; k < 8; k++){
      var ak = k/8*Math.PI*2, ck = Math.cos(ak), sk = Math.sin(ak);
      poly([[cx + ck*r, cy + sk*r, zInner], [cx + ck*r, cy + sk*r, zOuter]], part);
      poly([[cx, cy, zOuter], [cx + ck*r*0.56, cy + sk*r*0.56, zOuter]], part);
    }
  }
  // Wheel arch flare arc in X-Y plane
  function arch(cx, cy, z, r, part){
    var pts = [];
    for (var i = 0; i <= 14; i++){ var a = Math.PI*(i/14); pts.push([cx - Math.cos(a)*r, cy + Math.sin(a)*r, z]); }
    poly(pts, part);
  }

  // --- 1. ROUNDED COACH BODY, RADIUS ROOF COVES & REAR FIBERGLASS CAP (x: -2.12 rear to +0.76 cabover joint) ---
  var xR = -2.12, xB = 0.76, yFl = 0.22, ySh = 1.29, yCove = 1.38, yCrown = 1.425, zW = 0.74, rCove = 0.085, rRear = 0.09;
  // Smooth roof + quarter-round upper shoulder cove cross-section at any x
  function roofArch(xPos, zScale, yDrop){
    var pts = [], s, i, a, zIn = (zW - rCove)*(zScale || 1), zs = zW*(zScale || 1), yd = yDrop || 0;
    // Driver (-z) quarter-round upper shoulder cove
    for (i = 0; i <= 4; i++){
      a = Math.PI - (Math.PI/2)*(i/4);
      pts.push([xPos, ySh - yd + Math.sin(a)*rCove, -zIn + Math.cos(a)*rCove]);
    }
    // Crowned roof arch across width (-zIn .. +zIn)
    for (i = 1; i < 8; i++){
      var u = -1 + 2*(i/8);
      pts.push([xPos, (yCove - yd) + (yCrown - yCove)*(1 - u*u), u*zIn]);
    }
    // Passenger (+z) quarter-round upper shoulder cove
    for (i = 0; i <= 4; i++){
      a = (Math.PI/2)*(1 - i/4);
      pts.push([xPos, ySh - yd + Math.sin(a)*rCove, zIn + Math.cos(a)*rCove]);
    }
    return pts;
  }
  // Transverse curved roof + shoulder ribs showing the rounded motorhome cross-section
  [-1.96, -1.32, -0.46, 0.28, xB].forEach(function(xr){ poly(roofArch(xr, 1, 0), 4); });

  // Sidewalls (passenger +z, driver -z) with rounded rear vertical & top corners + lower skirt curves
  [-1, 1].forEach(function(s){
    var z = s*zW, zIn = s*(zW - rCove);
    // Lower skirt with rounded rear-bumper wraparound & rear DRW wheel arch
    poly([[xR + rRear, 0.25, z], [-1.25, yFl, z]], 4);
    arch(-0.92, 0.24, z, 0.33, 4);
    poly([[-0.59, yFl, z], [xB, yFl, z]], 4);
    // Upper sidewall shoulder tangent line & roof-cove top tangent line (curves smoothly down at rear brow!)
    var shLine = [[xB, ySh, z], [xR + 0.14, ySh, z]];
    var cvLine = [[xB, yCove, zIn], [xR + 0.14, yCove, zIn]];
    for (var k = 1; k <= 5; k++){
      var a = (Math.PI/2)*(k/5);
      shLine.push([xR + 0.14 - Math.sin(a)*0.11, ySh - (1 - Math.cos(a))*0.07, s*(zW - (1 - Math.cos(a))*0.04)]);
      cvLine.push([xR + 0.14 - Math.sin(a)*0.14, yCove - (1 - Math.cos(a))*0.10, zIn]);
    }
    poly(shLine, 4);
    poly(cvLine, 4);
    // Rounded rear vertical corner pillars (filleted in X-Z plane)
    poly([[xR + 0.03, ySh - 0.07, s*(zW - 0.04)], [xR + 0.03, 0.27, s*(zW - 0.04)]], 4);
    // Horizontal corner-fillet arcs wrapping sidewalls smoothly into the rear fiberglass cap
    [0.26, 0.78, 1.22].forEach(function(yf){
      var arcPts = [];
      for (var j = 0; j <= 5; j++){
        var aj = (Math.PI/2)*(j/5);
        arcPts.push([xR + rRear - Math.sin(aj)*rRear, yf, s*(zW - rRear + Math.cos(aj)*rRear)]);
      }
      poly(arcPts, 4);
    });
    // Thor Gemini sweeping S-curve body graphics (fleet-sunset.jpg & orbit_02.jpg)
    poly(bezier3([-2.02, 0.84, z], [-1.20, 1.02, z], [-0.30, 0.78, z], [0.74, 0.96, z], 16), 4);
    poly(bezier3([-2.02, 0.48, z], [-1.05, 0.72, z], [-0.15, 0.50, z], [0.68, 0.62, z], 14), 4);
  });

  // Roof crown spine curving smoothly over the rounded rear fiberglass brow into the rear cap
  var crownRear = [[xB, yCrown, 0], [xR + 0.16, yCrown, 0]];
  for (var cr = 1; cr <= 5; cr++){
    var acr = (Math.PI/2)*(cr/5);
    crownRear.push([xR + 0.16 - Math.sin(acr)*0.16, yCrown - (1 - Math.cos(acr))*0.13, 0]);
  }
  poly(crownRear, 4);
  // Rear fiberglass cap perimeter (rounded top brow + rounded bottom valance corners)
  var rearCapTop = [];
  for (var rt = 0; rt <= 12; rt++){
    var ur = -1 + 2*(rt/12);
    rearCapTop.push([xR, 1.28 + 0.025*(1 - ur*ur), ur*(zW - rRear)]);
  }
  poly(rearCapTop, 4);
  poly([[xR, 0.25, -(zW - rRear)], [xR, 0.25, zW - rRear]], 4);
  // Molded rounded rear lower bumper valance + round red LED tail lamps (orbit_06.jpg)
  var rBump = [];
  for (var rb = 0; rb <= 16; rb++){
    var ub = -1 + 2*(rb/16), zb = ub*0.73;
    var xb = xR - 0.045*Math.cos(ub*0.45) + 0.06*Math.pow(Math.abs(ub), 5);
    rBump.push([xb, 0.21, zb]);
  }
  poly(rBump, 4);
  // Centered tall rounded-corner two-pane rear window with horizontal divider bar (orbit_06.jpg!)
  roundRectYZ(xR - 0.006, 0.56, -0.21, 1.14, 0.21, 0.055, 4);
  poly([[xR - 0.007, 0.85, -0.205], [xR - 0.007, 0.85, 0.205]], 4);
  // Driver-side (-z) black rear roof ladder with signature curved 90-degree J-hooks over top roof edge (orbit_06.jpg!)
  [-0.56, -0.39].forEach(function(zl){
    var rail = [[xR - 0.035, 0.30, zl], [xR - 0.035, 1.28, zl]];
    for (var hk = 1; hk <= 6; hk++){
      var ah = Math.PI*(hk/6); // smooth 180/90 curved hook over rounded roof brow onto roof
      rail.push([xR - 0.035 + (1 - Math.cos(ah*0.65))*0.22, 1.28 + Math.sin(ah*0.72)*0.16, zl]);
    }
    poly(rail, 4);
  });
  for (var lr = 0; lr < 6; lr++){ var ly = 0.40 + lr*0.165; poly([[xR - 0.035, ly, -0.56], [xR - 0.035, ly, -0.39]], 4); }

  // Passenger-side (+z) rounded-top coach entry door, single frameless window toward the door (no rear side window!) & rounded awning cassette (fleet-sunset.jpg!)
  roundRectXY(0.26, 0.24, 0.64, 1.19, zW + 0.003, 0.065, 4, true);
  roundRectXY(0.36, 0.72, 0.54, 1.07, zW + 0.006, 0.04, 4, false);
  roundRectXY(-0.56, 0.68, 0.14, 1.04, zW + 0.006, 0.055, 4, false);
  // Sleek rounded Thule/Carefree full-length patio awning tube along passenger upper shoulder
  poly(bezier3([-1.96, 1.33, zW + 0.045], [-1.0, 1.34, zW + 0.05], [-0.1, 1.34, zW + 0.05], [0.70, 1.33, zW + 0.045], 12), 4);
  poly(bezier3([-1.96, 1.28, zW + 0.04], [-1.0, 1.29, zW + 0.045], [-0.1, 1.29, zW + 0.045], [0.70, 1.28, zW + 0.04], 12), 4);

  // Driver-side (-z): rounded-corner forward frameless window; rear slide-out is permanently sealed flush (no pop-out box!)
  roundRectXY(-0.16, 0.72, 0.58, 1.07, -zW - 0.005, 0.06, 4, false);

  // --- 2. SLEEK AERODYNAMIC CLASS B+ CABOVER FAIRING & B-PILLAR WING FAIRINGS (x: +0.76..+1.42, NO overhanging Class-C hump!) ---
  // Matches fleet-sunset.jpg: rounds smoothly off the horizontal coach roof (x=0.76, y=1.425) into a flat, straight forward ramp
  // (~29° below horizontal, just slightly gentler / angled up relative to the ~37° Ford Transit windshield) meeting the windshield top flush at x=1.42, y=1.105!
  function caboverDome(u, v){
    var w = 1 - u;
    var b0 = w*w*w, b1 = 3*w*w*u, b2 = 3*w*u*u, b3 = u*u*u;
    // Monotonic forward Bezier ramp: P0=(0.76,1.425) roof -> P1=(0.91,1.422) brow fillet -> P2=(1.16,1.262) -> P3=(1.42,1.105) windshield header
    var xCenter = b0*0.76 + b1*0.91 + b2*1.16 + b3*1.42;
    var yCenter = b0*1.425 + b1*1.422 + b2*1.262 + b3*1.105;
    var s = u*u*(3 - 2*u);
    var halfW = zW*(1 - 0.25*s);
    var z = v * halfW;
    // Plan-view windshield bow sweeps outer corners gently aft to match Ford Transit A-pillars
    var x = xCenter - (0.14 * s) * (v*v);
    // Cross-section matches coach roof crown + quarter-round shoulder coves at u=0, flattening smoothly into the windshield header arc at u=1
    var crownDrop = (0.045*(1 - 0.55*s)) * (v*v);
    var shoulderDrop = (0.090*(1 - 0.78*s)) * Math.pow(Math.abs(v), 3.2);
    return [x, yCenter - crownDrop - shoulderDrop, z];
  }
  // Crisp sculpted contour splines (outer cheeks + centerline spine, no cluttered wire grid)
  // (the centerline spine and the u=0.48 mid rib skip the moonroof glass, u=0.20..0.78 / |v|<0.60, so no seam crosses it)
  function domeU(u0, u1, v){ var s = [], n = Math.max(2, Math.round((u1 - u0)*18)); for (var i = 0; i <= n; i++) s.push(caboverDome(u0 + (u1 - u0)*(i/n), v)); return s; }
  function domeV(u, v0, v1){ var s = [], n = Math.max(2, Math.round((v1 - v0)*9)); for (var j = 0; j <= n; j++) s.push(caboverDome(u, v0 + (v1 - v0)*(j/n))); return s; }
  poly(domeU(0, 1, -1), 4); poly(domeU(0, 1, 1), 4);                 // outer cheeks
  poly(domeU(0, 0.20, 0), 4); poly(domeU(0.78, 1, 0), 4);            // centerline spine, interrupted by the moonroof
  // Mid-fairing lateral cheek ticks (outboard of the glass only) and flush windshield header seam (u=1.0 — no fake bullnose hump rib!)
  poly(domeV(0.49, -1, -0.58), 4); poly(domeV(0.49, 0.58, 1), 4);
  poly(domeV(1.0, -1, 1), 4);
  // Smooth S-curved B-pillar wing fairings blending narrower Ford Transit cab (±0.58) out to coach body (±0.74)
  [-1, 1].forEach(function(s){
    [0.23, 0.66].forEach(function(yh){
      poly(bezier3([xB, yh, s*zW], [0.85, yh, s*0.73], [0.94, yh, s*0.61], [1.02, yh, s*0.58], 10), 4);
    });
    poly(bezier3([xB, ySh, s*zW], [0.88, 1.26, s*0.70], [1.06, 1.16, s*0.61], caboverDome(1.0, s), 12), 4);
  });
  // Rounded-corner trapezoid perimeter in dome (u,v) space: rear edge at uT spans ±vT, front edge at uB spans ±vB,
  // tight elliptical corner fillets (du, dv, 4 arc steps) and nE samples per straight edge so edges follow the dome curvature.
  function roundTrapUV(uT, uB, vT, vB, du, dv, nE){
    var out = [], i, a, k;
    function vE(u){ return vT + (vB - vT)*(u - uT)/(uB - uT); }
    var cuT = uT + du, cvT = vE(cuT) - dv, cuB = uB - du, cvB = vE(cuB) - dv;
    for (k = 0; k <= nE; k++) out.push([uT, -cvT + 2*cvT*(k/nE)]);                                    // rear (top) edge, -v → +v
    for (i = 0; i <= 4; i++){ a = (Math.PI/2)*(i/4); out.push([cuT - du*Math.cos(a), cvT + dv*Math.sin(a)]); }   // rear-right fillet
    for (k = 0; k <= nE; k++){ var ur = cuT + (cuB - cuT)*(k/nE); out.push([ur, vE(ur)]); }           // right (+v) edge
    for (i = 0; i <= 4; i++){ a = (Math.PI/2)*(i/4); out.push([cuB + du*Math.sin(a), cvB + dv*Math.cos(a)]); }   // front-right fillet
    for (k = 0; k <= nE; k++) out.push([uB, cvB - 2*cvB*(k/nE)]);                                     // front (bottom) edge, +v → -v
    for (i = 0; i <= 4; i++){ a = (Math.PI/2)*(i/4); out.push([cuB + du*Math.cos(a), -cvB - dv*Math.sin(a)]); }  // front-left fillet
    for (k = 0; k <= nE; k++){ var ul = cuB - (cuB - cuT)*(k/nE); out.push([ul, -vE(ul)]); }          // left (-v) edge
    for (i = 0; i <= 4; i++){ a = (Math.PI/2)*(i/4); out.push([cuT - du*Math.sin(a), -cvT - dv*Math.cos(a)]); }  // rear-left fillet
    return out;
  }
  // Map a (u,v) loop onto the cabover dome, lifted (+) above or inset (-) below the fiberglass skin
  function onDome(uv, lift){
    return uv.map(function(q){ var pt = caboverDome(q[0], q[1]); return [pt[0] + lift*0.5, pt[1] + lift, pt[2]]; });
  }
  // Wide transverse tapered-trapezoid cabover MOONROOF lying flush along the inclined B+ cabover ramp:
  var MOON = { uT: 0.20, uB: 0.78, vT: 0.58, vB: 0.50 };
  poly(onDome(roundTrapUV(MOON.uT, MOON.uB, MOON.vT, MOON.vB, 0.055, 0.065, 11), 0.004), 4);      // outer black glass perimeter
  poly(onDome(roundTrapUV(MOON.uT + 0.038, MOON.uB - 0.038, MOON.vT - 0.04, MOON.vB - 0.04, 0.04, 0.048, 11), -0.003), 4); // recessed inner bezel / wood-trim frame
  M.starAnchor = caboverDome(0.49, 0);   // dish centre: callout + uplink beam origin

  // --- 3. ROUNDED FORD TRANSIT 350 HD CAB, CURVED WINDSHIELD, CROWNED HOOD & WRAPAROUND BUMPER (x: +0.98..+2.38) ---
  var zCab = 0.58;
  // Curved windshield header & curved cowl base (plan-view bow across z!)
  function wsTop(v){ return caboverDome(1.0, v*0.98); }
  function wsBot(v){ return [1.91 - 0.11*v*v, 0.73 - 0.02*v*v, v*0.535]; }
  function hoodFront(v){ return [2.31 - 0.15*v*v, 0.55 - 0.025*v*v, v*0.47]; }
  var wsTopArc = [], wsBotArc = [], hoodFrontArc = [];
  for (var wi = 0; wi <= 14; wi++){
    var wv = -1 + 2*(wi/14);
    wsTopArc.push(wsTop(wv));
    wsBotArc.push(wsBot(wv));
    hoodFrontArc.push(hoodFront(wv));
  }
  poly(wsTopArc, 4); poly(wsBotArc, 4); poly(hoodFrontArc, 4);
  // Gently curved windshield A-pillars & subtle center glass curvature rib + crowned hood splines
  [-1, 0, 1].forEach(function(v){
    var tPt = wsTop(v), bPt = wsBot(v), fPt = hoodFront(v);
    if (v !== 0) poly(bezier3(tPt, [tPt[0]+0.16, tPt[1]-0.12, tPt[2]*0.99], [bPt[0]-0.14, bPt[1]+0.12, bPt[2]], bPt, 8), 4);
    poly(bezier3(bPt, [bPt[0]+0.15, bPt[1]-0.03, bPt[2]*0.97], [fPt[0]-0.11, fPt[1]+0.06, fPt[2]*0.99], fPt, 8), 4);
  });
  // Two signature black Ford Transit hood air-intake vents below cowl (orbit_02.jpg & orbit_03.jpg!)
  [-1, 1].forEach(function(s){
    var v0 = s*0.20, v1 = s*0.52;
    quad([1.95 - 0.08*v0*v0, 0.705, v0*0.52], [1.95 - 0.08*v1*v1, 0.695, v1*0.52],
         [2.02 - 0.09*v1*v1, 0.675, v1*0.50], [2.02 - 0.09*v0*v0, 0.685, v0*0.50], 4);
  });
  // Curved Ford Transit hexagonal 3-bar front grille following the rounded nose arc
  var grRim = [];
  [[-0.58,0.52],[-0.68,0.43],[-0.54,0.31],[0.54,0.31],[0.68,0.43],[0.58,0.52],[-0.58,0.52]].forEach(function(gp){
    var gv = gp[0];
    grRim.push([2.335 - 0.08*gv*gv, gp[1], gv*0.50]);
  });
  poly(grRim, 4);
  [0.46, 0.405, 0.35].forEach(function(gy){
    var bar = [];
    for (var bi = 0; bi <= 8; bi++){ var bv = -0.56 + 1.12*(bi/8); bar.push([2.345 - 0.08*bv*bv, gy, bv*0.50]); }
    poly(bar, 4);
  });
  // Smooth U-curved wraparound front bumper & lower air dam sweeping smoothly back into front wheel arches (NO boxy brick!)
  [0.285, 0.225, 0.175].forEach(function(by, idx){
    var bArc = [];
    for (var k = 0; k <= 18; k++){
      var u = -1 + 2*(k/18), au = Math.abs(u);
      var bx = (idx === 2 ? 2.34 : 2.375) - 0.18*u*u - 0.28*Math.pow(au, 4.2);
      var bz = u * (0.52 + 0.045*Math.pow(au, 2));
      bArc.push([bx, by - 0.01*u*u, bz]);
    }
    poly(bArc, 4);
  });
  [-1, 1].forEach(function(s){
    // Vertical rounded bumper cheek transitions into front wheel arch
    poly([[2.375 - 0.46, 0.275, s*0.565], [1.85, 0.23, s*zCab]], 4);
    poly([[2.34 - 0.46, 0.175, s*0.565], [1.85, 0.21, s*zCab]], 4);
    // Swept-back wrap-around Transit headlamps curving from grille to fender
    var hl = bezier3([2.27, 0.52, s*0.33], [2.23, 0.54, s*0.44], [2.12, 0.57, s*0.50], [2.04, 0.55, s*0.53], 6);
    var hl2 = bezier3([2.04, 0.55, s*0.53], [2.10, 0.45, s*0.52], [2.24, 0.41, s*0.43], [2.27, 0.52, s*0.33], 6);
    poly(hl.concat(hl2), 4);
    // Cab lower rocker, front wheel arch (x = +1.54), rounded fender beltline & cab door outline
    poly([[1.02, 0.22, s*zCab], [1.23, 0.22, s*zCab]], 4);
    arch(1.54, 0.23, s*zCab, 0.31, 4);
    poly(bezier3(hoodFront(s), [2.04, 0.62, s*0.54], [1.94, 0.69, s*0.55], wsBot(s), 6), 4);
    poly([[1.02, 0.22, s*zCab], [1.02, 1.05, s*zCab]], 4);
    poly(bezier3([1.02, 1.05, s*zCab], [1.14, 1.09, s*0.565], [1.24, 1.10, s*0.555], wsTop(s), 6), 4);
    // Signature Ford Transit stepped side door window with rounded corners (dips down forward toward tow mirror!)
    poly([
      [1.06, 0.69, s*(zCab+0.004)], [1.43, 0.69, s*(zCab+0.004)],
      [1.57, 0.58, s*(zCab+0.004)], [1.74, 0.58, s*(zCab+0.004)],
      [1.77, 0.64, s*0.55], [1.35, 1.03, s*0.548],
      [1.07, 1.01, s*(zCab+0.004)], [1.06, 0.69, s*(zCab+0.004)]
    ], 4);
    // Extended Transit dual-arm rounded tow mirrors
    poly([[1.69, 0.61, s*zCab], [1.73, 0.63, s*(zCab+0.14)], [1.73, 0.84, s*(zCab+0.14)], [1.69, 0.80, s*zCab]], 4);
    roundRectYZ(1.735, 0.63, s*(zCab+0.07), 0.84, s*(zCab+0.145), 0.02, 4);
  });

  // --- 4. WHEELS: Ford Transit Single Front + Dual-Rear-Wheel (DRW) Dually Axle ---
  wheel3D(1.54, 0.23, 0.45, 0.59, 0.25, 4);
  wheel3D(1.54, 0.23, -0.59, -0.45, 0.25, 4);
  wheel3D(-0.92, 0.23, 0.47, 0.59, 0.25, 4);
  wheel3D(-0.92, 0.23, 0.60, 0.73, 0.25, 4);
  wheel3D(-0.92, 0.23, -0.59, -0.47, 0.25, 4);
  wheel3D(-0.92, 0.23, -0.73, -0.60, 0.25, 4);
  poly([[-1.90, 0.23, -0.34], [1.80, 0.23, -0.34]], 4);
  poly([[-1.90, 0.23, 0.34], [1.80, 0.23, 0.34]], 4);
  poly([[-0.92, 0.23, -0.72], [-0.92, 0.23, 0.72]], 4);

  // Streamlined Aerodynamic Rooftop Shrouds (verified from orbit_03, orbit_04 & orbit_06 — NO sharp boxes!):
  aeroPod(-0.30, 0.28, 1.41, -0.21, 0.21, 0.135, 0.35, 4);   // center black Coleman-Mach rounded A/C shroud
  aeroPod(0.33, 0.67, 1.41, -0.17, 0.17, 0.095, 0.55, 4);    // forward black aerodynamic MaxxAir vent hood right in front of A/C
  aeroPod(-1.60, -1.24, 1.40, -0.55, -0.22, 0.095, 0.55, 4); // rear driver-side black aerodynamic MaxxAir vent hood
  aeroPod(-1.95, -1.65, 1.40, 0.26, 0.56, 0.085, 0.15, 4);   // rear passenger-side roof vent/antenna shroud (single Starlink is under cabover moonroof!)

  // --- 5. EXACT 3-PANEL ROOFTOP SOLAR ARRAY (part = 3, following gentle roof crown!) ---
  function roofY(z){ return 1.425 - 0.04*(z/0.66)*(z/0.66) + 0.014; }
  // Panel 1 (Front Driver-Side lengthwise) & Panel 2 (Front Passenger-Side lengthwise) flanking center A/C + front MaxxAir
  [[-0.34, 0.70, -0.64, -0.25], [-0.34, 0.70, 0.25, 0.64]].forEach(function(pn){
    var px0 = pn[0], px1 = pn[1], pz0 = pn[2], pz1 = pn[3], pzm = (pz0 + pz1)/2;
    quad([px0, roofY(pz0), pz0], [px1, roofY(pz0), pz0], [px1, roofY(pz1), pz1], [px0, roofY(pz1), pz1], 3);
    for (var c = 1; c < 6; c++){ var tx = px0 + (px1 - px0)*(c/6); poly([[tx, roofY(pz0), pz0], [tx, roofY(pz1), pz1]], 3); }
    poly([[px0, roofY(pzm), pzm], [px1, roofY(pzm), pzm]], 3);
  });
  // Panel 3 (Mid-Rear Transverse Panel, curved subtly with the crowned roof deck right behind the A/C!)
  (function(){
    var px0 = -1.16, px1 = -0.40, pz0 = -0.63, pz1 = 0.63, pxm = (px0 + px1)/2;
    var fEdge = [], rEdge = [], mEdge = [];
    for (var k = 0; k <= 7; k++){
      var tz = pz0 + (pz1 - pz0)*(k/7), ty = roofY(tz);
      fEdge.push([px1, ty, tz]); rEdge.push([px0, ty, tz]); mEdge.push([pxm, ty, tz]);
      poly([[px0, ty, tz], [px1, ty, tz]], 3);
    }
    poly(fEdge, 3); poly(rEdge, 3); poly(mEdge, 3);
  })();

  // --- 6. STARLINK UPLINK (part = 2): High Performance flat panel on two rails under the cabover moonroof (mobile-starlink.jpg) ---
  (function(){
    var i, k;
    // Two parallel longitudinal aluminum mounting rails, front-to-back (u=0.22..0.76) at v=±0.16, inset 0.014 below the glass
    [-0.16, 0.16].forEach(function(vr){
      var rail = [], railLo = [];
      for (i = 0; i <= 10; i++){
        var ur = 0.22 + 0.54*(i/10);
        rail.push([ur, vr]); railLo.push([ur, vr + (vr < 0 ? -0.018 : 0.018)]);
      }
      poly(onDome(rail, -0.014), 2);
      poly(onDome(railLo, -0.014), 2);
      poly(onDome([[0.22, vr], [0.22, vr + (vr < 0 ? -0.018 : 0.018)]], -0.014), 2);   // rail end caps
      poly(onDome([[0.76, vr], [0.76, vr + (vr < 0 ? -0.018 : 0.018)]], -0.014), 2);
    });
    // Flat-panel dish (u=0.29..0.69, v=±0.24, rounded corners) sitting ON the rails (closer to the glass than the rails),
    // leaving clear glass on both sides (v=-0.53..-0.24 and +0.24..+0.53)
    poly(onDome(roundTrapUV(0.29, 0.69, 0.24, 0.24, 0.045, 0.05, 10), -0.008), 2);
    poly(onDome(roundTrapUV(0.32, 0.66, 0.205, 0.205, 0.035, 0.04, 10), -0.009), 2);     // inner phased-array face
    for (k = 1; k < 4; k++){                                                               // faint array grid
      var vg = -0.205 + 0.41*(k/4), ug = 0.32 + 0.34*(k/4), seg = [], segU = [];
      for (i = 0; i <= 6; i++){ seg.push([0.32 + 0.34*(i/6), vg]); segU.push([ug, -0.205 + 0.41*(i/6)]); }
      poly(onDome(seg, -0.009), 2); poly(onDome(segU, -0.009), 2);
    }
    // rail clamp tabs where the dish meets each rail
    [0.33, 0.65].forEach(function(uc){ [-0.16, 0.16].forEach(function(vc){
      poly(onDome([[uc - 0.02, vc], [uc + 0.02, vc]], -0.011), 2);
    }); });
  })();

  // --- 7. X-RAY INTERNAL: 70-INCH LENGTHWISE DRIVER-SIDE MID-SHIP 900Ah LiFePO4 BANK (part = 1) ---
  // 3× Ampere Time 12V 300Ah Plus batteries bolted end-to-end lengthwise along the driver's side in the middle of the coach
  // Scale: 282" coach = 4.47 units => 70" = 1.11 units lengthwise (x = -0.52 to +0.60, z = -0.69 to -0.45)!
  for (var b = 0; b < 3; b++){
    var bx0 = -0.52 + b*0.38, bx1 = bx0 + 0.34;
    box(bx0, 0.26, -0.69, bx1, 0.50, -0.45, 1);
    // terminal posts + heavy 4/0 busbar interconnect running lengthwise
    poly([[bx0+0.07, 0.50, -0.51], [bx0+0.07, 0.54, -0.51]], 1);
    poly([[bx1-0.07, 0.50, -0.51], [bx1-0.07, 0.54, -0.51]], 1);
  }
  poly([[-0.45, 0.54, -0.51], [0.53, 0.54, -0.51]], 1); // lengthwise copper/4-0 battery busbar
  // Floor L-brackets holding each battery down (vertical leg against the case + horizontal foot on the floor)
  for (var lb = 0; lb < 3; lb++){
    var lx0 = -0.52 + lb*0.38, lx1 = lx0 + 0.34;
    [lx0 - 0.004, lx1 + 0.004].forEach(function(lx, j){
      var foot = j === 0 ? -0.035 : 0.035;
      poly([[lx, 0.33, -0.68], [lx, 0.26, -0.68], [lx + foot, 0.26, -0.68]], 1);
      poly([[lx, 0.33, -0.46], [lx, 0.26, -0.46], [lx + foot, 0.26, -0.46]], 1);
    });
  }

  // --- 7b. VICTRON + 60A DC-DC ELECTRICAL BACKBOARD (part = 9) right above the batteries (mobile-lifepo4-bank.jpg) ---
  // Left-to-right = aft (x=-0.50) to forward (x=+0.60); faces protrude from the driver wall (z=-0.69) toward the cabin (+z)
  function vRingXY(cx, cy, z, r, n, part){
    var pts = [];
    for (var i = 0; i <= n; i++){ var a = i/n*Math.PI*2; pts.push([cx + Math.cos(a)*r, cy + Math.sin(a)*r, z]); }
    poly(pts, part);
  }
  quad([-0.52, 0.55, -0.69], [0.61, 0.55, -0.69], [0.61, 0.86, -0.69], [-0.52, 0.86, -0.69], 9);   // mounting backboard panel
  // VE.Direct / gateway interface module (top-left) + lower blade fuse block
  box(-0.51, 0.72, -0.685, -0.44, 0.83, -0.65, 9);
  poly([[-0.50, 0.79, -0.649], [-0.45, 0.79, -0.649]], 9);
  box(-0.51, 0.62, -0.685, -0.44, 0.69, -0.655, 9);
  for (var bf = 0; bf < 4; bf++){ var bfx = -0.50 + bf*0.016; poly([[bfx, 0.64, -0.654], [bfx, 0.67, -0.654]], 9); }
  // Victron SmartSolar MPPT 150 | 35 with vertical heatsink fins + PV / battery cable drops
  box(-0.42, 0.63, -0.685, -0.25, 0.83, -0.60, 9);
  for (var hf = 0; hf < 7; hf++){ var hfx = -0.405 + hf*0.0235; poly([[hfx, 0.67, -0.599], [hfx, 0.80, -0.599]], 9); }
  poly([[-0.41, 0.655, -0.599], [-0.26, 0.655, -0.599]], 9);                                  // lower terminal-cover seam
  [-0.39, -0.36].forEach(function(px, j){ var py = 0.585 - j*0.012; poly([[px, 0.63, -0.64], [px, py, -0.64], [-0.52, py, -0.66]], 9); }); // PV+ / PV- drops, routed aft to the roof chase
  poly(bezier3([-0.30, 0.63, -0.63], [-0.30, 0.58, -0.62], [-0.27, 0.56, -0.54], [-0.25, 0.54, -0.51], 6), 9); // MPPT battery lead → busbar
  // BMV-712 Smart 500A brass shunt ("Himinbjörg") with dual lug bolts, between MPPT and Lynx
  box(-0.23, 0.64, -0.685, -0.15, 0.70, -0.63, 9);
  hRing(-0.215, 0.70, -0.657, 0.009, 8, 9); hRing(-0.165, 0.70, -0.657, 0.009, 8, 9);
  poly([[-0.215, 0.70, -0.657], [-0.215, 0.715, -0.657]], 9); poly([[-0.165, 0.70, -0.657], [-0.165, 0.715, -0.657]], 9);
  // Victron Lynx Distributor 1000 DC: faceplate stripe, 4 fuse LED ticks, 4 heavy cable drops to the battery bus
  box(-0.13, 0.62, -0.685, 0.13, 0.81, -0.59, 9);
  poly([[-0.13, 0.755, -0.589], [0.13, 0.755, -0.589]], 9);
  poly([[-0.13, 0.735, -0.589], [0.13, 0.735, -0.589]], 9);
  [-0.09, -0.03, 0.03, 0.09].forEach(function(fx2, j){
    poly([[fx2, 0.66, -0.589], [fx2, 0.69, -0.589]], 9);                                       // fuse LED tick
    var bxT = fx2*1.4;                                                                          // landing points on the lengthwise battery busbar
    poly(bezier3([fx2, 0.62, -0.63], [fx2, 0.58, -0.62], [bxT, 0.58, -0.55], [bxT, 0.54, -0.51], 6), 9);
  });
  // Red master rotary battery disconnect bolted onto the right side of the Lynx: dial ring + selector bar
  box(0.13, 0.69, -0.685, 0.21, 0.79, -0.59, 9);
  vRingXY(0.17, 0.74, -0.588, 0.03, 16, 9);
  poly([[0.148, 0.718, -0.587], [0.192, 0.762, -0.587]], 9);
  // Vertical 300A ANL main fuse holder: top & bottom stud lugs, centre fuse window, 4/0 jumpers
  box(0.25, 0.61, -0.685, 0.30, 0.81, -0.63, 9);
  vRingXY(0.275, 0.79, -0.629, 0.011, 10, 9); vRingXY(0.275, 0.63, -0.629, 0.011, 10, 9);
  quad([0.258, 0.68, -0.629], [0.292, 0.68, -0.629], [0.292, 0.74, -0.629], [0.258, 0.74, -0.629], 9);
  poly(bezier3([0.21, 0.76, -0.61], [0.24, 0.85, -0.60], [0.27, 0.85, -0.62], [0.275, 0.80, -0.628], 8), 9); // rotary → top stud
  poly(bezier3([0.275, 0.62, -0.63], [0.28, 0.57, -0.62], [0.31, 0.57, -0.55], [0.31, 0.54, -0.51], 6), 9);  // bottom stud → Battery #3 aft (positive) post
  // Renogy 60A DC-DC battery charger: wide chassis, horizontal cooling fins, left/right end-cap flanges
  box(0.33, 0.57, -0.685, 0.60, 0.79, -0.59, 9);
  for (var cf = 0; cf < 7; cf++){ var cfy = 0.60 + cf*0.025; poly([[0.36, cfy, -0.589], [0.57, cfy, -0.589]], 9); }
  box(0.325, 0.565, -0.685, 0.345, 0.795, -0.583, 9);
  box(0.585, 0.565, -0.685, 0.605, 0.795, -0.583, 9);

  // --- 8. VICTRON MULTIPLUS INVERTER/CHARGER (part = 6: Driver side -z, x=-0.98..-0.60, directly opposite the passenger-side refrigerator!) ---
  // Matches mobile-victron-multiplus.jpg: recessed wood cabinet housing the tall blue Victron MultiPlus above the black WFCO breaker panel
  box(-0.98, 0.43, -0.70, -0.62, 0.86, -0.45, 6); // Victron MultiPlus 12/3000 main blue chassis
  poly([[-0.98, 0.74, -0.45], [-0.62, 0.74, -0.45]], 6); // signature Victron orange faceplate band
  quad([-0.93, 0.83, -0.67], [-0.67, 0.83, -0.67], [-0.67, 0.83, -0.48], [-0.93, 0.83, -0.48], 6); // top slotted vent grille
  poly([[-0.76, 0.62, -0.448], [-0.76, 0.71, -0.448]], 6); // charger LED bar
  poly([[-0.69, 0.62, -0.448], [-0.69, 0.71, -0.448]], 6); // inverter LED bar
  poly([[-0.86, 0.43, -0.56], [-0.52, 0.38, -0.56]], 6);   // heavy 4/0 DC feed to LiFePO4 bank
  box(-0.96, 0.25, -0.69, -0.64, 0.39, -0.47, 6);          // lower WFCO AC/DC breaker panel beneath MultiPlus
  // Exterior driver-side 30A 120V AC Shore Power twist-lock inlet right beside the MultiPlus
  roundRectXY(-1.16, 0.51, -1.04, 0.63, -zW - 0.005, 0.022, 6, false);
  vRingXY(-1.10, 0.57, -zW - 0.006, 0.036, 12, 6);
  box(-1.14, 0.53, -zW + 0.01, -1.05, 0.61, -0.70, 6);     // interior 30A shore inlet junction box

  // --- 9. PASSENGER-SIDE REFRIGERATOR (part = 8) & UPPER CUBBY: DIRECT-12V DINGO PRODUCER + OPENWRT ROUTER (part = 0) ---
  // Positioned mid-coach on passenger side (+z, x=-1.02..-0.58), right behind the passenger galley/window & directly opposite the MultiPlus!
  box(-1.02, 0.26, 0.44, -0.58, 0.96, 0.71, 8);            // 5.5 cu.ft. refrigerator cabinet column
  quad([-1.00, 0.74, 0.438], [-0.60, 0.74, 0.438], [-0.60, 0.94, 0.438], [-1.00, 0.94, 0.438], 8); // upper freezer door
  quad([-1.00, 0.29, 0.438], [-0.60, 0.29, 0.438], [-0.60, 0.71, 0.438], [-1.00, 0.71, 0.438], 8); // lower fridge door
  poly([[-0.64, 0.56, 0.435], [-0.64, 0.84, 0.435]], 8);   // fridge/freezer latch handle
  aeroPod(-0.95, -0.65, 1.39, 0.56, 0.68, 0.048, 0.1, 8);  // passenger-side oblong rooftop refrigerator chimney cap (orbit_04.jpg!)
  // Upper Cubby Hole directly ABOVE the refrigerator (y: 0.99..1.28, x: -1.00..-0.60, z: +0.45..+0.71): direct-12V Dingo producer + OpenWrt router + fuse block
  box(-1.00, 0.99, 0.45, -0.60, 1.28, 0.71, 0);            // upper cubby hole enclosure above refrigerator
  box(-0.96, 1.01, 0.52, -0.82, 1.24, 0.69, 0);            // vertical ARM64 Mobile Dingo Producer chassis (direct 12V DC)
  poly([[-0.95, 1.18, 0.519], [-0.83, 1.18, 0.519]], 0);   // producer status-LED seam
  box(-0.82, 1.04, 0.55, -0.77, 1.08, 0.61, 0);            // plugged-in USB Armory Mk II stick (NXP SE050)
  box(-0.76, 1.01, 0.50, -0.62, 1.07, 0.67, 0);            // 4-antenna OpenWrt multi-WAN router (mwan3 + Travelmate)
  [[-0.75, 0.51], [-0.63, 0.51], [-0.75, 0.66], [-0.63, 0.66]].forEach(function(ant){
    poly([[ant[0], 1.07, ant[1]], [ant[0], 1.19, ant[1]]], 0);   // vertical antenna masts
  });
  box(-0.98, 1.16, 0.66, -0.88, 1.25, 0.70, 0);            // wall-mounted 12-circuit 12V DC blade fuse block
  for (var fb = 0; fb < 6; fb++){ var fbx = -0.972 + fb*0.0165; poly([[fbx, 1.185, 0.659], [fbx, 1.225, 0.659]], 0); } // blade fuses

  // --- 10. ONBOARD 3,600W PROPANE GENERATOR (part = 7: Passenger side +z, all the way in the back, on the bottom!) ---
  box(-2.02, 0.16, 0.36, -1.46, 0.46, 0.72, 7);            // lower rear passenger-side LP generator bay behind DRW axle
  roundRectXY(-1.99, 0.24, -1.48, 0.46, zW + 0.004, 0.025, 7, false); // exterior lower passenger compartment service door
  for (var gl = 0; gl < 3; gl++){ var gy2 = 0.29 + gl*0.045; poly([[-1.93, gy2, zW + 0.006], [-1.54, gy2, zW + 0.006]], 7); } // cooling louvers
  hRing(-1.66, 0.30, 0.54, 0.12, 16, 7);                   // internal generator alternator/fan shroud
  poly([[-1.96, 0.16, 0.64], [-2.10, 0.13, 0.68]], 7);     // lower rear generator exhaust tailpipe


  // --- 11. FORD 3.2L POWERSTROKE INLINE-5, 6R80 DRIVETRAIN & UNDER-DRIVER-SEAT CHASSIS BATTERY (part = 11) ---
  // Ring in the Y-Z plane at x (pulleys, turbo snail, driveshaft yokes, carrier bearing)
  function vRingYZ(cx, cy, cz, r, n, part){
    var pts = [];
    for (var i = 0; i <= n; i++){ var a = i/n*Math.PI*2; pts.push([cx, cy + Math.sin(a)*r, cz + Math.cos(a)*r]); }
    poly(pts, part);
  }
  // Octagonal-section driveshaft tube drawn as 4 parallel lines
  function tube(a, b, r, part){
    [[r, 0], [-r, 0], [0, r], [0, -r]].forEach(function(o){
      poly([[a[0], a[1] + o[0], a[2] + o[1]], [b[0], b[1] + o[0], b[2] + o[1]]], part);
    });
  }
  // Under-driver-seat dual-AGM chassis battery box (cab floor position, z < 0) — no seat drawn
  box(1.14, 0.25, -0.47, 1.42, 0.40, -0.24, 11);                                  // outer tray + dual-cell case
  poly([[1.14, 0.40, -0.355], [1.42, 0.40, -0.355]], 11);                         // center cell divider
  poly([[1.37, 0.40, -0.29], [1.37, 0.435, -0.29]], 11); hRing(1.37, 0.435, -0.29, 0.014, 8, 11);   // (+) post
  poly([[1.355, 0.452, -0.29], [1.385, 0.452, -0.29]], 11); poly([[1.37, 0.452, -0.305], [1.37, 0.452, -0.275]], 11);
  poly([[1.19, 0.40, -0.42], [1.19, 0.435, -0.42]], 11); hRing(1.19, 0.435, -0.42, 0.014, 8, 11);   // (-) post
  poly([[1.175, 0.452, -0.42], [1.205, 0.452, -0.42]], 11);
  poly([[1.28, 0.25, -0.475], [1.28, 0.405, -0.475], [1.28, 0.405, -0.235], [1.28, 0.25, -0.235]], 11); // hold-down strap
  // 3.2L Inline-5 PowerStroke turbo-diesel, longitudinal under the Transit hood
  box(1.64, 0.23, -0.12, 2.08, 0.30, 0.12, 11);                                   // lower oil pan sump
  box(1.60, 0.30, -0.15, 2.11, 0.50, 0.15, 11);                                   // engine block + cylinder head
  poly([[1.60, 0.42, -0.151], [2.11, 0.42, -0.151], [2.11, 0.42, 0.151], [1.60, 0.42, 0.151], [1.60, 0.42, -0.151]], 11); // head gasket seam
  box(1.62, 0.50, -0.09, 2.09, 0.56, 0.09, 11);                                   // narrow cam / valve cover
  for (var cyl = 0; cyl < 5; cyl++){                                               // 5 inline injector / coil bosses
    var cx = 1.67 + cyl*0.095;
    hRing(cx, 0.565, 0, 0.028, 10, 11);
    poly([[cx, 0.565, 0], [cx, 0.592, 0]], 11);
  }
  // Front accessory drive at x = 2.125: crank, water-pump/fan, high-output alternator + serpentine belt
  vRingYZ(2.125, 0.33, 0, 0.055, 14, 11);
  vRingYZ(2.125, 0.45, 0, 0.042, 12, 11);
  box(1.98, 0.41, -0.23, 2.11, 0.50, -0.14, 11);                                  // driver-side high-output alternator
  vRingYZ(2.125, 0.455, -0.185, 0.035, 12, 11);
  poly([[2.126, 0.275, 0], [2.126, 0.33, 0.055], [2.126, 0.45, 0.042], [2.126, 0.492, 0], [2.126, 0.49, -0.185],
        [2.126, 0.455, -0.22], [2.126, 0.33, -0.055], [2.126, 0.275, 0]], 11);       // serpentine belt loop
  // Passenger-side turbocharger snail + intercooler charge pipes + front intercooler / radiator core
  vRingYZ(1.80, 0.42, 0.19, 0.048, 12, 11);
  vRingYZ(1.76, 0.42, 0.19, 0.040, 12, 11);
  vRingYZ(1.80, 0.42, 0.19, 0.022, 8, 11);
  poly([[1.76, 0.468, 0.19], [1.80, 0.468, 0.19]], 11); poly([[1.76, 0.372, 0.19], [1.80, 0.372, 0.19]], 11);
  poly(bezier3([1.84, 0.44, 0.22], [1.98, 0.38, 0.27], [2.12, 0.33, 0.27], [2.20, 0.35, 0.24], 10), 11);   // hot-side charge pipe
  poly(bezier3([2.20, 0.47, 0.22], [2.14, 0.55, 0.20], [1.98, 0.56, 0.13], [1.88, 0.53, 0.10], 10), 11);   // cold-side return to intake
  box(2.20, 0.30, -0.30, 2.25, 0.51, 0.30, 11);
  for (var fin = 0; fin < 6; fin++){ var finY = 0.33 + fin*0.03; poly([[2.252, finY, -0.29], [2.252, finY, 0.29]], 11); }
  // 6R80 6-speed SelectShift: flared bellhousing tapering from x = 1.60 back to the main case + tailshaft housing
  quad([1.60, 0.44, -0.14], [1.60, 0.44, 0.14], [1.46, 0.37, 0.09], [1.46, 0.37, -0.09], 11);
  quad([1.60, 0.24, -0.14], [1.60, 0.24, 0.14], [1.46, 0.24, 0.09], [1.46, 0.24, -0.09], 11);
  quad([1.60, 0.24, -0.14], [1.60, 0.44, -0.14], [1.46, 0.37, -0.09], [1.46, 0.24, -0.09], 11);
  quad([1.60, 0.24, 0.14], [1.60, 0.44, 0.14], [1.46, 0.37, 0.09], [1.46, 0.24, 0.09], 11);
  box(1.12, 0.24, -0.09, 1.46, 0.37, 0.09, 11);
  box(0.98, 0.25, -0.055, 1.12, 0.33, 0.055, 11);
  // Two-piece tubular steel driveshaft along z = 0 with center carrier bearing + crossmember
  tube([0.98, 0.28, 0], [0.06, 0.255, 0], 0.022, 11);
  tube([0.06, 0.255, 0], [-0.77, 0.23, 0], 0.022, 11);
  vRingYZ(0.98, 0.28, 0, 0.03, 10, 11);
  vRingYZ(-0.77, 0.23, 0, 0.03, 10, 11);
  vRingYZ(0.06, 0.255, 0, 0.045, 12, 11);
  poly([[0.06, 0.255, -0.34], [0.06, 0.255, 0.34]], 11);
  poly([[-0.77, 0.23, 0], [-0.81, 0.23, 0]], 11);                                  // pinion snout
  // Dana heavy-duty full-floating DRW rear differential pumpkin + live axle housing
  hRing(-0.92, 0.23, 0, 0.115, 16, 11);
  vRingYZ(-0.92, 0.23, 0, 0.115, 16, 11);
  vRingXY(-0.92, 0.23, 0, 0.115, 16, 11);
  [-1, 1].forEach(function(s){
    poly([[-0.92, 0.205, s*0.11], [-0.92, 0.205, s*0.58]], 11);
    poly([[-0.92, 0.255, s*0.11], [-0.92, 0.255, s*0.58]], 11);
    vRingXY(-0.92, 0.23, s*0.58, 0.03, 10, 11);                                    // full-floating hub flange
  });
  // Turbo-diesel downpipe -> under-frame muffler -> passenger rear side exit
  poly(bezier3([1.78, 0.38, 0.19], [1.74, 0.22, 0.21], [1.45, 0.20, 0.20], [0.15, 0.215, 0.195], 14), 11);
  box(-0.35, 0.19, 0.14, 0.15, 0.24, 0.25, 11);
  poly(bezier3([-0.35, 0.215, 0.195], [-0.80, 0.17, 0.24], [-1.05, 0.17, 0.62], [-1.18, 0.19, 0.70], 12), 11);

  // --- 12. 3D HOLOGRAPHIC WIRING HARNESS (MODEL.wires, shown by part 10 and by every subsystem it touches) ---
  function chaikin(pts, iters){
    var out = pts;
    for (var it = 0; it < iters; it++){
      if (out.length < 3) return out;
      var nx = [out[0]];
      for (var i = 0; i < out.length - 1; i++){
        var a = out[i], b = out[i + 1];
        nx.push([a[0]*0.75 + b[0]*0.25, a[1]*0.75 + b[1]*0.25, a[2]*0.75 + b[2]*0.25]);
        nx.push([a[0]*0.25 + b[0]*0.75, a[1]*0.25 + b[1]*0.75, a[2]*0.25 + b[2]*0.75]);
      }
      nx.push(out[out.length - 1]);
      out = nx;
    }
    return out;
  }
  var WC = {
    pv:  { color: "#ffd23f", glow: "#ffae00", core: "#fff3c4" },   // Solar Gold · PV + alternator
    dc:  { color: "#ff3b3b", glow: "#ff1a1a", core: "#ffd0d0" },   // Crimson · +12V DC
    gnd: { color: "#7e93ab", glow: "#5d7690", core: "#dde7f2" },   // Steel · 12V DC ground
    ac:  { color: "#c26bff", glow: "#9d3bff", core: "#f1dfff" },   // Electric Violet · 120V AC
    ve:  { color: "#00d8ff", glow: "#00a8ff", core: "#cdf8ff" },   // Cyan · VE.Direct / VE.Bus
    net: { color: "#2fe08f", glow: "#00c070", core: "#cfffe6" }    // Emerald · Starlink Ethernet + SE050 USB-C
  };
  M.wires = [];
  // segs: consecutive waypoint runs (each smoothed on its own, so segment ends stay pinned to terminals)
  function wire(segs, kind, parts){
    var pts = [];
    segs.forEach(function(sg){ var s = chaikin(sg, 2); pts = pts.concat(pts.length ? s.slice(1) : s); });
    var cum = [0];
    for (var i = 1; i < pts.length; i++){
      var dx = pts[i][0] - pts[i-1][0], dy = pts[i][1] - pts[i-1][1], dz = pts[i][2] - pts[i-1][2];
      cum.push(cum[i-1] + Math.sqrt(dx*dx + dy*dy + dz*dz));
    }
    M.wires.push({ p: pts, color: WC[kind].color, glow: WC[kind].glow, core: WC[kind].core, parts: parts, cum: cum, len: cum[cum.length - 1] });
  }
  var SA = M.starAnchor, GLAND = [-0.38, 1.41, -0.62], MPPT_IN = [-0.36, 0.74, -0.64];
  var FUSE12 = [-0.93, 1.20, 0.68], ROUTER = [-0.69, 1.06, 0.60], POE_DOOR = [0.62, 1.28, 0.69];
  // Wall-mounted grey Starlink DC PoE injector box directly above the passenger coach entry door (mobile-starlink.jpg!)
  box(0.57, 1.22, 0.67, 0.67, 1.34, 0.72, 2);
  // 1. Solar Gold: 3 rooftop panels -> roof entry gland -> down driver pillar -> SmartSolar MPPT 150/35
  wire([[[0.15, 1.43, -0.45], [-0.10, 1.44, -0.55], GLAND], [GLAND, [-0.40, 1.30, -0.69], [-0.38, 0.84, -0.67]], [[-0.38, 0.84, -0.67], MPPT_IN]], "pv", [3, 9, 10]);
  wire([[[0.15, 1.43, 0.45], [-0.36, 1.445, 0.30], [-0.36, 1.445, -0.30], GLAND]], "pv", [3, 9, 10]);
  wire([[[-0.78, 1.43, -0.35], [-0.55, 1.44, -0.50], GLAND]], "pv", [3, 9, 10]);
  // 2. Solar Gold: PowerStroke alternator -> under-driver-seat battery (+) -> cab floor conduit -> Renogy 60A DC-DC input
  wire([[[2.04, 0.45, -0.20], [1.85, 0.47, -0.27], [1.55, 0.46, -0.30], [1.37, 0.435, -0.29]],
        [[1.37, 0.435, -0.29], [1.30, 0.30, -0.40], [1.02, 0.28, -0.52], [0.60, 0.28, -0.64]],
        [[0.60, 0.28, -0.64], [0.62, 0.50, -0.66], [0.59, 0.65, -0.63]]], "pv", [11, 9, 1, 10]);
  // 3. Crimson: Renogy 60A DC-DC output -> Lynx Distributor 1000 DC
  wire([[[0.33, 0.64, -0.63], [0.31, 0.595, -0.585], [0.13, 0.595, -0.585], [0.09, 0.66, -0.63]]], "dc", [11, 9, 1, 10]);
  // 4. Crimson: SmartSolar MPPT output -> Lynx Distributor 1000 DC
  wire([[[-0.30, 0.63, -0.63], [-0.28, 0.595, -0.585], [-0.12, 0.595, -0.585], [-0.09, 0.66, -0.63]]], "dc", [3, 9, 1, 10]);
  // 5. Diagonal 900Ah 4/0 takeoff: Battery #3 (+) -> 300A ANL -> rotary switch -> Lynx (+) ...
  wire([[[0.48, 0.54, -0.51], [0.40, 0.58, -0.56], [0.29, 0.58, -0.62], [0.275, 0.63, -0.63]],
        [[0.275, 0.63, -0.63], [0.275, 0.79, -0.63]],
        [[0.275, 0.79, -0.63], [0.27, 0.85, -0.62], [0.22, 0.85, -0.60], [0.17, 0.74, -0.61]],
        [[0.17, 0.74, -0.61], [0.12, 0.72, -0.62]]], "dc", [1, 9, 10]);
  //    ... and Battery #1 (-) -> Himinbjörg 500A shunt -> Lynx (-)
  wire([[[-0.45, 0.54, -0.51], [-0.45, 0.60, -0.57], [-0.24, 0.61, -0.61], [-0.19, 0.68, -0.65]],
        [[-0.19, 0.68, -0.65], [-0.15, 0.70, -0.64], [-0.13, 0.70, -0.63]]], "gnd", [1, 9, 10]);
  // 6. Heavy 4/0 inverter DC trunk: Lynx -> Victron MultiPlus 12/3000
  wire([[[-0.06, 0.62, -0.63], [-0.20, 0.52, -0.63], [-0.48, 0.44, -0.62], [-0.65, 0.44, -0.60], [-0.78, 0.48, -0.58]]], "dc", [6, 9, 1, 10]);
  // 7. Starlink Direct DC PoE feed: rises straight UP behind forward end of driver backboard (right where alternator enters 60A DC-DC),
  //    crosses OVER across the roof arch to the PoE box mounted above the passenger entry door, then feeds the cabover Starlink panel!
  wire([[[0.10, 0.70, -0.66], [0.56, 0.68, -0.68]],
        [[0.56, 0.68, -0.68], [0.56, 1.05, -0.69], [0.58, 1.35, -0.64]],
        [[0.58, 1.35, -0.64], [0.59, 1.40, -0.22], [0.60, 1.40, 0.22], [0.62, 1.35, 0.66], POE_DOOR],
        [POE_DOOR, [0.76, 1.31, 0.55], [0.94, 1.29, 0.28], SA]], "dc", [2, 1, 9, 10]);
  // 8. Upper Fridge Cubby 12V DC bus: bundles up behind the forward 60A DC-DC backboard, crosses over the same forward roof arch
  //    to above the passenger entry door, then runs straight back along the passenger kitchen upper cabinet into the fridge cubby!
  wire([[[0.04, 0.72, -0.66], [0.53, 0.70, -0.68]],
        [[0.53, 0.70, -0.68], [0.53, 1.05, -0.69], [0.55, 1.345, -0.64]],
        [[0.55, 1.345, -0.64], [0.56, 1.392, -0.22], [0.57, 1.392, 0.22], [0.59, 1.34, 0.66], [0.60, 1.255, 0.685]],
        [[0.60, 1.255, 0.685], [0.20, 1.25, 0.685], [-0.25, 1.245, 0.685], [-0.60, 1.235, 0.685], FUSE12]], "dc", [0, 9, 1, 10]);
  wire([[FUSE12, [-0.91, 1.17, 0.65], [-0.89, 1.14, 0.62]]], "dc", [0, 10]);
  wire([[FUSE12, [-0.84, 1.10, 0.68], [-0.74, 1.08, 0.64], ROUTER]], "dc", [0, 2, 10]);
  // 9a. Short Electric Violet 120V AC Shore Power run: driver-side 30A shore power inlet right beside MultiPlus -> MultiPlus AC-IN
  wire([[[-1.10, 0.57, -zW - 0.004], [-1.07, 0.57, -0.71], [-0.97, 0.55, -0.66], [-0.90, 0.49, -0.60]]], "ac", [6, 10]);
  // 9b. Electric Violet 120V AC: 3.6kW LP generator -> cross-chassis conduit -> MultiPlus AC-IN -> WFCO breaker panel
  wire([[[-1.68, 0.30, 0.54], [-1.60, 0.24, 0.52], [-1.50, 0.23, 0.50]],
        [[-1.50, 0.23, 0.50], [-1.50, 0.23, -0.56]],
        [[-1.50, 0.23, -0.56], [-1.20, 0.30, -0.58], [-0.86, 0.46, -0.58]],
        [[-0.86, 0.46, -0.58], [-0.83, 0.39, -0.58], [-0.80, 0.32, -0.58]]], "ac", [7, 6, 10]);
  // 10. Emerald: Cabover Starlink dish -> PoE box above passenger door -> straight back along passenger kitchen upper wall -> OpenWrt router -> Mobile Dingo -> SE050
  wire([[SA, [0.94, 1.285, 0.29], [0.76, 1.305, 0.56], POE_DOOR],
        [POE_DOOR, [0.20, 1.278, 0.675], [-0.25, 1.27, 0.67], [-0.60, 1.255, 0.655], ROUTER],
        [ROUTER, [-0.78, 1.10, 0.60], [-0.88, 1.12, 0.60]],
        [[-0.88, 1.12, 0.60], [-0.84, 1.08, 0.59], [-0.80, 1.06, 0.58]]], "net", [2, 0, 10]);
  // 11. Cyan: MultiPlus VE.Bus -> Cerbo GX / VE gateway; Himinbjörg shunt + SmartSolar MPPT VE.Direct -> gateway
  wire([[[-0.78, 0.72, -0.58], [-0.72, 0.82, -0.60], [-0.56, 0.83, -0.66], [-0.48, 0.78, -0.66]]], "ve", [6, 9, 10]);
  wire([[[-0.20, 0.72, -0.65], [-0.21, 0.85, -0.66], [-0.33, 0.855, -0.66], [-0.40, 0.855, -0.66], [-0.47, 0.78, -0.66]]], "ve", [6, 9, 10]);

  // --- 13. HOLOGRAM EMITTER PAD RINGS (part = 5) ---
  hRing(0.06, -0.02, 0, 2.58, 56, 5);
  hRing(0.06, -0.02, 0, 2.15, 48, 5);
  return M;
})();

function resize(){
  var r = cv.getBoundingClientRect();
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = Math.max(1, r.width); H = Math.max(1, r.height);
  cv.width = Math.round(W*DPR); cv.height = Math.round(H*DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  draw(lastT);
}
/* Star Wars holographic signal generator: locked 60/120fps batched Canvas2D (zero per-path shadowBlur or getImageData stalls)
   Syncs actual rig wireframe line intensity, scan-wave vertex jitter, chromatic split, projection cone, and emitter lens! */
var coneEl = $("holo-cone"), lensEl = $("holo-lens");
function holoSignal(t){
  if (reduce) return { gain: 1, split: 1.3, glitch: 0, bandY: -999, bandAmp: 0 };
  // Layered projector carrier hum + deterministic ILM holoprojector optical dips/flickers
  var hum = 0.93 + 0.05*Math.sin(t*19.7) + 0.03*Math.cos(t*43.3);
  var w1 = Math.sin(t*2.35)*Math.sin(t*5.71), w2 = Math.sin(t*11.3 + 1.4)*Math.cos(t*29.1);
  var dip = 1.0, glitch = 0;
  if (w1 > 0.74){
    // Brief authentic double-pulse projector brownout where the rig wireframe lines themselves fade & shimmer
    var pulse = 0.5 + 0.5*Math.sin(t*67.0);
    dip = 0.42 + 0.34*pulse;
    glitch = (1 - pulse)*4.2;
  } else if (w2 > 0.86){
    dip = 0.68 + 0.16*Math.sin(t*83.0);
    glitch = 1.8;
  }
  var gain = Math.max(0.34, Math.min(1.06, hum * dip));
  var bandY = (((t * 0.24) % 1.28) - 0.14) * H;
  return { gain: gain, split: 1.2 + (1 - Math.min(1, gain))*5.5 + glitch*0.45, glitch: glitch, bandY: bandY, bandAmp: 2.2 + glitch*1.1 };
}
function project(p, t, sig){
  var c = Math.cos(yaw), s = Math.sin(yaw);
  var x = p[0]*c - p[2]*s, z = p[0]*s + p[2]*c, y = p[1];
  var pc = Math.cos(pitch), ps = Math.sin(pitch);
  var y2 = y*pc - z*ps, z2 = y*ps + z*pc;
  var scale = Math.min(W/6.1, H/4.2);
  var bob = reduce ? 0 : Math.sin(t*1.3)*3.5;
  var sx = W/2 + (x - 0.06)*scale, sy = H*0.66 - y2*scale + bob;
  if (sig && !reduce){
    // Passing holographic scan-wave & micro-dropout horizontal raster displacement directly on the rig lines
    var dy = sy - sig.bandY;
    if (Math.abs(dy) < 30){
      var env = 1 - Math.abs(dy)/30;
      sx += Math.sin(dy*0.32 + t*34) * sig.bandAmp * env * env;
    }
    if (sig.glitch > 0.5){
      var slice = Math.sin(sy*0.19 + t*58);
      if (slice > 0.78) sx += (slice - 0.78) * 18 * sig.glitch;
    }
  }
  return [sx, sy, z2];
}
function buildBuckets(t, sig){
  // 0: cyan body, 1: emitter pad, 2: fridge dim, 3: amber context, 4: hot highlighted subsystem, 5: scan-wave shimmer lines
  var B = [[], [], [], [], [], []];
  for (var idx = 0; idx < MODEL.length; idx++){
    var m = MODEL[idx], pts = m.p;
    var hot = m.part === highlight;
    var fridgeCtx = (m.part === 8 && (highlight === 0 || highlight === 6));
    var powerCtx = (m.part === 9 && highlight === 1) || (m.part === 1 && highlight === 9);
    var xrayEquip = highlight === 10 && m.part !== 4 && m.part !== 5;
    var bIdx = m.part === 5 ? 1 : (hot ? 4 : (xrayEquip ? 2 : ((powerCtx || fridgeCtx) ? 3 : (m.part === 8 ? 2 : 0))));
    var proj = new Array(pts.length), nearBand = false;
    for (var i = 0; i < pts.length; i++){
      var q = project(pts[i], t, sig);
      proj[i] = q;
      if (!reduce && Math.abs(q[1] - sig.bandY) < 26) nearBand = true;
    }
    B[bIdx].push(proj);
    if (nearBand && bIdx !== 1) B[5].push(proj);
  }
  return B;
}
function strokeBucket(polylines, dx, style, width, alpha){
  if (!polylines.length || alpha <= 0.01) return;
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = style;
  ctx.lineWidth = width;
  ctx.beginPath();
  for (var j = 0; j < polylines.length; j++){
    var pts = polylines[j];
    for (var i = 0; i < pts.length; i++){
      if (i === 0) ctx.moveTo(pts[i][0] + dx, pts[i][1]);
      else ctx.lineTo(pts[i][0] + dx, pts[i][1]);
    }
  }
  ctx.stroke();
}
/* 3D holographic wiring harness: every MODEL.wires polyline in its true domain color + 2 travelling energy pulses */
var WIRE_HOSTS = { 0: 1, 1: 1, 2: 1, 3: 1, 6: 1, 7: 1, 9: 1, 11: 1 };
function wirePoint(w, u){
  var d = u*w.len, i = 1;
  while (i < w.cum.length - 1 && w.cum[i] < d) i++;
  var a = w.p[i - 1], b = w.p[i], seg = w.cum[i] - w.cum[i - 1], k = seg > 0 ? (d - w.cum[i - 1])/seg : 0;
  k = Math.max(0, Math.min(1, k));
  return [a[0] + (b[0] - a[0])*k, a[1] + (b[1] - a[1])*k, a[2] + (b[2] - a[2])*k];
}
function strokeWire(proj, style, width, alpha){
  if (alpha <= 0.01) return;
  ctx.globalAlpha = alpha; ctx.strokeStyle = style; ctx.lineWidth = width;
  ctx.beginPath();
  for (var i = 0; i < proj.length; i++){ if (i === 0) ctx.moveTo(proj[i][0], proj[i][1]); else ctx.lineTo(proj[i][0], proj[i][1]); }
  ctx.stroke();
}
function drawWires(t, sig, g){
  var list = MODEL.wires;
  if (!list || !list.length) return;
  var all = highlight === 10, host = WIRE_HOSTS[highlight] === 1;
  for (var idx = 0; idx < list.length; idx++){
    var w = list[idx], live = all || (host && w.parts.indexOf(highlight) >= 0);
    var proj = new Array(w.p.length);
    for (var i = 0; i < w.p.length; i++) proj[i] = project(w.p[i], t, sig);
    if (!live){ strokeWire(proj, w.color, 1.1, 0.12*g); continue; }   // ghosted harness, always faintly visible
    strokeWire(proj, w.glow, 4.2, 0.26*g);
    strokeWire(proj, w.color, 2.2, 0.62*g);
    strokeWire(proj, w.core, 1.25, 0.95*g);
    for (var k = 0; k < 2; k++){
      var u = ((t*0.42 + idx*0.17 + k*0.5) % 1);
      var q = project(wirePoint(w, u), t, sig);
      ctx.globalAlpha = 0.32*g; ctx.fillStyle = w.glow;
      ctx.beginPath(); ctx.arc(q[0], q[1], 5.4, 0, Math.PI*2); ctx.fill();
      ctx.globalAlpha = Math.min(1, 0.95*g + 0.05); ctx.fillStyle = w.core;
      ctx.beginPath(); ctx.arc(q[0], q[1], 2.6, 0, Math.PI*2); ctx.fill();
    }
  }
}
function draw(t){
  var sig = holoSignal(t), g = sig.gain, xray = highlight === 10, bodyK = xray ? 0.32 : 1;
  // Sync DOM holoprojector cone & emitter lens intensity directly to the rig wireframe flicker!
  if (coneEl) coneEl.style.opacity = (0.35 + 0.65*g).toFixed(3);
  if (lensEl) lensEl.style.opacity = (0.52 + 0.48*g).toFixed(3);

  ctx.clearRect(0, 0, W, H);
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round"; ctx.lineJoin = "round";

  // Subtle Star Wars projector carrier rays from bottom emitter lens up into the floating rig wireframe
  var emitX = W*0.5, emitY = H - 12;
  ctx.beginPath();
  [[-1.85,0.24,-0.68],[1.95,0.24,-0.52],[-1.85,0.24,0.68],[1.95,0.24,0.52],[0.0,1.38,0.0]].forEach(function( anchorPt ){
    var qp = project(anchorPt, t, sig);
    ctx.moveTo(emitX, emitY); ctx.lineTo(qp[0], qp[1]);
  });
  ctx.strokeStyle = "#00d8ff"; ctx.lineWidth = 0.9; ctx.globalAlpha = 0.085 * g; ctx.stroke();

  var B = buildBuckets(t, sig);
  // Chromatic aberration fringes widen dynamically during holographic signal dips
  strokeBucket(B[0], -sig.split, "rgba(255,60,140,0.9)", 1.0, 0.19 * g * bodyK);
  strokeBucket(B[0],  sig.split, "rgba(0,255,215,0.9)",  1.0, 0.22 * g * bodyK);
  strokeBucket(B[4], -sig.split*1.15, "rgba(255,90,160,0.9)", 1.2, 0.25 * g);
  strokeBucket(B[4],  sig.split*1.15, "rgba(120,255,240,0.95)", 1.2, 0.28 * g);

  // Multi-pass additive photonic bloom (replaces slow per-path shadowBlur for buttery 60/120fps)
  strokeBucket(B[1], 0, "#00d8ff", 2.6, 0.10 * g);
  strokeBucket(B[1], 0, "#00d8ff", 1.1, 0.34 * g);
  strokeBucket(B[0], 0, "#00d8ff", 4.4, 0.13 * g * bodyK);
  strokeBucket(B[0], 0, "#00d8ff", 2.2, 0.26 * g * bodyK);
  strokeBucket(B[0], 0, "#4ce6ff", 1.15, 0.88 * g * bodyK);
  if (xray){ strokeBucket(B[2], 0, "#00d8ff", 2.4, 0.16 * g); strokeBucket(B[2], 0, "#a8f6ff", 1.1, 0.86 * g); }
  else strokeBucket(B[2], 0, "#00d8ff", 1.05, 0.45 * g);
  strokeBucket(B[3], 0, "#ffb23a", 3.2, 0.18 * g);
  strokeBucket(B[3], 0, "#ffc266", 1.2, 0.74 * g);
  // Hot selected subsystem: bright cyan-white bloom + razor-sharp white core flickering with the beam
  strokeBucket(B[4], 0, "#00e5ff", 5.4, 0.24 * g);
  strokeBucket(B[4], 0, "#b8fbff", 2.6, 0.45 * g);
  strokeBucket(B[4], 0, "#ffffff", 1.45, Math.min(1, 0.96 * g + 0.08));
  // Travelling holographic scan-wave highlight directly across the rig lines as the band sweeps past
  strokeBucket(B[5], 0, "#d6ffff", 1.7, 0.42 * g);

  // 3D wiring harness (true domain colors + travelling energy pulses)
  drawWires(t, sig, g);

  // Horizontal holographic scanline comb modulated onto the rig lines (authentic Star Wars holotable raster)
  if (!reduce){
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0," + (0.14 + (1 - Math.min(1, g))*0.18).toFixed(3) + ")";
    var phase = Math.floor((t*18) % 3);
    for (var sy = phase; sy < H; sy += 3){
      ctx.fillRect(0, sy, W, 1);
    }
    ctx.globalCompositeOperation = "lighter";
  }

  // Highlighted part callout (hidden in full 3D Wiring overview so the top of the hologram stays clean)
  if (highlight !== 10){
    var anchor = {
      0: [-0.80, 1.15, 0.58],
      1: [0.04, 0.48, -0.57],
      2: MODEL.starAnchor,
      3: [-0.78, 1.43, 0.0],
      6: [-0.80, 0.66, -0.58],
      7: [-1.74, 0.31, 0.62],
      9: [0.06, 0.72, -0.62],
      11: [1.85, 0.44, -0.05]
    }[highlight] || [-0.78, 1.43, 0.0];
    var lbl = (PART_META[highlight] || PART_META[3]).lbl;
    ctx.font = "bold 10px ui-monospace,Menlo,Consolas,monospace";
    var lblW = ctx.measureText(lbl).width;
    var a = project(anchor, t, sig), side = a[0] < W/2 ? -1 : 1;
    if (side < 0 && a[0] - 72 - lblW < 6) side = 1;
    else if (side > 0 && a[0] + 72 + lblW > W - 6) side = -1;
    var ex = a[0] + side*68, ey = Math.max(26, Math.min(H - 28, a[1] - 58));
    ex = side < 0 ? Math.max(ex, lblW + 10) : Math.min(ex, W - lblW - 10);
    ctx.globalAlpha = Math.min(1, 0.35 + 0.65*g);
    ctx.strokeStyle = "#ffb23a"; ctx.lineWidth = 1.25;
    ctx.beginPath(); ctx.arc(a[0], a[1], 6 + (reduce ? 0 : Math.sin(t*4)*2), 0, Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(a[0] + side*6, a[1] - 4); ctx.lineTo(ex, ey); ctx.lineTo(ex + side*92, ey); ctx.stroke();
    ctx.fillStyle = "#ffb23a"; ctx.font = "bold 10px ui-monospace,Menlo,Consolas,monospace";
    ctx.textAlign = side < 0 ? "right" : "left";
    ctx.fillText(lbl, ex + side*4, ey - 5);
    ctx.textAlign = "left";
  }

  // Uplink beam: single cabover-moonroof Starlink (plus mwan3/Travelmate wireless WAN arc when Starlink drops during failover demo)
  (function(){
    var p = project(MODEL.starAnchor, t, sig), lost = linkLoss > 0;
    if (!(lost && !reduce && Math.sin(t*28) > 0.2)){
      ctx.globalAlpha = (lost ? 0.9 : 0.65) * g;
      ctx.strokeStyle = lost ? "rgba(255,75,58,0.9)" : "rgba(0,216,255,0.78)";
      ctx.lineWidth = 1.3;
      ctx.setLineDash(lost ? [1, 9] : [3, 6]); ctx.lineDashOffset = -t*26;
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 38, lost ? Math.max(8, p[1] - 48) : 8); ctx.stroke(); ctx.setLineDash([]);
      if (lost){ ctx.fillStyle = "#ff4b3a"; ctx.font = "bold 10px ui-monospace,Menlo,Consolas,monospace"; ctx.fillText("✕ STARLINK OBSTRUCTED", p[0] + 42, Math.max(18, p[1] - 50)); }
    }
    if (linkLoss === 2){
      var wr = project([-0.80, 1.18, 0.58], t, sig);
      ctx.globalAlpha = 0.88 * g; ctx.strokeStyle = "rgba(47,224,143,0.95)"; ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 5]); ctx.lineDashOffset = -t*24;
      ctx.beginPath(); ctx.moveTo(wr[0], wr[1]); ctx.lineTo(Math.max(16, wr[0] - 96), Math.max(24, wr[1] - 34)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#2fe08f"; ctx.font = "bold 9.5px ui-monospace,Menlo,Consolas,monospace";
      ctx.fillText("⇄ MWAN3 + TRAVELMATE WIFI", Math.max(12, wr[0] - 168), Math.max(18, wr[1] - 40));
    }
  })();
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}
var t0 = performance.now(), visible = true, prev = t0, _alive = true, _rafId = 0, _holoIo = null;
function loop(now){
  if (!_alive) return;
  var dt = Math.min(0.05, (now - prev)/1000); prev = now;
  lastT = (now - t0)/1000;
  if (pitchTween){
    var dp = pitchTween.to - pitch;
    if (Math.abs(dp) < 0.01){ pitch = pitchTween.to; pitchTween = null; }
    else pitch += dp * Math.min(1, dt * 6);
  }
  if (yawTween){
    var d = yawTween.to - yaw;
    if (Math.abs(d) < 0.015){ yaw = yawTween.to; yawTween = null; }
    else yaw += d * Math.min(1, dt * 8.5);
  } else if (!paused && !pitchTween){
    yaw += dt*0.35*spin;
  }
  if (visible) draw(lastT);
  _rafId = requestAnimationFrame(loop);
}
if ("IntersectionObserver" in window){
  _holoIo = new IntersectionObserver(function(es){ visible = es[0].isIntersecting; });
  _holoIo.observe(cv);
}
window.addEventListener("resize", resize);
$("rot-l").addEventListener("click", function(){ yaw -= 0.4; spin = -1; yawTween = null; redraw(); });
$("rot-r").addEventListener("click", function(){ yaw += 0.4; spin = 1; yawTween = null; redraw(); });
$("rot-p").addEventListener("click", function(){ paused = !paused; this.setAttribute("aria-pressed", paused ? "true" : "false"); this.textContent = paused ? "SPIN" : "PAUSE"; });
var dragX = null;
cv.addEventListener("pointerdown", function(e){ dragX = e.clientX; yawTween = null; cv.setPointerCapture(e.pointerId); });
cv.addEventListener("pointermove", function(e){ if (dragX === null) return; yaw += (e.clientX - dragX)*0.01; dragX = e.clientX; redraw(); });
cv.addEventListener("pointerup", function(){ dragX = null; });
cv.addEventListener("pointercancel", function(){ dragX = null; });
cv.style.cursor = "grab"; cv.style.touchAction = "pan-y";

/* ---------- embedded electrical + network schematics: click-to-inspect drawers + bus filters ---------- */
var DETAILS = {
  solar: {
    zone: "ZONE 1 · ROOFTOP SOLAR HARVESTING (SOLAR GOLD)",
    title: "3-Panel Rooftop Monocrystalline Array",
    desc: "Two longitudinal panels flank the center rooftop A/C shroud while a third transverse panel spans mid-rear behind the A/C. Feeds PV+ and PV- down through the roof gland to the driver-side power backboard.",
    specs: [["Array Layout","2× Longitudinal + 1× Transverse"],["Panels","3× Monocrystalline"],["Controller","SmartSolar MPPT 150/35"],["Isolation","Manual Thermal PV Breaker"]],
    wires: [
      "<b>PV+ Lead (Gold):</b> Lands on top stud of the surface-mount thermal DC breaker before entering MPPT PV+.",
      "<b>PV- Lead (Steel):</b> Lands directly on the SmartSolar MPPT 150/35 PV- screw terminal."
    ],
    img: "/assets/images/fleet-sunset.jpg",
    cap: "PHOTO EVIDENCE · 2017 THOR GEMINI 23TR ROOFTOP SOLAR & SLEEK CLASS B+ CABOVER"
  },
  pvbreaker: {
    zone: "ZONE 1 · DRIVER-SIDE BACKBOARD (SOLAR GOLD)",
    title: "Surface-Mount Resettable Solar PV DC Breaker",
    desc: "Waterproof surface-mount thermal DC circuit breaker with yellow manual trip/reset lever mounted below-left of the SmartSolar MPPT 150/35, allowing one-touch PV array isolation during maintenance.",
    specs: [["Type","Manual-Trip Thermal DC Breaker"],["Location","Aft Lower Left of Backboard"],["Protected Line","Rooftop Solar PV+"],["Downstream","SmartSolar MPPT 150/35 PV+"]],
    wires: [
      "<b>Line Stud:</b> Rooftop solar PV+ conductor.",
      "<b>Load Stud:</b> Jumper looping up into the SmartSolar MPPT 150/35 PV+ terminal."
    ],
    img: "/assets/images/mobile-lifepo4-bank.jpg",
    cap: "PHOTO EVIDENCE · THERMAL PV BREAKER BELOW-LEFT OF SMARTSOLAR MPPT 150/35"
  },
  mppt: {
    zone: "ZONE 1 · VICTRON SOLAR CHARGING (PV → 12V DC)",
    title: "Victron SmartSolar Charger MPPT 150/35 (VRM #279)",
    desc: "150V max open-circuit PV / 35A max 12V LiFePO4 charge controller mounted on the aft end of the driver-side backboard, streaming live wattage, daily yield, and charge state over VE.Direct to the Cerbo GX MK2.",
    specs: [["Model","SmartSolar MPPT 150/35"],["VRM Instance","279"],["Max Charge","35 A into 12V Lynx Bus"],["Telemetry","VE.Direct -> Cerbo GX MK2"]],
    wires: [
      "<b>BATT+ / BATT- (6 AWG 12V DC):</b> Routed into MEGA-fused Slot #1 of the Victron Lynx Distributor 1000 DC.",
      "<b>PV+ / PV-:</b> Routed from rooftop solar array via the manual thermal PV breaker.",
      "<b>VE.Direct Port:</b> Real-time solar telemetry into Cerbo GX MK2."
    ],
    img: "/assets/images/mobile-lifepo4-bank.jpg",
    cap: "PHOTO EVIDENCE · VICTRON SMARTSOLAR MPPT 150/35 ON DRIVER-SIDE BACKBOARD"
  },
  dcdc: {
    zone: "ZONE 1 · ALTERNATOR CHARGING (12V DC)",
    title: "Renogy 60A DC-DC Alternator Battery Charger",
    desc: "Isolated multi-stage 12V DC-DC charger mounted on the forward right end of the backboard. Pulls up to 60A (~780W) from the Ford Transit 350 HD alternator while underway without overloading the chassis electrical bus.",
    specs: [["Model","Renogy 60A DC-DC (RNG-DCC1212-60)"],["Max Output","60 A Regulated LiFePO4 Profile"],["Input","Right-Side Transit Starter/Alt + D+"],["Output","Left-Side 4 AWG -> Lynx Slot #2"]],
    wires: [
      "<b>Right Terminal Block (Input):</b> Heavy positive/negative feed from Ford Transit 350 HD starter/alternator bus + D+ ignition trigger.",
      "<b>Left Terminal Block (Output):</b> Crimson/black 4 AWG 12V DC pair routed straight into a MEGA-fused slot of the Lynx Distributor 1000 DC."
    ],
    img: "/assets/images/mobile-lifepo4-bank.jpg",
    cap: "PHOTO EVIDENCE · RENOGY 60A DC-DC BATTERY CHARGER ON FORWARD RIGHT OF BACKBOARD"
  },
  lifepo4: {
    zone: "ZONE 2 · 12V DC ENERGY STORAGE (CRIMSON BUS)",
    title: "3× Ampere Time 12V 300Ah LiFePO4 Plus Bank (900Ah / 11.52 kWh)",
    desc: "Three 300Ah LiFePO4 Plus packs bolted lengthwise along the driver-side floor in aluminum L-brackets. Wired in parallel with 4/0 AWG copper lugs using balanced diagonal takeoff so every cell group shares load evenly.",
    specs: [["Capacity","900 Ah · 11.52 kWh Nominal"],["Configuration","3× 12.8V 300Ah Parallel"],["Interconnects","4/0 AWG Tinned Copper Lugs"],["Autonomy","10+ Days Continuous Node Runtime"]],
    wires: [
      "<b>Battery #1 (- Aft):</b> Heavy 4/0 AWG negative takeoff up to Himinbjörg BMV-712 500A brass shunt.",
      "<b>Battery #3 (+ Forward):</b> Heavy 4/0 AWG positive takeoff up to bottom stud of 300A ceramic ANL main fuse."
    ],
    img: "/assets/images/mobile-lifepo4-bank.jpg",
    cap: "PHOTO EVIDENCE · 3× AMPERE TIME 12V 300Ah LiFePO4 PLUS PARALLEL BANK"
  },
  shunt: {
    zone: "ZONE 2 · PRECISION 12V DC METERING",
    title: "Himinbjörg · Victron BMV-712 Smart 500A / 50mV Shunt (VRM #278)",
    desc: "Bolted inline between Battery #1 (-) and the left M8 negative input of the Lynx Distributor 1000 DC. Every single electron entering or leaving the 900Ah bank passes through this brass shunt.",
    specs: [["Custom Name","Himinbjörg (VRM #278)"],["Shunt Rating","500 A / 50 mV Brass"],["Monitor","Victron BMV-712 Smart"],["Telemetry","VE.Direct + BLE Smart"]],
    wires: [
      "<b>BATTERY MINUS (Left M10 Lug):</b> Sole connection to Battery #1 (-) negative bank terminal.",
      "<b>LOAD / SYSTEM MINUS (Right M10 Lug):</b> Bolted directly to Lynx Distributor 1000 DC negative busbar.",
      "<b>White B1 Lead + RJ12 VE.Direct:</b> Fused positive voltage sense + live SoC/current stream to Cerbo GX MK2."
    ],
    img: "/assets/images/mobile-lifepo4-bank.jpg",
    cap: "PHOTO EVIDENCE · HIMINBJÖRG 500A BRASS SHUNT BOLTED TO LEFT END OF LYNX 1000 DC"
  },
  lynx: {
    zone: "ZONE 2 · DRIVER-SIDE HIGH-CURRENT 12V DC BACKBOARD",
    title: "Victron Lynx Distributor 1000 DC",
    desc: "Central 1000A M8 positive and negative 12V DC distribution bus housing four MEGA-fused branches with blown-fuse detection LEDs.",
    specs: [["Bus Rating","1,000 A Continuous M8"],["Fused Branches","4× MEGA Slots + Status LEDs"],["Main Protection","300A ANL + Rotary Cutoff"],["Takeoff Topology","Balanced Cross-Diagonal 4/0"]],
    wires: [
      "<b>Slot 1 (6 AWG 12V DC):</b> Victron SmartSolar MPPT 150/35 charge input.",
      "<b>Slot 2 (4 AWG 12V DC):</b> Renogy 60A DC-DC alternator charger input.",
      "<b>Slot 3 (4/0 AWG 12V DC):</b> Heavy inverter/charger trunk to Victron MultiPlus 12/3000/120-50.",
      "<b>Slot 4 (12V DC Feed):</b> Coach 12V house panel + upper fridge cubby 12-circuit DC blade fuse block."
    ],
    img: "/assets/images/mobile-lifepo4-bank.jpg",
    cap: "PHOTO EVIDENCE · VICTRON LYNX DISTRIBUTOR 1000 DC CENTERED ON BACKBOARD"
  },
  anl: {
    zone: "ZONE 2 · 12V DC OVERCURRENT & MASTER ISOLATION",
    title: "300A Ceramic ANL Main Fuse & Red Rotary Master Switch",
    desc: "Primary positive-rail catastrophic short-circuit fuse (300A white ceramic ANL element) paired with a heavy-duty red rotary master disconnect switch feeding the right end of the Lynx Distributor 1000 DC.",
    specs: [["Main Fuse","300A Ceramic ANL Block"],["Disconnect","Heavy-Duty Red Rotary Switch"],["Cable Gauge","4/0 AWG Heat-Shrunk Copper"],["Upstream","Battery #3 (+) Forward Post"]],
    wires: [
      "<b>Bottom ANL Stud:</b> 4/0 AWG crimson +12V takeoff from Battery #3 (+).",
      "<b>Top ANL Stud -> Rotary Switch -> Lynx (+):</b> Short straight 4/0 AWG +12V bus links."
    ],
    img: "/assets/images/mobile-lifepo4-bank.jpg",
    cap: "PHOTO EVIDENCE · 300A CERAMIC ANL MAIN FUSE & RED ROTARY DISCONNECT"
  },
  gen: {
    zone: "ZONE 3 · 120V AC SHORE & PROPANE BACKUP (ELECTRIC VIOLET)",
    title: "30A Shore Inlet & Onboard 3,600W LP Propane Generator",
    desc: "30A / 120V AC shore power inlet and the lower rear passenger-side 3.6 kW Onan LP propane generator feed the automatic AC transfer switch upstream of MultiPlus AC-IN for bad-weather winter recovery.",
    specs: [["Shore Service","30A / 120V AC 60Hz"],["Generator","3,600 W Onboard LP Propane"],["Location","Rear Passenger Lower Bay"],["Downstream","MultiPlus 12/3000 AC-IN"]],
    wires: [
      "<b>30A Shore + 3.6kW LP Gen (120V AC Violet):</b> Routed via automatic transfer switch into MultiPlus AC-IN (up to 50A transfer capacity)."
    ],
    img: "/assets/images/fleet-sunset.jpg",
    cap: "PHOTO EVIDENCE · 2017 THOR GEMINI 23TR WITH LOWER REAR PASSENGER LP GENERATOR BAY"
  },
  multiplus: {
    zone: "ZONE 3 · 12V DC ⇄ 120V AC INVERTER / CHARGER",
    title: "Star Forge · Victron MultiPlus 12/3000/120-50 120V (VRM #276)",
    desc: "Recessed in the driver-side wood cabinet directly opposite the passenger refrigerator and right above the WFCO breaker panel. Bridges the 12V DC Lynx bus (Crimson) and the coach 120V AC bus (Violet) with <20 ms transfer and 120A battery charging.",
    specs: [["Model","MultiPlus 12/3000/120-50 120V"],["VRM Instance","276 (Custom Name: Star Forge)"],["Transfer","< 20 ms Uninterruptible UPS"],["Telemetry","RJ45 VE.Bus -> Cerbo GX MK2"]],
    wires: [
      "<b>DC+ / DC- (4/0 AWG Crimson/Steel):</b> Heavy 12V DC trunk from Lynx Distributor 1000 DC.",
      "<b>AC-IN / AC-OUT (10 AWG 120V AC Violet):</b> Shore/Gen AC in; regulated 120V AC out to WFCO breaker panel below.",
      "<b>RJ45 VE.Bus (Cyan):</b> Live AC load, voltage, state, and temperature telemetry."
    ],
    img: "/assets/images/mobile-victron-multiplus.jpg",
    cap: "PHOTO EVIDENCE · VICTRON MULTIPLUS 12/3000 ABOVE WFCO PANEL (OPPOSITE FRIDGE)"
  },
  wfco: {
    zone: "ZONE 3 · COACH 120V AC & 12V DC DISTRIBUTION",
    title: "WFCO 8900-Series 120V AC Breaker & 12V DC Fuse Center",
    desc: "Mounted directly beneath the MultiPlus 12/3000 cabinet. Distributes MultiPlus-backed 120V AC branch circuits (Violet) alongside coach 12V DC house appliance fuses (Crimson). Because the stake pool and router run on direct 12V DC, coach AC loads can be shut off completely without affecting block production.",
    specs: [["Location","Below MultiPlus Driver Cabinet"],["120V AC Bus","MultiPlus AC-OUT Branch Breakers"],["Cubby AC Outlet","Auxiliary 120V AC Only"],["12V DC Bus","Coach Appliances & Lighting"]],
    wires: [
      "<b>10 AWG 120V AC Feed (Violet):</b> Directly from MultiPlus AC-OUT-1.",
      "<b>12V DC House Feed (Crimson):</b> From Lynx Distributor 12V branch."
    ],
    img: "/assets/images/victron-install.jpg",
    cap: "PHOTO EVIDENCE · MULTIPLUS WIRING & LOWER WFCO AC/DC BREAKER PANEL"
  },
  cerbo: {
    zone: "ZONE 4 · VICTRON TELEMETRY GATEWAY (CYAN)",
    title: "Victron Cerbo GX MK2 (Venus OS · VRM Portal)",
    desc: "Central Victron telemetry gateway polling Himinbjörg (BMV-712), SmartSolar MPPT 150/35, and MultiPlus 12/3000 over encrypted local telemetry and publishing read-only status to VRM.",
    specs: [["Gateway","Cerbo GX MK2 (Venus OS)"],["VRM Site","'Star Forge' (Read-Only)"],["Local Transport","Encrypted HTTPS + TLS-MQTT"],["Plaintext/Modbus","Disabled"]],
    wires: [
      "<b>VE.Direct #1:</b> BMV-712 Smart 500A Shunt ('Himinbjörg', instance 278).",
      "<b>VE.Direct #2:</b> SmartSolar Charger MPPT 150/35 (instance 279).",
      "<b>VE.Bus RJ45:</b> MultiPlus 12/3000/120-50 120V ('Star Forge', instance 276)."
    ],
    img: "/assets/images/mobile-lifepo4-bank.jpg",
    cap: "PHOTO EVIDENCE · VICTRON TELEMETRY BUS & MK3-USB / VE.BUS INTERFACE"
  },
  starlink: {
    zone: "ZONE 5 · CABOVER SATELLITE UPLINK (DIRECT DC POWERED)",
    title: "Single Flat-Panel Starlink · Direct DC PoE Under Cabover Moonroof",
    desc: "A single Flat High-Performance Starlink dish sits inside the coach on dual longitudinal aluminum mounting rails right beneath the flush Class B+ cabover moonroof and is powered directly from the 12V DC bus via a DC PoE injector—requiring zero 120V AC inverter power.",
    specs: [["Power","Direct 12V DC PoE Conversion"],["Dish Count","1× Flat High-Performance Panel"],["Mount","Dual Longitudinal Aluminum Rails"],["IP Stack","Native IPv6 + CGNAT IPv4"]],
    wires: [
      "<b>Direct DC Supply (Crimson/Steel):</b> Rises straight up behind the forward 60A DC-DC backboard (where the alternator enters) and crosses the roof to the DC PoE box mounted above the passenger coach entry door.",
      "<b>Starlink Dish & Kitchen Chase (Emerald/Crimson):</b> Feeds forward from the above-door PoE box to the cabover Starlink dish, while Ethernet and 12V DC run straight back from above the door along the passenger-side kitchen upper cabinet into the refrigerator cubby."
    ],
    img: "/assets/images/mobile-starlink.jpg",
    cap: "PHOTO EVIDENCE · SINGLE STARLINK ON DUAL RAILS UNDER CABOVER MOONROOF + DC POE"
  },
  router: {
    zone: "ZONE 5 · DIRECT 12V DC MULTI-WAN ROUTER",
    title: "OpenWrt Multi-WAN Router · Direct 12V DC (mwan3 + Travelmate)",
    desc: "Four-antenna high-gain OpenWrt router mounted center-right in the upper cubby above the refrigerator and wired directly to the cubby's 12-circuit 12V DC blade fuse block (zero AC inverter dependence). Runs mwan3 policy failover over Starlink WAN1 with automatic Travelmate wireless station failover on WAN2.",
    specs: [["Power","Direct 12V DC (Cubby Blade Fuse)"],["Firmware","OpenWrt + mwan3 + Travelmate"],["WAN1 (Primary)","Single Cabover Starlink Ethernet"],["WAN2 (Failover)","Travelmate Wireless Uplink"]],
    wires: [
      "<b>Direct 12V DC Feed (Crimson/Steel):</b> Fused 12V DC straight from the upper cubby 12-circuit blade fuse block.",
      "<b>WAN1 + LAN (Emerald):</b> Starlink DC PoE Ethernet in; Gigabit Ethernet out to the direct-12V Mobile ARM64 Dingo Block Producer."
    ],
    img: "/assets/images/current-bare-metal.jpg",
    cap: "PHOTO EVIDENCE · DIRECT-12V 4-ANTENNA OPENWRT ROUTER IN UPPER FRIDGE CUBBY"
  },
  cubbydc: {
    zone: "ZONE 5 · UPPER FRIDGE CUBBY DIRECT 12V DC BUS",
    title: "12-Circuit 12V DC Blade Fuse Block · 100% Direct-DC Pool & Uplink Bus",
    desc: "Mounted top-left inside the red-lit cubby directly above the passenger-side refrigerator. Supplies clean, fused 12V LiFePO4 battery power directly to the cabover Starlink DC PoE injector, the direct-12V OpenWrt router, and the converted direct-12V ARM64 Dingo block producer—so the entire stake pool and satellite uplink run with zero inverter losses even when 120V AC is off.",
    specs: [["Domain","12V DC Direct (Crimson Bus)"],["Fuse Block","12-Circuit ATO/ATC Blade"],["Direct DC Loads","Starlink + OpenWrt + Dingo"],["Inverter Needed","No — Forges With 120V AC Off"]],
    wires: [
      "<b>12V Supply Bus:</b> Heavy crimson/black 12V DC feed entering top-left of cubby from Lynx Distributor.",
      "<b>Individual Fused Circuits:</b> Dedicated blade fuses for the direct-DC Starlink PoE supply, direct-12V OpenWrt router, and direct-12V ARM64 Dingo producer."
    ],
    img: "/assets/images/current-bare-metal.jpg",
    cap: "PHOTO EVIDENCE · 12-CIRCUIT BLADE FUSE BLOCK POWERING STARLINK, ROUTER & DINGO HOST"
  },
  dingo: {
    zone: "ZONE 5 · CARDANO BLOCK PRODUCTION (DIRECT 12V DC)",
    title: "Mobile ARM64 Dingo Block Producer · Direct 12V DC Conversion",
    desc: "Mounted vertically on the right wall of the upper fridge cubby and converted to direct 12V DC power off the cubby's 12-circuit blade fuse block (no AC inverter losses; runs continuously even with MultiPlus AC off). Runs Blink Labs' Go-native Dingo v0.101.0 Cardano node with zero local KES keys on disk, signing blocks over mTLS through the 2-replica HA Bursa KES Agent.",
    specs: [["Node Engine","Dingo v0.101.0 (ARM64 Linux)"],["Power","Direct 12V DC Blade Fuse Block"],["Storage","External USB SSD (PCIe xHCI)"],["Signing","Remote 2-Replica HA Bursa KES"]],
    wires: [
      "<b>Direct 12V DC Feed (Crimson/Steel):</b> Wired straight to the upper cubby 12-circuit 12V blade fuse block (internal AC PSU bypassed for pure DC operation).",
      "<b>USB-C (CDC-ECM):</b> Direct point-to-point link to plugged-in USB Armory Mk II (NXP SE050 HSM).",
      "<b>USB-A (PCIe xHCI) + Gigabit LAN:</b> Dedicated Mainnet ledger SSD + encrypted WireGuard tunnel to HA Bursa & public relays."
    ],
    img: "/assets/images/current-bare-metal.jpg",
    cap: "PHOTO EVIDENCE · DIRECT-12V-DC MOBILE DINGO HOST (FAR RIGHT WITH SUN LOGO) IN FRIDGE CUBBY"
  },
  armory: {
    zone: "ZONE 5 · HARDWARE SECURITY MODULE",
    title: "Plugged-In USB Armory Mk II · NXP SE050 Secure Element",
    desc: "Always-connected USB-C HSM: physically plugged into a dedicated USB-C controller on the mobile block producer. Pool cold keys never leave the NXP SE050 hardware secure chip running bare-metal TamaGo HSM firmware for mTLS-authenticated OpCert rotation.",
    specs: [["Hardware","USB Armory Mk II + NXP SE050"],["Connection","Plugged-In USB-C (CDC-ECM)"],["Firmware","Bare-Metal Go (TamaGo Signer)"],["Scope","Automated OpCert Rotation Only"]],
    wires: [
      "<b>USB-C Host Link:</b> Enumerates over isolated point-to-point USB Ethernet to the local mTLS Bursa signer daemon; cold private key is non-exportable inside SE050 silicon."
    ],
    img: "/assets/images/current-bare-metal.jpg",
    cap: "PHOTO EVIDENCE · MOBILE PRODUCER CUBBY HOUSING PLUGGED-IN USB ARMORY SE050 HSM"
  }
};

/* Guarantee zero text bleed past any SVG component box on any font/OS/DPI */
function fitAllNodeText(){
  document.querySelectorAll(".node-g").forEach(function(g){
    if (g.closest && g.closest("[hidden]")) return;
    var rects = Array.prototype.slice.call(g.querySelectorAll("rect.nbox"));
    if (!rects.length) return;
    g.querySelectorAll("text").forEach(function(t){
      var tx = parseFloat(t.getAttribute("x") || "0");
      var ty = parseFloat(t.getAttribute("y") || "0");
      var box = rects[0];
      for (var i = 0; i < rects.length; i++){
        var rx = parseFloat(rects[i].getAttribute("x")), ry = parseFloat(rects[i].getAttribute("y"));
        var rw = parseFloat(rects[i].getAttribute("width")), rh = parseFloat(rects[i].getAttribute("height"));
        if (tx >= rx && tx <= rx + rw && ty >= ry && ty <= ry + rh){ box = rects[i]; break; }
      }
      var bx = parseFloat(box.getAttribute("x")), bw = parseFloat(box.getAttribute("width"));
      var maxW = Math.max(20, (bx + bw - 12) - tx);
      t.removeAttribute("textLength");
      t.removeAttribute("lengthAdjust");
      var actual = t.getComputedTextLength();
      if (actual <= 0) return;
      if (actual > maxW){
        t.setAttribute("textLength", maxW.toFixed(1));
        t.setAttribute("lengthAdjust", "spacingAndGlyphs");
      }
    });
  });
}

/* Tabbed Hardware Electrical vs Multi-WAN Network diagram switcher */
var stabs = document.querySelectorAll(".schem-sec .stab");
var paneWiring = document.getElementById("pane-wiring"), paneNet = document.getElementById("pane-network");
function setSchemTab(which){
  var isNet = which === "network";
  stabs.forEach(function(b){ b.setAttribute("aria-selected", b.getAttribute("data-stab") === which ? "true" : "false"); });
  if (paneWiring) paneWiring.hidden = isNet;
  if (paneNet) paneNet.hidden = !isNet;
  var pill = document.getElementById("schem-head-pill"), txt = document.getElementById("schem-head-txt");
  if (pill) pill.className = "pill g";
  if (txt) txt.textContent = isNet
    ? "CLICK ANY NODE TO INSPECT · OPENWRT mwan3 + WIREGUARD + mTLS HSM"
    : "CLICK ANY NODE TO INSPECT · DIRECT-12V STAKE POOL";
  fitAllNodeText();
}
stabs.forEach(function(b){
  b.addEventListener("click", function(){ setSchemTab(b.getAttribute("data-stab")); });
  b.addEventListener("keydown", function(e){
    if (e.key === "ArrowRight" || e.key === "ArrowLeft"){
      e.preventDefault();
      var next = b.getAttribute("data-stab") === "wiring" ? "network" : "wiring";
      setSchemTab(next);
      document.getElementById(next === "network" ? "tab-network" : "tab-wiring").focus();
    }
  });
});
document.querySelectorAll("[data-stab-jump]").forEach(function(a){
  a.addEventListener("click", function(){ setSchemTab(a.getAttribute("data-stab-jump")); });
});

var schemSvg = document.getElementById("schem-svg");
var fbtns = document.querySelectorAll(".schem-sec .fbtn:not(.nbtn)");
fbtns.forEach(function(btn){
  btn.addEventListener("click", function(){
    var bus = btn.getAttribute("data-bus");
    fbtns.forEach(function(b){ b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
    schemSvg.setAttribute("class", bus === "all" ? "schem-svg" : "schem-svg filtered filter-" + bus);
  });
});

var NET_DETAILS = {
  n_starlink: {
    zone: "TIER 1 · PRIMARY LEO SATELLITE WAN1 (DIRECT DC POE)",
    title: "Cabover Flat-Panel Starlink · Direct DC PoE + 2.5GbE eth1 + CAKE-Autorate",
    desc: "Mounted inside the coach on dual longitudinal aluminum rails under the tapered cabover moonroof and powered directly from 12V DC (no AC inverter required). Connects via the DC PoE injector into the router's 2.5GbE eth1 WAN port, delivering native IPv6 (/56) and CGNAT IPv4.",
    specs: [["Power","Direct 12V DC PoE Conversion"],["Interface","eth1 (2.5GbE) · Metric 1"],["IP Stack","Native IPv6 /56 + CGNAT IPv4"],["QoS Shaping","SQM CAKE + cake-autorate (-I eth1)"]],
    wires: [
      "<b>Direct DC Power:</b> Runs straight off the 12V LiFePO4 fuse block so satellite WAN stays online even with the 120V AC MultiPlus turned off.",
      "<b>Dynamic Latency Control:</b> cake-autorate continuously measures RTT over eth1 and adjusts CAKE bandwidth so LEO satellite handoffs never spike blockfetch latency."
    ],
    img: "/assets/images/mobile-starlink.jpg",
    cap: "PHOTO EVIDENCE · SINGLE CABOVER STARLINK DISH & DIRECT DC POE INJECTOR"
  },
  n_travelmate: {
    zone: "TIER 1 · AUTOMATIC WIRELESS FAILOVER WAN2 (GOLD)",
    title: "Travelmate 2.4 Wireless Multi-Radio WWAN Failover",
    desc: "Manages external Wi-Fi station uplinks (trm_wwan IPv4 + trm_wwan6 IPv6 across 2.4GHz phy0-sta0 and 5GHz phy1-sta0) as mwan3 Tier-2 backup (metric 2) whenever Starlink is obstructed, stowed, or parked under cover.",
    specs: [["Interfaces","trm_wwan + trm_wwan6 (Metric 2)"],["Quality Gate","Loss < 40% · Latency < 1000 ms"],["2.4GHz SQM","CAKE 15/5 Mbit (phy0-sta0)"],["5GHz SQM","CAKE 30/8 Mbit (phy1-sta0)"]],
    wires: [
      "<b>mwan3 Quality Tracking:</b> Probes 4 independent IPv4 and IPv6 DNS reflectors every 3s with packet-loss and latency thresholds.",
      "<b>Per-Radio SQM:</b> Dedicated cake-autorate instances bind pings strictly to their own STA interface."
    ],
    img: "/assets/images/current-bare-metal.jpg",
    cap: "VERIFIED LIVE · OPENWRT TRAVELMATE + MWAN3 FAILOVER STACK"
  },
  n_failover: {
    zone: "TIER 1–4 · THREE-LAYER HIGH AVAILABILITY",
    title: "Zero-Missed-Slot Defense-in-Depth Continuity",
    desc: "Three independent layers ensure scheduled Cardano blocks are forged on time whether the Thor Gemini is parked off-grid, switching LEO satellites, or driving through a zero-signal mountain canyon.",
    specs: [["Layer 1 (QoS)","CAKE-Autorate LEO Shaping"],["Layer 2 (WAN)","mwan3 Starlink ⇄ Travelmate"],["Layer 3 (Forge)","Active-Active HA Bursa KES"],["Double-Sign Risk","Zero (Synchronous 1-Sig/Slot)"]],
    wires: [
      "<b>Sub-30s Glitches:</b> Absorbed locally by CAKE queue management and dual-relay WireGuard paths.",
      "<b>Active-Active Co-Production:</b> Both the mobile and fixed Dingo producers actively produce blocks simultaneously through the 2-replica HA Bursa KES Agent."
    ],
    img: "/assets/images/fleet-sunset.jpg",
    cap: "STAR FORGE [OTG] · DUAL ACTIVE-ACTIVE DINGO CO-PRODUCTION"
  },
  n_mwan: {
    zone: "TIER 2 · OPENWRT MULTI-WAN CORE",
    title: "OpenWrt Multi-WAN Router · mwan3 + CAKE-Autorate + fw4 Isolation",
    desc: "Stock OpenWrt running on an ARM64 Filogic router in the upper fridge cubby, powered directly from the 12V DC blade fuse block. Tracks dual-stack Starlink WAN1 and Travelmate wireless WAN2 simultaneously.",
    specs: [["OS / Firewall","OpenWrt · fw4 nftables"],["Failover Engine","mwan3 (IPv4 + IPv6)"],["Bufferbloat QoS","SQM CAKE + cake-autorate"],["Power","Direct 12V DC Cubby Fuse"]],
    wires: [
      "<b>primary_wwan Policy:</b> Routes IPv4 and IPv6 traffic over wan/wan6 (metric 1) with automatic failover to trm_wwan/trm_wwan6 (metric 2).",
      "<b>Maintenance Discipline:</b> Automated USB backup hook + zero router reboots permitted near scheduled Cardano leader slots."
    ],
    img: "/assets/images/current-bare-metal.jpg",
    cap: "VERIFIED LIVE · DIRECT-12V OPENWRT ROUTER IN FRIDGE CUBBY"
  },
  n_dns: {
    zone: "TIER 2 · ENCRYPTED DNS RESOLVER",
    title: "Stubby DNS-over-TLS (DoT) Privacy Resolver",
    desc: "All coach LAN and guest DNS queries forward from local dnsmasq into Stubby over encrypted TLS, preventing campground Wi-Fi hotspots or CGNAT carriers from intercepting or poisoning DNS lookups.",
    specs: [["Daemon","Stubby DoT + dnsmasq Cache"],["Transport","TLS 1.3 Encrypted DNS"],["Scope","br-lan + br-guest Zones"],["Protection","Anti-Spoof / Anti-Hijack"]],
    wires: [
      "<b>Local Loopback Forward:</b> dnsmasq answers LAN clients and resolves upstream strictly through encrypted Stubby TLS sessions."
    ],
    img: "/assets/images/current-bare-metal.jpg",
    cap: "VERIFIED LIVE · STUBBY DNS-OVER-TLS ON COACH ROUTER"
  },
  n_brlan: {
    zone: "TIER 2 · HARDWARE-SWITCHED TRUSTED LAN (EMERALD)",
    title: "Trusted Coach Bridge (br-lan · Hardware GbE DSA + 5GHz Wi-Fi 6)",
    desc: "MediaTek Filogic Distributed Switch Architecture (DSA) bridges Gigabit RJ45 ports and the 5GHz Wi-Fi 6 access point at wire speed with default-drop fw4 forwarding rules.",
    specs: [["Switch Fabric","Hardware GbE DSA Switch"],["Wired Uplinks","Mobile Producer + Cerbo GX"],["Wireless","5GHz Wi-Fi 6 Primary AP"],["Firewall","fw4 Default Forward Drop"]],
    wires: [
      "<b>Wired GbE Link:</b> Direct Gigabit Ethernet to the Mobile Dingo Block Producer.",
      "<b>Telemetry Link:</b> Encrypted HTTPS and TLS-MQTT access to the Victron Cerbo GX MK2."
    ],
    img: "/assets/images/current-bare-metal.jpg",
    cap: "VERIFIED LIVE · GIGABIT DSA SWITCHING INSIDE UPPER FRIDGE CUBBY"
  },
  n_guest: {
    zone: "TIER 2 · FIREWALLED GUEST WI-FI",
    title: "Isolated Guest Bridge (br-guest · 2.4GHz AP)",
    desc: "Dedicated guest bridge partitioned into its own fw4 nftables firewall zone allowing only DHCP and DNS—completely blocked from reaching br-lan, the Victron Cerbo GX, or the Cardano producer.",
    specs: [["Bridge","br-guest (2.4GHz AP)"],["Allowed Rules","DHCP + DNS Only"],["LAN Access","Blocked by fw4 nftables"],["Mesh Access","Blocked"]],
    wires: [
      "<b>Strict L3 Isolation:</b> Guest traffic egresses straight to WAN without touching any trusted coach subnet."
    ],
    img: "/assets/images/fleet-sunset.jpg",
    cap: "FIREWALL ISOLATION · GUEST WI-FI SEGREGATED FROM POOL INFRASTRUCTURE"
  },
  n_cerbo: {
    zone: "TIER 3 · VICTRON TELEMETRY NETWORK NODE",
    title: "Victron Cerbo GX MK2 (Venus OS · Hardened LAN Posture)",
    desc: "Bridges VE.Direct and VE.Bus power instrumentation onto the coach network with plaintext MQTT and Modbus-TCP disabled, exposing only encrypted HTTPS and TLS-MQTT.",
    specs: [["OS","Venus OS"],["Encrypted Transport","HTTPS + TLS-MQTT"],["Plaintext / Modbus","Disabled"],["Cloud Feed","Read-Only VRM Portal"]],
    wires: [
      "<b>Serial Instrumentation:</b> VE.Direct to Himinbjörg BMV-712 & SmartSolar MPPT 150/35; VE.Bus RJ45 to MultiPlus 12/3000.",
      "<b>IP Uplink:</b> Encrypted telemetry egress through the OpenWrt router."
    ],
    img: "/assets/images/mobile-lifepo4-bank.jpg",
    cap: "VERIFIED LIVE · HARDENED CERBO GX MK2 TELEMETRY POSTURE"
  },
  n_producer: {
    zone: "TIER 3 · CARDANO BLOCK PRODUCER (DIRECT 12V DC)",
    title: "Mobile ARM64 Dingo Block Producer (Dingo v0.101.0)",
    desc: "Direct-12V-powered ARM64 Linux host running Dingo v0.101.0 with zero local KES signing keys on disk and zero inbound WAN ports. Communicates with relays and the HA Bursa KES Agent exclusively over encrypted WireGuard + mTLS.",
    specs: [["Engine","Dingo v0.101.0 (ARM64)"],["Inbound WAN","None (Stealthed Behind Relays)"],["Mesh Overlay","WireGuard MTU 1420 + mTLS"],["Cold Key Path","Isolated USB-C -> SE050"]],
    wires: [
      "<b>GbE LAN -> WireGuard:</b> Encrypted mesh tunnels to the 2-replica HA Bursa KES Agent and geo-distributed public relays.",
      "<b>Dedicated USB-C Controller:</b> Isolated point-to-point CDC-ECM link to the USB Armory Mk II HSM (kept separate from the PCIe USB-A ledger SSD)."
    ],
    img: "/assets/images/current-bare-metal.jpg",
    cap: "PHOTO EVIDENCE · STEALTHED DIRECT-12V MOBILE DINGO BLOCK PRODUCER"
  },
  n_armory: {
    zone: "TIER 3 · ISOLATED USB-C HARDWARE HSM (CRIMSON)",
    title: "USB Armory Mk II · NXP SE050 Secure Element (Point-to-Point USB-C)",
    desc: "Physically plugged into the mobile block producer over an isolated point-to-point USB-C CDC-ECM link with zero route from br-lan or the Internet. Runs bare-metal Go (TamaGo) firmware locking pool cold keys inside NXP SE050 silicon.",
    specs: [["Link Type","USB-C CDC-ECM Point-to-Point"],["LAN Routable","No (Host-Local mTLS Only)"],["Secure Chip","NXP EdgeLock SE050"],["Allowed Op","Automated OpCert Rotation"]],
    wires: [
      "<b>mTLS Caller Pinning:</b> Accepts OpCert counter-signing requests exclusively from the pinned local KES-rotator client certificate."
    ],
    img: "/assets/images/current-bare-metal.jpg",
    cap: "HARDWARE SECURITY · NON-ROUTABLE USB-C POINT-TO-POINT SE050 HSM"
  },
  n_bursa: {
    zone: "TIER 4 · HIGH-AVAILABILITY REMOTE KES SIGNING (VIOLET)",
    title: "2-Replica HA Bursa KES Agent + Active-Active Fixed Producer",
    desc: "Both the mobile Dingo producer and the fixed Dingo producer actively forge on every leader slot with zero KES keys on disk; both request block signatures over mTLS from the 2-replica HA Bursa KES Agent enforcing a synchronous 1-signature-per-slot guard.",
    specs: [["Architecture","2-Replica HA Bursa KES Agent"],["Auth","mTLS + Client CommonName"],["Double-Sign Guard","Synchronous 1-Sig/Slot Fence"],["Active OpCert","OpCert #31 (KES 1593–1654)"]],
    wires: [
      "<b>mTLS Signing RPC:</b> Sub-millisecond KES signature responses over the encrypted WireGuard mesh."
    ],
    img: "/assets/images/fleet-sunset.jpg",
    cap: "CRYPTOGRAPHIC HA · SHARED 2-REPLICA BURSA KES AGENT WITH 1-SIG/SLOT FENCE"
  },
  n_relays: {
    zone: "TIER 4 · PUBLIC CARDANO RELAY PERIMETER",
    title: "Geo-Distributed Public Dingo Relays -> Cardano Mainnet",
    desc: "Two geographically separated public Dingo v0.101.0 relays (otg-relay-1:6001 and otg-relay-2:6002) face the global Cardano Ouroboros P2P network, shielding both producers from direct Internet exposure.",
    specs: [["Relay 1","otg-relay-1.adamantium.online:6001"],["Relay 2","otg-relay-2.adamantium.online:6002"],["Block Delay","~332 ms Live Avg"],["CDF < 5s","99.94% of Mainnet Blocks"]],
    wires: [
      "<b>Private Upstream:</b> Encrypted mesh peering to both active-active mobile & fixed Dingo producers.",
      "<b>Public Downstream:</b> Global dual-stack Ouroboros chain-sync & blockfetch."
    ],
    img: "/assets/images/fleet-sunset.jpg",
    cap: "PUBLIC PERIMETER · GEO-DISTRIBUTED DINGO v0.101.0 MAINNET RELAYS"
  }
};

var nsvg = document.getElementById("net-svg");
var nbtns = document.querySelectorAll(".nbtn");
nbtns.forEach(function(btn){
  btn.addEventListener("click", function(){
    var bus = btn.getAttribute("data-nbus");
    nbtns.forEach(function(b){ b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
    if (bus === "all"){
      nsvg.setAttribute("class", "schem-svg");
    } else {
      nsvg.setAttribute("class", "schem-svg filtered netf-" + bus);
    }
  });
});

/* Scope network bus filter rules cleanly */
(function(){
  var st = document.createElement("style");
  st.textContent = [
    "wan1","wan2","lan","mesh","hsm"
  ].map(function(b){
    return "#net-svg.netf-" + b + " .wire.bus-" + b + ",#net-svg.netf-" + b + " .swl.bus-" + b + ",#net-svg.netf-" + b + " .node-g.bus-" + b + "{opacity:1}";
  }).join("\n");
  document.head.appendChild(st);
})();

function selectNetNode(id){
  var d = NET_DETAILS[id];
  if (!d) return;
  nsvg.querySelectorAll(".node-g").forEach(function(g){
    if (g.getAttribute("data-nid") === id) g.classList.add("active");
    else g.classList.remove("active");
  });
  document.getElementById("nin-zone").textContent = d.zone;
  document.getElementById("nin-title").textContent = d.title;
  document.getElementById("nin-desc").textContent = d.desc;
  document.getElementById("nin-specs").innerHTML = d.specs.map(function(s){
    return '<div class="skv"><span>' + s[0] + '</span><b>' + s[1] + '</b></div>';
  }).join("");
  document.getElementById("nin-wires").innerHTML = d.wires.map(function(w){ return "<li>" + w + "</li>"; }).join("");
  var img = document.getElementById("nin-img");
  img.src = d.img;
  img.alt = d.title;
  document.getElementById("nin-cap").textContent = d.cap;
}

nsvg.querySelectorAll(".node-g[data-nid]").forEach(function(g){
  g.addEventListener("click", function(){ selectNetNode(g.getAttribute("data-nid")); });
  g.addEventListener("keydown", function(e){
    if (e.key === "Enter" || e.key === " "){ e.preventDefault(); selectNetNode(g.getAttribute("data-nid")); }
  });
});

function selectNode(id){
  var d = DETAILS[id];
  if (!d) return;
  schemSvg.querySelectorAll(".node-g").forEach(function(g){
    if (g.getAttribute("data-id") === id) g.classList.add("active");
    else g.classList.remove("active");
  });
  document.getElementById("in-zone").textContent = d.zone;
  document.getElementById("in-title").textContent = d.title;
  document.getElementById("in-desc").textContent = d.desc;
  document.getElementById("in-specs").innerHTML = d.specs.map(function(s){
    return '<div class="skv"><span>' + s[0] + '</span><b>' + s[1] + '</b></div>';
  }).join("");
  document.getElementById("in-wires").innerHTML = d.wires.map(function(w){ return "<li>" + w + "</li>"; }).join("");
  var img = document.getElementById("in-img");
  img.src = d.img;
  img.alt = d.title;
  document.getElementById("in-cap").textContent = d.cap;
}

schemSvg.querySelectorAll(".node-g[data-id]").forEach(function(g){
  g.addEventListener("click", function(){ selectNode(g.getAttribute("data-id")); });
  g.addEventListener("keydown", function(e){
    if (e.key === "Enter" || e.key === " "){ e.preventDefault(); selectNode(g.getAttribute("data-id")); }
  });
});

/* ---------- live telemetry hydration: GET /api/telemetry every 30s, baked-in verified defaults otherwise ---------- */
function setT(key, text){
  document.querySelectorAll('[data-t="' + key + '"]').forEach(function(el){ el.textContent = text; });
}
function num(v){ var f = typeof v === "number" ? v : parseFloat(v); return isFinite(f) ? f : null; }
function str(v, max){ return typeof v === "string" && v.trim() ? v.trim().slice(0, max || 40) : null; }
function take(src, keys, kind){
  keys.forEach(function(k){
    if (!src || !(k in src)) return;
    var v = kind === "s" ? str(src[k]) : num(src[k]);
    if (v !== null) T[k] = v;
  });
}
function applyTelemetry(){
  // Victron
  setT("socPct", fx(T.socPct, 1) + "%");
  setT("voltageV", fx(T.voltageV, 2) + " V");
  setT("currentA", fx(T.currentA, 2) + " A");
  setT("batteryTempF", fx(T.batteryTempF, 1) + "°F");
  setT("solarWatts", n0(T.solarWatts) + " W");
  setT("solarOut", n0(T.solarWatts) + " W · " + T.solarState);
  setT("yield", fx(T.yieldTodayKwh, 2) + " / " + fx(T.yieldYesterdayKwh, 2) + " kWh");
  setT("loadWatts", drawShort());
  setT("walkDraw", (T.dcLoadWatts !== null && T.dcLoadWatts >= 0 ? n0(T.dcLoadWatts) + "W DC / " + n0(T.consumptionWatts) + "W" : n0(T.consumptionWatts) + "W") + " live draw");
  setT("multiplusState", T.multiplusState);
  setT("acOut", n0(T.acOutWatts) + " W @ " + fx(T.acOutVolts, 1) + " V");
  setT("multiplusTempF", fx(T.multiplusTempF, 1) + "°F");
  var soc = Math.max(0, Math.min(100, T.socPct)), sb = $("soc-bar");
  sb.firstElementChild.style.width = soc.toFixed(1) + "%"; sb.setAttribute("aria-valuenow", soc.toFixed(1));
  // Koios
  setT("lifetimeBlocks", n0(T.lifetimeBlocks));
  setT("activeStake", fx(T.activeStakeM, 2) + "M ₳");
  setT("delegators", n0(T.delegators));
  setT("saturation", fx(T.saturationPct, 2) + "%");
  var rl = $("relays");
  while (rl.firstChild) rl.removeChild(rl.firstChild);
  T.publicRelays.forEach(function(r){ var c = document.createElement("code"); c.textContent = r; rl.appendChild(c); });
  if (T.publicRelays[0]) setT("relay1", T.publicRelays[0]);
  if (T.publicRelays[1]) setT("relay2", T.publicRelays[1]);
  // Prometheus (Dingo + Bursa)
  setT("blockHeight", n0(T.blockHeight));
  setT("dingoVersion", T.dingoVersion);
  setT("nodeEngine", "Dingo " + T.dingoVersion);
  setT("blockDelay", n0(T.blockDelayMs) + " ms");
  setT("kesRemaining", T.kesRemaining + " periods · ~" + Math.round(T.kesDaysLeft) + "d · OpCert #" + T.opCertIssue);
  setT("slotGuard", guardText());
  setT("guardRefusals", n0(T.slotGuardRefusals));
  $("ha-mesh").textContent = "MULTI-CLIENT RELAY MESH · ~" + n0(T.blockDelayMs) + "ms BLOCK DELAY";
  if (!drillRunning){ $("ha-kes").textContent = kesText(); $("ha-res").textContent = guardText(); }
  // Embedded electrical + network schematics: same poller, same T
  $("sv-shunt").textContent = fx(T.socPct, 1) + "% · " + fx(T.voltageV, 2) + "V · " + fx(T.currentA, 1) + "A";
  $("sv-mppt").textContent = n0(T.solarWatts) + " W · " + T.solarState + " · " + fx(T.yieldTodayKwh, 2) + " kWh";
  $("sv-mppt-yest").textContent = "Yest: " + fx(T.yieldYesterdayKwh, 2) + " kWh";
  $("sv-multi").textContent = T.multiplusState + " · Out " + n0(T.acOutWatts) + " W";
  $("sv-multi-sub").textContent = fx(T.acOutVolts, 1) + "V AC · In " + n0(T.acInWatts) + " W · " + fx(T.multiplusTempF, 1) + "°F";
  $("sv-dingo").textContent = "OpCert #" + T.opCertIssue + " · KES " + T.kesCurrent + "/" + T.kesMax;
  $("nv-kes").textContent = "OpCert #" + T.opCertIssue + " · 1-Sig/Slot";
  $("nv-delay").textContent = "LIVE RELAY BLOCK DELAY: ~" + n0(T.blockDelayMs) + " ms (" + fx(T.cdfUnder5sPct, 2) + "% < 5s)";
  $("nv-guard").textContent = "SLOT GUARD: " + T.bursaReplicasHealthy + "/2 BURSA HEALTHY · " + n0(T.slotGuardRefusals) + " REFUSALS";
  $("nv-tip").textContent = "PUBLIC RELAYS SHIELD PRODUCERS · BLOCK " + n0(T.blockHeight) + " · ~" + n0(T.blockDelayMs) + " ms DELAY";
  fitAllNodeText();
  renderDossier();
}
var lastLive = "";
function telStatus(live, parts){
  var now = new Date();
  if (live) lastLive = pad2(now.getUTCHours()) + ":" + pad2(now.getUTCMinutes()) + " UTC";
  $("tel-src").textContent = live ? "LIVE · " + parts.join(" + ") + " · " + lastLive
    : (lastLive ? "LAST LIVE " + lastLive + " · RETRYING" : "VERIFIED DEFAULTS · REFRESH 30s");
  $("tel-pill").className = live ? "pill g" : "pill";
}
function pollTelemetry(){
  if (location.protocol === "file:" || document.hidden) return;   // static preview: keep baked-in defaults
  var ctl = window.AbortController ? new AbortController() : null;
  var to = ctl ? setTimeout(function(){ ctl.abort(); }, 9000) : 0;
  fetch("/api/telemetry", ctl ? { cache: "no-store", signal: ctl.signal } : { cache: "no-store" })
    .then(function(r){ if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(function(data){
      var parts = [], v = data && data.victron, p = data && data.prometheus, k = data && data.koios;
      if (v && v.live !== false && !v.error){
        take(v, ["socPct", "voltageV", "currentA", "batteryTempF", "solarWatts", "yieldTodayKwh", "yieldYesterdayKwh", "consumptionWatts", "acOutWatts", "acOutVolts", "multiplusTempF", "acInWatts"]);
        if ("dcLoadWatts" in v) T.dcLoadWatts = v.dcLoadWatts === null ? null : num(v.dcLoadWatts);
        take(v, ["solarState", "multiplusState"], "s");
        parts.push("VRM");
      }
      var promOk = false;
      if (p && p.live !== false && !p.error){
        take(p, ["blockHeight", "blockDelayMs", "kesCurrent", "kesMax", "kesRemaining", "kesDaysLeft", "opCertIssue", "bursaReplicasHealthy", "slotGuardRefusals", "cdfUnder5sPct"]);
        take(p, ["dingoVersion"], "s");
        parts.push("PROMETHEUS");
        promOk = true;
      }
      if (k && k.live !== false && !k.error){
        take(k, ["lifetimeBlocks", "activeStakeM", "delegators", "saturationPct", "opCertCounter"]);
        if (!promOk && T.opCertCounter) T.opCertIssue = T.opCertCounter;
        if (Array.isArray(k.publicRelays)){
          var rels = k.publicRelays.map(function(r){ return str(r, 42); }).filter(Boolean).slice(0, 4);
          if (rels.length) T.publicRelays = rels;
        }
        if (Array.isArray(k.epochs) && k.epochs.length){
          renderLedger(k.epochs.slice(0, 6).map(function(e){
            return { epoch: num(e.epoch) || "—", stakeM: str(e.stakeM) || "—", scheduled: num(e.scheduled), blocks: num(e.blocks) || 0,
                     battles: num(e.battles), missed: num(e.missed),
                     battleList: Array.isArray(e.battleList) ? e.battleList.map(function(b){
                       return { epoch: num(b.epoch) || num(e.epoch), epochSlot: num(b.epochSlot) || 0, absSlot: num(b.absSlot) || 0,
                                kind: str(b.kind, 48) || "Same-Slot VRF Tiebreaker", winnerTicker: str(b.winnerTicker, 12) || "POOL",
                                blockHeight: num(b.blockHeight) || 0 };
                     }) : [],
                     ideal: num(e.ideal), luckPct: num(e.luckPct), delegRewards: str(e.delegRewards) || "—", roa: str(e.roa) || "—" };
          }));
        }
        parts.push("KOIOS");
      }
      applyTelemetry();
      telStatus(parts.length > 0, parts);
    })
    .catch(function(){ telStatus(false); })                       // offline / no server: silent fallback
    .then(function(){ if (to) clearTimeout(to); });
}

selectPart(10, false);
applyTelemetry();
var _visFn = function(){ if (!document.hidden) pollTelemetry(); };
window.addEventListener("resize", fitAllNodeText);
document.addEventListener("visibilitychange", _visFn);
pollTelemetry();
var _pollIv = setInterval(pollTelemetry, 30000);
resize();
if (!reduce) _rafId = requestAnimationFrame(loop);
return function(){
  _alive = false;
  clearInterval(_tickIv);
  clearInterval(_pollIv);
  if (_rafId) cancelAnimationFrame(_rafId);
  if (_holoIo) _holoIo.disconnect();
  window.removeEventListener("resize", resize);
  window.removeEventListener("resize", fitAllNodeText);
  document.removeEventListener("visibilitychange", _visFn);
  document.removeEventListener("keydown", _docKeyFn);
};
	});
</script>

<svelte:head>
	<title>STAR FORGE [OTG] · Off the Grid. Never Off Tip.</title>
	<meta
		name="description"
		content="Star Forge [OTG] — Off the grid. Never off tip. Solar-powered, active-active Cardano infrastructure built to survive anywhere."
	/>
	<link rel="canonical" href="https://adamantium.online/" />
	<link rel="icon" href="/assets/images/Star-Forge-Sun.webp" type="image/webp" />
	{@html "<" + "style>" + holotableCss + "</" + "style>"}
</svelte:head>


<div class="wrap" id="top">

<!-- ================= MAST ================= -->
<section class="cowl" aria-label="Star Forge identification">
  <div class="head"><span class="tag"><i class="pill g"></i>CARDANO STAKE POOL · TICKER OTG</span><span class="tag">OPERATING SINCE EPOCH 208 (2020)</span></div>
  <div class="alcove">
    <div class="mast">
      <div class="mast-brand">
        <img class="insig" src="/assets/images/Star-Forge-Sun.webp" alt="Star Forge sun with sunglasses logo" width="88" height="88">
        <div>
          <h1>STAR FORGE<b>[OTG]</b></h1>
          <p><b>Off the grid. Never off tip.</b> · Solar-powered, active-active Cardano infrastructure built to survive anywhere.</p>
        </div>
      </div>
      <button class="paddle" type="button" data-open-delegate>Delegate to [OTG]<small>CONNECT CIP-30 WALLET OR COPY POOL ID</small></button>
    </div>
  </div>
</section>

<div class="gap"></div>

<!-- ================= 3D RIG HERO ================= -->
<section class="cowl" aria-labelledby="h-holo">
  <div class="head"><h2 id="h-holo">Subsystem Schematic</h2><span class="tag"><i class="pill g"></i>LIVE TELEMETRY ACTIVE</span></div>
  <div class="hero">
    <div>
      <div class="camrail" role="group" aria-label="Camera angle presets">
        <span class="lbl">VIEWS</span>
        <button class="loz" type="button" data-cam="0" aria-pressed="false">Front</button>
        <button class="loz" type="button" data-cam="1" aria-pressed="false">Aft / Rear</button>
        <button class="loz" type="button" data-cam="2" aria-pressed="false">Port (Driver)</button>
        <button class="loz" type="button" data-cam="3" aria-pressed="false">Starboard</button>
        <button class="loz" type="button" data-cam="4" aria-pressed="false">Roof</button>
        <button class="loz" type="button" data-cam="5" aria-pressed="true">3/4 Orbit</button>
      </div>
      <div class="well" id="well">
        <div class="cone" id="holo-cone" aria-hidden="true"></div>
        <canvas id="holo" aria-label="Blue hologram: rotating 3D wireframe schematic of the Star Forge 2017 Thor Gemini (Ford Transit 350 HD DRW) mobile solar motorhome: a 700W 3-panel rooftop solar array; a 70-inch driver-side 900Ah LiFePO4 bank with the Victron MPPT, BMV-712 shunt, Lynx Distributor, rotary disconnect, ANL fuse and Renogy 60A DC-DC backboard above it; the driver-side Victron MultiPlus; the passenger-side refrigerator with an upper cubby holding the direct-12V Dingo producer, the OpenWrt mwan3 / Travelmate router, a 12-circuit 12V blade fuse block and the plugged-in USB Armory Mk II (SE050); a flat-panel Starlink on rails under the wide cabover moonroof; the rear passenger propane generator; the 3.2L PowerStroke inline-5 turbo-diesel, 6-speed transmission, two-piece driveshaft and DRW rear differential with the under-driver-seat chassis battery; and a color-coded 3D wiring harness connecting them"></canvas>
        <div class="scan" aria-hidden="true"></div>
        <div class="band" aria-hidden="true"></div>
        <div class="hud drill" id="hud-drill" role="status" aria-live="polite"></div>
        <div class="hud bl holo" id="hud-part">PART · 3D X-RAY WIRING SCHEMATIC<br>CRIMSON 12V · VIOLET AC · GOLD PV</div>
        <div class="hud br holo" id="hud-ha">DINGO + HA BURSA KES<br>2× ACTIVE PRODUCERS</div>
        <div class="lens" id="holo-lens" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="rot">
          <button type="button" id="rot-l" aria-label="Rotate left">◀</button>
          <button type="button" id="rot-p" aria-pressed="false">PAUSE</button>
          <button type="button" id="rot-r" aria-label="Rotate right">▶</button>
        </div>
        <div class="keys" role="group" aria-label="Hologram subsystem selector">
          <button class="rk" type="button" data-part="10" aria-pressed="true">3D Wiring</button>
          <button class="rk" type="button" data-part="3" aria-pressed="false">Solar</button>
          <button class="rk" type="button" data-part="1" aria-pressed="false">Batteries</button>
          <button class="rk" type="button" data-part="9" aria-pressed="false">Victron / DC-DC</button>
          <button class="rk" type="button" data-part="6" aria-pressed="false">MultiPlus</button>
          <button class="rk" type="button" data-part="7" aria-pressed="false">LP Gen</button>
          <button class="rk" type="button" data-part="11" aria-pressed="false">PowerStroke</button>
          <button class="rk" type="button" data-part="2" aria-pressed="false">Starlink</button>
          <button class="rk" type="button" data-part="0" aria-pressed="false">Dingo + Router</button>
        </div>
      </div>
    </div>

    <div class="side">
      <div class="alcove">
        <div class="ep-top">
          <svg class="dial" viewBox="0 0 150 150" aria-hidden="true">
            <defs><filter id="hg"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
            <circle cx="75" cy="75" r="70" fill="none" stroke="rgba(185,173,154,.25)" stroke-width="2"/>
            <circle cx="75" cy="75" r="62" fill="none" stroke="rgba(0,216,255,.18)" stroke-width="10"/>
            <circle id="dial-arc" cx="75" cy="75" r="62" fill="none" stroke="#00d8ff" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 390" transform="rotate(-90 75 75)" filter="url(#hg)"/>
            <g id="dial-ticks" stroke="rgba(255,140,80,.55)"></g>
            <text x="75" y="72" text-anchor="middle" fill="#7af0ff" font-family="ui-monospace,Menlo,monospace" font-weight="800" font-size="22" id="dial-pct">—</text>
            <text x="75" y="92" text-anchor="middle" fill="#8c8274" font-family="ui-monospace,Menlo,monospace" font-size="9" letter-spacing="2">ELAPSED</text>
          </svg>
          <div>
            <div class="num holo"><small>CURRENT EPOCH</small><span id="ep-n">—</span></div>
            <div class="hbar" role="progressbar" aria-label="Epoch progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="ep-bar"><i></i></div>
          </div>
        </div>
        <div class="ctr4">
          <div>Epoch Slot<b id="ep-slot">—</b></div>
          <div>Absolute Slot<b id="ep-abs">—</b></div>
          <div>Next Epoch In<b id="ep-left">—</b></div>
          <div>Rollover (UTC)<b id="ep-at">—</b></div>
        </div>
      </div>
      <div class="alcove dossier holo" id="dossier" role="status" aria-live="polite"><b>SELECTED SUBSYSTEM</b>—</div>
    </div>
  </div>
</section>

<div class="gap"></div>

<!-- ================= 7B · MERGED POOL + POWER + CONSENSUS (left) / TOPOLOGY + FAILOVER (right) ================= -->
<section class="cowl" aria-labelledby="h-ops">
  <div class="head"><h2 id="h-ops">Live Pool, Power &amp; Stake Pool Topology</h2><span class="tag"><i class="pill g" id="tel-pill"></i><span id="tel-src">VERIFIED DEFAULTS · REFRESH 30s</span> · <i class="pill g"></i>SLOT GUARD ARMED</span></div>
  <div class="merge7b">
    <div class="stack">
      <div class="alcove tgrp">
        <h3>Victron Power <small>LIVE VRM</small></h3>
        <div class="vcards">
          <div class="vcard">
            <div class="t"><b>Battery</b>Himinbjörg · BMV-712 Smart · 900Ah LiFePO4</div>
            <div class="kv">
              <div><span>State of Charge</span><b class="g" data-t="socPct">98.1%</b></div>
              <div><span>Voltage</span><b data-t="voltageV">13.33 V</b></div>
              <div><span>Current</span><b data-t="currentA">0.00 A</b></div>
              <div><span>Battery Temp</span><b class="a" data-t="batteryTempF">60.8°F</b></div>
            </div>
            <div class="hbar soc" role="progressbar" aria-label="Battery state of charge" aria-valuemin="0" aria-valuemax="100" aria-valuenow="98.1" id="soc-bar"><i style="width:98.1%"></i></div>
          </div>
          <div class="vcard">
            <div class="t"><b>Solar</b>SmartSolar MPPT 150/35 · 700W rooftop array</div>
            <div class="kv">
              <div><span>Solar Output</span><b class="a" data-t="solarOut">0 W · Off</b></div>
              <div><span>Yield Today / Yesterday</span><b data-t="yield">0.00 / 0.53 kWh</b></div>
              <div><span>DC Bus / Rig Draw</span><b data-t="loadWatts">60W DC · 196W</b></div>
            </div>
          </div>
          <div class="vcard">
            <div class="t"><b>Inverter</b>MultiPlus 12/3000/120-50</div>
            <div class="kv">
              <div><span>State</span><b class="g" data-t="multiplusState">Sustain</b></div>
              <div><span>AC Output</span><b data-t="acOut">1,569 W @ 112.4 V</b></div>
              <div><span>Inverter Temp</span><b class="a" data-t="multiplusTempF">64.4°F</b></div>
            </div>
          </div>
        </div>
      </div>
      <div class="alcove tgrp grow">
        <h3>Consensus &amp; Signing Health <small>LIVE PROMETHEUS</small></h3>
        <div class="crows">
          <div class="crow">Chain Tip Height <b data-t="blockHeight">14,375,082</b></div>
          <div class="crow">Node Engine <b data-t="nodeEngine">Dingo v0.101.0</b></div>
          <div class="crow">Block Propagation Delay <b data-t="blockDelay">453 ms</b></div>
          <div class="crow">KES Remaining <b data-t="kesRemaining">60 periods · ~90d · OpCert #31</b></div>
          <div class="crow">Bursa Slot Guard <b class="g" data-t="slotGuard">2/2 Replicas Armed · 0 Equivocations</b></div>
          <div class="crow">Duplicate Sign Requests Refused <b data-t="guardRefusals">0</b></div>
          <div class="crow">Cold Key Hardware <b>USB Armory Mk II · SE050 Chip</b></div>
          <div class="crow" style="border-bottom:0">Mobile Uplink <b>Starlink + mwan3 / Travelmate</b></div>
        </div>
      </div>
    </div>
    <div class="stack">
      <div class="alcove topo7b grow" id="ha">
        <svg viewBox="0 0 500 390" width="100%" role="img" aria-label="Stake pool topology: two geo-distributed public Dingo relays connect Cardano mainnet to two active-active Dingo block producers, a mobile solar producer and a fixed twin producer. Neither producer stores KES keys; both actively forge and request signatures over mTLS from a 2-replica HA Bursa KES agent with a synchronous one-signature-per-slot guard, backed by a USB Armory Mk II onboard hardware signer with an NXP SE050 secure chip." style="display:block">
        <defs><filter id="hg2"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
        <!-- Tier 1: Cardano mainnet + geo-distributed public relays + multi-client relay mesh -->
        <path id="ha-r1n" d="M190 34 L225 34" stroke="#2fe08f" stroke-width="1.5" filter="url(#hg2)"/>
        <path id="ha-r2n" d="M275 34 L310 34" stroke="#2fe08f" stroke-width="1.5" filter="url(#hg2)"/>
        <path id="ha-mn" d="M250 75 L250 59" stroke="rgba(47,224,143,0.45)" stroke-width="1.3" stroke-dasharray="3 3"/>
        <circle cx="250" cy="34" r="25" fill="rgba(47,224,143,0.08)" stroke="#2fe08f" stroke-width="1.35" filter="url(#hg2)"/>
        <text x="250" y="32" text-anchor="middle" fill="#b8f5d6" font-size="7.3" font-weight="800">CARDANO</text>
        <text x="250" y="41.5" text-anchor="middle" fill="#b8f5d6" font-size="7.3" font-weight="800">MAINNET</text>
        <rect id="ha-rel1" x="8" y="8" width="182" height="54" rx="12" fill="rgba(47,224,143,0.07)" stroke="#2fe08f" stroke-width="1.2"/>
        <text x="16" y="24" fill="#b8f5d6" font-size="9.2" font-weight="800">PUBLIC RELAY 1 (DINGO)</text>
        <text x="16" y="38" fill="#a9c6d2" font-size="7.5" data-t="relay1">otg-relay-1.adamantium.online:6001</text>
        <text id="ha-rel1-st" x="16" y="52" fill="#2fe08f" font-size="7.5">Geo-Distributed · Public DNS</text>
        <rect id="ha-rel2" x="310" y="8" width="182" height="54" rx="12" fill="rgba(47,224,143,0.07)" stroke="#2fe08f" stroke-width="1.2"/>
        <text x="318" y="24" fill="#b8f5d6" font-size="9.2" font-weight="800">PUBLIC RELAY 2 (DINGO)</text>
        <text x="318" y="38" fill="#a9c6d2" font-size="7.5" data-t="relay2">otg-relay-2.adamantium.online:6002</text>
        <text id="ha-rel2-st" x="318" y="52" fill="#2fe08f" font-size="7.5">Geo-Distributed · Public DNS</text>
        <!-- encrypted relay mesh links to BOTH active-active producers + direct P2P mesh fallback -->
        <path id="ha-r1m" d="M90 62 L90 104" stroke="#2fe08f" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path id="ha-r1f" d="M164 62 L330 104" stroke="#2fe08f" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path id="ha-r2m" d="M336 62 L170 104" stroke="#2fe08f" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path id="ha-r2f" d="M410 62 L410 104" stroke="#2fe08f" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path id="ha-mm" d="M152 104 L216 92" stroke="rgba(47,224,143,0.38)" stroke-width="1.2" stroke-dasharray="3 3"/>
        <path id="ha-fm" d="M348 104 L284 92" stroke="rgba(47,224,143,0.38)" stroke-width="1.2" stroke-dasharray="3 3"/>
        <rect id="ha-mesh-box" x="106" y="75" width="288" height="17" rx="8.5" fill="#071a20" stroke="rgba(47,224,143,0.55)" stroke-width="1"/>
        <text id="ha-mesh" x="250" y="86.5" text-anchor="middle" fill="#b8f5d6" font-size="7.8">MULTI-CLIENT RELAY MESH · ~453ms BLOCK DELAY</text>
        <!-- Tier 2: active-active Dingo block producers (both emerald green, zero local KES keys) -->
        <rect id="ha-mob" x="8" y="104" width="228" height="66" rx="14" fill="rgba(47,224,143,0.08)" stroke="#2fe08f" stroke-width="1.35"/>
        <text x="18" y="122" fill="#b8f5d6" font-size="10" font-weight="800">MOBILE DINGO PRODUCER</text>
        <text x="18" y="139" fill="#a9c6d2" font-size="8">2017 Thor Gemini · 900Ah Solar + 60A DC-DC</text>
        <text id="ha-mob-st" x="18" y="156" fill="#2fe08f" font-size="8.2">Active Co-Producer · Starlink + mwan3</text>
        <rect id="ha-fail" x="264" y="104" width="228" height="66" rx="14" fill="rgba(47,224,143,0.08)" stroke="#2fe08f" stroke-width="1.35"/>
        <text x="274" y="122" fill="#b8f5d6" font-size="10" font-weight="800">FIXED DINGO PRODUCER</text>
        <text x="274" y="139" fill="#a9c6d2" font-size="8">Fixed Fiber Uplink · Co-Producing</text>
        <text id="ha-fail-st" x="274" y="156" fill="#2fe08f" font-size="8.5">Active Co-Producer · No Local KES</text>
        <!-- mTLS sign-request links down to Bursa -->
        <path id="ha-la" d="M122 170 L170 206" stroke="#00d8ff" stroke-width="1.4" stroke-dasharray="4 3" filter="url(#hg2)"/>
        <path id="ha-lb" d="M378 170 L330 206" stroke="#00d8ff" stroke-width="1.4" stroke-dasharray="4 3" filter="url(#hg2)"/>
        <text x="250" y="191" text-anchor="middle" fill="#7af0ff" font-size="8.5">TLS 1.3 mTLS · SIGN REQUESTS</text>
        <!-- Tier 3: 2-replica HA Bursa remote KES signer + slot guard -->
        <rect id="ha-bursa" x="30" y="206" width="440" height="86" rx="18" fill="rgba(0,216,255,0.11)" stroke="#7af0ff" stroke-width="1.5" filter="url(#hg2)"/>
        <text x="250" y="226" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">2-REPLICA HA BURSA KES AGENT</text>
        <text id="ha-kes" x="250" y="243" text-anchor="middle" fill="#7af0ff" font-size="8.5">Age-Sealed In-Memory KES · Period 1594/1654 (60 Left) · OpCert #31</text>
        <text id="ha-guard" x="250" y="260" text-anchor="middle" fill="#ffb23a" font-size="9" font-weight="700">SYNCHRONOUS SLOT GUARD · 1 SIGNATURE / SLOT</text>
        <text id="ha-res" x="250" y="278" text-anchor="middle" fill="#2fe08f" font-size="8">2/2 Replicas Armed · 0 Equivocations</text>
        <!-- Tier 4: USB Armory Mk II + SE050 secure chip onboard mobile node -->
        <path d="M250 292 L250 316" stroke="#ffb23a" stroke-width="1.5" stroke-dasharray="3 3"/>
        <rect x="44" y="316" width="412" height="60" rx="14" fill="rgba(255,178,58,0.09)" stroke="#ffb23a" stroke-width="1.3"/>
        <text x="250" y="339" text-anchor="middle" fill="#ffb23a" font-size="10" font-weight="800">USB ARMORY MK II · NXP SE050 SECURE CHIP</text>
        <text x="250" y="357" text-anchor="middle" fill="#d7c3a3" font-size="8.4">Plugged Into Mobile Node · Bare-Metal TamaGo HSM · Auto OpCert Rotation</text>
        <!-- demo packets (drawn last so they ride above every tier) -->
        <circle id="ha-pa" cx="122" cy="170" r="5" fill="#ff6a2b" opacity="0" filter="url(#hg2)"/>
        <circle id="ha-pb" cx="378" cy="170" r="5" fill="#2fe08f" opacity="0" filter="url(#hg2)"/>
        <circle id="ha-ps" cx="330" cy="206" r="4.5" fill="#ffffff" opacity="0" filter="url(#hg2)"/>
        <circle id="ha-pc" cx="410" cy="104" r="5" fill="#2fe08f" opacity="0" filter="url(#hg2)"/>
        <circle id="ha-pd" cx="330" cy="104" r="5" fill="#2fe08f" opacity="0" filter="url(#hg2)"/>
        <circle id="ha-pm" cx="152" cy="104" r="5" fill="#2fe08f" opacity="0" filter="url(#hg2)"/>
      </svg>
        <div class="halog" id="ha-log" role="status" aria-live="polite">READY · Both active-active Dingo producers present candidate blocks to HA Bursa over mTLS. Bursa signs one available producer per slot.</div>
        <div class="hacta">
          <button class="loz" type="button" data-drill="both">Both Active</button>
          <button class="loz" type="button" data-drill="mob-down">Mobile Unreachable</button>
          <button class="loz" type="button" data-drill="fix-down">Fixed Unreachable</button>
          <button class="loz" type="button" data-drill="wan-shift">Starlink Failover</button>
          <button class="loz" type="button" data-drill="relays-down">Public Relays Down</button>
        </div>
      </div>
      <div class="alcove tgrp">
        <h3>Stake Pool <small>LIVE KOIOS</small></h3>
        <div class="pgrid">
          <div class="mod"><div class="k">Lifetime Blocks</div><div class="v" data-t="lifetimeBlocks">5,510</div></div>
          <div class="mod"><div class="k">Active Stake</div><div class="v" data-t="activeStake">8.87M ₳</div></div>
          <div class="mod"><div class="k">Delegators</div><div class="v" data-t="delegators">771</div></div>
          <div class="mod"><div class="k">Saturation</div><div class="v" data-t="saturation">11.34%</div></div>
          <div class="mod"><div class="k">Fixed Fee</div><div class="v a">170 ₳</div></div>
          <div class="mod"><div class="k">Margin</div><div class="v a">5.0%</div></div>
        </div>
        <div class="relays" id="relays" aria-label="Public relays"><code>otg-relay-1.adamantium.online:6001</code><code>otg-relay-2.adamantium.online:6002</code></div>
      </div>
    </div>
  </div>
</section>

<div class="gap"></div>

<!-- ================= INTERACTIVE ELECTRICAL WIRING SCHEMATIC + NETWORK / SIGNING TOPOLOGY ================= -->
<section class="cowl schem-sec" aria-labelledby="h-schem">
  <div class="head">
    <h2 id="h-schem">Hardware &amp; Network Schematics</h2>
    <span class="tag" id="schem-head-tag"><i class="pill g" id="schem-head-pill"></i><span id="schem-head-txt">CLICK ANY NODE TO INSPECT · DIRECT-12V POOL</span></span>
  </div>
  <div class="schem-tabs" role="tablist" aria-label="Toggle between hardware electrical schematic and multi-WAN network diagram">
    <button class="stab" type="button" role="tab" id="tab-wiring" aria-controls="pane-wiring" aria-selected="true" data-stab="wiring">Hardware &amp; Electrical Wiring</button>
    <button class="stab" type="button" role="tab" id="tab-network" aria-controls="pane-network" aria-selected="false" data-stab="network">Multi-WAN Network &amp; Signing</button>
  </div>

  <div class="alcove schem-pane" id="pane-wiring" role="tabpanel" aria-labelledby="tab-wiring">
    <div class="busbar">
      <div class="filters" role="toolbar" aria-label="Highlight wiring bus">
        <button class="fbtn" type="button" data-bus="all" aria-pressed="true">All Buses</button>
        <button class="fbtn" type="button" data-bus="dc" aria-pressed="false">12V DC Bus (Crimson)</button>
        <button class="fbtn" type="button" data-bus="ac" aria-pressed="false">120V AC Bus (Violet)</button>
        <button class="fbtn" type="button" data-bus="pv" aria-pressed="false">Solar PV &amp; 60A Alt (Gold)</button>
        <button class="fbtn" type="button" data-bus="ve" aria-pressed="false">VE.Direct / VE.Bus (Cyan)</button>
        <button class="fbtn" type="button" data-bus="net" aria-pressed="false">Starlink · mwan3 · SE050</button>
      </div>
      <div class="legend">
        <span class="leg"><i class="sw" style="background:#ff3b3b"></i>+12V DC</span>
        <span class="leg"><i class="sw" style="background:#73869c"></i>12V DC GND</span>
        <span class="leg"><i class="sw" style="background:#c26bff"></i>120V AC (Shore/Gen/UPS)</span>
        <span class="leg"><i class="sw" style="background:#ffd23f"></i>Solar PV / Alt Input</span>
        <span class="leg"><i class="sw dash" style="color:#00d8ff"></i>VE.Direct / VE.Bus</span>
        <span class="leg"><i class="sw dash" style="color:#2fe08f"></i>Ethernet / USB-C HSM</span>
      </div>
    </div>

    <div class="schem-well">
      <svg id="schem-svg" class="schem-svg" viewBox="0 0 1500 900" role="img" aria-label="Star Forge mobile rig electrical and data wiring diagram">
        <defs>
          <pattern id="schem-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(0,216,255,0.055)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="1500" height="900" fill="url(#schem-grid)"/>

        <!-- ==================== ZONE BACKDROPS ==================== -->
        <rect class="zone-box" x="16" y="16" width="914" height="224"/>
        <text class="zone-lbl" x="32" y="38">ZONE 1 · ROOFTOP SOLAR, TRANSIT ALTERNATOR &amp; DRIVER-SIDE CHARGING BACKBOARD</text>

        <rect class="zone-box" x="16" y="254" width="914" height="340"/>
        <text class="zone-lbl" x="32" y="276">ZONE 2 · 900Ah LiFePO4 · 500A SHUNT · LYNX DC</text>

        <rect class="zone-box" x="16" y="608" width="914" height="276"/>
        <text class="zone-lbl" x="32" y="630">ZONE 3 · 120V AC · SHORE · LP GEN · MULTIPLUS</text>

        <rect class="zone-box" x="948" y="16" width="536" height="224"/>
        <text class="zone-lbl" x="964" y="38">ZONE 4 · VICTRON CERBO GX MK2 TELEMETRY SPINE</text>

        <rect class="zone-box" x="948" y="254" width="536" height="630"/>
        <text class="zone-lbl" x="964" y="276">ZONE 5 · FRIDGE CUBBY &amp; CABOVER STARLINK (DIRECT 12V DC)</text>

        <!-- ==================== CONDUCTORS / WIRES ==================== -->
        <!-- Zone 1: Rooftop Solar -> PV Breaker -> SmartSolar MPPT (Gold PV -> Crimson/Steel 12V DC) -->
        <path class="wire bus-pv flow" d="M 244 102 L 282 102" stroke="#ffd23f" stroke-width="3.4"/>
        <path class="wire bus-pv flow" d="M 438 102 L 476 102" stroke="#ffd23f" stroke-width="3.4"/>
        <path class="wire bus-pv" d="M 244 134 L 476 134" stroke="#73869c" stroke-width="3.0"/>
        <text class="swl pv-lbl bus-pv" x="312" y="152">PV+ / PV- (Roof Gland)</text>

        <!-- SmartSolar MPPT -> Lynx Distributor Slot 1 (12V DC Crimson + Steel) -->
        <path class="wire bus-pv bus-dc flow" d="M 552 170 L 552 316" stroke="#ff3b3b" stroke-width="3.6"/>
        <path class="wire bus-pv bus-dc" d="M 568 170 L 568 316" stroke="#73869c" stroke-width="3.2"/>
        <text class="swl dc-lbl bus-dc bus-pv" x="456" y="224">6 AWG 12V Slot #1</text>

        <!-- Transit Alternator -> Renogy 60A DC-DC -> Lynx Distributor Slot 2 -->
        <path class="wire bus-pv flow" d="M 806 186 L 806 156" stroke="#ffd23f" stroke-width="3.4"/>
        <path class="wire bus-pv" d="M 824 186 L 824 156" stroke="#73869c" stroke-width="3.0"/>
        <path class="wire bus-pv bus-dc flow" d="M 704 122 L 628 122 L 628 316" stroke="#ff3b3b" stroke-width="3.8"/>
        <path class="wire bus-pv bus-dc" d="M 704 138 L 644 138 L 644 316" stroke="#73869c" stroke-width="3.2"/>
        <text class="swl dc-lbl bus-dc bus-pv" x="652" y="246">4 AWG 12V Slot #2 (60A)</text>

        <!-- Zone 2: 3x 300Ah Parallel Battery Interconnects (4/0 AWG 12V DC) -->
        <path class="wire bus-dc" d="M 118 476 L 474 476" stroke="#ff3b3b" stroke-width="5.6"/>
        <path class="wire bus-dc" d="M 84 488 L 434 488" stroke="#73869c" stroke-width="5.6"/>
        <text class="swl dc-lbl bus-dc" x="120" y="464">4/0 AWG 12V Parallel Bus (+12.8V Crimson / GND Steel)</text>

        <!-- Balanced Diagonal Positive Takeoff: Batt #3 (+) -> 300A ANL -> Master Rotary -> Lynx (+) -->
        <path class="wire bus-dc flow" d="M 474 476 L 560 476 L 560 442 L 848 442 L 848 404" stroke="#ff3b3b" stroke-width="5.6"/>
        <path class="wire bus-dc flow" d="M 848 326 L 848 296 L 726 296 L 726 326" stroke="#ff3b3b" stroke-width="5.6"/>
        <path class="wire bus-dc flow" d="M 684 365 L 664 365" stroke="#ff3b3b" stroke-width="5.6"/>
        <text class="swl dc-lbl bus-dc" x="574" y="432">4/0 AWG +12V Takeoff (Batt #3 +)</text>

        <!-- Balanced Diagonal Negative Takeoff: Batt #1 (-) -> Himinbjörg 500A Shunt -> Lynx (-) -->
        <path class="wire bus-dc" d="M 84 488 L 44 488 L 44 365 L 222 365" stroke="#73869c" stroke-width="5.6"/>
        <path class="wire bus-dc" d="M 412 365 L 448 365" stroke="#73869c" stroke-width="5.8"/>
        <!-- Fused white B1 voltage-sense wire on shunt -->
        <path class="wire bus-ve" d="M 316 408 L 316 424 L 464 424 L 464 412" stroke="#efe6d6" stroke-width="1.6" stroke-dasharray="3 3"/>
        <text class="swl bus-dc" x="44" y="314">4/0 AWG DC GND Takeoff (Batt #1 -)</text>

        <!-- Lynx Distributor Slot 3 (4/0 AWG 12V DC) -> MultiPlus 12/3000 DC Input -->
        <path class="wire bus-dc flow" d="M 508 412 L 508 666" stroke="#ff3b3b" stroke-width="5.5"/>
        <path class="wire bus-dc" d="M 526 412 L 526 666" stroke="#73869c" stroke-width="5.5"/>
        <text class="swl dc-lbl bus-dc" x="352" y="598">4/0 12V Inverter Trunk</text>

        <!-- Lynx Distributor Slot 4 (Fused 12V DC) -> Overhead Roof Bundle (Above-Door PoE + Fridge Cubby 12-Circuit DC Block) & WFCO House Panel -->
        <path class="wire bus-dc flow" d="M 604 412 L 604 568 L 976 568" stroke="#ff3b3b" stroke-width="3.6"/>
        <path class="wire bus-dc" d="M 618 412 L 618 580 L 976 580" stroke="#73869c" stroke-width="3.2"/>
        <path class="wire bus-dc" d="M 604 568 L 760 666" stroke="#ff3b3b" stroke-width="2.8"/>
        <path class="wire bus-dc" d="M 618 580 L 774 666" stroke="#73869c" stroke-width="2.5"/>
        <text class="swl dc-lbl bus-dc" x="628" y="558">Overhead 12V DC Bundle (Roof -> Door PoE &amp; Cubby)</text>

        <!-- Zone 3: 120V AC Shore & 3.6kW LP Gen -> Transfer Switch -> MultiPlus AC-IN -> WFCO -> Cubby 120V Outlet (ELECTRIC VIOLET) -->
        <path class="wire bus-ac acflow" d="M 226 694 L 268 694" stroke="#c26bff" stroke-width="3.8"/>
        <path class="wire bus-ac acflow" d="M 226 798 L 248 798 L 248 720 L 268 720" stroke="#c26bff" stroke-width="3.8"/>
        <path class="wire bus-ac acflow" d="M 412 708 L 452 708" stroke="#c26bff" stroke-width="4.2"/>
        <path class="wire bus-ac acflow" d="M 664 708 L 714 708" stroke="#c26bff" stroke-width="4.2"/>
        <text class="swl ac-lbl bus-ac" x="668" y="696">120V AC</text>
        <path class="wire bus-ac acflow" d="M 910 708 L 926 708 L 926 690 L 976 690" stroke="#c26bff" stroke-width="3.4"/>
        <text class="swl ac-lbl bus-ac" x="684" y="804">120V AC Branch (Violet) -> Coach &amp; Aux Cubby</text>

        <!-- Zone 4: Victron Telemetry Cables (VE.Direct Cyan + VE.Bus) -->
        <path class="wire bus-ve flow" d="M 672 86 L 976 86" stroke="#00d8ff" stroke-width="2.3"/>
        <text class="swl bus-ve" x="742" y="78">VE.Direct #2 (VRM #279)</text>

        <path class="wire bus-ve flow" d="M 316 324 L 316 290 L 958 290 L 958 118 L 976 118" stroke="#00d8ff" stroke-width="2.3"/>
        <text class="swl bus-ve" x="742" y="284">VE.Direct #1 (VRM #278)</text>

        <path class="wire bus-ve flow" d="M 556 778 L 556 856 L 940 856 L 940 150 L 976 150" stroke="#00d8ff" stroke-width="2.6"/>
        <text class="swl bus-ve" x="574" y="848">RJ45 VE.Bus Telemetry (VRM #276 · MK3-USB Service Tap on Backboard)</text>

        <!-- Cerbo GX MK2 -> OpenWrt Router (routed cleanly along outer right margin) -->
        <path class="wire bus-ve bus-net flow" d="M 1460 140 L 1474 140 L 1474 452 L 1460 452" stroke="#00d8ff" stroke-width="2.3"/>
        <text class="swl bus-ve bus-net" x="1222" y="216">Encrypted HTTPS / TLS-MQTT -> VRM</text>

        <!-- Zone 5: Cabover Starlink (Direct DC PoE) -> OpenWrt Router -->
        <path class="wire bus-net flow" d="M 1260 384 L 1260 416" stroke="#2fe08f" stroke-width="3.0"/>

        <!-- Zone 5: Direct 12V DC Feeds from Cubby 12-Circuit DC Fuse Block -> Starlink DC PoE, OpenWrt Router & Mobile Dingo Producer -->
        <!-- 12V DC -> Starlink DC PoE -->
        <path class="wire bus-dc flow" d="M 1004 534 L 1004 384" stroke="#ff3b3b" stroke-width="3.4"/>
        <path class="wire bus-dc" d="M 990 534 L 990 384" stroke="#73869c" stroke-width="3.0"/>
        <text class="swl dc-lbl bus-dc" x="1014" y="406">Direct DC (Starlink PoE)</text>

        <!-- 12V DC -> OpenWrt Router -->
        <path class="wire bus-dc flow" d="M 1068 534 L 1068 452 L 1132 452" stroke="#ff3b3b" stroke-width="3.4"/>
        <path class="wire bus-dc" d="M 1052 534 L 1052 468 L 1132 468" stroke="#73869c" stroke-width="3.0"/>
        <text class="swl dc-lbl bus-dc" x="1076" y="522">12V DC (Router)</text>

        <!-- 12V DC -> Mobile Dingo Producer -->
        <path class="wire bus-dc flow" d="M 1152 610 L 1152 668 L 1212 668" stroke="#ff3b3b" stroke-width="3.6"/>
        <path class="wire bus-dc" d="M 1136 610 L 1136 684 L 1212 684" stroke="#73869c" stroke-width="3.2"/>
        <text class="swl dc-lbl bus-dc" x="976" y="636">Direct 12V DC (Dingo Host)</text>

        <!-- OpenWrt Router <-> Mobile Dingo Producer <-> External SSD & Plugged-In USB Armory SE050 -->
        <path class="wire bus-net flow" d="M 1340 504 L 1340 518 L 1226 518 L 1226 640" stroke="#2fe08f" stroke-width="2.8"/>
        <path class="wire bus-net flow" d="M 1340 740 L 1340 784" stroke="#7af0ff" stroke-width="3.0"/>
        <path class="wire bus-net" d="M 1212 718 L 1090 718 L 1090 784" stroke="#2fe08f" stroke-width="2.6"/>

        <!-- ==================== COMPONENT NODES ==================== -->
        <!-- 1. Rooftop Solar -->
        <g class="node-g bus-pv" data-id="solar" tabindex="0" role="button" aria-label="Rooftop Solar Array">
          <rect class="nbox pv" x="34" y="60" width="210" height="94"/>
          <text class="ntitle" x="48" y="83">3× ROOFTOP SOLAR ARRAY</text>
          <text class="nsub" x="48" y="100">2 Lengthwise + 1 Transverse</text>
          <text class="nsub" x="48" y="116">Monocrystalline Rooftop Deck</text>
          <text class="nval pv" x="48" y="137">SOLAR PV DC SOURCE</text>
        </g>

        <!-- 2. Resettable Thermal PV Breaker -->
        <g class="node-g bus-pv" data-id="pvbreaker" tabindex="0" role="button" aria-label="Thermal Solar PV Breaker">
          <rect class="nbox pv" x="282" y="66" width="156" height="72"/>
          <text class="ntitle" x="296" y="88">PV DC BREAKER</text>
          <text class="nsub" x="296" y="105">Yellow Trip Lever</text>
          <text class="nval pv" x="296" y="123">THERMAL ISOLATOR</text>
        </g>

        <!-- 3. SmartSolar MPPT 150/35 -->
        <g class="node-g bus-pv bus-dc bus-ve" data-id="mppt" tabindex="0" role="button" aria-label="Victron SmartSolar MPPT 150/35">
          <rect class="nbox vic" x="476" y="56" width="196" height="114"/>
          <text class="ntitle" x="490" y="79">VICTRON SMARTSOLAR</text>
          <text class="nsub" x="490" y="96">MPPT 150/35 · VRM #279</text>
          <text class="nsub" x="490" y="112">150V PV In → 12V DC Out</text>
          <text class="nval" id="sv-mppt" x="490" y="134">0 W · Off · 0.00 kWh</text>
          <text class="nsub" id="sv-mppt-yest" x="490" y="152">Yest: 0.53 kWh</text>
        </g>

        <!-- 4. Renogy 60A DC-DC Charger + Alternator Input -->
        <g class="node-g bus-pv bus-dc" data-id="dcdc" tabindex="0" role="button" aria-label="Renogy 60A DC-DC Battery Charger">
          <rect class="nbox dc" x="704" y="56" width="208" height="100"/>
          <text class="ntitle" x="718" y="79">RENOGY 60A DC-DC</text>
          <text class="nsub" x="718" y="96">Alternator Battery Charger</text>
          <text class="nsub" x="718" y="112">D+ Ignition · Isolated 12V</text>
          <text class="nval dc" x="718" y="135">60A 12V DC CHARGE</text>
        </g>
        <g class="node-g bus-pv" data-id="dcdc" tabindex="-1">
          <rect class="nbox pv" x="704" y="186" width="208" height="44"/>
          <text class="ntitle" x="718" y="205">TRANSIT 350 HD ALT</text>
          <text class="nsub" x="718" y="220">12V Chassis Starter Bus</text>
        </g>

        <!-- 5. 3x Ampere Time 12V 300Ah LiFePO4 Plus Bank -->
        <g class="node-g bus-dc" data-id="lifepo4" tabindex="0" role="button" aria-label="900Ah Ampere Time LiFePO4 Battery Bank">
          <rect class="nbox dc" x="38" y="498" width="150" height="82"/>
          <text class="ntitle" x="52" y="520">BATT #1 (AFT)</text>
          <text class="nsub" x="52" y="537">12V 300Ah LiFePO4</text>
          <text class="nval" x="52" y="560">NEG TAKEOFF (-)</text>

          <rect class="nbox dc" x="206" y="498" width="150" height="82"/>
          <text class="ntitle" x="220" y="520">BATT #2 (MID)</text>
          <text class="nsub" x="220" y="537">12V 300Ah LiFePO4</text>
          <text class="nval" x="220" y="560">4/0 PARALLEL</text>

          <rect class="nbox dc" x="374" y="498" width="154" height="82"/>
          <text class="ntitle" x="388" y="520">BATT #3 (FWD)</text>
          <text class="nsub" x="388" y="537">12V 300Ah LiFePO4</text>
          <text class="nval dc" x="388" y="560">POS TAKEOFF (+)</text>
        </g>

        <!-- 6. BMV-712 Smart 500A Brass Shunt ("Himinbjörg") -->
        <g class="node-g bus-dc bus-ve" data-id="shunt" tabindex="0" role="button" aria-label="Himinbjörg BMV-712 Smart 500A Shunt">
          <rect class="nbox vic" x="222" y="324" width="190" height="84"/>
          <text class="ntitle" x="236" y="346">HIMINBJÖRG SHUNT</text>
          <text class="nsub" x="236" y="363">BMV-712 · 500A / 50mV</text>
          <text class="nval ok" id="sv-shunt" x="236" y="387">98.1% · 13.33V · 0.0A</text>
        </g>

        <!-- 7. Victron Lynx Distributor 1000 DC -->
        <g class="node-g bus-dc bus-pv" data-id="lynx" tabindex="0" role="button" aria-label="Victron Lynx Distributor 1000 DC">
          <rect class="nbox vic" x="448" y="316" width="216" height="96"/>
          <text class="ntitle" x="462" y="339">VICTRON LYNX 1000 DC</text>
          <text class="nsub" x="462" y="356">M8 +/- Bus · 4× MEGA Fuses</text>
          <text class="nsub" x="462" y="372">MPPT · DC-DC · Multi · 12V</text>
          <text class="nval dc" x="462" y="394">1000A 12V DC SPINE</text>
        </g>

        <!-- 8. Red Rotary Master Disconnect + 300A ANL Main Fuse -->
        <g class="node-g bus-dc" data-id="anl" tabindex="0" role="button" aria-label="300A ANL Main Fuse and Master Rotary Disconnect">
          <rect class="nbox dc" x="684" y="326" width="84" height="78"/>
          <text class="ntitle" x="696" y="349">ROTARY</text>
          <text class="nsub" x="696" y="366">Master</text>
          <text class="nval dc" x="696" y="385">CUTOFF</text>

          <rect class="nbox dc" x="780" y="326" width="136" height="78"/>
          <text class="ntitle" x="794" y="349">300A ANL</text>
          <text class="nsub" x="794" y="366">Ceramic Fuse</text>
          <text class="nval dc" x="794" y="385">+12V MAIN</text>
        </g>

        <!-- 9. 30A Shore Inlet, Onan 3.6kW LP Generator & Auto Transfer (120V AC VIOLET) -->
        <g class="node-g bus-ac" data-id="gen" tabindex="0" role="button" aria-label="Shore Power and 3.6kW Propane Generator">
          <rect class="nbox ac" x="34" y="662" width="192" height="66"/>
          <text class="ntitle" x="48" y="685">30A SHORE INLET</text>
          <text class="nsub" x="48" y="703">120V AC 60Hz L1/N/PE</text>
          <text class="nval ac" x="48" y="718">EXTERNAL AC</text>

          <rect class="nbox ac" x="34" y="756" width="192" height="80"/>
          <text class="ntitle" x="48" y="779">3.6kW LP GENERATOR</text>
          <text class="nsub" x="48" y="796">Rear Passenger Bay</text>
          <text class="nval ac" x="48" y="816">120V AC BACKUP</text>

          <rect class="nbox ac" x="268" y="672" width="144" height="72"/>
          <text class="ntitle" x="282" y="695">AC TRANSFER</text>
          <text class="nsub" x="282" y="712">Shore / Gen ATS</text>
          <text class="nval ac" x="282" y="730">30A 120V AC</text>
        </g>

        <!-- 10. Victron MultiPlus 12/3000/120-50 120V (Bridges 12V DC & 120V AC) -->
        <g class="node-g bus-ac bus-dc bus-ve" data-id="multiplus" tabindex="0" role="button" aria-label="Victron MultiPlus 12/3000/120-50 Inverter Charger">
          <rect class="nbox vic" x="452" y="666" width="212" height="112"/>
          <text class="ntitle" x="466" y="689">VICTRON MULTIPLUS</text>
          <text class="nsub" x="466" y="706">12/3000/120-50 · VRM #276</text>
          <text class="nsub" x="466" y="722">12V DC ⇄ 120V AC UPS</text>
          <text class="nval ac" id="sv-multi" x="466" y="744">Sustain · Out 1,548 W</text>
          <text class="nsub" id="sv-multi-sub" x="466" y="762">113.2V AC · 64.4°F</text>
        </g>

        <!-- 11. WFCO 8900 AC/DC Distribution Panel -->
        <g class="node-g bus-ac bus-dc" data-id="wfco" tabindex="0" role="button" aria-label="WFCO AC and DC Distribution Panel">
          <rect class="nbox ac" x="714" y="666" width="196" height="112"/>
          <text class="ntitle" x="728" y="689">WFCO BREAKER PANEL</text>
          <text class="nsub" x="728" y="706">Below MultiPlus Cabinet</text>
          <text class="nval ac" x="728" y="728">120V AC BREAKERS</text>
          <text class="nval dc" x="728" y="748">+ 12V HOUSE FUSES</text>
          <text class="nsub" x="728" y="765">Dual AC/DC Center</text>
        </g>

        <!-- 12. Victron Cerbo GX MK2 -->
        <g class="node-g bus-ve bus-net" data-id="cerbo" tabindex="0" role="button" aria-label="Victron Cerbo GX MK2 Telemetry Gateway">
          <rect class="nbox vic" x="976" y="56" width="484" height="128"/>
          <text class="ntitle" x="994" y="81">VICTRON CERBO GX MK2 · VENUS OS</text>
          <text class="nsub" x="994" y="100">VRM Portal ("Star Forge") · MK3-USB Backboard Service Port</text>
          <text class="nsub" x="994" y="118">Polls BMV-712 Shunt + SmartSolar MPPT + MultiPlus VE.Bus</text>
          <text class="nval ok" id="sv-cerbo" x="994" y="143">ONLINE · ENCRYPTED HTTPS + TLS-MQTT · VRM ACTIVE</text>
          <text class="nsub" x="994" y="164">Read-only telemetry stream · Zero cloud control exposure</text>
        </g>

        <!-- 13. Cabover Moonroof Starlink + Direct DC PoE Injector -->
        <g class="node-g bus-net bus-dc" data-id="starlink" tabindex="0" role="button" aria-label="Single Flat-Panel Starlink Direct DC Powered Under Cabover Moonroof">
          <rect class="nbox dc" x="976" y="294" width="484" height="90"/>
          <text class="ntitle" x="994" y="317">SINGLE FLAT-PANEL STARLINK · CABOVER MOONROOF</text>
          <text class="nval dc" x="994" y="335">DIRECT DC POWERED POE · ZERO AC INVERTER LOSS</text>
          <text class="nsub" x="994" y="352">Dual Aluminum Rails Under Tapered Skylight + Wall DC PoE</text>
          <text class="nval ok" x="994" y="371">PRIMARY LEO SATELLITE WAN1 (NATIVE IPv6 + CGNAT IPv4)</text>
        </g>

        <!-- 14. OpenWrt Multi-WAN Router (Direct 12V DC · mwan3 + Travelmate) -->
        <g class="node-g bus-net bus-dc" data-id="router" tabindex="0" role="button" aria-label="OpenWrt Multi-WAN Router Direct 12V DC with mwan3 and Travelmate">
          <rect class="nbox dc" x="1132" y="416" width="328" height="88"/>
          <text class="ntitle" x="1148" y="439">OPENWRT MULTI-WAN ROUTER</text>
          <text class="nval dc" x="1148" y="457">DIRECT 12V DC · CUBBY FUSE BLOCK</text>
          <text class="nsub" x="1148" y="474">mwan3 Policy Failover + Travelmate</text>
          <text class="nval ok" x="1148" y="492">STARLINK WAN1 ⇄ WI-FI WAN2</text>
        </g>

        <!-- 15. Upper Cubby 12-Circuit 12V Blade Fuse Block -->
        <g class="node-g bus-dc" data-id="cubbydc" tabindex="0" role="button" aria-label="Upper Fridge Cubby 12-Circuit DC Blade Fuse Block">
          <rect class="nbox dc" x="976" y="534" width="236" height="76"/>
          <text class="ntitle" x="992" y="556">12-CIRCUIT 12V FUSE BLOCK</text>
          <text class="nsub" x="992" y="573">Starlink + Router + Dingo Host</text>
          <text class="nval dc" x="992" y="593">100% DIRECT DC POOL BUS</text>
        </g>

        <!-- 16. Upper Cubby 120V UPS Duplex Outlet (Aux AC Only — Violet!) -->
        <g class="node-g bus-ac" data-id="wfco" tabindex="-1">
          <rect class="nbox ac" x="976" y="660" width="194" height="66"/>
          <text class="ntitle" x="990" y="683">CUBBY 120V OUTLET</text>
          <text class="nsub" x="990" y="700">MultiPlus AC Branch</text>
          <text class="nval ac" x="990" y="716">AUX 120V AC ONLY</text>
        </g>

        <!-- 17. Mobile ARM64 Dingo Producer (Direct 12V DC Powered!) -->
        <g class="node-g bus-net bus-dc" data-id="dingo" tabindex="0" role="button" aria-label="Mobile ARM64 Dingo Block Producer (Direct 12V DC)">
          <rect class="nbox dc" x="1212" y="640" width="248" height="100"/>
          <text class="ntitle" x="1228" y="663">MOBILE DINGO PRODUCER</text>
          <text class="nval dc" x="1228" y="681">DIRECT 12V DC · INVERTER-FREE</text>
          <text class="nsub" x="1228" y="698">Dingo v0.101.0 · Zero Local KES</text>
          <text class="nval ok" id="sv-dingo" x="1228" y="721">OpCert #31 · KES 1594/1654</text>
        </g>

        <!-- 18. External Ledger SSD & Plugged-In USB Armory Mk II (NXP SE050) -->
        <g class="node-g bus-net" data-id="dingo" tabindex="-1">
          <rect class="nbox emer" x="976" y="784" width="224" height="78"/>
          <text class="ntitle" x="990" y="807">EXTERNAL SSD + MESH</text>
          <text class="nsub" x="990" y="824">Mainnet DB · WireGuard to</text>
          <text class="nval ok" x="990" y="844">2× HA BURSA &amp; 2× RELAYS</text>
        </g>
        <g class="node-g bus-net" data-id="armory" tabindex="0" role="button" aria-label="USB Armory Mk II with NXP SE050 Secure Chip">
          <rect class="nbox emer" x="1220" y="784" width="240" height="78"/>
          <text class="ntitle" x="1236" y="807">USB ARMORY Mk II HSM</text>
          <text class="nsub" x="1236" y="824">Plugged-In USB-C (CDC-ECM)</text>
          <text class="nval ok" x="1236" y="844">NXP SE050 COLD KEY CHIP</text>
        </g>
      </svg>
    </div>

    <!-- COMPONENT INSPECTOR + PHOTO PROOF -->
    <div class="inspect" id="inspector" aria-live="polite">
      <div class="icard">
        <div class="izone" id="in-zone">ZONE 5 · UPPER FRIDGE CUBBY DIRECT 12V DC BUS</div>
        <h3 id="in-title">12-Circuit 12V DC Blade Fuse Block · 100% Direct-DC Pool &amp; Uplink Bus</h3>
        <p id="in-desc" style="margin:0;color:#cfc6b6">Mounted top-left inside the red-lit cubby directly above the passenger-side refrigerator. Powers the cabover flat-panel Starlink DC PoE supply, the direct-12V 4-antenna OpenWrt router (mwan3 + Travelmate), and the converted direct-12V ARM64 Dingo block producer straight off the 900Ah LiFePO4 bank—zero AC inverter conversion losses anywhere in the forging or uplink path.</p>
        <div class="ispec" id="in-specs">
          <div class="skv"><span>Domain</span><b>12V DC Direct (Crimson Bus)</b></div>
          <div class="skv"><span>Fuse Block</span><b>12-Circuit ATO/ATC Blade</b></div>
          <div class="skv"><span>Direct DC Loads</span><b>Starlink + OpenWrt + Dingo</b></div>
          <div class="skv"><span>Inverter Needed</span><b>No — Forges With 120V AC Off</b></div>
        </div>
        <ul class="ilinks" id="in-wires">
          <li><b>+12V / GND Supply:</b> Fused 12V DC feed from the Victron Lynx Distributor 1000 DC.</li>
          <li><b>Cabover Flat-Panel Starlink:</b> Direct DC-powered PoE feed to the moonroof satellite dish (no AC inverter required).</li>
          <li><b>OpenWrt Multi-WAN Router:</b> Direct 12V DC branch feeding primary Starlink WAN1 + Travelmate wireless failover.</li>
          <li><b>Mobile Dingo Producer:</b> Direct 12V DC branch feeding the converted ARM64 host + plugged-in USB Armory Mk II (SE050).</li>
        </ul>
      </div>
      <div class="icard photo-box">
        <img id="in-img" src="/assets/images/current-bare-metal.jpg" alt="Upper fridge cubby 12-circuit DC fuse block, OpenWrt router, and direct-12V Dingo host">
        <div class="pcap" id="in-cap">PHOTO EVIDENCE · UPPER FRIDGE CUBBY 12V FUSE BLOCK, DIRECT-12V OPENWRT ROUTER &amp; DINGO HOST</div>
      </div>
    </div>
  </div>

  <div class="alcove schem-pane" id="pane-network" role="tabpanel" aria-labelledby="tab-network" hidden>
    <div class="busbar">
      <div class="filters" role="toolbar" aria-label="Highlight network plane">
        <button class="fbtn nbtn" type="button" data-nbus="all" aria-pressed="true">All Planes</button>
        <button class="fbtn nbtn" type="button" data-nbus="wan1" aria-pressed="false">Starlink WAN1 (Cyan)</button>
        <button class="fbtn nbtn" type="button" data-nbus="wan2" aria-pressed="false">Travelmate WAN2 (Gold)</button>
        <button class="fbtn nbtn" type="button" data-nbus="lan" aria-pressed="false">Coach DSA LAN (Emerald)</button>
        <button class="fbtn nbtn" type="button" data-nbus="mesh" aria-pressed="false">WireGuard / mTLS (Violet)</button>
        <button class="fbtn nbtn" type="button" data-nbus="hsm" aria-pressed="false">USB-C SE050 HSM (Crimson)</button>
      </div>
      <div class="legend">
        <span class="leg"><i class="sw" style="background:#00d8ff"></i>WAN1 Starlink (metric 1)</span>
        <span class="leg"><i class="sw" style="background:#ffd23f"></i>WAN2 Travelmate (metric 2)</span>
        <span class="leg"><i class="sw" style="background:#2fe08f"></i>DSA GbE LAN / Wi-Fi 6</span>
        <span class="leg"><i class="sw dash" style="color:#c26bff"></i>WireGuard / mTLS Mesh</span>
        <span class="leg"><i class="sw" style="background:#ff3b3b"></i>Isolated USB-C HSM</span>
      </div>
    </div>

    <div class="schem-well">
      <svg id="net-svg" class="schem-svg" viewBox="0 0 1500 760" role="img" aria-label="Star Forge OpenWrt multi-WAN, coach LAN, WireGuard mesh, and Cardano signing network diagram">
        <rect width="1500" height="760" fill="url(#schem-grid)"/>

        <!-- NETWORK ZONE BACKDROPS -->
        <rect class="zone-box" x="16" y="16" width="430" height="728"/>
        <text class="zone-lbl" x="32" y="38">TIER 1 · DUAL-STACK MULTI-WAN UPLINKS &amp; SQM</text>

        <rect class="zone-box" x="464" y="16" width="492" height="728"/>
        <text class="zone-lbl" x="480" y="38">TIER 2 · OPENWRT 25.12 ROUTER (fw4 · mwan3 · DSA SWITCH)</text>

        <rect class="zone-box" x="974" y="16" width="510" height="432"/>
        <text class="zone-lbl" x="990" y="38">TIER 3 · COACH TRUSTED LAN &amp; ISOLATED USB-C HSM</text>

        <rect class="zone-box" x="974" y="492" width="510" height="252"/>
        <text class="zone-lbl" x="990" y="514">TIER 4 · ENCRYPTED HA SIGNING &amp; PUBLIC CARDANO P2P</text>

        <!-- ==================== NETWORK LINKS ==================== -->
        <!-- WAN1 Starlink -> eth1 (2.5GbE) -> mwan3 / SQM CAKE -->
        <path class="wire bus-wan1 flow" d="M 422 126 L 490 126" stroke="#00d8ff" stroke-width="4.0"/>
        <text class="swl bus-wan1" x="430" y="114">eth1 2.5G</text>

        <!-- WAN2 Travelmate Wi-Fi STA -> phy0-sta0 / phy1-sta0 -> mwan3 / SQM CAKE -->
        <path class="wire bus-wan2 flow" d="M 422 276 L 458 276 L 458 196 L 490 196" stroke="#ffd23f" stroke-width="3.6"/>
        <text class="swl pv-lbl bus-wan2" x="425" y="294">STA WWAN</text>

        <!-- Stubby DoT <-> mwan3 Core -->
        <path class="wire bus-wan1 bus-wan2" d="M 760 250 L 760 286" stroke="#00d8ff" stroke-width="2.4" stroke-dasharray="4 4"/>

        <!-- mwan3 / fw4 Core -> br-lan DSA Switch & br-guest Firewall Isolation -->
        <path class="wire bus-lan flow" d="M 590 250 L 590 434" stroke="#2fe08f" stroke-width="3.8"/>
        <path class="wire bus-lan" d="M 490 226 L 474 226 L 474 666 L 490 666" stroke="#73869c" stroke-width="2.2" stroke-dasharray="4 6"/>
        <text class="swl bus-lan" x="602" y="418">fw4 Zone lan (Forward Drop Default)</text>

        <!-- br-lan DSA Ports -> Mobile Dingo Producer & Cerbo GX MK2 -->
        <path class="wire bus-lan flow" d="M 930 474 L 948 474 L 948 118 L 1000 118" stroke="#2fe08f" stroke-width="3.0"/>
        <path class="wire bus-lan flow" d="M 930 506 L 960 506 L 960 286 L 1000 286" stroke="#2fe08f" stroke-width="3.6"/>

        <!-- Mobile Dingo Producer <-> Isolated USB-C Point-to-Point HSM (USB Armory Mk II SE050) -->
        <path class="wire bus-hsm flow" d="M 1252 286 L 1284 286" stroke="#ff3b3b" stroke-width="3.8"/>

        <!-- Encrypted WireGuard / mTLS Mesh Overlay (MTU 1420, IPv6 Hole-Punched) -->
        <path class="wire bus-mesh acflow" d="M 1126 364 L 1126 474 L 1115 474 L 1115 534" stroke="#c26bff" stroke-width="3.8"/>
        <path class="wire bus-mesh acflow" d="M 1126 474 L 1365 474 L 1365 534" stroke="#c26bff" stroke-width="3.6"/>
        <text class="swl ac-lbl bus-mesh" x="1140" y="465">Encrypted WireGuard + mTLS Mesh (MTU 1420)</text>

        <!-- HA Bursa & Fixed Active Producer <-> Public Relays <-> Cardano Mainnet -->
        <path class="wire bus-mesh acflow" d="M 1236 584 L 1264 584" stroke="#c26bff" stroke-width="3.2"/>
        <path class="wire bus-wan1 bus-mesh flow" d="M 1365 660 L 1365 636" stroke="#00d8ff" stroke-width="3.0"/>

        <!-- ==================== NETWORK NODES ==================== -->
        <!-- N1. Starlink Flat High-Performance WAN1 (Direct DC Powered) -->
        <g class="node-g bus-wan1" data-nid="n_starlink" tabindex="0" role="button" aria-label="Starlink Primary WAN1 Direct DC Powered">
          <rect class="nbox vic" x="36" y="60" width="386" height="142"/>
          <text class="ntitle" x="54" y="84">WAN1 · SINGLE CABOVER STARLINK (PRIMARY)</text>
          <text class="nval dc" x="54" y="102">DIRECT DC POWERED POE · ZERO AC INVERTER</text>
          <text class="nsub" x="54" y="120">2.5GbE eth1 · Dual-Stack Native IPv6 (/56) + CGNAT IPv4</text>
          <text class="nsub" x="54" y="137">mwan3 Metric 1 · 1s Ping Probes (down 30s / up 3s)</text>
          <text class="nval" x="54" y="160">SQM CAKE (85/30M Base) + cake-autorate Dynamic</text>
          <text class="nsub" x="54" y="180">Active LEO latency ceiling protection (-I eth1)</text>
        </g>

        <!-- N2. Travelmate Multi-Radio Wi-Fi WWAN2 -->
        <g class="node-g bus-wan2" data-nid="n_travelmate" tabindex="0" role="button" aria-label="Travelmate Wireless Failover WAN2">
          <rect class="nbox pv" x="36" y="236" width="386" height="132"/>
          <text class="ntitle" x="54" y="260">WAN2 · TRAVELMATE WIRELESS FAILOVER</text>
          <text class="nsub" x="54" y="278">trm_wwan + trm_wwan6 (2.4GHz phy0-sta0 / 5GHz phy1-sta0)</text>
          <text class="nsub" x="54" y="295">mwan3 Metric 2 · Quality Track 3s (loss &lt;40%, RTT &lt;1s)</text>
          <text class="nval pv" x="54" y="318">Dedicated Per-Radio SQM CAKE + cake-autorate</text>
          <text class="nsub" x="54" y="338">Automatic standby failover when parked or roaming</text>
        </g>

        <!-- N3. Active-Active Dual-Producer Continuity Path -->
        <g class="node-g bus-mesh bus-wan1 bus-wan2" data-nid="n_failover" tabindex="0" role="button" aria-label="Zero-Missed-Slot Continuity Summary">
          <rect class="nbox ac" x="36" y="416" width="386" height="304"/>
          <text class="ntitle" x="54" y="442">ZERO-MISSED-SLOT CONTINUITY LAYER</text>
          <text class="nsub" x="54" y="464">1. Sub-30s LEO Handoff: SQM CAKE + cake-autorate</text>
          <text class="nsub" x="54" y="482">   absorbs Starlink satellite beam switches cleanly.</text>
          <text class="nsub" x="54" y="506">2. Multi-WAN Router Failover: mwan3 shifts default</text>
          <text class="nsub" x="54" y="524">   IPv4 + IPv6 routes from eth1 (metric 1) to</text>
          <text class="nsub" x="54" y="542">   Travelmate trm_wwan (metric 2) automatically.</text>
          <text class="nsub" x="54" y="566">3. Active-Active Co-Production: Both the mobile and</text>
          <text class="nsub" x="54" y="584">   fixed Dingo producers actively forge through the</text>
          <text class="nsub" x="54" y="602">   2-replica HA Bursa KES Agent. First sign request</text>
          <text class="nsub" x="54" y="620">   wins the slot while Bursa's synchronous 1-sig/slot</text>
          <text class="nsub" x="54" y="638">   guard refuses the twin's duplicate request.</text>
          <text class="nval ac" id="nv-delay" x="54" y="676">LIVE RELAY BLOCK DELAY: ~332 ms (99.94% &lt; 5s)</text>
          <text class="nval ok" id="nv-guard" x="54" y="698">SLOT GUARD: 2/2 BURSA HEALTHY · 0 REFUSALS</text>
        </g>

        <!-- N4. OpenWrt mwan3 + fw4 Core -->
        <g class="node-g bus-wan1 bus-wan2 bus-lan active" data-nid="n_mwan" tabindex="0" role="button" aria-label="OpenWrt mwan3 and fw4 Policy Engine">
          <rect class="nbox emer" x="490" y="64" width="440" height="168"/>
          <text class="ntitle" x="508" y="88">OPENWRT MULTI-WAN ROUTER · DIRECT 12V DC</text>
          <text class="nsub" x="508" y="108">ARM64 Filogic · Stock OpenWrt + fw4 nftables</text>
          <text class="nsub" x="508" y="128">Policy primary_wwan: wan/wan6 (metric 1) → trm_wwan/6 (metric 2)</text>
          <text class="nval ok" x="508" y="152">ZERO INBOUND CARDANO PORTS EXPOSED ON COACH WAN</text>
          <text class="nval dc" x="508" y="174">POWER: DIRECT 12V DC CUBBY BLADE FUSE (NO INVERTER)</text>
          <text class="nsub" x="508" y="196">Automated pre-upgrade backup + leader-schedule maintenance guard</text>
        </g>

        <!-- N5. Stubby DNS-over-TLS -->
        <g class="node-g bus-wan1 bus-wan2 bus-lan" data-nid="n_dns" tabindex="0" role="button" aria-label="Stubby Encrypted DNS-over-TLS">
          <rect class="nbox vic" x="650" y="286" width="280" height="102"/>
          <text class="ntitle" x="666" y="310">STUBBY DNS-OVER-TLS (DoT)</text>
          <text class="nsub" x="666" y="328">Local dnsmasq → Stubby Encrypted DoT</text>
          <text class="nsub" x="666" y="345">Encrypts all coach DNS queries</text>
          <text class="nval" x="666" y="368">ISP &amp; HOTSPOT SNOOP-PROOF</text>
        </g>

        <!-- N6. Trusted br-lan DSA Switch + 5GHz Wi-Fi 6 -->
        <g class="node-g bus-lan" data-nid="n_brlan" tabindex="0" role="button" aria-label="Trusted Coach br-lan DSA Gigabit Switch">
          <rect class="nbox emer" x="490" y="434" width="440" height="132"/>
          <text class="ntitle" x="508" y="458">TRUSTED COACH BRIDGE (br-lan · DSA SWITCH)</text>
          <text class="nsub" x="508" y="476">Hardware-Switched Gigabit DSA Ports + 5GHz Wi-Fi 6</text>
          <text class="nsub" x="508" y="494">Dedicated Wired Uplinks to Mobile Producer &amp; Cerbo Telemetry</text>
          <text class="nval ok" x="508" y="518">HARDWARE-SWITCHED GIGABIT · STRICT ZONE ISOLATION</text>
          <text class="nsub" x="508" y="540">Default forward drop; isolated from guest Wi-Fi bridge</text>
        </g>

        <!-- N7. Isolated Guest Bridge (br-guest) -->
        <g class="node-g bus-lan" data-nid="n_guest" tabindex="0" role="button" aria-label="Isolated Guest Wi-Fi Zone">
          <rect class="nbox" x="490" y="618" width="440" height="98"/>
          <text class="ntitle" x="508" y="642">ISOLATED GUEST BRIDGE (br-guest · 2.4GHz AP)</text>
          <text class="nsub" x="508" y="660">fw4 Zone guest: Allow-DHCP-Guest + Allow-DNS-Guest Only</text>
          <text class="nval dc" x="508" y="684">BLOCKED FROM PRODUCER, CERBO GX &amp; PRIVATE MESH</text>
        </g>

        <!-- N8. Victron Cerbo GX MK2 on LAN -->
        <g class="node-g bus-lan" data-nid="n_cerbo" tabindex="0" role="button" aria-label="Victron Cerbo GX MK2 Network Endpoint">
          <rect class="nbox vic" x="1000" y="64" width="460" height="108"/>
          <text class="ntitle" x="1018" y="89">VICTRON CERBO GX MK2 · TELEMETRY ENDPOINT</text>
          <text class="nsub" x="1018" y="108">Encrypted HTTPS + TLS-MQTT Open · Plaintext MQTT &amp; Modbus Disabled</text>
          <text class="nval" x="1018" y="131">PUBLISHES READ-ONLY SOLAR/BATTERY METRICS TO VRM</text>
          <text class="nsub" x="1018" y="151">VE.Direct (BMV-712 + MPPT 150/35) &amp; VE.Bus (MultiPlus 12/3000)</text>
        </g>

        <!-- N9. Mobile Dingo Block Producer -->
        <g class="node-g bus-lan bus-mesh bus-hsm" data-nid="n_producer" tabindex="0" role="button" aria-label="Mobile Dingo Block Producer Network Node">
          <rect class="nbox emer" x="1000" y="210" width="252" height="154"/>
          <text class="ntitle" x="1016" y="236">MOBILE DINGO PRODUCER</text>
          <text class="nval dc" x="1016" y="256">DIRECT 12V DC · INVERTER-FREE</text>
          <text class="nsub" x="1016" y="275">Wired GbE · Dingo v0.101.0</text>
          <text class="nsub" x="1016" y="293">Zero Local KES Keys on Disk</text>
          <text class="nval ac" x="1016" y="318">WireGuard + mTLS Outbound</text>
          <text class="nval dc" x="1016" y="341">USB-C CDC-ECM → SE050</text>
        </g>

        <!-- N10. Plugged-In USB Armory Mk II (NXP SE050) -->
        <g class="node-g bus-hsm" data-nid="n_armory" tabindex="0" role="button" aria-label="USB Armory Mk II Isolated USB-C HSM Network">
          <rect class="nbox dc" x="1284" y="210" width="176" height="154"/>
          <text class="ntitle" x="1298" y="236">USB ARMORY Mk II</text>
          <text class="nsub" x="1298" y="256">Isolated USB-C Link</text>
          <text class="nsub" x="1298" y="275">NXP SE050 Silicon</text>
          <text class="nsub" x="1298" y="293">TamaGo Firmware</text>
          <text class="nval dc" x="1298" y="318">NO LAN ROUTE</text>
          <text class="nval ok" x="1298" y="341">mTLS OpCert Only</text>
        </g>

        <!-- N12. 2-Replica HA Bursa KES Agent & Fixed Active Producer -->
        <g class="node-g bus-mesh" data-nid="n_bursa" tabindex="0" role="button" aria-label="2-Replica HA Bursa KES Agent and Fixed Active Producer">
          <rect class="nbox ac" x="994" y="534" width="242" height="102"/>
          <text class="ntitle" x="1010" y="557">2× HA BURSA KES AGENT</text>
          <text class="nsub" x="1010" y="574">mTLS Client-CN Auth</text>
          <text class="nsub" x="1010" y="591">+ Fixed Dingo Producer</text>
          <text class="nval ac" id="nv-kes" x="1010" y="614">OpCert #31 · 1-Sig/Slot</text>
        </g>

        <!-- N13. Geo-Distributed Public Dingo Relays -->
        <g class="node-g bus-mesh bus-wan1" data-nid="n_relays" tabindex="0" role="button" aria-label="Geo-Distributed Public Cardano Relays">
          <rect class="nbox vic" x="1264" y="534" width="202" height="102"/>
          <text class="ntitle" x="1278" y="557">2× PUBLIC RELAYS</text>
          <text class="nsub" x="1278" y="574">otg-relay-1 (:6001)</text>
          <text class="nsub" x="1278" y="591">otg-relay-2 (:6002)</text>
          <text class="nval ok" x="1278" y="614">GEO-REDUNDANT P2P</text>
        </g>

        <!-- N14. Cardano Mainnet -->
        <g class="node-g bus-wan1 bus-mesh" data-nid="n_relays" tabindex="-1">
          <rect class="nbox emer" x="994" y="660" width="472" height="66"/>
          <text class="ntitle" x="1014" y="683">CARDANO MAINNET GLOBAL OUROBOROS P2P MESH</text>
          <text class="nval ok" id="nv-tip" x="1014" y="706">PUBLIC RELAYS SHIELD PRODUCERS · BLOCK 14,375,392 · ~229 ms DELAY</text>
        </g>
      </svg>
    </div>

    <!-- NETWORK NODE INSPECTOR -->
    <div class="inspect" id="net-inspector" aria-live="polite">
      <div class="icard">
        <div class="izone" id="nin-zone">TIER 2 · OPENWRT MULTI-WAN CORE</div>
        <h3 id="nin-title">OpenWrt Multi-WAN Router · mwan3 + CAKE-Autorate + fw4 Isolation</h3>
        <p id="nin-desc" style="margin:0;color:#cfc6b6">Stock OpenWrt running on an ARM64 Filogic router in the upper fridge cubby, powered directly from the 12V DC blade fuse block. Tracks dual-stack Starlink WAN1 (metric 1) and Travelmate wireless WAN2 (metric 2) simultaneously while shaping bufferbloat with dynamic CAKE-autorate.</p>
        <div class="ispec" id="nin-specs">
          <div class="skv"><span>OS / Firewall</span><b>OpenWrt · fw4 nftables</b></div>
          <div class="skv"><span>Failover Engine</span><b>mwan3 (IPv4 + IPv6)</b></div>
          <div class="skv"><span>Bufferbloat QoS</span><b>SQM CAKE + cake-autorate</b></div>
          <div class="skv"><span>DNS Privacy</span><b>Stubby DNS-over-TLS</b></div>
        </div>
        <ul class="ilinks" id="nin-wires">
          <li><b>eth1 (2.5GbE WAN1, Metric 1):</b> Cabover Starlink dish with native IPv6 /56 + CGNAT IPv4, 1s ping tracking, and dynamic CAKE-autorate.</li>
          <li><b>trm_wwan / trm_wwan6 (WAN2, Metric 2):</b> Travelmate wireless station failover with per-radio SQM CAKE queues.</li>
          <li><b>br-lan (5× 1GbE DSA + 5GHz Wi-Fi 6):</b> Hardware-switched trusted LAN isolated from the 2.4GHz guest Wi-Fi zone.</li>
          <li><b>Zero Inbound Exposure:</b> Producers dial outbound over WireGuard + mTLS; only geo-distributed public relays accept public Cardano peers.</li>
        </ul>
      </div>
      <div class="icard photo-box">
        <img id="nin-img" src="/assets/images/current-bare-metal.jpg" alt="OpenWrt multi-WAN router and direct-12V mobile Dingo producer in upper fridge cubby">
        <div class="pcap" id="nin-cap">VERIFIED LIVE · DIRECT-12V OPENWRT ROUTER &amp; CUBBY COMPUTE STACK</div>
      </div>
    </div>
  </div>
</section>

<div class="gap"></div>

<!-- ================= EVOLUTION TIMELINE + SPEC MATRIX + CINEMA BANNER ================= -->
<section class="cowl" aria-labelledby="h-story">
  <div class="head"><h2 id="h-story">How Star Forge Runs Today</h2><span class="tag">FROM PI-POOL TO ROLLING FORGE</span></div>
  <ol class="tline" aria-label="Star Forge evolution" style="list-style:none;margin-left:0;margin-right:0">
    <li class="ms"><div class="yr">2020 · Epoch 208</div><h3>Pi-Pool &amp; 18650 Packs</h3><p>Star Forge launched on Raspberry Pis and hand-built 18650 solar packs. Off-grid from the first block.</p></li>
    <li class="ms"><div class="yr">2023 · Mobile Rig</div><h3>2017 Thor Gemini · 900Ah</h3><p>The pool moved into a motorhome: 700W of rooftop solar, a 900Ah LiFePO4 bank and a full Victron power train.</p></li>
    <li class="ms now"><div class="yr">Now · Pure Go</div><h3>Dingo + HA Bursa + SE050 Armory</h3><p>Active-active Dingo producers sign through a 2-replica Bursa slot guard. Cold keys live in the SE050 chip on the mobile node.</p></li>
  </ol>
  <div class="matrix">
    <div class="alcove mx"><h4>Off-Grid Energy</h4><dl>
      <dt>Rooftop solar</dt><dd>700W · 3 panels</dd>
      <dt>Charge controller</dt><dd>SmartSolar 150/35</dd>
      <dt>Battery bank</dt><dd>900Ah LiFePO4</dd>
      <dt>Alternator</dt><dd>Renogy 60A DC-DC</dd>
      <dt>Inverter</dt><dd>MultiPlus 12/3000</dd>
      <dt>Live draw (DC / rig)</dt><dd data-t="loadWatts">60W DC · 196W</dd>
    </dl></div>
    <div class="alcove mx"><h4>Consensus &amp; Keys</h4><dl>
      <dt>Producers</dt><dd>2× Dingo · active-active</dd>
      <dt>Node engine</dt><dd data-t="nodeEngine">Dingo v0.101.0</dd>
      <dt>KES signer</dt><dd>2-replica HA Bursa</dd>
      <dt>Slot guard</dt><dd>1 signature / slot</dd>
      <dt>Cold keys</dt><dd>USB Armory · SE050</dd>
      <dt>OpCert</dt><dd>Auto rotation · TamaGo</dd>
    </dl></div>
    <div class="alcove mx"><h4>Multi-WAN &amp; Relays</h4><dl>
      <dt>Primary uplink</dt><dd>1× flat-panel Starlink</dd>
      <dt>Mount</dt><dd>Cabover moonroof rails</dd>
      <dt>Multi-WAN</dt><dd>OpenWrt mwan3</dd>
      <dt>Wireless failover</dt><dd>Travelmate</dd>
      <dt>Public relays</dt><dd>2× geo-distributed Dingo</dd>
      <dt>Relay delay</dt><dd data-t="blockDelay">453 ms</dd>
    </dl></div>
  </div>
  <div class="vframe cine">
    <video controls preload="metadata" poster="/assets/images/vid-cover.jpg" playsinline>
        <source src="/assets/videos/star-2.mp4" type="video/mp4">
        Your browser cannot play this video. <a href="/assets/videos/star-2.mp4">Download the video</a>.
      </video>
    <div class="cine-cap"><span>Rig &amp; Solar Walkthrough · <b>2017 Thor Gemini</b> · <b>700W</b> · <b data-t="walkDraw">60W DC / 196W live draw</b></span><span class="q">“Everything has a backup — including the operator.”</span></div>
  </div>
  <p class="cine-cap" style="margin-top:14px"><span>Founding member of the&nbsp;<a href="https://armada-alliance.com/" target="_blank" rel="noopener">Armada Alliance</a>&nbsp;· spokesman for the&nbsp;<a href="https://singlepoolalliance.net/" target="_blank" rel="noopener">Cardano Single Pool Alliance</a></span></p>
</section>

<div class="gap"></div>

<!-- ================= 7B · HOLOGRAPHIC COLUMN CHART ================= -->
<section class="cowl" aria-labelledby="h-ledger">
  <div class="head"><h2 id="h-ledger">Recent Epoch Performance</h2><span class="tag" id="ledger-src">SOURCE · KOIOS POOL HISTORY</span></div>
  <div class="lsum" id="ledger-sum" aria-live="polite"></div>
  <div class="alcove chart-wrap">
    <div class="chart-scroll">
      <div class="chart7b" id="ledger" role="list" aria-label="Scheduled versus forged blocks, slot battles, ideal expected blocks and luck per epoch"></div>
    </div>
    <div class="chart-key"><span><i></i>Forged blocks (solid bar)</span><span><i class="gh"></i>Same-slot VRF battle (dashed cap)</span><span><i class="id"></i><span id="ideal-key">Dashed line = ideal expected (~8.9 blk)</span></span><span><i class="am"></i>Best epoch in view</span><span>Luck = forged ÷ ideal expected</span></div>
    <div class="blist" id="battle-wrap">
      <h3>On-Chain Slot Battles <small>KOIOS BLOCKS + VRF SCHEDULE VERIFIED · 0 MISSED SLOTS</small></h3>
      <div class="brows" id="battle-list" role="list"></div>
    </div>
  </div>
</section>

<div class="gap"></div>

<!-- ================= 7B · MAGAZINE MOSAIC ================= -->
<section class="cowl" aria-labelledby="h-arch">
  <div class="head"><h2 id="h-arch">Hardware &amp; Rig Photo Archive</h2><span class="tag" id="arch-count">—</span></div>
  <div class="tabs" role="tablist" id="tabs" aria-label="Archive categories"></div>
  <div class="mosaic" id="archive"></div>
</section>

<div class="gap"></div>

<footer class="cowl">
  <div class="head"><h2>Pool Explorers &amp; Verification</h2><span class="tag">VERIFY ON-CHAIN</span></div>
  <nav class="links" aria-label="External links">
    <a href="https://tosidrop.me/claims" target="_blank" rel="noopener">TosiDrop</a>
    <a href="https://pool.pm/c825168836c5bf850dec38567eb4771c2e03eea28658ff291df768ae" target="_blank" rel="noopener">PoolPM</a>
    <a href="https://pooltool.io/pool/c825168836c5bf850dec38567eb4771c2e03eea28658ff291df768ae" target="_blank" rel="noopener">PoolTool</a>
    <a href="https://adastat.net/pools/c825168836c5bf850dec38567eb4771c2e03eea28658ff291df768ae" target="_blank" rel="noopener">AdaStat</a>
    <a href="https://twitter.com/Star_Forge_Pool" target="_blank" rel="noopener">X / Twitter</a>
    <a href="/game">Midnight Rider Arcade</a>
    <a href="/leaderboard">Arcade Leaderboard</a>
  </nav>
  <div class="fine"><span>Pool ID <code>pool1eqj3dzpkcklc2r0v8pt8adrhrshq8m4zsev072ga7a52uj5wv5c</code></span><span>Hex <code>c825168836c5bf850dec38567eb4771c2e03eea28658ff291df768ae</code></span></div>
  <div class="fine"><span>Star Forge [OTG] · Operating since Epoch 208 (2020)</span><span>Off the grid. Never off tip.</span></div>
</footer>

</div>

<!-- ================= DELEGATION MODAL ================= -->
<div class="overlay" id="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-h">
  <div class="modal cowl">
    <button class="x" type="button" data-close>✕ CLOSE</button>
    <div class="head"><h2 id="dlg-h">Delegate to Star Forge [OTG]</h2></div>
    <div class="alcove">
      <div style="font-size:10px;letter-spacing:.24em;color:#8c8274">POOL ID · STAR FORGE [OTG]</div>
      <div class="pid">
        <code class="holo" id="pid">pool1eqj3dzpkcklc2r0v8pt8adrhrshq8m4zsev072ga7a52uj5wv5c</code>
        <button class="btn" type="button" id="copy">Copy Pool ID</button>
      </div>
      <div style="font-size:10px;letter-spacing:.24em;color:#8c8274;margin-top:14px">DETECTED BROWSER WALLETS (CIP-30)</div>
      <div class="wl" id="wallets"></div>
      <div class="status" id="wst" role="status" aria-live="polite">Detecting wallets…</div>
      <ol class="steps">
        <li>Select a detected CIP-30 browser wallet above to build &amp; sign your on-chain delegation directly.</li>
        <li>Approve the delegation certificate in your wallet (~2 ADA refundable stake deposit on first-time wallets + ~0.18 ADA network fee).</li>
        <li>Or click <b>Copy Pool ID</b> above to delegate from any hardware or mobile wallet. Your ADA never leaves your wallet.</li>
      </ol>
    </div>
  </div>
</div>

<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Image viewer">
  <figure>
    <div class="f"><img id="lb-img" alt=""></div>
    <figcaption><span class="holo" id="lb-cap"></span>
      <span class="ctl"><button type="button" id="lb-prev">◀ PREV</button><button type="button" id="lb-next">NEXT ▶</button><button type="button" id="lb-close">✕ CLOSE</button></span>
    </figcaption>
  </figure>
</div>

