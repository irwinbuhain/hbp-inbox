/* HomeBuyer+ Inbox – Telegram Mini App. Loaded fresh on every open by index.html. */
(function(){
const st=document.createElement("style");st.textContent="\n[hidden]{display:none!important}\n.ttx{display:flex;flex-direction:column;gap:6px;margin:4px 0 8px}.ttx .tb{max-width:82%;padding:8px 12px;border-radius:16px;font-size:15px;line-height:1.35;white-space:pre-wrap;word-wrap:break-word}.ttx .tb small{display:block;font-size:11px;opacity:.65;margin-top:3px}.ttx .in{align-self:flex-start;background:#1d3029;border-bottom-left-radius:5px}.ttx .out{align-self:flex-end;background:#2f6b50;border-bottom-right-radius:5px}.ttmore{display:block;margin:0 auto 8px;background:none;border:0;color:#2f6b50;font:600 14px system-ui}\n.rpvseg{display:flex;background:#16261f;border-radius:9px;padding:2px;gap:2px;margin:10px 0 2px}.rpvseg button{flex:1;border:0;background:transparent;color:#fff;font-size:14px;font-weight:600;padding:8px 4px;border-radius:7px;cursor:pointer}.rpvseg button[aria-pressed=\"true\"]{background:#6f7d73}\n.rpfil{display:flex;gap:8px;padding:10px 0 2px}.rpsel{flex:1;min-width:0;background:#16261f;color:#fff;border:1px solid #2f4a3d;border-radius:10px;padding:8px 6px;font:600 14px system-ui;-webkit-appearance:none;appearance:none;text-align:center}\nbody{margin:0}\n\n/* Layout: an iMessage-style app. List of task \"conversations\"; tapping one opens a thread with bubbles,\n   a sticky action row and a \"Change or reply\" composer at the bottom. Swipe left/right between tasks.\n   Deliberately single-theme: black, like iMessage dark. */\n:root{\n  color-scheme:dark;\n  --bg:#0c1612; --bar:#0f1c16; --row:#0c1612; --sep:#213429; --ink:#ffffff; --muted:#9aa69c; --muted2:#6f7d73;\n  --bubble-in:#1d3029; --bubble-out:#2f6b50; --bubble-ok:#30d158; --field:#16261f; --field-line:#2f4a3d;\n  --gold:#cfae78; --gold-ink:#1a1407; --red:#ff453a; --orange:#ff9f0a; --blue:#2f6b50;\n  --f:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Helvetica Neue\",system-ui,\"Segoe UI\",Roboto,sans-serif;\n}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{height:100%;background:var(--bg);overflow-x:hidden;overscroll-behavior-x:none;max-width:100vw}\nbody{color:var(--ink);font-family:var(--f);font-size:16px;line-height:1.35;overflow:hidden}\nbutton{font-family:inherit}\nbutton:focus-visible,textarea:focus-visible,.row:focus-visible{outline:2px solid var(--blue);outline-offset:2px}\n.gut{padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}\n.app{height:100%;display:flex;flex-direction:column;max-width:760px;margin:0 auto;position:relative;overflow-x:hidden;width:100%}\n.view{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--bg);will-change:transform;transition:transform .42s cubic-bezier(.32,.72,0,1),filter .42s cubic-bezier(.32,.72,0,1)}\n.view.drag{transition:none}@media (min-width:900px){.app{max-width:none!important;flex-direction:row!important;align-items:stretch!important}#listView,#threadView{top:0!important;bottom:auto!important;height:100%!important}#listView{position:relative;inset:auto;width:420px;flex:none;border-right:1px solid #262628;transform:none!important;filter:none!important;pointer-events:auto!important}#threadView{position:relative;inset:auto;flex:1;min-width:0;transform:none!important;box-shadow:none}#threadView.off>*{visibility:hidden}#threadView.off::after{content:\"Pick a task on the left\";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#6e6e73;font-size:17px}#threadView .msgs,#threadView .dock,#threadView .thead{padding-left:max(24px,calc((100% - 860px)/2));padding-right:max(24px,calc((100% - 860px)/2))}#list .row.sel{background:#16261f;border-radius:14px;margin:0 -10px;padding-left:10px;padding-right:10px;width:calc(100% + 20px)}#list .row:hover{background:#141416;border-radius:14px}#dlView,#rpView,#uwView{left:420px!important}}\n#threadView{box-shadow:-8px 0 24px rgba(0,0,0,.6);z-index:2}\n#threadView.off{transform:translateX(100%);pointer-events:none;box-shadow:none}\n#listView.under{transform:translateX(-28%);filter:brightness(.55);pointer-events:none}\n.msgs{will-change:transform,opacity}\n\n/* ---------- list ---------- */\n.lhead{padding-block:calc(10px + var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px)) 6px;background:var(--bg)}\n.ltop{display:none}\n.ptr{height:0;overflow:hidden;display:flex;align-items:flex-end;justify-content:center;color:var(--muted);font-size:13px;transition:height .2s ease}\n.ptr.pulling{transition:none}\n.ptr{transition:height .35s cubic-bezier(.32,.72,0,1)}\n.ptr .sp{position:relative;width:24px;height:24px;margin-bottom:12px}\n.ptr .sp i{position:absolute;left:10.75px;top:0;width:2.5px;height:7px;border-radius:2px;background:#9aa69c;transform-origin:1.25px 12px;opacity:0;transition:opacity .12s linear}\n.ptr.loading .sp{animation:spin 1s steps(12) infinite}\n.sec{color:var(--muted2);font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.6px;margin:14px 0 4px 4px}\n.sec.r{text-align:right;margin-right:4px}\n.notes{align-self:stretch;background:#16261f;border-radius:16px;padding:4px 14px;font-size:15px;line-height:1.38}\n.notes .it{padding:9px 0;white-space:pre-wrap;overflow-wrap:anywhere}\n.notes .it+.it{border-top:1px solid #223a2f}\n.notes .lbl{display:block;color:var(--muted);font-size:12px;font-weight:600;margin-bottom:2px}\n.uwopen{align-self:stretch;display:flex;align-items:center;justify-content:space-between;gap:10px;background:linear-gradient(135deg,#2a2208,#16261f);border:1px solid #6b5418;border-radius:16px;padding:12px 14px;margin:10px 0 2px;color:#fff;text-align:left;font:inherit;cursor:pointer}\n.uwopen b{display:block;color:#cfae78;font-size:16px}\n.uwopen small{display:block;color:#a8a29a;font-size:12px;margin-top:2px}\n.uwopen .chev{color:#cfae78;font-size:26px;line-height:1}\n.uwav{object-fit:cover}\n.negt{color:#ff453a}\n.need{align-self:stretch;background:#12302a;border:1px solid #2a5c47;border-radius:16px;padding:10px 14px;font-size:15px;line-height:1.38;color:#e6efe9}\n.need .lbl{display:block;color:#9cc7ae;font-size:12px;font-weight:600;margin-bottom:2px;text-transform:uppercase;letter-spacing:.5px}\n#listView.drag{transition:none}\n@keyframes spin{to{transform:rotate(360deg)}}\n.lnk{background:none;border:0;color:var(--blue);font-size:16px;padding:6px 0;cursor:pointer}\n.lnk:disabled{opacity:.4}\nh1{font-size:32px;font-weight:700;letter-spacing:.2px;margin:4px 0 8px}h1.brand{display:flex;align-items:center;justify-content:center;width:100%;gap:10px;font-family:Georgia,\"Times New Roman\",serif;font-size:21px;font-weight:600;letter-spacing:1.5px;color:#cfae78;white-space:nowrap}h1.brand img{height:52px;width:auto;display:block;max-width:100%;margin:0 auto}\n.seg{display:flex;background:var(--field);border-radius:9px;padding:2px;gap:2px}\n.seg button{flex:1;border:0;background:transparent;color:var(--ink);font-size:13px;font-weight:600;padding:7px 4px;border-radius:7px;cursor:pointer}\n.seg button[aria-pressed=\"true\"]{background:#6f7d73}\n.chips{display:flex;gap:6px;overflow-x:auto;padding-top:8px;scrollbar-width:none}\n.chips::-webkit-scrollbar{display:none}\n.chip{flex:none;border:1px solid var(--field-line);background:transparent;color:var(--muted);border-radius:999px;padding:5px 11px;font-size:13px;cursor:pointer}\n.chip[aria-pressed=\"true\"]{color:var(--ink);border-color:var(--ink)}\n.lbody{flex:1;overflow-y:auto;overflow-x:hidden;overscroll-behavior-x:none;touch-action:pan-y;-webkit-overflow-scrolling:touch;padding-bottom:env(safe-area-inset-bottom,0px)}\n.sect{color:var(--muted);font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.4px;padding:16px 0 6px}\n.row{display:flex;gap:12px;align-items:flex-start;padding:10px 0;cursor:pointer;position:relative;border:0;background:none;color:inherit;width:100%;text-align:left}\n.row+.row .rtext{border-top:1px solid var(--sep)}\n.row .rtext{flex:1;min-width:0;padding-top:2px}\n.dot{width:10px;flex:none;align-self:center;display:flex;justify-content:center}\n.dot i{width:10px;height:10px;border-radius:50%;background:var(--blue);display:block}\n.av{width:46px;height:46px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:600;font-size:17px;color:#fff;background:linear-gradient(180deg,#9aa69c,#6f7d73)}\n.av.offer{background:linear-gradient(180deg,#f2c75c,#c99a2e);color:var(--gold-ink)}\n.av.call{background:linear-gradient(180deg,#5ac8fa,#2f6b50)}\n.av.problem{background:linear-gradient(180deg,#ff6961,#d70015)}\n.rline{display:flex;justify-content:space-between;gap:8px;align-items:baseline}\n.rname{font-weight:600;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.rtime{color:var(--muted);font-size:14px;white-space:nowrap;flex:none}\n.rprev{color:var(--muted);font-size:15px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:1px}\n.rnw{display:flex;align-items:baseline;gap:5px;min-width:0;overflow:hidden}.rdeal{display:block;color:var(--gold);font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}.who .d{font-size:11px;color:var(--gold);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.keyp{align-self:stretch;background:#16261f;border:1px solid #2f4a3d;border-radius:16px;padding:8px 14px 8px 30px;margin:0;font-size:15px;line-height:1.4}.keyp li{padding:3px 0}.keyp li::marker{color:var(--gold)}details.alln{align-self:stretch}details.alln summary{color:var(--blue);font-size:13px;font-weight:600;margin:10px 4px 4px;cursor:pointer;list-style:none}details.alln summary::-webkit-details-marker{display:none}.abtns{display:flex;flex-wrap:wrap;gap:6px}.abtn{flex:1 1 calc(50% - 6px);min-height:40px;border-radius:12px;border:1px solid rgba(10,132,255,.55);background:rgba(10,132,255,.14);color:#7db8ff;font-size:14px;font-weight:600;padding:8px 10px;cursor:pointer;text-align:center;line-height:1.25}.abtn.confirm{background:var(--bubble-ok);border-color:var(--bubble-ok);color:#00230e}.abtn.fill{border-style:dashed}.abtn:disabled{opacity:.45}\n.rtag{display:inline-block;font-size:12px;color:var(--muted2);margin-top:3px}\n.rtag b{color:var(--gold);font-weight:600}\n.empty{color:var(--muted);text-align:center;padding:60px 20px}\n.empty strong{display:block;color:var(--ink);font-size:18px;margin-bottom:6px}\n.banner{background:#2c1a17;border:1px solid #5a2a24;color:#ffd7d2;border-radius:12px;padding:12px 14px;margin:10px 0;font-size:14px}\n.banner b{display:block;color:#fff;margin-bottom:2px}\n\n/* ---------- thread ---------- */\n.thead{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding-block:calc(6px + var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px)) 6px;background:rgba(11,11,13,.94);border-bottom:1px solid var(--sep);backdrop-filter:blur(12px)}\n.back{justify-self:start;display:flex;align-items:center;gap:2px;background:none;border:0;color:var(--blue);font-size:17px;cursor:pointer;padding:6px 0}\n.back svg{width:12px;height:20px}\n.who{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;max-width:62vw}\n.who .av{width:38px;height:38px;font-size:15px}\n.who .n{font-size:12px;color:var(--ink);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}\n.pos{justify-self:end;color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}\n.msgs{flex:1;overflow-y:auto;overflow-x:hidden;overscroll-behavior-x:none;-webkit-overflow-scrolling:touch;padding-block:10px 14px;display:flex;flex-direction:column;gap:3px;touch-action:pan-y}\n.stamp{color:var(--muted);font-size:12px;text-align:center;margin:10px 0 6px}\n.stamp b{color:var(--muted);font-weight:600}\n.sys{color:var(--muted);font-size:13px;text-align:center;margin:8px 18px;line-height:1.35}\n.sys strong{color:var(--ink);font-weight:600}\n.from{color:var(--muted);font-size:12px;margin:8px 0 2px 14px}\n.from.r{text-align:right;margin:8px 14px 2px 0}\n.b{max-width:78%;padding:8px 13px;border-radius:19px;font-size:16px;line-height:1.32;white-space:pre-wrap;overflow-wrap:anywhere;position:relative}\n.b.in{align-self:flex-start;background:var(--bubble-in);color:var(--ink);border-bottom-left-radius:6px}\n.b.out{align-self:flex-end;background:var(--bubble-out);color:#fff;border-bottom-right-radius:6px}\n.b.out.draft{background:transparent;border:1.5px dashed #3d8ff5;color:#cfe3ff}\n.b.out.ok{background:var(--bubble-ok);color:#00230e}\n.b.out.no{background:#2f4a3d;color:#ece8dc}\n.b.card{align-self:flex-start;background:var(--bubble-in);font-family:ui-monospace,\"SF Mono\",Menlo,monospace;font-size:13px;line-height:1.5;max-width:88%;border-bottom-left-radius:6px}\n.b.card .t{font-family:var(--f);font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.4px;display:block;margin-bottom:4px}\n.under{font-size:12px;color:var(--muted);align-self:flex-end;margin:2px 6px 0 0}\n.under.l{align-self:flex-start;margin:2px 0 0 6px}\n.amt{align-self:center;background:var(--gold);color:var(--gold-ink);font-weight:700;font-size:15px;border-radius:999px;padding:5px 14px;margin:8px 0 4px;font-variant-numeric:tabular-nums}\n.linkb{align-self:flex-start;color:var(--blue);font-size:14px;margin:4px 0 0 6px;text-decoration:none}\n.fbb{background:#1877f2;color:#fff;font-weight:600;font-size:15px;border-radius:999px;padding:9px 16px;margin:8px 0 4px 6px}\n\n.dock{background:rgba(11,11,13,.96);border-top:1px solid var(--sep);padding-block:8px calc(8px + max(env(safe-area-inset-bottom,0px),var(--tg-safe-area-inset-bottom,0px)));display:flex;flex-direction:column;gap:8px;backdrop-filter:blur(12px)}\n.acts{display:flex;gap:8px}\n.act{flex:1;min-height:40px;border-radius:20px;border:1px solid var(--field-line);background:var(--field);color:var(--ink);font-size:15px;font-weight:600;cursor:pointer;padding:0 10px;white-space:nowrap}\n.act.approve{background:var(--blue);border-color:var(--blue);color:#fff}\n.act.approve.offer{background:var(--gold);border-color:var(--gold);color:var(--gold-ink)}\n.act.approve.confirm{background:var(--bubble-ok);border-color:var(--bubble-ok);color:#00230e}\n.act.skip{color:var(--red)}\n.act:disabled{opacity:.45;cursor:default}\n.comp{display:flex;align-items:flex-end;gap:8px}\n.achips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -2px;padding:0 2px}.achips::-webkit-scrollbar{display:none}.wtimes{display:flex;flex-direction:column;gap:8px;margin-bottom:8px}.wday{display:flex;flex-direction:column;gap:5px}.wdl{font-size:13px;font-weight:700;color:#d6dbd2}.wset{color:var(--bubble-ok);font-weight:600}.wchips{display:flex;flex-wrap:wrap;gap:6px}.whint{font-size:12px;color:#9aa69c;text-align:center}.wt{flex:1 0 58px;border:1px solid var(--blue);background:var(--blue);color:#fff;border-radius:10px;padding:9px 6px;font-size:14px;font-weight:700;cursor:pointer;text-align:center;white-space:nowrap}.wt.on:disabled{border-color:var(--bubble-ok);color:var(--bubble-ok)}.wt.confirm{background:var(--bubble-ok);border-color:var(--bubble-ok);color:#00230e}.wt:disabled{background:transparent;border-color:rgba(255,255,255,.18);color:#9aa69c;font-weight:600}\n.achip{flex:none;border:1px solid rgba(10,132,255,.45);background:rgba(10,132,255,.12);color:#9cc7ae;border-radius:16px;padding:6px 12px;font-size:13px;font-weight:600;white-space:nowrap;max-width:78vw;overflow:hidden;text-overflow:ellipsis;cursor:pointer}\n.achip:active{background:rgba(10,132,255,.3)}\n.field{flex:1;display:flex;align-items:flex-end;border:1px solid var(--field-line);border-radius:20px;background:#0c1612;padding:4px 4px 4px 14px;min-height:38px}\n.field textarea{flex:1;background:transparent;border:0;color:var(--ink);font:16px/1.3 var(--f);resize:none;outline:none;padding:5px 0;max-height:120px}\n.field textarea::placeholder{color:var(--muted2)}\n.send{width:30px;height:30px;border-radius:50%;border:0;background:var(--blue);color:#fff;display:grid;place-items:center;cursor:pointer;flex:none}\n.send:disabled{background:#2f4a3d;color:#9aa69c;cursor:default}\n.send svg{width:16px;height:16px}\n.hint{color:var(--muted2);font-size:12px;text-align:center}\n.slide-l{animation:sl .22s ease-out}.slide-r{animation:sr .22s ease-out}\n@keyframes sl{from{transform:translateX(40px);opacity:.3}to{transform:none;opacity:1}}\n@keyframes sr{from{transform:translateX(-40px);opacity:.3}to{transform:none;opacity:1}}\n@media (prefers-reduced-motion:reduce){.slide-l,.slide-r{animation:none}}\n.trow{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:4px 0 8px}.trow h1{margin:0}.launchbtn{display:flex;align-items:center;justify-content:center;gap:6px;flex:0 1 auto;min-width:0;max-width:58%;min-height:36px;padding:4px 14px;margin:0;border-radius:18px;white-space:nowrap;overflow:hidden;line-height:1.15;border:1px solid #5a4a1c;background:linear-gradient(135deg,#2a2210,#1a160b);color:#cfae78;font-size:15px;font-weight:700;cursor:pointer}.dcard{background:#16261f;border-radius:14px;padding:14px 14px 10px;margin:0 0 12px}.wsec{font-size:13px;font-weight:600;color:#9aa69c;text-transform:uppercase;letter-spacing:.04em;margin:6px 4px 8px}.wcard{background:#16261f;border-radius:14px;padding:12px 14px;margin:0 0 10px;border-left:4px solid #2f4a3d}.wcard:active{background:#223a2f}.wcopy{background:#223a2f;border:0;border-radius:8px;padding:3px 7px;font-size:14px;line-height:1.2;flex:none}.wsnz{display:block;width:100%;margin:2px 0 4px;background:#223a2f;color:#2f6b50;border:0;border-radius:10px;padding:8px 10px;font-size:14px;font-weight:600;text-align:center}.wchev{color:#6f7d73;font-size:22px;line-height:1;margin-left:2px}.wcard.lv2{border-left-color:#ff453a}.wcard.lv1{border-left-color:#ff9f0a}.wtop{display:flex;align-items:center;gap:8px}.wname{flex:1;min-width:0;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wstage{font-size:12px;font-weight:600;padding:3px 8px;border-radius:10px;background:#223a2f;color:#cfae78;white-space:nowrap}.wsub{font-size:13px;color:#9aa69c;margin:3px 0 8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wrow{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px}.wchip{font-size:12px;padding:3px 8px;border-radius:9px;background:#223a2f;color:#d6dbd2}.wchip.gold{color:#cfae78}.wchip.red{background:#3a1512;color:#ff6961}.wchip.amb{background:#3a2a10;color:#ffb340}.wmsg{font-size:13px;color:#cdd3cb;margin:2px 0 6px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.wnext{font-size:14px;font-weight:600;color:#fff;margin:4px 0 8px}.wbtns{display:flex;gap:8px}.wbtns a,.wbtns button{flex:1;text-align:center;font-size:14px;font-weight:600;padding:8px 0;border-radius:10px;border:0;background:#0a84ff22;color:#2f6b50;text-decoration:none}.dcard h3{margin:0;font-size:16px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dhead{display:flex;align-items:center;gap:8px;cursor:pointer}.dchev{color:#9aa69c;font-size:14px}.dgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:10px 0 2px;cursor:pointer}.dst,.dbook{flex:1;min-width:0;background:#223a2f;border-radius:9px;padding:6px 8px;text-align:left;display:flex;flex-direction:column;gap:2px}.dst i,.dbook i{font-style:normal;font-size:14px;line-height:1.1}.dst b,.dbook b{font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dst small,.dbook small{font-size:11px;color:#9aa69c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dst.wide{grid-column:1/-1;flex-direction:row;justify-content:space-between;align-items:baseline}\n.dhdr{display:flex;align-items:center;gap:8px;margin:18px 0 8px;font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#9aa69c}\n.dhdr small{background:#223a2f;color:#cdd3cb;border-radius:9px;padding:1px 7px;font-size:12px;letter-spacing:0}\n.dhdr .dbtn{margin-left:auto;text-transform:none;letter-spacing:0}\n.dpad{padding:0 2px 6px;line-height:1.4}\n.dhead h3{margin:0;flex:1;font-size:17px}\n.dstage{display:inline-block;margin:4px 0 2px;padding:3px 9px;border-radius:10px;font-size:12px;font-weight:700;background:rgba(142,142,147,.18);color:#cdd3cb}.dstage.neg{background:rgba(255,159,10,.18);color:#ff9f0a}.dstage.con{background:rgba(48,209,88,.16);color:#30d158}\n.dchev{color:#9cc7ae;font-size:13px;font-weight:600}\n.dacts{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px}\n.dlink{color:#9cc7ae;font-size:14px;font-weight:600;text-decoration:none}\n.dbtn{min-height:34px;padding:0 14px;border-radius:17px;border:1px solid #2f4a3d;background:#223a2f;color:#fff;font:inherit;font-size:14px;font-weight:600;cursor:pointer;white-space:nowrap}\n.dbtn.gold{background:#cfae78;border-color:#cfae78;color:#1a1408}\n.dbtn[disabled]{opacity:.55;cursor:default}\n.lpbtns{display:flex;gap:8px;justify-content:flex-end}\n.embox{margin-top:6px}\n.emmsg{background:#16261f;border:1px solid #223a2f;border-radius:12px;padding:10px 12px;margin:8px 0}\n.emmsg.mine{background:#14243a;border-color:#1f3a5c}\n.emhd{display:flex;justify-content:space-between;gap:8px;align-items:baseline}\n.emhd b{font-size:15px}.emhd small{color:#9aa69c;font-size:12px;white-space:nowrap}\n.emto{color:#9aa69c;font-size:12px;margin:2px 0 8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.embody{white-space:pre-wrap;word-break:break-word;font-size:15px;line-height:1.4;color:#ece8dc}\n.ematt{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.ematt span{background:#223a2f;border-radius:8px;padding:3px 8px;font-size:12px;color:#cdd3cb}\n.emgm{display:inline-block;color:#9cc7ae;font-size:14px;font-weight:600;text-decoration:none;margin:2px 0 6px}\n.emreply{display:flex;flex-direction:column;gap:8px;margin-top:8px}\n.emta{width:100%;background:#223a2f;border:1px solid #2f4a3d;border-radius:10px;color:#fff;font:inherit;font-size:16px;padding:10px 12px;resize:vertical;box-sizing:border-box}\n.emall{display:flex;gap:8px;align-items:center;font-size:13px;color:#cdd3cb}\n.emsend{min-height:42px;font-size:16px}\n.lpbtns.full{margin-top:12px}\n.lpbtns.full .dbtn{flex:1;min-height:40px}\n.dbuild{width:100%;min-height:44px;font-size:16px;margin:4px 0 2px}\n.dsub .dlink{font-size:13px}\n.lpaddr{flex:1;font-size:17px;font-weight:700;color:#fff;text-decoration:underline;text-decoration-color:#3d5a4b;text-underline-offset:3px}\n.lpstat{font-size:12px;font-weight:600;color:#30d158;white-space:nowrap}\n.lpstat.busy{color:#ff9f0a}\n.lplines{margin:8px 0 2px;font-size:14px;color:#d6dbd2;display:flex;flex-direction:column;gap:3px}\n.lpfix{margin-top:8px;font-size:13px;color:#cdd3cb;background:#223a2f;border-radius:9px;padding:8px 10px;line-height:1.35}\n.lpform{margin-top:10px;display:flex;flex-direction:column;gap:8px}\n.lpform textarea{width:100%;background:#223a2f;border:1px solid #2f4a3d;border-radius:10px;color:#fff;font:inherit;font-size:16px;padding:10px 12px;resize:vertical}\n.dp small{color:#9aa69c}.dst.gold b{color:#cfae78}.dbook{flex:0 0 42px;border:1px solid rgba(10,132,255,.45);background:rgba(10,132,255,.14);color:#9cc7ae;cursor:pointer;font:inherit}.dbook small{color:#9cc7ae}.dcard.open{padding-bottom:12px}.dcard.open .dgrid{margin-bottom:8px}.dsub{color:#9aa69c;font-size:13px;margin:2px 0 8px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}.dsub a{color:#9cc7ae;text-decoration:none}.dsub .gold{color:#cfae78;font-weight:600}.dsec{margin:10px 0 4px;color:#9aa69c;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}.dslot{border-top:1px solid #223a2f;padding:8px 0}.dslot:first-of-type{border-top:0}.dtime{font-weight:600;font-size:15px;display:flex;justify-content:space-between;align-items:center;gap:8px}.dtime small{color:#9aa69c;font-weight:500;font-size:12px}.dppl{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.dp{background:#223a2f;border-radius:12px;padding:3px 9px;font-size:13px}.dp.ok{background:rgba(48,209,88,.15);color:#30d158}.dline{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid #223a2f;font-size:14px}.dline:first-of-type{border-top:0}.dline .damt{color:#cfae78;font-weight:700;white-space:nowrap}.dline .q{color:#9aa69c;font-size:12px;display:block;margin-top:2px}.dnone{color:#6f7d73;font-size:13px;padding:4px 0}.dadd{margin-top:8px;width:100%;min-height:36px;border-radius:10px;border:1px solid rgba(10,132,255,.45);background:rgba(10,132,255,.12);color:#9cc7ae;font-size:14px;font-weight:600;cursor:pointer}.dx{border:0;background:none;color:#ff453a;font-size:12px;cursor:pointer;padding:2px 4px}.dpend{color:#ff9f0a;font-size:12px}.launchbtn small{color:#a8a29a;font-weight:500;font-size:11px;overflow:hidden;text-overflow:ellipsis;max-width:100%}.lsheet{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:40;display:flex;align-items:flex-end}.lsheet .card{width:100%;max-height:92%;overflow:auto;background:#16261f;border-radius:16px 16px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px))}.lsheet h2{margin:0 0 4px;font-size:20px}.lsheet p{margin:0 0 12px;color:#9aa69c;font-size:13px;line-height:1.35}.lsheet label{display:block;color:#9aa69c;font-size:12px;font-weight:600;margin:10px 0 4px}.lsheet input,.lsheet textarea{width:100%;background:#223a2f;border:1px solid #2f4a3d;border-radius:10px;color:#fff;font:inherit;font-size:16px;padding:10px 12px}.lsheet input.money{color:#cfae78;font-weight:700}.lsheet .row{display:flex;gap:8px;margin-top:16px}.lsheet .row button{flex:1;min-height:44px;border-radius:22px;border:0;font-size:16px;font-weight:700;cursor:pointer}.lsheet .go{background:#2f6b50;color:#fff}.lsheet .go:disabled{background:#2f4a3d;color:#9aa69c}.lsheet .cancel{background:#223a2f;color:#fff}.lsheet .sum{background:#2a2210;border:1px solid #5a4a1c;border-radius:12px;padding:10px 12px;margin-top:12px;font-size:14px;line-height:1.45}.lsheet .sum b{color:#cfae78}\n.toast{position:fixed;left:50%;transform:translateX(-50%);top:calc(12px + max(env(safe-area-inset-top,0px),var(--tg-safe-area-inset-top,0px)) + var(--tg-content-safe-area-inset-top,0px));background:#223a2f;color:#fff;padding:9px 16px;border-radius:999px;font-size:14px;font-weight:600;z-index:30;max-width:calc(100% - 32px);box-shadow:0 6px 24px rgba(0,0,0,.5)}\n.skel{height:64px;border-radius:12px;background:#0f1c16;margin:10px 0}\n";document.head.appendChild(st);
document.body.innerHTML="\n\n\n<div class=\"app\">\n  <section class=\"view\" id=\"listView\" aria-label=\"HomeBuyer+\">\n    <div class=\"lhead gut\">\n      <div class=\"ltop\">\n        <span class=\"sub\" id=\"sub\" style=\"color:var(--muted);font-size:13px\">Connecting\u2026</span>\n        <button class=\"lnk\" id=\"refresh\" type=\"button\">Refresh</button>\n      </div>\n      <h1 class=\"brand\"><span style=\"display:inline-flex;align-items:center;gap:12px\"><svg viewBox=\"50.00 40.00 300.00 300.00\" width=\"48\" height=\"48\" style=\"display:block;width:48px;height:48px;flex:none\" role=\"img\" aria-label=\"Buhain Group\"><path d=\"M145 100 A55 55 0 0 1 255 100 L272 100 L272 118 L290 118 L290 135 A55 55 0 0 1 290 245 L290 262 L272 262 L272 280 L255 280 A55 55 0 0 1 145 280 L128 280 L128 262 L110 262 L110 245 A55 55 0 0 1 110 135 L110 118 L128 118 L128 100 Z\" fill=\"none\" stroke=\"#f5f0e6\" stroke-width=\"9\"/><path d=\"M153.7 108 A47 47 0 1 1 246.3 108 L264 108 L264 126 L282 126 L282 143.7 A47 47 0 1 1 282 236.3 L282 254 L264 254 L264 272 L246.3 272 A47 47 0 1 1 153.7 272 L136 272 L136 254 L118 254 L118 236.3 A47 47 0 1 1 118 143.7 L118 126 L136 126 L136 108 Z\" fill=\"none\" stroke=\"#f5f0e6\" stroke-width=\"3.4\"/><g fill=\"#f5f0e6\" stroke=\"#f5f0e6\" stroke-width=\"1.2\"><g transform=\"translate(200 88) scale(0.38 0.38) translate(-49 -43)\"><path d=\"M52 56 C54 40 64 26 84 15 C80 30 75 42 66 54 Z\"/><path d=\"M18 62 C30 58 46 58 58 56 C66 54 72 50 76 46 C80 42 86 42 90 45 L97 46 L90 49 C88 56 82 62 72 66 C60 72 44 74 30 72 L8 81 L12 72 L1 74 L14 64 Z\"/><path d=\"M44 58 C38 40 43 21 58 5 C58 19 62 29 70 35 C64 27 66 15 74 5 C77 25 73 42 62 54 Z\"/></g><g transform=\"translate(200 292) scale(-0.38 0.38) translate(-49 -43)\"><path d=\"M52 56 C54 40 64 26 84 15 C80 30 75 42 66 54 Z\"/><path d=\"M18 62 C30 58 46 58 58 56 C66 54 72 50 76 46 C80 42 86 42 90 45 L97 46 L90 49 C88 56 82 62 72 66 C60 72 44 74 30 72 L8 81 L12 72 L1 74 L14 64 Z\"/><path d=\"M44 58 C38 40 43 21 58 5 C58 19 62 29 70 35 C64 27 66 15 74 5 C77 25 73 42 62 54 Z\"/></g></g><path d=\"M144.2767578125 239.03671875Q138.2611328125 239.03671875 134.0228515625 236.1314453125Q129.7845703125 233.226171875 129.7845703125 229.19296875Q129.7845703125 226.0484375 131.9037109375 224.749609375Q134.0228515625 223.45078125 136.1419921875 223.45078125Q137.3041015625 223.45078125 138.43203125 224.1685546875Q139.5599609375 224.886328125 139.5599609375 226.5953125Q139.5599609375 227.894140625 138.43203125 228.91953125Q137.3041015625 229.944921875 135.7318359375 229.944921875Q134.8431640625 229.944921875 133.988671875 229.8423828125Q133.1341796875 229.73984375 132.4505859375 229.261328125V229.671484375Q132.4505859375 233.02109375 135.8001953125 235.140234375Q139.1498046875 237.259375 144.8236328125 237.259375Q148.2416015625 237.259375 151.55703125 236.2681640625Q154.8724609375 235.276953125 158.9740234375 232.4400390625Q163.0755859375 229.603125 168.8177734375 224.1685546875Q174.5599609375 218.733984375 182.7630859375 210.0181640625Q190.9662109375 201.30234375 202.5189453125 188.45078125Q215.5755859375 173.480078125 227.1966796875 164.11484375Q238.8177734375 154.749609375 248.0462890625 149.827734375Q244.2865234375 145.999609375 237.553125 143.9830078125Q230.8197265625 141.96640625 222.0697265625 141.96640625Q217.2845703125 141.96640625 211.85 142.9576171875Q206.4154296875 143.948828125 201.6302734375 145.726171875Q193.4271484375 148.733984375 185.531640625 153.929296875Q177.6361328125 159.124609375 171.2787109375 165.276953125Q164.9212890625 171.429296875 161.1615234375 177.51328125Q157.4017578125 183.597265625 157.4017578125 188.45078125Q157.4017578125 192.55234375 160.1361328125 194.46640625Q162.8705078125 196.38046875 166.7669921875 196.38046875Q172.5775390625 196.38046875 179.652734375 192.9625Q186.7279296875 189.54453125 193.3587890625 183.52890625Q199.9896484375 177.51328125 204.740625 169.6177734375Q209.4916015625 161.722265625 210.7220703125 152.7671875Q210.9955078125 151.4 211.1322265625 150.98984375Q211.2689453125 150.5796875 211.6791015625 150.5796875Q212.4310546875 150.5796875 212.4310546875 152.08359375Q212.4310546875 161.995703125 208.2611328125 170.3697265625Q204.0912109375 178.74375 197.2552734375 184.89609375Q190.4193359375 191.0484375 182.250390625 194.46640625Q174.0814453125 197.884375 166.0833984375 197.884375Q161.9818359375 197.884375 158.66640625 195.5943359375Q155.3509765625 193.304296875 155.3509765625 188.245703125Q155.3509765625 181.61484375 159.0765625 174.8130859375Q162.8021484375 168.011328125 169.3646484375 161.858984375Q175.9271484375 155.706640625 184.5404296875 150.8873046875Q193.1537109375 146.06796875 202.96328125 143.265234375Q212.7728515625 140.4625 222.8900390625 140.4625Q241.3470703125 140.4625 251.3275390625 148.11875Q256.7279296875 145.52109375 261.0345703125 144.358984375Q265.3412109375 143.196875 268.4173828125 143.196875Q270.6732421875 143.196875 270.6732421875 143.88046875Q270.6732421875 144.290625 268.519921875 144.5982421875Q266.3666015625 144.905859375 262.4017578125 145.93125Q258.4369140625 146.956640625 253.1048828125 149.691015625Q259.5306640625 155.775 259.5306640625 164.866796875Q259.5306640625 170.95078125 255.77089843750002 176.7955078125Q252.0111328125 182.640234375 245.824609375 187.425390625Q239.6380859375 192.210546875 232.4603515625 195.15Q237.9291015625 200.003515625 237.9291015625 208.890234375Q237.9291015625 214.70078125 234.68203125 220.101171875Q231.4349609375 225.5015625 225.93203125 229.7740234375Q220.4291015625 234.046484375 213.5248046875 236.5416015625Q206.6205078125 239.03671875 199.2376953125 239.03671875Q192.6751953125 239.03671875 190.2826171875 236.507421875Q187.8900390625 233.978125 187.8900390625 231.448828125Q187.8900390625 227.894140625 190.9662109375 223.655859375Q194.0423828125 219.417578125 199.1693359375 215.589453125Q204.2962890625 211.761328125 210.5853515625 209.300390625Q216.8744140625 206.839453125 223.3001953125 206.839453125Q224.7357421875 206.839453125 224.7357421875 207.659765625Q224.7357421875 208.616796875 222.6166015625 208.616796875Q217.2845703125 208.616796875 211.5765625 210.8384765625Q205.8685546875 213.06015625 201.0150390625 216.546484375Q196.1615234375 220.0328125 193.1537109375 223.99765625Q190.1458984375 227.9625 190.1458984375 231.5171875Q190.1458984375 233.56796875 192.0599609375 235.3453125Q193.9740234375 237.12265625 199.5111328125 237.12265625Q204.3646484375 237.12265625 209.7650390625 234.319921875Q215.1654296875 231.5171875 219.8822265625 226.526953125Q224.5990234375 221.53671875 227.57265625 214.9400390625Q230.5462890625 208.343359375 230.5462890625 200.687109375Q230.5462890625 197.952734375 229.5208984375 196.312109375Q226.1712890625 197.405859375 222.7533203125 198.0552734375Q219.3353515625 198.7046875 216.0541015625 198.7046875Q212.9095703125 198.7046875 211.2689453125 197.679296875Q209.6283203125 196.65390625 209.6283203125 195.56015625Q209.6283203125 193.91953125 213.0462890625 192.55234375Q216.4642578125 191.18515625 220.8392578125 191.18515625Q225.4876953125 191.18515625 229.1791015625 193.030859375Q234.9212890625 190.228125 240.2533203125 185.44296875Q245.5853515625 180.6578125 249.0033203125 174.1978515625Q252.4212890625 167.737890625 252.4212890625 160.081640625Q252.4212890625 155.296484375 249.5501953125 151.605078125Q248.0462890625 152.49375 246.43984375 153.5875Q244.8333984375 154.68125 243.1244140625 155.91171875Q237.4505859375 160.15 231.9134765625 165.413671875Q226.3763671875 170.67734375 220.3607421875 177.718359375Q214.3451171875 184.759375 207.2357421875 194.3296875Q194.3841796875 211.55625 182.31875 221.878515625Q170.2533203125 232.20078125 159.3158203125 236.7125Q155.5560546875 238.21640625 151.83046875 238.6265625Q148.1048828125 239.03671875 144.2767578125 239.03671875ZM216.1224609375 196.5171875Q221.0443359375 196.5171875 227.0599609375 193.987890625Q224.8724609375 192.757421875 220.9076171875 192.757421875Q217.6947265625 192.757421875 215.4046875 193.4751953125Q213.1146484375 194.19296875 213.1146484375 195.01328125Q213.1146484375 195.491796875 213.969140625 196.0044921875Q214.8236328125 196.5171875 216.1224609375 196.5171875Z\" fill=\"#f5f0e6\" stroke=\"#f5f0e6\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/></svg><span style=\"width:1.5px;align-self:stretch;margin:3px 0;background:#c9ad7a\"></span><span style=\"display:flex;flex-direction:column;gap:5px;font-family:Montserrat,Arial,sans-serif;color:#f5f0e6;line-height:1;text-align:left;letter-spacing:0\"><span style=\"font-weight:600;font-size:17px;letter-spacing:.28em\">BUHAIN</span><span style=\"font-weight:500;font-size:10px;letter-spacing:.62em\">GROUP</span></span></span></h1>\n      <div class=\"seg\" id=\"whoSeg\" role=\"group\" aria-label=\"Who it's for\"></div>\n      <div class=\"chips\" id=\"botChips\" role=\"group\" aria-label=\"Desk\"></div>\n    </div>\n    <div class=\"ptr\" id=\"ptr\" aria-hidden=\"true\"><div class=\"sp\" id=\"ptrSp\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>\n    <div class=\"lbody gut\" id=\"list\"><div class=\"skel\"></div><div class=\"skel\"></div><div class=\"skel\"></div></div>\n  </section>\n\n  <section class=\"view off\" id=\"threadView\" aria-label=\"Task\">\n    <div class=\"thead gut\">\n      <button class=\"back\" id=\"back\" type=\"button\" aria-label=\"Back to inbox\"><svg viewBox=\"0 0 12 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 2 2 10l8 8\"/></svg><span id=\"backLbl\">Inbox</span></button>\n      <div class=\"who\" id=\"who\"></div>\n      <div class=\"pos\" id=\"pos\"></div>\n    </div>\n    <div class=\"msgs gut\" id=\"msgs\"></div>\n    <div class=\"dock gut\" id=\"dock\"></div>\n  </section>\n</div>\n<div class=\"toast\" id=\"toast\" hidden></div>\n\n\n";
})();

let INIT="",START="";
const API="https://script.google.com/macros/s/AKfycbykCG7yoEWTX2L2HSR_S_Nzr31srzqjXCbwl-ZU-GVrqpFqDD-9HTeE6e_N7VQdH2wT/exec";
const TG=window.Telegram&&window.Telegram.WebApp;
async function run(fn,...a){const r=await fetch(API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({fn,args:a})});const j=await r.json();if(j.error)throw new Error(j.error);return j.result;}
function haptic(k){try{if(k==="ok")TG.HapticFeedback.notificationOccurred("success");else if(k==="err")TG.HapticFeedback.notificationOccurred("error");else TG.HapticFeedback.impactOccurred("light");}catch(e){}}
const COLS = ["id","created","bot","forWho","kind","lead","phone","property","headline","message","draft","amount","details","action","status","decision","note","decidedBy","decidedAt","botRef","resolvedAt","link","notified"];
const S = { pending: 0, curSig: "", rows: [], who: null, bot: "all", me: "Irwin", isOwner: false, ready: false, busy: false, cur: null, confirm: false, error: null, lastLoad: null, view: "list" };
try { const s = JSON.parse(localStorage.getItem("hbp-inbox2") || "{}"); if (s.who) S.who = s.who; if (s.bot) S.bot = s.bot; } catch (e) {}

/* Irwin, Nov 12: whatever he decides shows at once and STAYS decided – a refresh that brings back older server data
   (the server can lag a minute behind) never puts a task, underwriting or report suggestion back in front of him.
   Local decisions are kept for 30 min (on this phone) and laid over every load until the server shows them too. */
/* Irwin, Nov 19 2026 10:07 PM: "My actions sometimes don't clear the item on the inbox." A tap is kept on this phone until the server
   confirms it; if the answer never comes (app closed, weak signal) it is sent again on the next open – the server accepts a repeat. */
const DQ={get(){try{return JSON.parse(localStorage.getItem("hbp-dq")||"{}")||{};}catch(e){return {};}},put(m){try{localStorage.setItem("hbp-dq",JSON.stringify(m));}catch(e){}},
  add(id,o){const m=this.get();m[id]=o;this.put(m);},del(id){const m=this.get();if(m[id]){delete m[id];this.put(m);}},has(id){return !!this.get()[id];}};
const OV=(()=>{let m={};try{m=JSON.parse(localStorage.getItem("hbp-ov")||"{}");}catch(e){}
  const TTL=30*60e3,save=()=>{try{localStorage.setItem("hbp-ov",JSON.stringify(m));}catch(e){}};
  const now=()=>Date.now();
  const gc=()=>{let ch=0;for(const k in m)if(now()-m[k].t>TTL&&!(k.indexOf("t:")===0&&DQ.has(k.slice(2)))){delete m[k];ch=1;}if(ch)save();};
  const fix=(k,obj)=>{const o=m[k];if(!o||!obj)return obj;
    if(obj.status!=null&&o.f.status!=null&&String(obj.status)===String(o.f.status))return obj;   /* already shows our decision (e.g. from this phone's cache) – keep watching */
    const B=(o.b!=null&&typeof o.b==="object")?o.b:{status:o.b};if(o.b!=null&&Object.keys(B).some(f=>obj[f]!=null&&String(obj[f])!==String(B[f]))){delete m[k];save();return obj;}   /* server moved on (caught up or someone else acted) */
    Object.assign(obj,o.f);return obj;};
  return {
    set(k,fields,base){m[k]={f:fields,b:base,t:now()};save();},
    del(k){delete m[k];save();},
    rows(L){gc();L=L||[];const ln=L.find(r=>r.botRef==="dl-launcher");if(ln)S.launcher=ln;/* Irwin, Nov 16 2026 4:29 PM: a Dispo Desk question (bot ref "ds-cancel-…") was swallowed into the Deals tab with no buttons – only real Deal Status cards (ID "DS-…") are deals */const isDeal=r=>/^ds-/.test(r.botRef)&&/^DS-/.test(r.id);S.deals=L.filter(isDeal);/* Irwin, Dec 6 2026 12:29 AM: landing pages waiting for his OK live in the Deals tab ("Landing pages to approve"), not the inbox */const isLp=r=>/^dl-need-review-/.test(r.botRef||"");S.lp=L.filter(r=>isLp(r)&&r.status!=="Resolved").map(r=>fix("t:"+r.id,r));L=L.filter(r=>r.botRef!=="dl-launcher"&&!isDeal(r)&&!isLp(r));L.forEach(r=>fix("t:"+r.id,r));return L;},
    uw(L){gc();(L||[]).forEach(u=>fix("u:"+u.id,u));return L;},
    one(kind,obj){gc();return obj?fix((kind==="uw"?"u:":"r:")+obj.id,obj):obj;},
    rp(L){gc();(L||[]).forEach(r=>{const o=m["r:"+r.id];if(!o)return;if(Number(r.open)<=Number(o.f.open)){delete m["r:"+r.id];save();}else r.open=o.f.open;});return L;},
    acts(id){gc();const o=m["a:"+id];return o?o.f:[];},
    addAct(id,a){const k="a:"+id;const L=(m[k]&&m[k].f)||[];L.push(a);m[k]={f:L,b:null,t:now()};save();},
    dropAct(id,text){const k="a:"+id;if(!m[k])return;m[k].f=m[k].f.filter(x=>x.text!==text);if(!m[k].f.length)delete m[k];save();},
    mergeActs(R){if(!R||!R.id)return R;const la=this.acts(R.id);if(!la.length)return R;R.actions=R.actions||[];
      const k="a:"+R.id;let keep=[];la.forEach(a=>{const seen=R.actions.some(x=>x.text===a.text&&(x.kind||"")===(a.kind||""));if(!seen){R.actions.push(a);keep.push(a);}});
      if(keep.length!==la.length){if(keep.length)m[k].f=keep;else delete m[k];save();}return R;}
  };})();
window.__ov=OV;
const $ = (id) => document.getElementById(id);
const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === "class") n.className = v; else if (k === "text") n.textContent = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else if (v !== null && v !== undefined && v !== false) n.setAttribute(k, v); } for (const k of kids) if (k) n.append(k); return n; };

/* Irwin, Nov 12 2026: "new deal ready to market" button for whoever is dispo (Irwin for now).
   Writes the launch to the hidden launcher row (T "dl-launcher"); the Dispo Launch bot finds the 50 best
   InvestorBase buyers, builds + publishes the landing page at the asking price Irwin set here, imports the buyers
   and queues the launch texts with the branded link. Irwin setting the price here IS his approval. */
function isDispo(){return !!S.isOwner;}
function launchBtn(){
  let b=$("launchBtn");
  const show=false; /* Irwin, Dec 6 2026: moved to the Deals tab as "Build landing page" */
  if(!b){b=el("button",{class:"launchbtn",id:"launchBtn",type:"button",onclick:()=>openLaunch()});const h=document.querySelector("#listView .lhead h1");if(h){const r=el("div",{class:"trow"});h.before(r);r.append(h,b);}else $("modeSeg").after(b);}
  b.hidden=!show;
  const L=S.launcher;let q=null;
  if(L&&L.status==="Decided"){try{q=JSON.parse(L.note||"{}").launch||null;}catch(e){}}
  const kids=[el("span",{text:"🚀 Launch deal"})];if(q)kids.push(el("small",{text:q.address?"queued: "+String(q.address).split(",")[0]:"queued"}));b.style.flexDirection=q?"column":"";b.style.gap=q?"0":"";b.replaceChildren(...kids);
}
function openLaunch(){
  /* Irwin, Nov 12 6:57 PM: one tap launches every deal in GHL's Ready To Market stage – the bot gathers the details itself
     and asks him in the inbox for anything missing. Asking = contract + $10,000 (his rule). */
  haptic();
  const L=S.launcher;
  if(!L){toast("Launch button not set up yet – ask Claude");return;}
  if(L.status==="Decided"){toast("Already building – ready to review in about 30 min");return;}
  const notes=el("textarea",{rows:"2",placeholder:"Photos link, occupancy, price change…"});
  const go=el("button",{class:"go",type:"button"},"Build landing page");
  const close=()=>{sh.remove();};
  go.onclick=async()=>{
    go.disabled=true;go.textContent="Sending…";
    const payload={launch:{mode:"ready_to_market",notes:notes.value.trim(),by:S.me,at:nowT()}};
    const note=JSON.stringify(payload);
    const expect={status:L.status,draft:L.draft,amount:L.amount};
    try{const res=await run("decide",INIT,L.id,"Note",note,expect);
      if(res&&res.ok===false){toast("Not saved – refresh and try again");go.disabled=false;go.textContent="Build landing page";return;}
      Object.assign(L,{status:"Decided",decision:"Note",note,decidedBy:S.me,decidedAt:nowT()});
      haptic("ok");toast("Building the landing pages – ready to review in about 30 min");close();renderList();
    }catch(e){haptic("err");toast("Couldn't save – try again");go.disabled=false;go.textContent="Build landing page";}
  };
  const sh=el("div",{class:"lsheet",onclick:e=>{if(e.target===sh)close();}},
    el("div",{class:"card"},
      el("h2",{text:"Build landing pages"}),
      el("p",{text:"I'll take every deal in GHL's Ready To Market stage, price it at contract + $10,000, gather the photos and ARV comps and build the landing page. It shows up here under Landing pages to approve. Nothing goes to buyers until you approve it."}),
      el("label",{text:"Notes (optional)"}),notes,
      el("div",{class:"row"},el("button",{class:"cancel",type:"button",onclick:close},"Cancel"),go)));
  document.body.append(sh);
}
function toast(m){const t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(toast._t);toast._t=setTimeout(()=>t.hidden=true,2200);}
function save(){try{localStorage.setItem("hbp-inbox2",JSON.stringify({who:S.who,bot:S.bot}));}catch(e){}}
function nowT(){const p=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Toronto",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date());const g=t=>p.find(x=>x.type===t).value;return `${g("year")}-${g("month")}-${g("day")} ${g("hour")==="24"?"00":g("hour")}:${g("minute")}`;}
function parseT(s){
  s=String(s||"");let m=/^(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})/.exec(s);if(m)return{y:+m[1],mo:+m[2],d:+m[3],h:+m[4],mi:+m[5]};
  m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?/i.exec(s);if(m){let h=+m[4];if(m[6]){const pm=/pm/i.test(m[6]);h=h%12+(pm?12:0);}return{y:+m[3],mo:+m[1],d:+m[2],h,mi:+m[5]};}
  return null;}
function sortKey(s){const t=parseT(s);return t?`${t.y}${String(t.mo).padStart(2,"0")}${String(t.d).padStart(2,"0")}${String(t.h).padStart(2,"0")}${String(t.mi).padStart(2,"0")}`:String(s||"");}
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function hm(t){let h=t.h;const ap=h>=12?"PM":"AM";h=h%12||12;return `${h}:${String(t.mi).padStart(2,"0")} ${ap}`;}
function shortTime(s){const t=parseT(s);if(!t)return"";const today=nowT().slice(0,10)===`${t.y}-${String(t.mo).padStart(2,"0")}-${String(t.d).padStart(2,"0")}`;return today?hm(t):`${MON[t.mo-1]} ${t.d}`;}
function longTime(s){const t=parseT(s);if(!t)return s||"";const today=nowT().slice(0,10)===`${t.y}-${String(t.mo).padStart(2,"0")}-${String(t.d).padStart(2,"0")}`;return `${today?"Today":MON[t.mo-1]+" "+t.d} ${hm(t)}`;}
function money(a){const n=Number(String(a).replace(/[^0-9.]/g,""));return isFinite(n)&&n>0?"$"+n.toLocaleString("en-US",{maximumFractionDigits:0}):"";}
const kindKey=k=>(k||"fyi").toLowerCase().split(/\s/)[0];
const isOffer=r=>kindKey(r.kind)==="offer"||money(r.amount)!=="";
/* Irwin, Nov 12 2026: "Dandy is no longer apart of the operation. I will run everything" – every task is Irwin's (a bot that still marks one DANDY shows it under Irwin) */
const SOLO=true;
const forMatch=(r,w)=>{const f=(r.forWho||"").toUpperCase();if(w==="all"||(SOLO&&w==="irwin"))return true;return f.includes(w.toUpperCase());};
function initials(r){const src=(r.lead||r.property||r.bot||"?").replace(/[^A-Za-z0-9 ]/g," ").trim().split(/\s+/);return ((src[0]||"?")[0]+((src[1]||"")[0]||"")).toUpperCase();}
function avClass(r){const k=kindKey(r.kind);return "av"+(isOffer(r)?" offer":k==="call"?" call":k==="problem"?" problem":"");}
function title(r){return r.lead||r.property||r.bot||r.id;}
/* Irwin, Dec 4 2026 9:15 AM: "Can we update the titles so I know what deal the buyer or seller is talking about" – the deal (street) next to every name */
const NOTDEAL=/^\d+\s+(day|days|min|mins|minutes|hours?|h|am|pm|touch|calls?|texts?|buyers?|cards?|offers?|units?|beds?|baths?|percent|dec|nov|jan|oct|irwin|text|from|of|to|and|or|the|in|on|at|per)\b/i;
function dealOf(r){
  const p=String(r.property||"").split(",")[0].trim();
  if(p)return p.replace(/\s+(Street|St|Avenue|Ave|Road|Rd|Drive|Dr|Boulevard|Blvd|Lane|Ln|Court|Ct|Place|Pl)\.?$/i,"");
  const t=[r.headline,r.message,r.action,r.details].join(" \n ");const re=/\b\d{2,6}(?:-\d{1,4})?\s+(?:[NSEW]\.?\s+|W\s+)?[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?\b/g;let m;
  while((m=re.exec(t))){const x=m[0];if(NOTDEAL.test(x)||/^(19|20)\d\d\b/.test(x))continue;return x.replace(/\s+(Street|St|Avenue|Ave|Road|Rd|Drive|Dr|Lane|Ln|Court|Ct)$/,"");}
  return "";}
/* Irwin, Dec 4 2026: "in the task view have bullet point summaries of the important notes" – the bot's own • lines (or a KEY: line) first; otherwise the first few notes, one short line each */
function keyPoints(r){
  const d=String(r.details||"").replace(/^(TIMES|CARD):.*$/gm,"");
  let pts=d.split(/\n+/).map(x=>x.trim()).filter(x=>/^[•▪◦*-]\s+/.test(x)).map(x=>x.replace(/^[•▪◦*-]\s+/,""));
  const k=d.match(/(?:^|\n)\s*KEY(?: POINTS)?:\s*([^\n]+)/i);if(!pts.length&&k)pts=k[1].split(/\s*[|•]\s*/).filter(Boolean);
  if(pts.length)return {pts:pts.slice(0,6),bot:true};
  const skip=/^(came in on your number|ghl:|https?:)/i;
  pts=[];splitNotes(d).forEach(x=>x.replace(/https?:\/\/\S+/g,"").split(/(?<=[.!?])\s+(?=[A-Z])/).forEach(f=>{f=f.trim();if(f.length>3&&!skip.test(f)&&!/^GHL:?$/i.test(f))pts.push(f.length>150?f.slice(0,147)+"…":f);}));
  return {pts:pts.slice(0,4),bot:false};}
function buttonsOf(r){const m=String(r.action||"").match(/BUTTONS?:\s*([^\n]+)/i);return m?m[1].split(/\s*\|\s*/).map(x=>x.replace(/^["“]|["”]$/g,"").trim()).filter(Boolean).slice(0,6):[];}
function actionText(r){return String(r.action||"").replace(/\s*BUTTONS?:\s*[^\n]+/i,"").trim();}

function parse(values){const out=[];(values||[]).slice(1).forEach((row,i)=>{const r={};COLS.forEach((c,j)=>r[c]=row[j]==null?"":String(row[j]));r.rowNum=i+2;if(r.id)out.push(r);});return out;}
async function load(manual){
  if(!S.ready||S.pending>0)return;
  let same=false;const t0=Date.now();
  /* Irwin, Nov 20 2026 7:07 PM: "it doesnt clear right away from my inbox when I hit done or skip" – a load that was already on its way when he tapped
     carries the server's older copy (from before the tap) and put the task back. Anything that left before his last tap is thrown away and re-asked. */
  try{const d=await run("getData",INIT,START||"",!!manual);if(S.pending>0)return;if((S.lastAct||0)>=t0){setTimeout(()=>load(false),1500);return;}
    /* Irwin, Nov 17 2026: "make it all load smoothly and quickly" – nothing changed on the server → keep the screen as it is (no re-draw, no re-save) */
    if(d.watch)S.watch=d.watch;const sig=JSON.stringify([d.me,d.values,d.uw,d.reports,d.watch&&d.watch.at]);same=sig===S.dataSig&&!S.error;S.dataSig=sig;
    S.lastLoad=nowT();
    if(!same){S.me=d.me;S.isOwner=d.isIrwin;S.rows=OV.rows(parse(d.values));S.uw=OV.uw(d.uw||[]);S.reports=OV.rp(d.reports||[]);S.error=null;
      try{localStorage.setItem("hbp-cache",JSON.stringify({me:S.me,isOwner:S.isOwner,values:d.values,uw:S.uw,reports:S.reports,watch:S.watch}));}catch(e){}}}
  catch(e){S.error=e;}
  if(same){const sub=$("sub");if(sub&&S.mode!=="deals"&&S.mode!=="reports"&&S.mode!=="watch"&&/updated/.test(sub.textContent||""))sub.textContent=`${S.me} · updated ${longTime(S.lastLoad)}`;return;}
  if(S.view==="thread"&&S.cur&&!S.rows.find(r=>r.id===S.cur)){closeThread();return;}
  renderList();
  setTimeout(()=>{try{knownNames(null);}catch(e){}},50);
  prefetchDetails();
  if(S.view==="thread"&&S.cur&&!(document.activeElement&&document.activeElement.tagName==="TEXTAREA")){const r=S.rows.find(x=>x.id===S.cur);const sig=JSON.stringify(r);if(sig!==S.curSig){renderThread();}}
}

/* warm the underwriting + report screens in the background so they open instantly */
let bBusy=false;async function bundle(uwIds,rpIds){if(bBusy)return;bBusy=true;
  try{const idx={};(S.uw||[]).forEach(u=>idx[u.id]=u);
    const needU=uwIds.filter(id=>{const c=window.__uw.peek(id),u=idx[id]||{};return !c||String(c.status||"")!==String(u.status||"Draft")||String(c.decidedAt||"")!==String(u.decidedAt||"");}).slice(0,30);
    const needR=rpIds.filter(id=>!window.__rp.peek(id)).slice(0,30);
    if(!needU.length&&!needR.length)return;
    const b=await run("getBundle",INIT,needU,needR);
    Object.keys((b&&b.uw)||{}).forEach(k=>{const rec=b.uw[k];try{window.__ov&&window.__ov.one("uw",rec);}catch(_){}window.__uw.put(rec,k);});
    Object.keys((b&&b.rp)||{}).forEach(k=>{const f=b.rp[k];try{window.__ov&&window.__ov.mergeActs(f);}catch(_){}window.__rp.put(f);});}
  catch(e){try{window.__rp.prefetch(rpIds);window.__uw.prefetch(uwIds);}catch(_){}}
  finally{bBusy=false;}}
/* texts cache kept on the phone: task id -> {msgs, at}; "fresh" = fetched in the last 2 minutes */
function ttWhen(t){const d=new Date(t),f=o=>d.toLocaleString("en-US",Object.assign({timeZone:"America/Toronto"},o));return (Date.now()-t<6*864e5?f({weekday:"short"}):f({month:"short",day:"numeric"}))+" "+f({hour:"numeric",minute:"2-digit"});}
function ttLoad(){try{const c=JSON.parse(localStorage.getItem("hbp-tt2")||"{}");S.tt=S.tt||{};Object.keys(c).forEach(k=>{if(!S.tt[k])S.tt[k]={msgs:c[k].msgs||[],at:c[k].at||0};});}catch(e){}}
function ttSave(){try{const o={};Object.keys(S.tt||{}).sort((a,b)=>(S.tt[b].at||0)-(S.tt[a].at||0)).slice(0,120).forEach(k=>o[k]={msgs:S.tt[k].msgs,at:S.tt[k].at});localStorage.removeItem("hbp-tt");localStorage.setItem("hbp-tt2",JSON.stringify(o));}catch(e){}}
function ttPut(id,msgs){S.tt=S.tt||{};S.tt[id]={msgs:msgs,at:Date.now(),fresh:1};setTimeout(()=>{if(S.tt[id]&&Date.now()-S.tt[id].at>=110000)delete S.tt[id].fresh;},120000);ttSave();}
let twBusy=false,twLast=0;async function textsWarm(){if(twBusy||!INIT)return;{const gap=Date.now()-twLast;const miss=navQueue().some(r=>r.status!=="Resolved"&&!/^(EM|RAQ)-/.test(r.id)&&r.phone&&!((S.tt||{})[r.id]||{}).msgs);if(gap<(miss?10000:60000))return;}twBusy=true;
  try{const tids=navQueue().filter(r=>r.status!=="Resolved"&&!/^(EM|RAQ)-/.test(r.id)&&(r.phone||/conversations\/conversations\//.test(r.link||""))).slice(0,40).map(r=>r.id);
    const dids=((S.watch||{}).deals||[]).slice(0,40).map(d=>d.id);if(!tids.length&&!dids.length)return;twLast=Date.now();
    const b=await run("getTextsBatch",INIT,tids,dids);let redraw=false;
    Object.keys((b&&b.t)||{}).forEach(id=>{const before=JSON.stringify(((S.tt||{})[id]||{}).msgs||[]);ttPut(id,b.t[id]);if(S.view==="thread"&&S.cur===id&&(JSON.stringify(b.t[id])!==before||!(b.t[id]||[]).length))redraw=true;});
    Object.keys((b&&b.w)||{}).forEach(id=>{try{window.__dl&&window.__dl.putMsgs&&window.__dl.putMsgs(id,b.w[id]);}catch(e){}});
    if(redraw)renderThread();
    if(dids.length&&window.__dl&&window.__dl.putFull&&Date.now()-(S.wdLast||0)>240000){S.wdLast=Date.now();run("getWatchDealsBatch",INIT,dids).then(f=>{Object.keys(f||{}).forEach(id=>{try{window.__dl.putFull(id,f[id]);}catch(e){}});}).catch(()=>{});}
  }catch(e){}finally{twBusy=false;}}
/* keep texts warm while the inbox is open, and start right away from the phone's saved list (don't wait for the server list) */
setInterval(()=>{if(!document.hidden)textsWarm();},10000);
let pfT=0;function prefetchDetails(){clearTimeout(pfT);pfT=setTimeout(()=>{
  const uw=(S.uw||[]).slice().sort((a,b)=>(uwPost(a.status)-uwPost(b.status))||String(b.created||"").localeCompare(String(a.created||""))).map(u=>u.id);
  const rp=(S.reports||[]).map(r=>r.id);
  /* Irwin, Nov 17 2026 7:45 PM: "Loading in boxes reports and underwriting is taking too long. Can we make that instant and smooth?"
     One server call brings every underwriting and report that is new or changed, so they're on the phone before they're tapped and open instantly. */
  if(window.__uw&&window.__rp&&window.__uw.peek&&window.__rp.peek){bundle(uw,rp);}
  else{if(window.__rp&&window.__rp.prefetch)window.__rp.prefetch(rp);if(window.__uw&&window.__uw.prefetch)window.__uw.prefetch(uw);}
  textsWarm();
  if(!window.__uw||!window.__rp)prefetchDetails();},window.__uw&&window.__rp?400:800);}
function scope(){const w=S.isOwner?"all":(S.who||"dandy");return S.rows.filter(r=>forMatch(r,w));}
function openQueue(){return scope().filter(r=>r.status==="Open").sort((a,b)=>(isOffer(b)-isOffer(a))||sortKey(a.created).localeCompare(sortKey(b.created)));}
function navQueue(){const s=scope();const open=openQueue();const fyi=s.filter(r=>r.status==="FYI").sort((a,b)=>sortKey(b.created).localeCompare(sortKey(a.created)));const dec=s.filter(r=>r.status==="Decided").sort((a,b)=>sortKey(b.decidedAt).localeCompare(sortKey(a.decidedAt)));return open.concat(fyi,dec);}

function render(){ syncBack(); renderList(); if(S.view==="thread"&&S.cur)renderThread(); }
function syncBack(){try{if(TG&&TG.BackButton){if((S.view==="thread"&&S.cur)||(window.__dl&&window.__dl.isOpen()))TG.BackButton.show();else TG.BackButton.hide();}}catch(e){}}

function errorBox(e){const m=String((e&&e.message)||e||"");const t=/NOT_ALLOWED/.test(m)?["Not allowed","This inbox is only for Irwin and Dandy."]:/NOT_TELEGRAM|BAD_SIGNATURE|EXPIRED/.test(m)?["Open this from Telegram","Use the Open inbox button on a bot alert in Telegram."]:["Couldn't reach the inbox","Tap Refresh to try again."];return el("div",{class:"banner"},el("b",{text:t[0]}),t[1],el("div",{style:"opacity:.6;font-size:12px;margin-top:6px",text:"Code: "+m.replace(/^Error:\s*/,"").slice(0,160)}));}
function modeSeg(){
  let ms=$("modeSeg");if(!ms){ms=el("div",{class:"seg",id:"modeSeg",style:"margin-bottom:8px"});$("whoSeg").before(ms);}
  const openSug=0; // report suggestions removed (Irwin, Nov 14 2026)
  const nd=(S.deals||[]).filter(r=>r.status!=="Resolved").length;const nw=((S.watch||{}).deals||[]).filter(x=>wLevel(x)===2).length;ms.replaceChildren(...[["tasks","Inbox"],["watch",`Hot${nw?" · "+nw:""}`],["deals",`Deals${nd?" · "+nd:""}`],["reports",`Reports${openSug?" · "+openSug:""}`]].map(([k,l])=>el("button",{type:"button","aria-pressed":String((S.mode||"tasks")===k),onclick:()=>{S.mode=k;haptic();render();}},l)));
}
/* Irwin, Nov 13 9:53 PM: "Lets add a deal status section ... Each property under contract will get one. It will show whose walking
   through for specific times ... Also add Offers as well as prices that buyers say they would buy it at." One hidden Inbox row per
   property (T "ds-<short>", M = JSON kept up to date by the Dispo bots). Irwin adds walkthrough times here (after he confirms with the
   seller); the Dispo desk books buyers into those times by text. */
function dsData(r){let d={};try{d=JSON.parse(r.details||"{}")||{};}catch(e){d={};}
  let p=[];if(r.status==="Decided"){try{p=((JSON.parse(r.note||"{}").ds)||{}).adds||[];}catch(e){p=[];}}
  return {d,p};}
function fmtWalk(t){const m=/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(t||"");if(!m)return t||"";const dt=new Date(Date.UTC(+m[1],+m[2]-1,+m[3],12));
  const wd=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][dt.getUTCDay()],mo=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+m[2]-1];
  let h=+m[4];const ap=h>=12?"PM":"AM";h=h%12||12;return `${wd} ${mo} ${+m[3]} · ${h}:${m[5]} ${ap}`;}
function money(v){const n=Number(String(v).replace(/[^0-9.]/g,""));return n?"$"+n.toLocaleString("en-US"):String(v||"");}
/* Irwin, Nov 14 2026 1:47 PM: "My only concern is having multiple time bookings in one day. We would have to get all who want to walk it the same day
   to walk it at the same time" – one walkthrough time per property per day. */
function dsDayTaken(r,at){const {d,p}=dsData(r),day=String(at||"").slice(0,10);let ws=(d.walks||[]).map(w=>w.at);
  p.forEach(a=>{if(a.walk)ws.push(a.walk.at);if(a.cancel)ws=ws.filter(x=>x!==a.cancel.at);});
  return ws.find(x=>String(x).slice(0,10)===day)||"";}
function dsCardFor(r){const m=/^CARD:\s*(\S+)/m.exec(r.details||"");const id=m?m[1]:"";
  return (S.deals||[]).find(x=>x.id===id)||(S.deals||[]).find(x=>x.status!=="Resolved"&&r.property&&streetKey(x.property)&&streetKey(x.property)===streetKey(r.property))||null;}
function walkTimes(r){const m=/^TIMES:\s*(.+)$/m.exec(r.details||"");return m?m[1].split("|").map(x=>x.trim()).filter(x=>/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(x)):[];}
function _dopen(){if(!S.dopen){try{S.dopen=JSON.parse(localStorage.getItem("hbp-dopen")||"{}")||{};}catch(e){S.dopen={};}}}
/* DEALS TO WATCH – Irwin, Nov 23 2026 2:28 PM: "Can we create a section in my inbox that shows what deals to keep attention on?" (his picks: underwriting
   through closing, its own tab). Live GHL cards from the server (every 5 min), most urgent first. Red = they texted and we haven't answered, or an
   offer / contract deal with no contact for 3+ days; amber = 2 days (5 days once under contract). */
const W_NEXT={"Process Call Booked":"Process call booked – gather the info","Underwriting":"Underwriting – then call with a number","Offer Ready":"Give / follow up on your number","Negotiating":"Get an answer on the offer","Renegotiate":"Settle the new price","Hot":"Get an answer on the offer","Offer Accepted":"Send the contract","Contract Sent":"Get it signed","Under Contract":"Hand it to the Deal Desk","New Deal":"Book the inspection","Inspection Scheduled":"Inspection – then market it","Ready To Market":"Launch it to buyers","Marketing":"Find the buyer","In Dispo":"Find the buyer","JV Renegotiate":"Settle with the JV partner","Contingent":"Clear the contingencies","Send to TC":"Closing with title"};
function wQuiet(x){return x.last?(Date.now()-x.last)/864e5:99;}
/* Irwin, Nov 25 2026 10:49 AM: "It's saying 2 need attention. But the last message sent does not require a reply. We are just waiting now on things
   that need to be done." – (1) a short "ok / thanks / sounds good" from them doesn't need a reply; (2) "✓ No reply needed" on a card moves it to On track
   until a new message comes in (either side) or 3 days pass – then it comes back as a follow-up reminder. Saved on this phone. */
const W_ACK=/^\s*(ok(ay)?|k|kk|thanks?( you)?( so much)?|thank u|thx|ty|sounds good|perfect|great|got it|will do|cool|awesome|appreciate( it)?|noted|yes sir|no problem|np|for sure|bet|copy|10-4|\u{1F44D}|\u{1F64F})[\s.!,\u{1F44D}\u{1F64F}\u{1F60A}\u{1F642}]*$/iu;
function wSnz(){if(!S.wsnz){try{S.wsnz=JSON.parse(localStorage.getItem("hbp-wsnz")||"{}")||{};}catch(e){S.wsnz={};}}return S.wsnz;}
function wSnoozed(x){const s=wSnz()[x.id];return !!(s&&s.last===(x.last||0)&&Date.now()<s.until);}
function wSnooze(x){haptic("ok");const z=wSnz();Object.keys(z).forEach(k=>{if(Date.now()>z[k].until)delete z[k];});z[x.id]={last:x.last||0,until:Date.now()+3*864e5};try{localStorage.setItem("hbp-wsnz",JSON.stringify(z));}catch(e){}toast("Moved to On track – it comes back if they write or in 3 days");renderList();}
function wLevel(x){const q=wQuiet(x),offer=x.rank>=2&&x.rank<=5;
  if(wSnoozed(x))return 0;
  const ack=x.dir==="inbound"&&W_ACK.test(String(x.body||"").trim());
  if(x.dir==="inbound"&&!ack&&x.last&&Date.now()-x.last>2*36e5)return 2;
  if(offer&&q>=3)return 2;if(offer&&q>=2)return 1;if(x.rank>=6&&q>=5)return 1;return 0;}
function wAge(t){if(!t)return "—";const h=(Date.now()-t)/36e5;if(h<1)return "just now";if(h<24)return Math.round(h)+"h ago";return Math.round(h/24)+"d ago";}
function wUw(x){if(!x.cid)return null;return (S.uw||[]).filter(u=>u.cid===x.cid&&!/^(Stopped|Passed)/i.test(u.status||"")).sort((a,b)=>String(b.created||"").localeCompare(String(a.created||"")))[0]||null;}
function wMoney(n){n=Number(n)||0;if(!n)return "";return n>=1000?"$"+(Math.round(n/100)/10).toString().replace(/\.0$/,"")+"k":"$"+n;}
window.__dlHelp={next:W_NEXT,uw:x=>wUw(x)};
window.__dlRemoved=id=>{if(S.watch&&S.watch.deals){S.watch.deals=S.watch.deals.filter(d=>d.id!==id);try{const c=JSON.parse(localStorage.getItem("hbp-cache")||"null");if(c){c.watch=S.watch;localStorage.setItem("hbp-cache",JSON.stringify(c));}}catch(e){}}if(S.mode==="watch")renderList();};
function renderWatch(){
  $("whoSeg").hidden=true;$("botChips").hidden=true;
  const W=S.watch||{};const D=(W.deals||[]).slice();
  const mins=W.at?Math.round((Date.now()-W.at)/60000):null;
  $("sub").textContent=mins==null?S.me:`${S.me} · deals checked ${mins<1?"just now":mins+" min ago"}`;
  const list=$("list");list.replaceChildren();
  if(!W.at){list.append(el("div",{class:"empty"},el("strong",{text:"Loading your deals…"}),"The server checks GoHighLevel every 5 minutes – pull down to refresh in a moment."));return;}
  if(!D.length){list.append(el("div",{class:"empty"},el("strong",{text:"No live deals right now"}),"Deals show up here from underwriting until closing."));return;}
  D.forEach(x=>{x._lv=wLevel(x);});
  D.sort((a,b)=>(b._lv-a._lv)||(b.rank-a.rank)||(wQuiet(b)-wQuiet(a)));
  const card=x=>{const u=wUw(x),q=wQuiet(x);
    /* Irwin, Nov 23 3:35 PM: name on top, address below, name copyable */
    const street=u?String(u.address||"").split(",")[0]:"";const nm=String(x.who||"").trim();
    const m=/[–-]\s*(\d.+)$/.exec(String(x.name||""));const addr=street||(m?m[1].split(",")[0]:"")||(/^\d/.test(String(x.name||""))?String(x.name).split(",")[0]:"")||x.addr||"";
    const title=nm||addr||x.name||"Deal";
    const who=[addr&&addr!==title?addr:"",x.pipe,x.company].filter(Boolean).join(" · ");
    const ov=u?(Number(String(u.open||"").replace(/[^0-9]/g,""))||Number(u.current)||0):0;const offer=ov?"offer "+wMoney(ov):(u&&u.max?"MAX "+wMoney(u.max):(x.value>1000?wMoney(x.value):""));
    const lastTxt=x.last?(x.dir==="inbound"?"they wrote "+wAge(x.last):"we wrote "+wAge(x.last)):"no messages";
    const snz=wSnoozed(x),ack=x.dir==="inbound"&&W_ACK.test(String(x.body||"").trim());
    const lc=x.dir==="inbound"&&x._lv===2?"red":(q>=3&&x._lv?"red":(x._lv?"amb":""));
    /* Irwin, Nov 23 3:02 PM: tap a deal → its summary page (what's been done, what we're waiting for, all the deal actions) */
    return el("div",{class:"wcard lv"+x._lv,role:"button",onclick:()=>{haptic();window.__dl&&window.__dl.open(x);}},
      el("div",{class:"wtop"},el("b",{class:"wname"+(nm?" cpy":""),text:title,onclick:nm?(e=>{e.stopPropagation();copyName(nm);}):null}),el("span",{class:"wstage",text:x.stage}),el("span",{class:"wchev",text:"›"})),
      who?el("div",{class:"wsub",text:who}):null,
      el("div",{class:"wrow"},offer?el("span",{class:"wchip gold",text:offer}):null,
        el("span",{class:"wchip "+lc,text:"💬 "+lastTxt}),
        x.since?el("span",{class:"wchip",text:"in stage "+wAge(x.since).replace(" ago","")}):null,
        snz?el("span",{class:"wchip",text:"⏸ waiting"}):null),
      x.body?el("div",{class:"wmsg",text:(x.dir==="inbound"?"They: ":"Us: ")+x.body}):null,
      el("div",{class:"wnext",text:"→ "+(x.dir==="inbound"&&x._lv===2?"Reply – they're waiting on you":(W_NEXT[x.stage]||x.stage))}),
      x._lv?el("button",{type:"button",class:"wsnz",onclick:e=>{e.stopPropagation();wSnooze(x);}},"✓ No reply needed – we're waiting"):null);};
  const hot=D.filter(x=>x._lv>0),ok=D.filter(x=>!x._lv);
  if(hot.length){list.append(el("div",{class:"wsec",text:`Needs attention · ${hot.length}`}));hot.forEach(x=>list.append(card(x)));}
  if(ok.length){list.append(el("div",{class:"wsec",text:`On track · ${ok.length}`}));ok.forEach(x=>list.append(card(x)));}
}
function renderDeals(){
  _dopen();
  $("whoSeg").hidden=true;$("botChips").hidden=true;
  $("sub").textContent=S.lastLoad?`${S.me} · updated ${longTime(S.lastLoad)}`:S.me;
  const list=$("list");list.replaceChildren();
  const D=(S.deals||[]).filter(r=>r.status!=="Resolved");
  /* Irwin, Dec 6 2026 12:29 AM: "It should go into the deals tab, and it should say build landing page … a section with pending landing pages ready to approve … Once approved the deal goes into the list of deals that we are marketing. … use actual words like how our inboxes look." */
  renderLp(list);
  list.append(el("div",{class:"dhdr"},el("span",{text:"Marketing"}),D.length?el("small",{text:String(D.length)}):null));
  if(!D.length){list.append(el("div",{class:"dnone dpad",text:"No deals being marketed yet. Approved landing pages show up here with their walkthroughs, offers and buyer feedback."}));return;}
  D.forEach(r=>{const {d,p}=dsData(r);
    const walks=(d.walks||[]).map(w=>Object.assign({},w));
    p.forEach(a=>{if(a.walk&&!walks.some(w=>w.at===a.walk.at))walks.push({at:a.walk.at,note:a.walk.note,buyers:[],pending:true});
      if(a.cancel){const w=walks.find(w=>w.at===a.cancel.at);if(w)w.cancelling=true;}});
    walks.sort((a,b)=>String(a.at).localeCompare(String(b.at)));
    const num=v=>Number(String(v==null?"":v).replace(/[^0-9.]/g,""))||0;
    const kk=v=>{const n=num(v);if(!n)return "—";return n>=1000?"$"+(Math.round(n/100)/10).toString().replace(/\.0$/,"")+"k":"$"+n;};
    const offers=(d.offers||[]).slice().sort((a,b)=>num(b.amount)-num(a.amount));
    const contract=d.contract||d.contractPrice||d.purchase||(()=>{const sh=String(d.short||"").toLowerCase();const lr=(S.rows||[]).find(x=>(d.launchId&&x.botRef==="dl-live-"+d.launchId)||(/^dl-live-/.test(x.botRef||"")&&sh&&String(x.property||"").toLowerCase().includes(sh)));const m=lr&&String(lr.details||"").match(/contract\s*\$([\d,]+)/i);return m?m[1]:"";})();
    const DONE=/^(completed?|walked|showed|done|attended)$/i;const now=new Date();
    let booked=0,done=0;walks.forEach(w=>{const past=(()=>{const t=new Date(String(w.at).replace(" ","T"));return !isNaN(t)&&t<now;})();
      (w.buyers||[]).forEach(b=>{if(/cancel/i.test(b.status||""))return;booked++;if(DONE.test(b.status||"")||(past&&b.status==="Confirmed"))done++;});});
    const key=r.botRef||r.id;const open=!!S.dopen[key];
    const stat=(cap,val,cls)=>el("div",{class:"dst"+(cls?" "+cls:"")},el("small",{text:cap}),el("b",{text:val}));
    const card=el("div",{class:"dcard"+(open?" open":"")});
    const head=el("div",{class:"dhead",onclick:()=>{haptic();S.dopen[key]=!open;if(!S.dopen[key])delete S.dopen[key];try{localStorage.setItem("hbp-dopen",JSON.stringify(S.dopen));}catch(e){}renderList();}},
      el("h3",{},d.short||r.property||r.lead||"Deal"),el("span",{class:"dchev",text:open?"Hide":"Details"}));
    const grid=el("div",{class:"dgrid"},
      stat("Contract",kk(contract),"gold"),stat("Asking",kk(d.asking)),
      stat("Offers",String(offers.length)),stat("Top offer",offers.length?kk(offers[0].amount):"—","gold"),
      stat("Walkthroughs",booked+" booked · "+done+" done","wide"));
    grid.onclick=head.onclick;
    /* Irwin, Dec 8 2026 3:17 PM: "Harrison in the deals tab should say assigned contingent. And Princton should say negotiating seller. That way we know whats going on with the deal" – the card's stage shows under the title */
    const stg=String(d.stage||d.status||"").trim();
    const stgEl=stg?el("div",{},el("span",{class:"dstage"+(/negotiat|renegotiat/i.test(stg)?" neg":/assigned|contract|contingent|closing/i.test(stg)?" con":""),text:stg})):null;
    card.append(head,stgEl,grid);
    if(isDispo()&&!open)card.append(el("div",{class:"dacts"},d.link?el("a",{class:"dlink",href:d.link,target:"_blank",rel:"noopener",onclick:e=>e.stopPropagation()},"View landing page"):el("span"),el("button",{class:"dbtn",type:"button",onclick:e=>{e.stopPropagation();openWalkAdd(r);}},"Book walkthrough")));
    if(open){
      card.append(el("div",{class:"dsub"},d.address?el("span",{text:d.address}):null,
        d.link?el("a",{href:d.link,target:"_blank",rel:"noopener",text:"View landing page"}):null,
        d.updated?el("span",{text:"updated "+shortTime(d.updated)}):null));
      const notes=(d.prices||[]).map(o=>({name:o.name,quote:o.quote,price:o.price,at:o.at})).concat((d.notes||[]).map(o=>({name:o.name,quote:o.quote||o.note||o.text,price:o.price,at:o.at})));
      notes.sort((a,b)=>String(b.at||"").localeCompare(String(a.at||"")));
      card.append(el("div",{class:"dsec",text:`What buyers are saying${notes.length?" · "+notes.length:""}`}));
      if(!notes.length)card.append(el("div",{class:"dnone",text:"Nothing yet"}));
      notes.forEach(o=>card.append(el("div",{class:"dline"},el("span",{},o.name?nm(o.name):"Buyer",el("span",{class:"q",text:(o.quote?"“"+o.quote+"”":"")+(o.at?" · "+shortTime(o.at):"")})),o.price?el("span",{class:"damt",text:"would pay "+money(o.price)}):null)));
      card.append(el("div",{class:"dsec",text:"Walkthroughs"}));
      if(!walks.length)card.append(el("div",{class:"dnone",text:"No walkthrough time yet – add one once the seller confirms."}));
      walks.forEach(w=>{const ppl=(w.buyers||[]).filter(b=>!/cancel/i.test(b.status||""));
        card.append(el("div",{class:"dslot"},
          el("div",{class:"dtime"},el("span",{},fmtWalk(w.at)+" ",w.note?el("small",{text:"· "+w.note}):null),
            w.pending?el("span",{class:"dpend",text:"saving…"}):w.cancelling?el("span",{class:"dpend",text:"cancelling…"}):
            (isDispo()?el("button",{class:"dx",type:"button",onclick:()=>dsSave(r,{cancel:{at:w.at}},"Cancelling that time")},"Cancel"):null)),
          el("div",{class:"dppl"},...(ppl.length?ppl.map(b=>{const ok=b.status==="Confirmed"||DONE.test(b.status||"");return el("span",{class:"dp"+(ok?" ok":"")},nm(b.name),(DONE.test(b.status||"")?el("small",{text:" · walked"}):ok?el("small",{text:" · confirmed"}):null));}):[el("span",{class:"dnone",text:"No buyers booked yet"})]))));});
      const wt=(d.waiting||[]);if(wt.length)card.append(el("div",{class:"dslot"},el("div",{class:"dtime"},el("span",{},"Want to walk – no time yet ",el("small",{text:"· add a time and I'll book them"}))),el("div",{class:"dppl"},...wt.map(b=>el("span",{class:"dp"},nm(b.name))))));
      if(isDispo())card.append(el("button",{class:"dadd",type:"button",onclick:()=>openWalkAdd(r)},"+ Add walkthrough time"));
      card.append(el("div",{class:"dsec",text:`Offers – highest first${offers.length?" · "+offers.length:""}`}));
      if(!offers.length)card.append(el("div",{class:"dnone",text:"No offers yet"}));
      offers.forEach(o=>card.append(el("div",{class:"dline"},el("span",{},o.name?nm(o.name):"Buyer",el("span",{class:"q",text:[shortTime(o.at),o.status,o.note].filter(Boolean).join(" · ")})),el("span",{class:"damt",text:money(o.amount)}))));
    }
    list.append(card);});
}
/* Landing pages the Dispo Launch bot built and is holding for Irwin's OK (Inbox rows with bot ref "dl-need-review-<deal>").
   Approve → the bot adds the buyers to Dispo, sends the launch texts and the deal moves to Marketing.
   Needs a correction → his note goes to the bot, it fixes the page and puts it back here. */
function renderLp(list){
  const L=S.launcher,building=!!(L&&L.status==="Decided");
  const P=(S.lp||[]).slice().sort((a,b)=>String(b.created).localeCompare(String(a.created)));
  /* Irwin, Dec 12 2026 3:45 PM: "Remove the button in the inbox" – landing pages now build on their own when a deal moves to Ready To Market (server rtmAutoLaunch_). */
  list.append(el("div",{class:"dhdr"},el("span",{text:"Landing pages to approve"}),P.length?el("small",{text:String(P.length)}):null));
  if(building)list.append(el("div",{class:"dnone dpad",text:"Building landing pages for the deals in Ready To Market. They'll show up here to review in about 30 minutes."}));
  if(!P.length&&!building){list.append(el("div",{class:"dnone dpad",text:"Nothing waiting. Move a deal to Ready To Market in GHL and its landing page builds on its own."}));return;}
  P.forEach(r=>{
    const addr=String(r.property||r.headline||"").replace(/^review landing page – /i,"")||"Landing page";
    const lines=String(r.details||"").split(/\n+/).map(x=>x.replace(/^[•\-\s]+/,"").trim()).filter(Boolean);
    const fixed=(String(r.note||"").match(/→\s*fixed:\s*(.+)$/i)||[])[1];
    const card=el("div",{class:"dcard lp"});
    card.append(el("div",{class:"dhead"},r.link?el("a",{class:"lpaddr",href:r.link,target:"_blank",rel:"noopener"},addr):el("h3",{text:addr}),
      el("span",{class:"lpstat"+(r.status==="Decided"?" busy":""),text:r.status==="Decided"?(r.decision==="Approve"?"Approved":r.decision==="Skip"?"On hold":"Fixing"):fixed?"Fixed – review again":"Ready to review"})));
    card.append(el("div",{class:"dsub"},r.link?el("a",{class:"dlink",href:r.link,target:"_blank",rel:"noopener"},"Open landing page"):null,r.lead?el("span",{text:"Seller: "+r.lead}):null));
    if(lines.length)card.append(el("div",{class:"lplines"},...lines.map(x=>el("div",{text:x}))));
    if(fixed)card.append(el("div",{class:"lpfix"},el("b",{text:"Last correction: "}),String(r.note).replace(/\s*→\s*fixed:.*$/i,""),el("br"),el("b",{text:"Fixed: "}),fixed));
    if(r.status==="Decided"){card.append(el("div",{class:"dnone",text:r.decision==="Approve"?"Adding the buyers to Dispo and sending the launch texts. It moves to Marketing when done.":r.decision==="Skip"?"Page kept, nothing sent.":"Correction sent: “"+(r.note||"")+"”. I'll fix the page and put it back here."}));}
    else if(isDispo()){
      const acts=el("div",{class:"lpbtns full"},el("button",{class:"dbtn",type:"button",onclick:()=>lpFix(r,card)},"Needs correction"),
          el("button",{class:"dbtn gold",type:"button",onclick:()=>{if(!S.isOwner){toast("Only Irwin can approve a launch");return;}decide(r,"Approve","");}},"Approve"));
      card.append(acts);}
    list.append(card);});
}
function lpFix(r,card){
  haptic();
  if(card.querySelector(".lpform"))return;
  const ta=el("textarea",{rows:"3",placeholder:"What needs to change? e.g. use the front photo as the cover, change the price to $95,000, fix the bed count"});
  const send=el("button",{class:"dbtn gold",type:"button",onclick:()=>{const t=ta.value.trim();if(!t){ta.focus();return;}decide(r,"Note",t);}},"Send correction");
  const f=el("div",{class:"lpform"},ta,el("div",{class:"lpbtns"},el("button",{class:"dbtn",type:"button",onclick:()=>f.remove()},"Cancel"),send));
  card.append(f);setTimeout(()=>ta.focus(),50);
}
async function dsSave(r,add,msg){
  haptic();
  let adds=[];if(r.status==="Decided"){try{adds=((JSON.parse(r.note||"{}").ds)||{}).adds||[];}catch(e){adds=[];}}
  adds=adds.concat([Object.assign(add,{by:S.me,ts:nowT()})]);
  const note=JSON.stringify({ds:{adds}});const expect={status:r.status,draft:r.draft,amount:r.amount};
  const old={status:r.status,note:r.note,decision:r.decision};
  Object.assign(r,{status:"Decided",decision:"Note",note,decidedBy:S.me,decidedAt:nowT()});renderList();
  try{const res=await run("decide",INIT,r.id,"Note",note,expect);
    if(res&&res.ok===false){Object.assign(r,old);renderList();haptic("err");toast("Not saved – refresh and try again");return false;}
    haptic("ok");toast(msg+" – buyers get booked by text");return true;}
  catch(e){Object.assign(r,old);renderList();haptic("err");toast("Couldn't save – try again");return false;}
}
function openWalkAdd(r){
  haptic();const {d}=dsData(r);
  const day=el("input",{type:"date"}),time=el("input",{type:"time",value:"14:00",step:"900"}),note=el("input",{type:"text",placeholder:"e.g. lockbox on side door, 30 min"});
  const t=new Date(Date.now()+86400000);try{day.value=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Toronto"}).format(t);}catch(e){}
  const go=el("button",{class:"go",type:"button"},"Add time");const close=()=>sh.remove();
  go.onclick=async()=>{if(!day.value||!time.value){toast("Pick a day and time");return;}
    {const tk=dsDayTaken(r,`${day.value} ${time.value}`);if(tk){haptic("err");toast(`That day already has a walkthrough at ${fmtWalk(tk).split(" · ")[1]} – everyone walks together`);return;}}go.disabled=true;go.textContent="Saving…";
    const ok=await dsSave(r,{walk:{at:`${day.value} ${time.value}`,note:note.value.trim()}},"Walkthrough time added");if(ok)close();else{go.disabled=false;go.textContent="Add time";}};
  const sh=el("div",{class:"lsheet",onclick:e=>{if(e.target===sh)close();}},el("div",{class:"card"},
    el("h2",{text:"🗓 Walkthrough – "+(d.short||r.property||"")}),
    el("p",{text:"Add a time once the seller has confirmed it. I'll text interested buyers to book into it and show who's coming here."}),
    el("label",{text:"Day"}),day,el("label",{text:"Time"}),time,el("label",{text:"Note for buyers (optional)"}),note,
    el("div",{class:"row"},el("button",{class:"cancel",type:"button",onclick:close},"Cancel"),go)));
  document.body.append(sh);
}
function renderReports(){
  $("whoSeg").hidden=true;$("botChips").hidden=true;
  const list=$("list");list.replaceChildren();
  const R=S.reports||[];
  /* Irwin, Nov 19 2026: "Reports viewing in the inbox don't clear them in the chat" – looking at the Reports list clears their Telegram pings */
  if(S.isOwner&&INIT){let sent={};try{sent=JSON.parse(localStorage.getItem("hbp-rs")||"{}")||{};}catch(e){}const nw=R.map(r=>r.id).filter(id=>!sent[id]);
    if(nw.length){run("reportsSeen",INIT,nw).then(x=>{if(x&&x.ok){nw.forEach(id=>sent[id]=1);const ks=Object.keys(sent);if(ks.length>200)ks.slice(0,ks.length-200).forEach(k=>delete sent[k]);try{localStorage.setItem("hbp-rs",JSON.stringify(sent));}catch(e){}}}).catch(()=>{});}}
  /* Irwin, Dec 17 2026 11:11 PM: "For the reports I need a month view so I can see the entire month numbers currently and past months as well. Same for yearly view" – Weekly | Monthly | Yearly */
  const V=S.rpV=S.rpV||"Weekly";
  const vseg=el("div",{class:"rpvseg",role:"tablist"});["Weekly","Monthly","Yearly"].forEach(k=>vseg.append(el("button",{type:"button","aria-pressed":String(V===k),onclick:()=>{if(S.rpV===k)return;S.rpV=k;haptic&&haptic();renderReports();}},k)));
  list.append(vseg);
  if(V!=="Weekly"){const P=R.filter(r=>r.bot===V).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
    if(!P.length){list.append(el("div",{class:"empty"},el("strong",{text:`No ${V.toLowerCase()} reports yet`}),V==="Monthly"?"Every month since June shows here, with this month's numbers so far.":"Each year's numbers, month by month added up, show here."));return;}
    const MN2=["January","February","March","April","May","June","July","August","September","October","November","December"];const cur=new Date();
    let lastY="";P.forEach(r=>{const y=String(r.date).slice(0,4),m=+String(r.date).slice(5,7);
      if(V==="Monthly"&&y!==lastY){lastY=y;list.append(el("div",{class:"sect",text:y}));}
      const live=V==="Monthly"?(+y===cur.getFullYear()&&m===cur.getMonth()+1):(+y===cur.getFullYear());
      list.append(el("button",{class:"row",type:"button",onclick:()=>window.__rp&&window.__rp.open(r.id)},el("span",{class:"dot"},null),
        el("span",{class:"av",text:V==="Monthly"?MN2[m-1].slice(0,3):y.slice(2)}),
        el("span",{class:"rtext"},el("span",{class:"rline"},el("span",{class:"rname",text:(V==="Monthly"?MN2[m-1]+" "+y:y)+(live?" · so far":"")}),el("span",{class:"rtime",text:live?"updated "+shortTime(r.created):""})),
          el("span",{class:"rprev",text:(r.kpis||[]).map(k=>`${k.label} ${k.unit==="$"?"$"+Number(k.value||0).toLocaleString("en-US"):k.value}${k.unit&&k.unit!=="$"?k.unit:""}`).join(" · ")}),null)));});
    const ord=P.map(r=>r.id);window.__rpOrder=()=>ord;window.__rpNextOpen=()=>null;return;}
  const RW=R.filter(r=>!r.bot||r.bot==="Weekly");
  if(!RW.length){list.append(el("div",{class:"empty"},el("strong",{text:"No weekly reports yet"}),"Your weekly report arrives every Saturday at 9 PM."));return;}
  /* Irwin, Dec 4 2026 8:50 PM: "For reports in the inbox lets remove the daily reports. Only send reports Weekly. Organize the reports by month and by year. Give me a filter so I can select by year, month, by week in the month."
     Week N of a month = the week whose Saturday (report day) falls in that month: Saturdays on the 1st–7th are Week 1, 8th–14th Week 2, and so on. */
  const MN=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const md=d=>{const t=new Date(d+"T12:00:00");return isNaN(t)?d:MN[t.getMonth()].slice(0,3)+" "+t.getDate();};
  const R2=RW.map(r=>{const d=String(r.date||r.created||"").slice(0,10);return Object.assign({},r,{_d:d,_y:+d.slice(0,4),_m:+d.slice(5,7),_w:Math.ceil((+d.slice(8,10)||1)/7)});}).sort((a,b)=>b._d.localeCompare(a._d));
  const F=S.rpF=S.rpF||{y:"all",m:"all",w:"all"};
  const years=[...new Set(R2.map(r=>r._y))].sort((a,b)=>b-a);if(F.y!=="all"&&years.indexOf(+F.y)<0)F.y="all";
  const inY=R2.filter(r=>F.y==="all"||r._y===+F.y);
  const months=[...new Set(inY.map(r=>r._m))].sort((a,b)=>b-a);if(F.m!=="all"&&months.indexOf(+F.m)<0)F.m="all";
  const inM=inY.filter(r=>F.m==="all"||r._m===+F.m);
  const weeks=[...new Set(inM.map(r=>r._w))].sort((a,b)=>a-b);if(F.w!=="all"&&weeks.indexOf(+F.w)<0)F.w="all";
  const shown=inM.filter(r=>F.w==="all"||r._w===+F.w);
  const sel=(key,opts,lab)=>{const sl=el("select",{class:"rpsel","aria-label":lab});opts.forEach(([v,t])=>{const o=el("option",{value:String(v),text:t});if(String(F[key])===String(v))o.selected=true;sl.append(o);});
    sl.addEventListener("change",()=>{F[key]=sl.value;if(key==="y"){F.m="all";F.w="all";}if(key==="m")F.w="all";haptic&&haptic();renderReports();});return sl;};
  list.append(el("div",{class:"rpfil"},sel("y",[["all","All years"]].concat(years.map(y=>[y,String(y)])),"Year"),sel("m",[["all","All months"]].concat(months.map(m=>[m,MN[m-1]])),"Month"),sel("w",[["all","All weeks"]].concat(weeks.map(w=>[w,"Week "+w])),"Week of the month")));
  if(!shown.length){list.append(el("div",{class:"empty"},el("strong",{text:"No reports for this filter"})));return;}
  const ord=shown.map(r=>r.id);window.__rpOrder=()=>ord;
  window.__rpNextOpen=(cur,skip)=>{const byId={};(S.reports||[]).forEach(r=>byId[r.id]=r);const i=ord.indexOf(cur);const after=ord.slice(i+1).concat(ord.slice(0,Math.max(0,i)));return after.find(id=>Number((byId[id]||{}).open)>0&&!(skip&&skip.has(id)))||null;};
  let lastHead="";
  shown.forEach(r=>{const head=MN[r._m-1]+" "+r._y;if(head!==lastHead){lastHead=head;list.append(el("div",{class:"sect",text:head}));}
    list.append(el("button",{class:"row",type:"button",onclick:()=>window.__rp&&window.__rp.open(r.id)},
      el("span",{class:"dot"},null),
      el("span",{class:"av",text:"W"+r._w}),
      el("span",{class:"rtext"},el("span",{class:"rline"},el("span",{class:"rname",text:`Week ${r._w}`+(r.from?` · ${md(r.from)} – ${md(r._d)}`:` · week ending ${md(r._d)}`)}),el("span",{class:"rtime",text:shortTime(r.created)})),
        el("span",{class:"rprev",text:(r.kpis||[]).map(k=>`${k.label} ${k.unit==="$"?"$"+Number(k.value||0).toLocaleString("en-US"):k.value}${k.unit&&k.unit!=="$"?k.unit:""}`).join(" · ")}),
        null)));});
}
function renderList(){
  modeSeg();
  launchBtn();
  if(S.mode==="reports"){renderReports();return;}
  if(S.mode==="deals"){renderDeals();return;}
  if(S.mode==="watch"){renderWatch();return;}
  /* Irwin, Nov 12 4:58 PM: "For now I will handle all the tasks. Lets remove Dandy for now" – Irwin sees every task in one list. */
  const w=S.isOwner?"all":(S.who||"dandy");$("whoSeg").hidden=!!S.isOwner;
  $("sub").textContent=S.lastLoad?`${S.me} · updated ${longTime(S.lastLoad)}`:S.me;
  const seg=$("whoSeg");seg.replaceChildren();
  const cnt=k=>S.rows.filter(r=>r.status==="Open"&&forMatch(r,k)).length;
  (SOLO?[["irwin","Irwin"]]:[["irwin","Irwin"],["dandy","Dandy"],["all","Everyone"]]).forEach(([k,l])=>seg.append(el("button",{type:"button","aria-pressed":String(w===k),onclick:()=>{S.who=k;save();render();}},`${l} (${cnt(k)})`)));
  const bots=[...new Set(S.rows.map(r=>r.bot).filter(Boolean))].sort();
  /* Irwin, Nov 13 11:08 PM: "Remove the desk filter. I have the master account so I will always view all desks." (new hires will later see only their role's tasks) */
  const bc=$("botChips");bc.replaceChildren();bc.hidden=true;void bots;
  const list=$("list");list.replaceChildren();
  if(S.error)list.append(errorBox(S.error));
  const s=scope();const open=openQueue();
  const fyi=s.filter(r=>r.status==="FYI").sort((a,b)=>sortKey(b.created).localeCompare(sortKey(a.created)));
  const dec=s.filter(r=>r.status==="Decided").sort((a,b)=>sortKey(b.decidedAt).localeCompare(sortKey(a.decidedAt)));
  if(!open.length&&!fyi.length&&!S.error&&!(S.uw||[]).length){list.append(el("div",{class:"empty"},el("strong",{text:"All caught up"}),"When a bot needs you, it shows up here like a new message."));return;}
  const section=(label,rows,unread)=>{if(!rows.length)return;list.append(el("div",{class:"sect",text:label}));rows.forEach(r=>list.append(rowEl(r,unread)));};
  const uws=(S.uw||[]).filter(u=>!/^(drafting|error|stopped)/i.test(String(u.status||"").trim())).sort((x,y)=>String(y.created||"").localeCompare(String(x.created||"")));
  const uwOpen=uws.filter(u=>!uwPost(u.status)),uwDone=uws.filter(u=>uwPost(u.status));
  if(uwOpen.length){list.append(el("div",{class:"sect",text:`Underwriting to review · ${uwOpen.length}`}));uwOpen.forEach(u=>list.append(uwRow(u)));}
  section(`Needs a reply · ${open.length}`,open,true);
  section("FYI",fyi,false);
  if(dec.length)list.append(el("div",{class:"hint",style:"padding:14px 0 4px;text-align:center",text:`${dec.length} decided – the bots are on ${dec.length>1?"them":"it"}`}));
  if(uwDone.length){list.append(el("div",{class:"sect",text:"Approved underwriting · deals"}));uwDone.forEach(u=>list.append(uwRow(u)));}
}
/* underwriting deal stage → colour (Irwin: Approved yellow, Sent green, Negotiating orange, Accepted green, Declined red) */
const UWC={approved:"#cfae78",sent:"#30d158",negotiating:"#ff9f0a",accepted:"#30d158",declined:"#ff453a","change requested":"#ff9f0a",passed:"#9aa69c","waiting on photos":"#ff9f0a","waiting on info":"#ff9f0a",draft:"#9aa69c"};
function uwColor(st){const k=String(st||"Draft").toLowerCase().trim();return UWC[k]||(/declin|dead|pass/.test(k)?UWC.declined:/negot|counter/.test(k)?UWC.negotiating:/accept|contract/.test(k)?UWC.accepted:/sent/.test(k)?UWC.sent:/approv/.test(k)?UWC.approved:"#9aa69c");}
function uwPost(st){return /approv|sent|negotiat|accept|declin|pass|waiting/i.test(String(st||""));}
window.__uwColor=uwColor;window.__uwPost=uwPost;
window.__uwQueue=()=>(S.uw||[]).filter(u=>/^draft$/i.test(String(u.status||"Draft").trim()||"Draft")).sort((x,y)=>String(y.created||"").localeCompare(String(x.created||""))).map(u=>u.id);
function kfmt(n){if(n===""||n==null)return"–";const x=Number(n);if(!isFinite(x))return"–";const a=Math.abs(x),t=a>=1000?"$"+(Math.round(a/100)/10)+"k":"$"+a;return x<0?"−"+t:t;}
/* Irwin, Nov 15 2026 5:25 PM: "Please add the sellers name in the underwriting title below the address in the task view and main view. Make it also able to copy" */
function uwPerson(u,data){
  const d=data||{},aq=/^aq/i.test(String((u&&u.bot)||d.bot||""));
  const ids=(u&&u.inboxIds)||d.inboxIds||[];
  const lead=(S.rows||[]).filter(r=>ids.indexOf(r.id)>=0).map(r=>String(r.lead||"").replace(/\s*\([^)]*\)/g,"").trim()).find(x=>x&&isName(x.split(/\s*[,/&+]\s*|\s+and\s+/)[0]));
  const fromNotes=(()=>{const n=((d.subject||{}).notes||[]).join("\n");const m=n.match(/(?:seller(?: lead)?|owner)[^A-Za-z]{0,4}:?\s*([A-Z][a-z'’-]+(?:\s+[A-Z][a-z'’.-]+){1,2})/);return m?m[1]:"";})();
  const c=d.contact||{};const name=aq?(d.seller&&d.seller.name)||lead||fromNotes||c.name||"":(c.name||lead||"");
  return name?{name:name.split(/\s*[,/&+]\s*|\s+and\s+/)[0].trim(),label:aq?"Seller":"Agent"}:null;}
function uwRow(u){
  return el("button",{class:"row",type:"button",onclick:()=>window.__uw&&window.__uw.open(u.id)},
    el("span",{class:"dot"},!uwPost(u.status)?el("i",{style:"background:#cfae78"}):null),
    u.photo?el("img",{class:"av uwav",src:u.photo,alt:"",referrerpolicy:"no-referrer"}):el("span",{class:"av offer",text:"UW"}),
    el("span",{class:"rtext"},
      el("span",{class:"rline"},el("span",{class:"rname",text:String(u.address||"").split(",")[0]}),el("span",{class:"rtime",style:`color:${uwColor(u.status)};font-weight:600`,text:u.status||"Draft"})),
      (p=>p?el("span",{class:"rprev uwwho"},p.label+": ",nm(p.name)):null)(uwPerson(u)),
      el("span",{class:"rprev",text:[u.type,u.grade&&u.grade!=="unknown"?"Grade "+u.grade:"",u.comps?u.comps+" comps":""].filter(Boolean).join(" · ")}),
      el("span",{class:"rtag"},el("b",{text:`ARV ${kfmt(u.arv)} · Rehab ${kfmt(u.rehab)} · `}),el("span",{class:Number(u.max)<0?"negt":"",text:`MIN ${kfmt(u.min)} / MAX ${kfmt(u.max)}`}))));
}

/* Irwin, Nov 14 2026 9:51 AM: "Make it so that every name that's in GHL that is referenced in the Telegram app is clickable. And when clicked the full name is copied automatically. So it's easy to find them in GHL" */
(function(){try{const st=document.createElement("style");st.textContent=".cpy{cursor:copy;color:#2f6b50 !important;text-decoration:none;-webkit-tap-highlight-color:transparent}.cpy:active{opacity:.6}";document.head.appendChild(st);}catch(e){}})();
function copyName(t){t=String(t||"").trim();if(!t)return;
  const done=()=>{try{haptic("ok");}catch(e){}toast(`Copied “${t}”`);};
  const legacy=()=>{try{const a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);const ok=document.execCommand("copy");a.remove();ok?done():toast(t);}catch(e){toast(t);}};
  try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,legacy);else legacy();}catch(e){legacy();}}
/* Irwin, Nov 14 9:55 AM: "make sure it's only names. The '42 no answer buyers' should not be able to be copied" */
const NOT_NAME=/\b(buyers?|sellers?|agents?|realtors?|leads?|owners?|tenants?|investors?|people|contacts?|list|block|group|team|no|answer|all|unknown|bot|desk|call|calls|llc|inc|properties|property|homes?|street|st|ave|avenue|rd|road|dr|drive|blvd)\b/i;
function isName(t){t=String(t||"").trim();if(t.length<2||t.length>40||/\d|@|[\/|:#$%&+=()]/.test(t))return false;const w=t.split(/\s+/);if(w.length>4)return false;if(NOT_NAME.test(t))return false;return w.every(x=>/^[A-Z\u00C0-\u00DE][A-Za-z\u00C0-\u00FF'’.-]*$/.test(x));}
/* Irwin, Nov 17 2026: "It still takes a little long when I try to open a task" – the name list was rebuilt (every deal card re-read) for every line of every task; now it's built once per data load */
let _knC={rows:null,deals:null,lead:null,v:null};
function knownNames(r){if(!(_knC.rows===S.rows&&_knC.deals===S.deals)){_knC={rows:S.rows,deals:S.deals,v:knownNames0(null),by:{}};}
  const lead=r&&r.lead||"";if(_knC.by[lead])return _knC.by[lead];let out=_knC.v;
  if(r&&isName(r.lead)){const f=String(r.lead).trim().split(/\s+/)[0];if(f.length>=3&&out.indexOf(f)<0)out=out.concat([f]).sort((a,b)=>b.length-a.length);}
  return _knC.by[lead]=out;}
let _reC={L:null,re:null};
function namesRe(L){if(_reC.L===L)return _reC.re;const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");const re=new RegExp("(^|[^A-Za-z\u00C0-\u00FF])("+L.map(esc).join("|")+")(?![A-Za-z\u00C0-\u00FF])","g");_reC={L,re};return re;}
function knownNames0(r){const set=new Set();const add=n=>{n=String(n||"").trim();if(isName(n)&&n.split(/\s+/).length>=2)set.add(n);};
  (S.rows||[]).forEach(x=>{add(x.lead);String(x.lead||"").split(/\s*(?:\/|,|&|\+|\band\b)\s*/).forEach(add);});
  (S.deals||[]).forEach(x=>{try{const d=JSON.parse(x.details||"{}")||{};[].concat(d.prices||[],d.notes||[],d.offers||[],d.waiting||[]).forEach(o=>add(o&&o.name));(d.walks||[]).forEach(w=>(w.buyers||[]).forEach(b=>add(b&&b.name)));}catch(e){}});
  const out=[...set];if(r&&isName(r.lead)){const f=String(r.lead).trim().split(/\s+/)[0];if(f.length>=3&&out.indexOf(f)<0)out.push(f);}
  return out.sort((a,b)=>b.length-a.length);}
/* text → nodes with every known name tappable (blue, copies the full name; a lone first name copies the lead's full name) */
/* Irwin, Nov 14 10:04 AM: "It missed Anil … make sure it doesn't miss any names" – names were only matched against known leads/buyers, so a buyer
   mentioned only in a bot's note (Anil Samaroo) stayed plain. Now any run of 2–3 capitalised words that reads like a person's name is tappable too,
   while places, streets, bots, stages and team words are never treated as names. */
const NN_STOP=new Set(("Saint St Ave Avenue Street Rd Road Dr Drive Blvd Boulevard Ct Court Ln Lane Pl Place Way Pkwy Parkway Hwy Heights Park Lake Erie Hill Hills Village City County Township Ohio Cleveland Cuyahoga Euclid Lakewood Garfield Maple Bedford Olmsted Parma Shaker Akron Alliance Geneva Glenville Harvard Kinsman Union Broadway Fleet "+
 "North South East West Upper Lower New Old Big Little Great "+
 "No Answer Yes Done Skip Change Approve Approved Review Call Calls Text Texts Offer Offers Note Notes Map Seller Sellers Buyer Buyers Agent Agents Realtor Realtors Lead Leads Deal Deals Hold Flip Max Min Final Best Cash Contract Closing Title Earnest Walkthrough Walkthroughs Proof Funds "+
 "Irwin Dandy Claude Bot Bots Desk Dispo Acquisition Acquisitions Underwriting Inbox Telegram Partner Outreach Listing Listings Report Reports Actions Action Launch Pipeline Stage Nurture Warm Lost Booked Show Negotiating Renegotiate Accepted Sent Draft Drafting Stopped Passed Open Resolved Decided Sequence Wake KPI KPIs "+
 "Zillow Redfin Realtor InvestorBase Mercury DocuSign Google Gmail Drive Sheets Apify Claude HomeBuyer Plus Home Buyer Homes Properties Property Investments Capital Group Holdings Realty Team Inc Company "+
 "Monday Tuesday Wednesday Thursday Friday Saturday Sunday Today Tomorrow Yesterday January February March April May June July August September October November December Jan Feb Mar Apr Jun Jul Aug Sep Sept Oct Nov Dec "+
 "The This That These Those Most Some All Any Each Every Most Many Few Please Thanks Thank Hi Hello Hey Dear Regards Best Sincerely Mr Mrs Ms Dr Sir Madam He She They We You It His Her Their Our And Or But If When Then After Before Also Still Just Only Not").split(/\s+/));
const NN_STREET=/^(st|street|ave|avenue|rd|road|dr|drive|blvd|boulevard|ct|court|ln|lane|pl|place|way|pkwy|parkway|hwy|ter|terrace|cir|circle)\.?$/i;
function detectNames(text){const out=[],re=/[A-Za-z\u00C0-\u00FF][A-Za-z\u00C0-\u00FF'’-]*|\d+|[^\sA-Za-z\u00C0-\u00FF\d]+/g;const tk=[];let m;
  while((m=re.exec(text)))tk.push({w:m[0],s:m.index,e:m.index+m[0].length});
  const isCap=w=>/^[A-Z\u00C0-\u00DE](?=.*[a-z\u00DF-\u00FF])[A-Za-z\u00C0-\u00FF'’-]+$/.test(w)&&!NN_STOP.has(w.replace(/['’]s$/,""));
  for(let i=0;i<tk.length;){if(!isCap(tk[i].w)){i++;continue;}
    let j=i;while(j+1<tk.length&&isCap(tk[j+1].w)&&/^\s+$/.test(text.slice(tk[j].e,tk[j+1].s))&&text.slice(tk[j].e,tk[j+1].s).indexOf("\n")<0)j++;
    const n=j-i+1,prev=tk[i-1],next=tk[j+1];
    const afterNum=prev&&/^\d+$/.test(prev.w)&&/^\s+$/.test(text.slice(prev.e,tk[i].s));
    const beforeStreet=next&&NN_STREET.test(next.w)&&/^\s+$/.test(text.slice(tk[j].e,next.s));
    if(n>=2&&n<=3&&!afterNum&&!beforeStreet){const nm2=text.slice(tk[i].s,tk[j].e).replace(/['’]s$/,"");if(isName(nm2))out.push([tk[i].s,tk[i].s+nm2.length,nm2]);}
    i=j+1;}
  return out;}
/* text → nodes with every name tappable (blue, copies the full name; a lone first name of this task's lead copies the lead's full name) */
function withNames(text,r){text=String(text==null?"":text);if(!text)return [text];
  const full=r&&isName(r.lead)?String(r.lead).trim():"";const hits=[];
  const L=knownNames(r);if(L.length){const re=namesRe(L);re.lastIndex=0;let m;
    while((m=re.exec(text))){const st=m.index+m[1].length;hits.push([st,st+m[2].length,m[2]]);re.lastIndex=st+m[2].length;}}
  detectNames(text).forEach(h=>{if(!hits.some(k=>h[0]<k[1]&&k[0]<h[1]))hits.push(h);});
  /* a first name on its own ("Anil said…") copies that person's full name when the first name points to exactly one known person */
  const firsts={};L.concat(hits.map(h=>h[2])).forEach(n=>{const p=String(n).split(/\s+/);if(p.length<2)return;const f=p[0];if(f.length<3||NN_STOP.has(f))return;firsts[f]=firsts[f]&&firsts[f]!==n?"!":n;});
  Object.keys(firsts).forEach(f=>{const fn=firsts[f];if(fn==="!")return;const re=new RegExp("(^|[^A-Za-z\u00C0-\u00FF])("+f.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![A-Za-z\u00C0-\u00FF])","g");let m;
    while((m=re.exec(text))){const st=m.index+m[1].length,en=st+f.length;if(!hits.some(k=>st<k[1]&&k[0]<en))hits.push([st,en,f,fn]);}});
  hits.sort((a,b)=>a[0]-b[0]);const out=[];let last=0;
  hits.forEach(([st,en,n,fn])=>{if(st<last)return;if(st>last)out.push(text.slice(last,st));out.push(nm(fn||(n.indexOf(" ")<0&&full&&full.indexOf(n)===0?full:n),"",n));last=en;});
  if(last<text.length)out.push(text.slice(last));return out;}
/* lead cells that hold several people ("Yadira Castro-Guzman / Pedro Diaz", "Ahmad, Greg, Majdi Azzam") – every name in them is tappable */
function leadNames(lead,cls){const t=String(lead||"").trim();if(!t)return null;if(isName(t))return nm(t,cls);
  const parts=t.split(/(\s*(?:\/|,|&|\+|\band\b)\s*)/);if(parts.length<3)return null;
  const isOne=p=>isName(p)||(/^[A-Z][a-z'’-]{2,}$/.test(p)&&!NN_STOP.has(p));
  if(!parts.some((p,i)=>i%2===0&&isOne(p.trim())))return null;
  return el("span",{class:cls||""},...parts.map((p,i)=>i%2===0&&isOne(p.trim())?nm(p.trim()):p));}
function nm(name,cls,label){const t=String(name||"").trim();if(!t||!isName(t))return el("span",{class:cls||"",text:label||t});
  return el("span",{class:(cls?cls+" ":"")+"cpy",role:"button",title:"Tap to copy the name",text:label||t,onclick:e=>{e.stopPropagation();e.preventDefault();copyName(t);}});}
function rowEl(r,unread){
  const prev=r.status==="Decided"?`You: ${r.decision}${r.note?` – ${r.note}`:""}`:(r.headline||r.message||"");
  return el("button",{class:"row"+(S.cur===r.id?" sel":""),"data-id":r.id,type:"button",onclick:()=>openThread(r.id)},
    el("span",{class:"dot"},unread?el("i"):null),
    el("span",{class:avClass(r),"aria-hidden":"true",text:initials(r)}),
    el("span",{class:"rtext"},
      el("span",{class:"rline"},(leadNames(r.lead,"rname")||el("span",{class:"rname",text:title(r)})),el("span",{class:"rtime",text:shortTime(r.created)})),
      dealOf(r)&&r.lead?el("span",{class:"rdeal",text:dealOf(r)}):null,
      el("span",{class:"rprev",text:prev}),
      el("span",{class:"rtag"},isOffer(r)&&money(r.amount)?el("b",{text:money(r.amount)+" · "}):null,`${r.bot||""}`)));
}

function openThread(id,dir){
  const fromList=S.view!=="thread";
  if(dir&&!fromList){slideTo(dir,()=>{S.cur=id;S.confirm=false;renderThread();});return;}
  S.cur=id;S.view="thread";S.confirm=false;syncBack();renderThread();
  const tv=$("threadView"),lv=$("listView"),m=$("msgs");m.style.transform="";m.style.opacity="";m.scrollTop=m.scrollHeight;
  tv.classList.remove("drag");lv.classList.remove("drag");
  requestAnimationFrame(()=>{tv.classList.remove("off");lv.classList.add("under");});
}
document.addEventListener("keydown",e=>{if(window.innerWidth<900)return;const t=e.target&&e.target.tagName;if(t==="TEXTAREA"||t==="INPUT")return;if(e.key==="Escape"&&S.view==="thread"){closeThread();return;}if((e.key==="ArrowDown"||e.key==="ArrowUp")&&S.mode!=="watch"&&S.mode!=="deals"&&S.mode!=="reports"){const q=navQueue();if(!q.length)return;let i=q.findIndex(x=>x.id===S.cur);i=e.key==="ArrowDown"?Math.min(q.length-1,i+1):Math.max(0,i<0?0:i-1);e.preventDefault();openThread(q[i].id);}});
function closeThread(){
  S.view="list";S.cur=null;syncBack();renderList();
  const tv=$("threadView"),lv=$("listView");tv.classList.remove("drag");lv.classList.remove("drag");tv.style.transform="";lv.style.transform="";lv.style.filter="";
  tv.classList.add("off");lv.classList.remove("under");
  const a=document.activeElement;if(a&&a.blur)a.blur();
}
/* iMessage-like slide between tasks: current one slides out, next slides in */
function slideTo(dir,swap,fromDx){
  const m=$("msgs"),w=m.clientWidth||360,ease="cubic-bezier(.32,.72,0,1)";
  m.style.transition=`transform .2s ${ease}, opacity .2s ease`;
  m.style.transform=`translateX(${dir>0?-w:w}px)`;m.style.opacity="0";
  setTimeout(()=>{swap();m.style.transition="none";m.style.transform=`translateX(${dir>0?w*0.35:-w*0.35}px)`;m.style.opacity="0";m.scrollTop=m.scrollHeight;void m.offsetWidth;
    m.style.transition=`transform .34s ${ease}, opacity .25s ease`;m.style.transform="translateX(0)";m.style.opacity="1";},190);
}
function step(dir,dx){const q=navQueue();const i=q.findIndex(r=>r.id===S.cur);if(i<0)return false;const j=i+dir;if(j<0||j>=q.length){toast(dir>0?"That's the last one":"That's the first one");return false;}haptic();openThread(q[j].id,dir);return true;}

/* split bot notes into readable sections: "a | b | c", new lines, and long runs of sentences */
function splitNotes(t){
  let parts=String(t||"").split(/\s*\|\s*|\n+/).map(x=>x.trim()).filter(Boolean);
  const out=[];parts.forEach(p=>{if(p.length>220){p.split(/(?<=[.!?)])\s+(?=(?:[A-Z][a-z]|[A-Z]{2,}|Irwin|Dandy|Offer|Step|MIN|MAX|ARV)\b)/).forEach(x=>out.push(x.trim()));}else out.push(p);});
  return out.filter(Boolean);
}
function notesCard(t,r){
  const c=el("div",{class:"notes"});
  splitNotes(t).forEach(p=>{const m=/^([A-Z][A-Za-z0-9 #/&'’().-]{1,38}?):\s+([\s\S]+)$/.exec(p);
    c.append(m?el("div",{class:"it"},el("span",{class:"lbl",text:m[1]}),...withNames(m[2],r)):el("div",{class:"it"},...withNames(p,r)));});
  return c;
}
function streetKey(s){return String(s||"").toLowerCase().split(",")[0].replace(/\b(street|st|avenue|ave|road|rd|drive|dr|boulevard|blvd|court|ct|lane|ln|place|pl)\b\.?/g,"").replace(/[^a-z0-9]/g,"");}
function uwFor(r){const L=S.uw||[];return L.find(u=>(u.inboxIds||[]).indexOf(r.id)>=0)||(r.property?L.find(u=>streetKey(u.address)&&streetKey(u.address)===streetKey(r.property)):null)||null;}
function onBack(){if(window.__rp&&window.__rp.isOpen()){window.__rp.close();return;}if(window.__uw&&window.__uw.isOpen()){window.__uw.close();return;}if(window.__dl&&window.__dl.isOpen()){window.__dl.close();return;}closeThread();}
/* Irwin, Dec 7 2026 10:27 AM: "When I get email in my Inbox it doesn't show me the email. Can I have the emails show? Also allow me to reply from the app?"
   Email tasks (EM-) show the whole Gmail thread and a reply box; the reply goes out from Irwin's Gmail on the same thread and closes the task. */
S.em=S.em||{};
function emName(f){f=String(f||"");const n=f.replace(/<[^>]*>/,"").replace(/"/g,"").trim();return n||f.replace(/[<>]/g,"");}
function emWhen(t){const d=new Date(t);if(isNaN(d))return"";const now=new Date();const same=d.toDateString()===now.toDateString();
  return same?d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}):d.toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"})+" · "+d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});}
function emLoad(r){const c=S.em[r.id];if(c&&(c.loading||c.at&&Date.now()-c.at<60000))return;
  S.em[r.id]=Object.assign({},c||{},{loading:1});
  run("getEmail",INIT,r.id).then(x=>{S.em[r.id]={at:Date.now(),data:(x&&x.ok)?x:null,err:(x&&!x.ok)?x.reason:null};if(S.cur===r.id&&S.view==="thread")renderThread();})
    .catch(e=>{S.em[r.id]={at:Date.now(),data:null,err:String(e&&e.message||e)};if(S.cur===r.id&&S.view==="thread")renderThread();});}
function mailBox(r){
  emLoad(r);const c=S.em[r.id]||{},d=c.data;const box=el("div",{class:"embox"});
  const gm=(String(r.details||"").match(/https:\/\/mail\.google\.com\S+/)||[])[0]||(d&&d.url);
  box.append(el("div",{class:"sec"},"Email"+(d&&d.subject?": "+d.subject:"")));
  if(d&&d.msgs&&d.msgs.length){
    const ms=d.msgs.slice(),showAll=S.emAll===r.id,list=showAll?ms:ms.slice(-3);
    if(!showAll&&ms.length>3)box.append(el("button",{class:"ttmore",type:"button",onclick:()=>{S.emAll=r.id;renderThread();}},"Show "+(ms.length-3)+" earlier email"+(ms.length-3>1?"s":"")));
    list.forEach((x,i)=>{const long=x.body.length>900,open=S.emOpen===x.id||!long;
      const card=el("div",{class:"emmsg"+(x.mine?" mine":"")},
        el("div",{class:"emhd"},el("b",{text:x.mine?"You":emName(x.from)}),el("small",{text:emWhen(x.t)})),
        el("div",{class:"emto",text:"To: "+String(x.to||"").split(",").map(emName).join(", ")+(x.cc?" · Cc: "+String(x.cc).split(",").map(emName).join(", "):"")}),
        el("div",{class:"embody",text:open?x.body:x.body.slice(0,900)+"…"}),
        long&&!open?el("button",{class:"ttmore",type:"button",onclick:()=>{S.emOpen=x.id;renderThread();}},"Show the whole email"):null,
        x.att&&x.att.length?el("div",{class:"ematt"},...x.att.map(a=>el("span",{text:"Attachment: "+a.name}))):null);
      box.append(card);});
  }else if(c.err){box.append(el("div",{class:"emmsg"},el("div",{class:"embody",text:String(r.message||"")})));
  }else box.append(el("div",{class:"emmsg"},el("div",{class:"embody",style:"opacity:.5",text:"Loading the email…"})));
  if(gm)box.append(el("a",{class:"emgm",href:gm,target:"_blank",rel:"noopener",onclick:e=>{try{if(TG&&TG.openLink){e.preventDefault();TG.openLink(gm);}}catch(x){}}},"Open in Gmail"));
  if(S.isOwner&&r.status!=="Resolved"&&d&&d.msgs&&d.msgs.length){
    const key="em-"+r.id;let draft="";try{draft=sessionStorage.getItem(key)||"";}catch(e){}
    const ta=el("textarea",{class:"emta",rows:"4",placeholder:"Reply to "+emName(d.replyTo)+"…"});ta.value=draft;
    ta.oninput=()=>{try{sessionStorage.setItem(key,ta.value);}catch(e){}};
    let all=false;const others=(d.others||[]);
    const allBtn=others.length?el("label",{class:"emall"},(()=>{const cb=el("input",{type:"checkbox"});cb.onchange=()=>{all=cb.checked;};return cb;})(),el("span",{text:"Reply all (also "+others.map(emName).join(", ")+")"})):null;
    const send=el("button",{class:"dbtn gold emsend",type:"button"},"Send reply");
    send.onclick=async()=>{const t=ta.value.trim();if(!t){ta.focus();return;}
      send.disabled=true;send.textContent="Sending…";
      try{const res=await run("replyEmail",INIT,r.id,t,all);
        if(!res||!res.ok){haptic("err");toast(res&&res.reason==="IRWIN_ONLY"?"Only Irwin can send email":"Couldn't send – try again");send.disabled=false;send.textContent="Send reply";return;}
        try{sessionStorage.removeItem(key);}catch(e){}haptic("ok");toast("Reply sent");delete S.em[r.id];
        if(res.values)S.rows=OV.rows(parse(res.values));
        const next=openQueue().find(x=>x.id!==r.id);if(S.cur===r.id){if(next)openThread(next.id,1);else closeThread();}else render();
      }catch(e){haptic("err");toast(/BAD_FN/.test(String(e&&e.message))?"Email replies switch on in a few minutes":"Couldn't send – try again");send.disabled=false;send.textContent="Send reply";}};
    box.append(el("div",{class:"emreply"},ta,allBtn,send));}
  return box;
}
function renderThread(){
  const r=S.rows.find(x=>x.id===S.cur);if(!r){closeThread();return;}
  document.querySelectorAll("#list .row[data-id]").forEach(b=>b.classList.toggle("sel",b.dataset.id===S.cur));S.curSig=JSON.stringify(r);
  const q=navQueue();const i=q.findIndex(x=>x.id===r.id);
  $("backLbl").textContent=openQueue().length?String(openQueue().length):"Inbox";
  $("pos").textContent=i>=0?`${i+1} of ${q.length}`:"";
  $("who").replaceChildren(el("span",{class:avClass(r),text:initials(r)}),(leadNames(r.lead)?el("span",{class:"n"},leadNames(r.lead),"\u00a0›"):el("span",{class:"n",text:`${title(r)} ›`})),...(dealOf(r)?[el("span",{class:"d",text:dealOf(r)})]:[]));
  const m=$("msgs");m.replaceChildren();
  m.append(el("div",{class:"stamp"},el("b",{text:r.bot||"Bot"}),` · ${r.id} · ${longTime(r.created)}`));
  if(r.property||r.phone)m.append(el("div",{class:"sys",text:[r.property,r.phone].filter(Boolean).join(" · ")}));
  if(r.headline)m.append(el("div",{class:"sys"},el("strong",{},...withNames(r.headline,r))));
  const kp=keyPoints(r);if(/^EM-/.test(r.id)||/^📧/.test(r.headline||""))kp.pts=[];/* email tasks show the email itself instead */if(kp.pts.length){m.append(el("div",{class:"sec",text:"Key points"}));const ul=el("ul",{class:"keyp"});kp.pts.forEach(p=>ul.append(el("li",{},...withNames(p,r))));m.append(ul);}
  /* Irwin, Dec 5 2026 10:49 AM: "Can you make the messages sent in the task view like how it is in the watch view?" – the lead's recent texts as chat bubbles (theirs left, ours right), oldest at the top, like the Watch deal page */
  const tt=(S.tt=S.tt||{})[r.id];
  /* Irwin, Dec 5 2026 11:56 AM: texts must show instantly – they're warmed in the background (textsWarm) and kept on the phone; while a fresh copy loads, the
     last saved texts (or the lead's message) already show in the same chat bubbles, so nothing jumps from an old layout to a new one. */
  /* not loaded yet: build the same bubbles from the task itself (the text of ours they answered + their message), so nothing changes when the real texts arrive */
  const fb=()=>{const out=[];const msg=String(r.message||"").replace(/^"|"$/g,"");const ct=Date.parse(String(r.created||"").replace(" ","T"));if(msg)out.push({t:isNaN(ct)?0:ct,dir:"inbound",body:msg});
    const mm=String(r.details||"").match(/Replying to our text \(([^)]*)\): "([^"]+)"/);if(mm)out.push({t:0,dir:"outbound",body:mm[2],when:mm[1]});return out;};
  /* Irwin, Dec 5 1:50 PM: email tasks (EM-) are not text threads – no "Texts with" section for them, so nothing appears and then changes */
  const isMail=/^(EM|RAQ)-/.test(r.id)||/^📧/.test(r.headline||""); /* Dec 7 2026: raq@ email tasks (RAQ-) are emails too */
  /* Irwin, Dec 5 3:30 PM: a bot task's "message" can be a call quote, not a text – only build placeholder bubbles for real text alerts (IL-) */
  const realTxt=/^IL-/.test(r.id)&&/They said:|Replying to our text/.test(r.details||"");
  /* Irwin, Dec 5 10:47 PM (James Phillips): the loaded texts must still show OUR text they replied to – if the server's list has no text from us, keep the "Replying to our text" bubble at the top */
  let shown=isMail?[]:(tt&&tt.msgs&&tt.msgs.length)?tt.msgs:(realTxt?fb():[]);
  if(realTxt&&tt&&tt.msgs&&tt.msgs.length&&!tt.msgs.some(x=>x.dir!=="inbound")){const o=fb().filter(x=>x.dir!=="inbound");if(o.length)shown=tt.msgs.concat(o);}
  if(shown.length){const all=shown.slice(0,S.ttMore===r.id?15:6).reverse();
    m.append(el("div",{class:"sec"},"Texts with ",leadNames(r.lead)||r.lead||"them"));
    m.append(el("div",{class:"ttx"},...all.map(x=>el("div",{class:"tb "+(x.dir==="inbound"?"in":"out")},x.call?"📞 "+x.body:x.body,el("small",{text:x.t?ttWhen(x.t):(x.when||"")})))));
    if(S.ttMore!==r.id&&shown.length>6)m.append(el("button",{class:"ttmore",type:"button",onclick:()=>{S.ttMore=r.id;renderThread();}},"Show more texts"));}
  if(!shown.length&&!isMail&&(r.phone||/conversations\/conversations\//.test(r.link||""))){m.append(el("div",{class:"sec"},"Texts with ",leadNames(r.lead)||r.lead||"them"));m.append(el("div",{class:"ttx"},el("div",{class:"tb in",style:"opacity:.45"},(tt&&tt.fresh)?"No texts with them yet":"Loading texts…")));} /* Irwin, Dec 7 2026 9:11 PM: "Thread won't load" – an empty answer said Loading forever */
  if(!isMail&&!(tt&&tt.fresh)&&(r.phone||/conversations\/conversations\//.test(r.link||""))&&INIT&&!(tt&&tt.loading)){S.tt[r.id]=Object.assign({},tt||{msgs:[]},{loading:1});
    run("getTaskTexts",INIT,r.id).then(x=>{const before=JSON.stringify((S.tt[r.id]||{}).msgs||[]);ttPut(r.id,(x&&x.msgs)||[]);if(S.cur===r.id&&(JSON.stringify(S.tt[r.id].msgs)!==before||!S.tt[r.id].msgs.length))renderThread();}).catch(()=>{if(S.tt[r.id])delete S.tt[r.id].loading;});}
  if(isMail)m.append(mailBox(r));
  if(r.details){const dt=String(r.details).replace(/^(TIMES|CARD):.*$/gm,"").split(/\n/).filter(x=>!/^\s*[•▪◦]\s+/.test(x)&&!/^\s*KEY(?: POINTS)?:/i.test(x)).join("\n").trim();if(dt){const lbl=isOffer(r)?"Underwriting & history":"All notes";if(kp.pts.length){const dd=el("details",{class:"alln"},el("summary",{text:lbl+" ›"}),notesCard(dt,r));m.append(dd);}else{m.append(el("div",{class:"sec",text:lbl}));m.append(notesCard(dt,r));}}}
  const uwr=uwFor(r);if(uwr)m.append(el("button",{class:"uwopen",type:"button",onclick:()=>window.__uw&&window.__uw.open(uwr.id)},el("span",{},el("b",{text:"Review underwriting"}),el("small",{},`Map · ${uwr.comps||""} comps · repair list`,uwr.status?el("span",{style:`color:${uwColor(uwr.status)};font-weight:600`,text:" · "+uwr.status}):null)),el("span",{class:"chev",text:"›"})));
  /* Irwin, Nov 18 2026: "If someone messages me or comments on FaceBook about the deal ... notify me in my inbox? And have it open on FaceBook to respond" – Facebook links get a big "Open in Facebook" button that leaves Telegram (openLink) so the phone hands it to the Facebook / Messenger app. */if(r.link){const fb=/(^|\.|\/)(facebook\.com|fb\.com|fb\.me|m\.me|messenger\.com)\b/i.test(r.link);m.append(el("a",{class:fb?"linkb fbb":"linkb",href:r.link,target:"_blank",rel:"noopener",text:fb?"Open in Facebook to reply ↗":"Open link ↗",onclick:e=>{try{if(TG&&TG.openLink){e.preventDefault();TG.openLink(r.link);}}catch(x){}}}));}
  if(isOffer(r)&&money(r.amount))m.append(el("div",{class:"amt",text:`Offer ${money(r.amount)}`}));
  if(r.draft){m.append(el("div",{class:"sec r",text:"Draft – sends only when approved"}));m.append(el("div",{class:"b out draft"},...withNames(r.draft,r)));}
  if(actionText(r)){m.append(el("div",{class:"sec",text:"What's needed"}));m.append(el("div",{class:"need"},...withNames(actionText(r),r)));}
  if(r.status==="Decided"||r.status==="Resolved")m.append(el("div",{class:"sec r",text:"Your decision"}));
  if(r.status==="Decided"||r.status==="Resolved"){
    const ok=r.decision==="Approve";const txt=r.decision==="Approve"?"Approved ✓":r.decision==="Skip"?"Skipped":r.decision==="Done"?"Done ✓":(r.note||r.decision);
    m.append(el("div",{class:"b out "+(ok?"ok":r.decision==="Skip"?"no":""),text:txt}));
    m.append(el("div",{class:"under",text:`${r.decidedBy||""} · ${longTime(r.decidedAt)} · ${r.status==="Resolved"?"done by the bot":"waiting for the bot's next run"}`}));
  }
  renderDock(r);
}

function quickChips(r){
  const k=(r.kind||"").toLowerCase(),out=[],seen=new Set();
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const clean=s=>s.replace(/\s+/g," ").replace(/^[\s–—:;,.-]+|[\s–—:;,.?-]+$/g,"").trim();
  const BTN=/^(approve|skip|done|change|note|mark done|change\/note)\b/i;
  const add=(label,text,amt)=>{text=amt?String(text):clean(text||label);label=clean(label);if(!amt&&(!text||text.length<2||BTN.test(text)&&text.split(" ").length<3))return;const key=text.toLowerCase();if(seen.has(key))return;seen.add(key);out.push({label:label.length>40?label.slice(0,38)+"…":label,text,amt:!!amt});};
  let a=String(r.action||"").replace(/\s*Or do you need anything else\?\s*$/i,"").trim();
  if(!a||/^nothing (needed|to send)/i.test(a)&&!/"/.test(a))return [];
  // 1) the bot's own quoted suggestions
  { const re=/["“]([^"”]{3,300})["”]/g; let m; while((m=re.exec(a))){ const pre=a.slice(Math.max(0,m.index-30),m.index); if(/(reply|note me|note|e\.g\.|say|text|send|tell|write)\W*$/i.test(pre)) add("“"+m[1].trim()+"”",m[1].trim()); } }
  // 2) Reply with: (1) … (2) … → one fill-in template
  const rw=a.match(/reply with:?\s*(\(1\)[\s\S]*)/i);
  if(rw){const items=rw[1].split(/\(\d\)\s*/).map(clean).filter(Boolean).map(x=>x.split(/ – | - |\? /)[0].replace(/\?$/,""));if(items.length>1){add("Answer all "+items.length,items.map((x,i)=>`(${i+1}) ${x}: `).join("\n"));}}
  // 3) Pick one: (a) … (b) …
  else{const opts=a.split(/\(([a-e]|\d)\)\s+/i);if(opts.length>3){for(let i=2;i<opts.length;i+=2){const t=clean(opts[i].split(/;|\. (?=[A-Z])/)[0]);add("Option ("+opts[i-1]+"): "+t,"Option ("+opts[i-1]+") – "+t);}}}
  // 4) choices in parentheses: (counter, hold, or pass) / (pursue / underwrite …)
  { const re=/\(([^()]{3,90})\)/g; let mm; while((mm=re.exec(a))){ const inner=mm[1], pre=a.slice(Math.max(0,mm.index-45),mm.index); if(!/,| \/ | or /.test(inner)||/=|\$|\d{3}/.test(inner))continue; if(!(/\?\s*$/.test(inner)||/(decide|choose|pick|next step|want|whether)[^.]*$/i.test(pre))||/\bwhy\b/i.test(pre))continue;
    const parts=inner.replace(/\?$/,"").split(/\s*(?:,\s*or\s+|,\s*|\s+\/\s+|\s+or\s+)\s*/).map(clean).filter(x=>x&&x.split(" ").length<=6);
    if(parts.length>=2&&parts.length<=5)parts.forEach(x=>/^counter\b/i.test(x)?add("Counter at $…","Counter at $",1):add(cap(x))); } }
  // 5) a question with "or": "pursue without photos …, or drop it?"
  a.split(/(?<=\?)/).forEach(s=>{if(!/\?$/.test(s.trim())||!/\bor\b/.test(s))return;const q=s.replace(/^.*?[–—:]\s*/,"").replace(/\?$/,"");if(q.length>140)return;const parts=q.split(/,?\s+or\s+/).map(clean).filter(Boolean);if(parts.length===2&&parts.every(x=>x.split(" ").length<=9))parts.forEach(x=>add(cap(x.replace(/\s*\(.*$/,""))));});
  // 6) amounts / counters
  { const mm=a.match(/confirm MIN\/MAX[^(]*\(note shows (\$[\d,]+) \/ (\$[\d,]+)\)/i); if(mm) add("MIN "+mm[1]+" / MAX "+mm[2]+" ✓","MIN "+mm[1]+" / MAX "+mm[2]+" confirmed"); }
  if(/new amount|different amount|with an amount|what to counter|different split|counter,|\bcounter\b.*\?/i.test(a)||(k==="offer"&&/\bchange\b/i.test(a)))add(k==="offer"?"Make it $…":"Counter at $…",k==="offer"?"Make it $":"Counter at $",1);
  if(/best and final \$[\d,]+|best & final \$[\d,]+/i.test(a)&&/go straight/i.test(a)){const m=a.match(/best (?:and|&) final (\$[\d,]+)/i);add("Go to best & final "+m[1],"Go straight to our best and final "+m[1]);}
  // 7) which properties do we pursue → decision templates
  if(/which (properties|ones)[^?]*pursue/i.test(a)){add("Pursue all of them");add("Pass on all of them");add("Pursue only: …","Pursue only: ",1);}
  // 8) free-text reply wanted
  if(/change with the (text|reply)|what should we (say|tell)|tell me (which|what|and)|or tell me\b|say what to change|change with the text you want/i.test(a))add(/say what to change/i.test(a)?"Change: …":"Reply: …",/say what to change/i.test(a)?"Change: ":"Reply: ",1);
  return out.slice(0,8);
}
function renderDock(r){
  const d=$("dock");d.replaceChildren();
  const closed=r.status!=="Open"&&r.status!=="FYI";
  if(closed){d.append(el("div",{class:"hint",text:"Already decided · swipe for the next task"}));return;}
  const offer=isOffer(r);const acts=el("div",{class:"acts"});
  if(r.status==="Open"&&/^walk time/i.test(r.kind||"")&&isDispo()){const card=dsCardFor(r),T=walkTimes(r);
    /* Irwin, Nov 14 2026 2:04 PM: "give me hourly options for the window provided by the seller for me to approve" – hourly chips, grouped by day */
    if(card&&T.length){const box=el("div",{class:"wtimes"}),days={};T.forEach(at=>{(days[at.slice(0,10)]=days[at.slice(0,10)]||[]).push(at);});
      Object.keys(days).sort().forEach(day=>{const tk=dsDayTaken(card,day+" 00:00"),dl=fmtWalk(day+" 12:00").split(" · ")[0];
        const row=el("div",{class:"wday"},el("div",{class:"wdl"},dl,tk?el("span",{class:"wset",text:" · set for "+fmtWalk(tk).split(" · ")[1]+" ✓"}):null));
        const chips=el("div",{class:"wchips"});
        days[day].forEach(at=>{const pick=S.wpick===r.id+"|"+at,hr=fmtWalk(at).split(" · ")[1].replace(":00 "," ");
          chips.append(el("button",{class:"wt"+(pick?" confirm":"")+(tk===at?" on":""),type:"button",disabled:(tk||S.busy)?"":null,onclick:async()=>{
            if(!pick){S.wpick=r.id+"|"+at;haptic();renderDock(r);clearTimeout(renderDock._w);renderDock._w=setTimeout(()=>{if(S.wpick===r.id+"|"+at){S.wpick="";const rr=S.rows.find(x=>x.id===S.cur);if(rr)renderDock(rr);}},5000);return;}
            S.wpick="";S.busy=true;renderDock(r);const ok=await dsSave(card,{walk:{at,note:""}},"Walkthrough "+fmtWalk(at)+" set");S.busy=false;
            if(ok)decide(r,"Done","Picked "+at+" – added to the deal card");else renderDock(r);}},pick?"Confirm "+hr+"?":hr));});
        row.append(chips);box.append(row);});
      const p=S.wpick&&S.wpick.indexOf(r.id+"|")===0?S.wpick.split("|")[1]:"";
      box.append(el("div",{class:"whint",text:p?"Tap again to set "+fmtWalk(p)+" – buyers get invited by text":"Pick the time you've confirmed with the seller"}));
      d.append(box);}}
  /* Irwin, Nov 16 2026 4:29 PM: "Thank you for asking the question. But I need an option to answer. Approve ... button" – a Question card with no draft gets Approve; the note
     tells the bot exactly what was approved (its own "What's needed" proposal), so every bot can act on it. Tap twice to confirm, like offers. */
  if(r.status==="Open"&&!r.draft&&!offer&&/question/i.test(r.kind||"")&&r.action){
    acts.append(el("button",{class:"act approve"+(S.confirm?" confirm":""),type:"button",disabled:S.busy?"":null,onclick:()=>{
      if(!S.confirm){S.confirm=true;renderDock(r);clearTimeout(renderDock._t);renderDock._t=setTimeout(()=>{if(S.confirm){S.confirm=false;const rr=S.rows.find(x=>x.id===S.cur);if(rr)renderDock(rr);}},5000);return;}
      S.confirm=false;decide(r,"Approve","Approved – go ahead: "+r.action);}},S.confirm?"Tap to confirm":"Approve"));
  }
  if(r.status==="Open"&&(r.draft||offer)){
    if(offer&&!S.isOwner){acts.append(el("button",{class:"act",type:"button",disabled:""},"Irwin approves offers"));}
    else{
      const label=S.confirm?`Tap to confirm${offer&&money(r.amount)?" "+money(r.amount):""}`:offer&&money(r.amount)?`Approve ${money(r.amount)}`:"Approve";
      acts.append(el("button",{class:"act approve"+(offer?" offer":"")+(S.confirm?" confirm":""),type:"button",disabled:S.busy?"":null,onclick:()=>{if(!S.confirm){S.confirm=true;renderDock(r);clearTimeout(renderDock._t);renderDock._t=setTimeout(()=>{if(S.confirm){S.confirm=false;const rr=S.rows.find(x=>x.id===S.cur);if(rr)renderDock(rr);}},5000);}else{S.confirm=false;decide(r,"Approve","");}}},label));
    }
  }
  if(r.status==="Open")acts.append(el("button",{class:"act skip",type:"button",disabled:S.busy?"":null,onclick:()=>decide(r,"Skip","")},"Skip"));
  acts.append(el("button",{class:"act",type:"button",disabled:S.busy?"":null,onclick:()=>decide(r,"Done","")},"Done"));
  d.append(acts);
  let draft="";try{draft=sessionStorage.getItem("c-"+r.id)||"";}catch(e){}
  const ta=el("textarea",{id:"reply",rows:"1",placeholder:"Change or reply","aria-label":"Change or reply"});ta.value=draft;
  const send=el("button",{class:"send",type:"button","aria-label":"Send to the bot",disabled:draft.trim()?null:""});
  send.innerHTML='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>';
  const grow=()=>{ta.style.height="auto";ta.style.height=Math.min(ta.scrollHeight,120)+"px";};
  ta.addEventListener("input",()=>{send.disabled=!ta.value.trim();try{sessionStorage.setItem("c-"+r.id,ta.value);}catch(e){}grow();});
  ta.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!/Mobi|Android/i.test(navigator.userAgent)){e.preventDefault();send.click();}});
  send.addEventListener("click",()=>{const v=ta.value.trim();if(!v)return;decide(r,(r.status==="Open"&&(r.draft||offer))?"Change":"Note",v);});
  /* Irwin, Dec 4 2026 9:15 AM: "give me buttons instead of suggesting what to type" – every suggested answer is a button that sends it (tap twice to confirm);
     only answers that need a number ($…) still go into the box */
  const bb=buttonsOf(r).map(t=>({label:t.length>60?t.slice(0,58)+"…":t,text:t,amt:false})),seenB=new Set(bb.map(x=>x.text.toLowerCase()));
  const qc=bb.concat(quickChips(r).filter(c=>!seenB.has(String(c.text).toLowerCase()))).slice(0,8);
  if(qc.length){const row=el("div",{class:"abtns"});qc.forEach((c,ix)=>{const key=r.id+"|"+ix,pick=S.bpick===key;
    row.append(el("button",{class:"abtn"+(c.amt?" fill":"")+(pick?" confirm":""),type:"button",title:c.text,disabled:S.busy?"":null,onclick:()=>{
      if(c.amt){ta.value=c.text;ta.dispatchEvent(new Event("input"));ta.focus();try{ta.setSelectionRange(ta.value.length,ta.value.length);}catch(e){}return;}
      if(!pick){S.bpick=key;haptic();renderDock(r);clearTimeout(renderDock._b);renderDock._b=setTimeout(()=>{if(S.bpick===key){S.bpick="";const rr=S.rows.find(x=>x.id===S.cur);if(rr)renderDock(rr);}},5000);return;}
      S.bpick="";decide(r,"Note",c.text);}},pick?"Tap to send":c.label));});d.append(row);}
  d.append(el("div",{class:"comp"},el("div",{class:"field"},ta,send)));
  setTimeout(grow,0);
}

async function decide(r,decision,note){
  if(isOffer(r)&&decision==="Approve"&&!S.isOwner){haptic("err");toast("Only Irwin can approve offers");return;}
  const before={...r},expect={status:r.status,draft:r.draft,amount:r.amount};S.lastAct=Date.now();
  /* Irwin, Dec 3 2026: "After I complete a notification it should take me to the next notification not the first one" – remember where this task sits in the list before it changes */
  const navQ=navQueue().filter(x=>x.status==="Open"||x.status==="FYI"),navI=navQ.findIndex(x=>x.id===r.id);
  Object.assign(r,{status:(r.status==="FYI"&&decision==="Done")?"Resolved":"Decided",decision,note:note||"",decidedBy:S.me,decidedAt:nowT()});
  OV.set("t:"+r.id,{status:r.status,decision,note:note||"",decidedBy:S.me,decidedAt:r.decidedAt},{status:before.status,draft:before.draft||"",amount:before.amount||"",created:before.created||""});
  try{sessionStorage.removeItem("c-"+r.id);}catch(e){}
  haptic("ok");toast(decision==="Approve"?"Approved":decision==="Skip"?"Skipped":decision==="Done"?"Done":"Sent to the bot");
  const next=(navI>=0?(navQ.slice(navI+1).find(x=>x.id!==r.id&&(x.status==="Open"||x.status==="FYI"))||navQ.slice(0,navI).reverse().find(x=>x.id!==r.id&&(x.status==="Open"||x.status==="FYI"))):null)||openQueue().find(x=>x.id!==r.id);
  if(S.view==="thread"&&S.cur===r.id){if(next)openThread(next.id,1);else{renderThread();setTimeout(closeThread,350);}}else render();
  S.pending=(S.pending||0)+1;
  DQ.add(r.id,{decision,note:note||"",expect,t:Date.now()});
  try{
    const res=await run("decide",INIT,r.id,decision,note||"",expect);
    S.pending--;DQ.del(r.id);
    if(!res.ok){OV.del("t:"+r.id);haptic("err");S.rows=OV.rows(parse(res.values));toast(res.reason==="GONE"?"That task is gone":res.reason==="IRWIN_ONLY"?"Only Irwin can approve offers":"Not saved – that task changed, check it again");render();return;}
    if(S.pending===0){S.rows=OV.rows(parse(res.values));renderList();try{const c=JSON.parse(localStorage.getItem("hbp-cache")||"null");if(c){c.values=res.values;localStorage.setItem("hbp-cache",JSON.stringify(c));}}catch(e){}}
  }catch(e){S.pending--;/* no answer from the server: keep it done here and send it again shortly */setTimeout(flushDQ,15000);}
}
let dqBusy=false;
async function flushDQ(){if(dqBusy||!INIT)return;const m=DQ.get(),ids=Object.keys(m);if(!ids.length)return;dqBusy=true;let ch=false;
  try{for(const id of ids){const q=m[id];if(Date.now()-q.t>12*36e5){DQ.del(id);OV.del("t:"+id);ch=true;continue;}
      try{const res=await run("decide",INIT,id,q.decision,q.note||"",q.expect);DQ.del(id);
        if(!res.ok&&res.reason!=="GONE"){OV.del("t:"+id);toast("A tap didn't go through – that task changed, check it again");}
        if(res.values&&S.pending===0){S.rows=OV.rows(parse(res.values));ch=true;}}
      catch(e){/* still no connection – try again later */}}}
  finally{dqBusy=false;}
  if(ch)render();}

/* pull down to refresh the list – iOS-style spinner */
(function(){
  const list=$("list"),ptr=$("ptr"),sp=$("ptrSp"),bars=[...sp.querySelectorAll("i")];let y0=null,dy=0,busy=false,raf=0,ready=false;
  bars.forEach((b,i)=>{b.style.transform=`rotate(${i*30}deg)`;});
  const paint=n=>bars.forEach((b,i)=>{b.style.opacity=i<n?String(0.25+0.75*((i+1)/12)):"0";});
  const live=()=>bars.forEach((b,i)=>{b.style.opacity=String(0.2+0.8*(((i+1)%12)/12));});
  list.addEventListener("touchstart",e=>{if(busy||list.scrollTop>0||e.touches.length!==1){y0=null;return;}y0=e.touches[0].clientY;dy=0;ready=false;},{passive:true});
  list.addEventListener("touchmove",e=>{if(y0===null)return;dy=e.touches[0].clientY-y0;
    cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const h=Math.max(0,Math.min(dy*0.5,80));ptr.classList.add("pulling");ptr.style.height=h+"px";
      const n=Math.min(12,Math.floor(h/56*12));paint(n);if(n>=12&&!ready){ready=true;haptic();}if(n<12)ready=false;});},{passive:true});
  list.addEventListener("touchend",async()=>{if(y0===null)return;y0=null;cancelAnimationFrame(raf);ptr.classList.remove("pulling");
    if(ready){busy=true;live();ptr.style.height="52px";ptr.classList.add("loading");const t0=Date.now();await load(true);await new Promise(r=>setTimeout(r,Math.max(0,600-(Date.now()-t0))));ptr.classList.remove("loading");busy=false;}
    ptr.style.height="0px";setTimeout(()=>{if(!busy)paint(0);},350);ready=false;},{passive:true});
})();

/* inbox page: swipe left/right between Tasks and Reports; swipe right on Tasks (the left end) goes back to Telegram */
(function(){
  const lv=$("listView");let x0=null,y0=null,t0=0,mode=null,dx=0;
  const body=()=>$("list");
  lv.addEventListener("touchstart",e=>{if(S.view!=="list"||e.touches.length!==1){x0=null;return;}const t=e.target;if(t.closest&&t.closest(".chips")){x0=null;return;}x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now();mode=null;dx=0;},{passive:true});
  lv.addEventListener("touchmove",e=>{if(x0===null)return;dx=e.touches[0].clientX-x0;const dy=e.touches[0].clientY-y0;
    if(!mode){if(Math.abs(dx)<10&&Math.abs(dy)<10)return;if(Math.abs(dx)>Math.abs(dy)*1.3){const MO=["tasks","watch","deals","reports"],ix=Math.max(0,MO.indexOf(S.mode||"tasks"));mode=dx>0?(ix===0?"exit":"toTasks"):(ix===MO.length-1?"none":"toReports");}else mode="none";}
    if(mode==="exit"){lv.classList.add("drag");lv.style.transform=`translateX(${Math.max(0,dx)}px)`;}
    else if(mode==="toReports"||mode==="toTasks"){const b=body();if(b){b.style.transition="none";b.style.transform=`translateX(${dx*0.85}px)`;b.style.opacity=String(1-Math.min(Math.abs(dx)/(lv.clientWidth*1.2),.6));}}},{passive:true});
  lv.addEventListener("touchend",()=>{if(x0===null)return;x0=null;const m=mode;mode=null;const fast=Date.now()-t0<300;
    if(m==="exit"){const go=dx>lv.clientWidth*0.3||(fast&&dx>60);lv.classList.remove("drag");
      if(go){lv.style.transform="translateX(100%)";haptic();setTimeout(()=>{try{TG.close();}catch(e){}lv.style.transform="";},260);}else lv.style.transform="";return;}
    if(m==="toReports"||m==="toTasks"){const b=body();const go=Math.abs(dx)>70||(fast&&Math.abs(dx)>35);
      if(b){b.style.transition="";b.style.transform="";b.style.opacity="";}
      if(go){const MO=["tasks","watch","deals","reports"],ix=Math.max(0,MO.indexOf(S.mode||"tasks"));S.mode=MO[Math.min(MO.length-1,Math.max(0,ix+(m==="toReports"?1:-1)))];haptic();render();const nb=body();if(nb){nb.classList.remove("slide-l","slide-r");void nb.offsetWidth;nb.classList.add(m==="toReports"?"slide-l":"slide-r");}}
      else if(b){b.style.transition="transform .3s cubic-bezier(.32,.72,0,1), opacity .3s";requestAnimationFrame(()=>{b.style.transform="";b.style.opacity="";});}}
  },{passive:true});
})();

/* gestures: drag left/right between tasks (follows your finger), swipe from the left edge to go back */
(function(){
  const v=$("threadView"),lv=$("listView"),m=$("msgs");let x0=null,y0=null,t0=0,mode=null,dx=0;
  v.addEventListener("touchstart",e=>{if(e.touches.length!==1)return;const t=e.target;if(t.closest&&t.closest("textarea,.dock,a")){x0=null;return;}x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now();mode=x0<28?"edge":null;dx=0;},{passive:true});
  v.addEventListener("touchmove",e=>{if(x0===null)return;dx=e.touches[0].clientX-x0;const dy=e.touches[0].clientY-y0;
    if(!mode){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;mode=Math.abs(dx)>Math.abs(dy)*1.2?"task":"scroll";}
    if(mode==="edge"){const w=v.clientWidth,d=Math.max(0,dx),p=d/w;v.classList.add("drag");lv.classList.add("drag");v.style.transform=`translateX(${d}px)`;lv.style.transform=`translateX(${-28+28*p}%)`;lv.style.filter=`brightness(${.55+.45*p})`;}
    else if(mode==="task"){m.style.transition="none";m.style.transform=`translateX(${dx*0.85}px)`;m.style.opacity=String(1-Math.min(Math.abs(dx)/(m.clientWidth*1.2),.6));}
  },{passive:true});
  v.addEventListener("touchend",()=>{if(x0===null)return;const fast=Date.now()-t0<300;x0=null;
    if(mode==="edge"){if(dx>v.clientWidth*0.35||(fast&&dx>50)){closeThread();}else{v.classList.remove("drag");lv.classList.remove("drag");v.style.transform="";lv.style.transform="";lv.style.filter="";}}
    else if(mode==="task"){const go=Math.abs(dx)>70||(fast&&Math.abs(dx)>35);if(!(go&&step(dx<0?1:-1))){m.style.transition="transform .3s cubic-bezier(.32,.72,0,1), opacity .3s";m.style.transform="translateX(0)";m.style.opacity="1";}}
    mode=null;},{passive:true});
  document.addEventListener("keydown",e=>{if(S.view!=="thread")return;if(document.activeElement&&document.activeElement.tagName==="TEXTAREA")return;if(e.key==="ArrowRight")step(1);else if(e.key==="ArrowLeft")step(-1);else if(e.key==="Escape")closeThread();});
})();

(async function boot(){
    $("back").addEventListener("click",closeThread);
  if(TG){
    try{TG.ready();TG.expand();}catch(e){}
    try{TG.setHeaderColor("#0c1612");TG.setBackgroundColor("#0c1612");TG.setBottomBarColor&&TG.setBottomBarColor("#0c1612");}catch(e){}
    try{if(TG.isVersionAtLeast("8.0")&&!TG.isFullscreen)TG.requestFullscreen();}catch(e){}
    try{if(TG.isVersionAtLeast("7.7"))TG.disableVerticalSwipes();}catch(e){}
    try{TG.BackButton.onClick(onBack);}catch(e){}
    INIT=TG.initData||"";START=(TG.initDataUnsafe&&TG.initDataUnsafe.start_param)||"";
  }
  if(!START){try{START=new URLSearchParams(location.search).get("task")||"";}catch(e){}}
  /* Irwin, Dec 16 2026 12:14 PM: the same inbox inside GHL (Custom Menu Link) – no Telegram sign-in there, so a private key (?k=) signs in instead.
     The key is kept in this browser's storage and taken out of the address bar. */
  if(!INIT){try{const q=new URLSearchParams(location.search);let k=q.get("k")||"";if(k){try{localStorage.setItem("hbp-gk",k);}catch(e){}q.delete("k");history.replaceState(null,"",location.pathname+(q.toString()?"?"+q:"")+location.hash);}else{try{k=localStorage.getItem("hbp-gk")||"";}catch(e){}}if(k){INIT="ghlk:"+k;document.documentElement.classList.add("ghl");}}catch(e){}}
  window.__uwApi={run:(fn,...x)=>run(fn,INIT,...x),isOwner:()=>S.isOwner,me:()=>S.me,toast,haptic,person:(id,data)=>uwPerson((S.uw||[]).find(x=>x.id===id)||{bot:(data||{}).bot,inboxIds:(data||{}).inboxIds},data),copy:t=>copyName(t),
    /* instant list updates after acting in the underwriting / report screens */
    patch:(kind,id,fields)=>{S.lastAct=Date.now();const L=kind==="uw"?S.uw:S.reports;const it=(L||[]).find(x=>x.id===id||(x.inboxIds||[]).indexOf(id)>=0);
      if(it){const key=(kind==="uw"?"u:":"r:")+it.id;if(kind==="uw")OV.set(key,fields,it.status);else OV.set(key,fields,null);Object.assign(it,fields);}
      renderList();
      try{const c=JSON.parse(localStorage.getItem("hbp-cache")||"null");if(c){c.uw=S.uw;c.reports=S.reports;localStorage.setItem("hbp-cache",JSON.stringify(c));}}catch(e){}},
    refresh:()=>{setTimeout(()=>load(false),300);},
backOn:()=>{try{TG.BackButton.show();}catch(e){}},backOff:()=>syncBack()};
  window.__uwHaptic=()=>haptic();
  {const u=document.createElement("script");u.src="uw.js?v="+(window.__appV||Date.now());document.body.appendChild(u);const r=document.createElement("script");r.src="rpt.js?v="+(window.__appV||Date.now());document.body.appendChild(r);const dl=document.createElement("script");dl.src="dl.js?v="+(window.__appV||Date.now());document.body.appendChild(dl);}
  S.ready=true;
  if(!INIT){$("sub").textContent="";$("list").replaceChildren(errorBox(new Error("NOT_TELEGRAM")));return;}
  ttLoad();setTimeout(()=>{try{textsWarm();}catch(e){}},300);
  try{const c=JSON.parse(localStorage.getItem("hbp-cache")||"null");if(c&&c.values){S.me=c.me;S.isOwner=c.isOwner;S.rows=OV.rows(parse(c.values));S.uw=OV.uw(c.uw||[]);S.reports=OV.rp(c.reports||[]);if(c.watch)S.watch=c.watch;renderList();}}catch(e){}
  if(/^RPT-/.test(START)){S.mode="reports";const t=setInterval(()=>{if(window.__rp){clearInterval(t);window.__rp.open(START);}},100);}
  if(/^UW-/.test(START)){const t=setInterval(()=>{if(window.__uw){clearInterval(t);window.__uw.open(START);}},100);}
  /* Irwin, Nov 20 2026 7:07 PM: "It still takes a little long when I open a message notification in my inbox to load" – a brand-new task isn't on the
     phone yet, so the app used to wait for the server. The Telegram ping's Open button now carries the task itself (?d=…), so it opens at once and the
     server's copy replaces it a moment later. */
  if(START&&!S.rows.find(r=>r.id===START)){try{const q=new URLSearchParams(location.search).get("d");if(q){const a=JSON.parse(decodeURIComponent(escape(atob(q.replace(/-/g,"+").replace(/_/g,"/")))));
    if(Array.isArray(a)&&a[0]===START){const r={};COLS.forEach((c,j)=>r[c]=a[j]==null?"":String(a[j]));r.rowNum=0;r._lite=true;if(!S.me)S.me="Irwin";S.rows=OV.rows([r].concat(S.rows||[]).filter((x,i,L)=>L.findIndex(y=>y.id===x.id)===i));renderList();}}}catch(e){}}
  if(START&&S.rows.find(r=>r.id===START))openThread(START);
  flushDQ();
  await load(false);
  if(START&&S.view!=="thread"&&S.rows.find(r=>r.id===START))openThread(START);
  if(START&&(S.lp||[]).some(r=>r.id===START)){S.mode="deals";renderList();} /* a landing page ping opens the Deals tab */
  setInterval(()=>{if(document.visibilityState==="visible"&&!S.busy&&!(document.activeElement&&document.activeElement.tagName==="TEXTAREA"))load(false);},20000); /* Irwin, Dec 5 3:46 PM: new tasks show without a refresh */
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"){flushDQ();load(false);}});
})();

