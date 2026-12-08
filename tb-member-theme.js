/* TRONBET123 member-site theme (m.tronbet123.com) : appearance only.
   Loaded by the back office field "สคริปต์ Landing / Member" as one <script src="https://…/tb-member-theme.js" defer></script>.
   It only adds a <style> and a page marker on <html>. It never reads or changes form values, tokens or requests. */
(function () {
  if (window.__tbmt) return; window.__tbmt = 1;
  var d = document, H = d.documentElement;
  var f = d.createElement('link'); f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Bai+Jamjuree:wght@400;500;600;700&family=Chonburi&family=Cinzel:wght@600&display=swap';
  d.head.appendChild(f);
  var css = [
'html[data-tbp]{--g1:#f7e3a4;--g2:#d9b56a;--g3:#a8813a;--bg:#04110c;--pn:#0a2118;--ln:rgba(217,181,106,.34)}',
'html[data-tbp] body{background:#04110c!important;font-family:"Bai Jamjuree",system-ui,sans-serif!important}',
'html[data-tbp] #__nuxt *{font-family:inherit}',
/* page background: deep green, gold glow, faint diamond lattice */
'html[data-tbp] .layout-background{background:radial-gradient(900px 520px at 50% -8%,rgba(217,181,106,.20),transparent 62%),radial-gradient(700px 500px at 0% 100%,rgba(20,112,75,.35),transparent 65%),radial-gradient(700px 500px at 100% 100%,rgba(20,112,75,.35),transparent 65%),repeating-linear-gradient(45deg,rgba(217,181,106,.045) 0 1px,transparent 1px 34px),repeating-linear-gradient(-45deg,rgba(217,181,106,.045) 0 1px,transparent 1px 34px),linear-gradient(180deg,#07241a,#04110c 55%,#030b08)!important}',
/* the column becomes a framed panel */
'html[data-tbp] .guest-content{position:relative}',
'html[data-tbp] .guest-content>.liquid-glass-bg{background:linear-gradient(180deg,rgba(13,46,33,.92),rgba(6,22,16,.96) 46%,rgba(4,15,11,.98))!important;box-shadow:inset 0 0 0 1px var(--ln),0 40px 80px -40px #000;backdrop-filter:none!important}',
'html[data-tbp] .guest-content>.liquid-glass-bg:before{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,transparent,var(--g3) 18%,var(--g1) 50%,var(--g3) 82%,transparent);z-index:2}',
'@media (min-width:640px){html[data-tbp] .guest-content{margin-top:28px;margin-bottom:118px}html[data-tbp] .guest-content>.liquid-glass-bg{border-radius:28px;overflow:hidden}}',
/* language button */
'html[data-tbp] .glass-language-selector{background:rgba(3,10,7,.6)!important;border:1px solid var(--ln)!important;border-radius:999px!important;backdrop-filter:none!important}',
/* logo + heading */
'html[data-tbp] .hero-image-container{margin-top:14px!important}',
'html[data-tbp] .hero-image{filter:drop-shadow(0 0 22px rgba(46,211,154,.28))}',
'html[data-tbp=login] h1.text-center,html[data-tbp=register] h1.text-center{position:relative;margin-top:-6px;padding-top:26px;font:400 34px/1.25 Chonburi,serif!important;letter-spacing:0;background:linear-gradient(180deg,#fff3c9,var(--g1) 38%,var(--g2) 70%,var(--g3));-webkit-background-clip:text;background-clip:text;color:transparent!important}',
'html[data-tbp=login] h1.text-center:before,html[data-tbp=register] h1.text-center:before{content:"MEMBER LOGIN";position:absolute;left:0;right:0;top:0;font:600 11px/1 Cinzel,serif;letter-spacing:.42em;color:var(--g2);-webkit-text-fill-color:var(--g2)}',
'html[data-tbp=register] h1.text-center{padding-top:14px;font-size:clamp(20px,6.2vw,27px)!important;line-height:1.4!important}',
'html[data-tbp=register] h1.text-center:before{content:none}',
'html[data-tbp=register] .guest-content p.text-center.mb-1{display:table;margin:0 auto!important;padding:6px 16px;border-radius:999px;font:600 12px/1.2 "Bai Jamjuree",sans-serif;letter-spacing:.12em;color:var(--g1)!important;background:rgba(217,181,106,.10);box-shadow:inset 0 0 0 1px var(--ln)}',
'html[data-tbp] .login-link{color:var(--g2)!important;font-weight:600;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(217,181,106,.45)}',
'html[data-tbp=login] h1.text-center:after,html[data-tbp=register] h1.text-center:after{content:"";display:block;width:120px;height:1px;margin:12px auto 0;background:linear-gradient(90deg,transparent,var(--g2),transparent)}',
/* fields */
'html[data-tbp] .phone-input-wrapper{background:rgba(3,12,9,.78)!important;border:1px solid var(--ln)!important;border-radius:14px!important;height:54px;box-shadow:inset 0 2px 8px rgba(0,0,0,.45);transition:border-color .2s,box-shadow .2s;overflow:hidden}',
'html[data-tbp] .phone-input-wrapper:focus-within{border-color:var(--g1)!important;box-shadow:0 0 0 3px rgba(217,181,106,.18),inset 0 2px 8px rgba(0,0,0,.45)}',
'html[data-tbp] .phone-prefix{background:rgba(217,181,106,.10)!important;border-right:1px solid var(--ln)!important;color:var(--g1)!important;height:100%}',
'html[data-tbp] .phone-input{height:100%;font-size:16px!important;color:#fff!important}',
'html[data-tbp] .phone-input::placeholder{color:rgba(233,247,239,.42)!important}',
'html[data-tbp] form p.text-center{color:var(--g2)!important;font-weight:600;letter-spacing:.04em}',
/* PIN boxes and other inputs in the form */
'html[data-tbp] form input:not(.phone-input):not(.autofill-password-field):not([type=checkbox]):not([type=radio]){background:rgba(3,12,9,.78)!important;border:1px solid var(--ln)!important;border-radius:14px!important;color:var(--g1)!important;box-shadow:inset 0 2px 8px rgba(0,0,0,.45);transition:border-color .2s,box-shadow .2s}',
'html[data-tbp] form input:not(.phone-input):not(.autofill-password-field):focus{border-color:var(--g1)!important;box-shadow:0 0 0 3px rgba(217,181,106,.2),inset 0 2px 8px rgba(0,0,0,.45)!important;outline:0!important}',
/* buttons */
'html[data-tbp] .glass-button-primary.glass-button-primary.glass-button-primary.glass-button-primary{opacity:1!important;position:relative;overflow:hidden;height:54px;border:0!important;border-radius:999px!important;background:linear-gradient(180deg,#fbeab5,var(--g1) 30%,var(--g2) 68%,var(--g3))!important;box-shadow:0 14px 26px -12px rgba(217,181,106,.75),inset 0 1px 0 rgba(255,255,255,.7)!important;color:#1d1403!important;transition:transform .2s,filter .2s}',
'html[data-tbp] .glass-button-primary span{color:#1d1403!important;font-weight:700;font-size:16px;letter-spacing:.02em}',
'html[data-tbp] .glass-button-primary:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.6),transparent);transform:skewX(-18deg);animation:tbmtSheen 5.5s ease-in-out infinite}',
'@keyframes tbmtSheen{0%,72%{left:-60%}100%{left:130%}}',
'html[data-tbp] .glass-button-primary:hover{transform:translateY(-2px);filter:brightness(1.05)}',
'html[data-tbp] .glass-button-primary.glass-button-primary.glass-button-primary:disabled{filter:saturate(.7) brightness(.9)}',
'html[data-tbp] .glass-button-secondary{height:54px;border-radius:999px!important;background:transparent!important;border:1.5px solid var(--g2)!important;color:var(--g1)!important;font-weight:700;font-size:16px;backdrop-filter:none!important;transition:background .2s}',
'html[data-tbp] .glass-button-secondary:hover{background:rgba(217,181,106,.12)!important}',
/* small print */
'html[data-tbp] .guest-content .border-t{border-color:rgba(217,181,106,.18)!important}',
/* bottom nav */
'html[data-tbp] .glass-nav-container{background:linear-gradient(180deg,#0d3324,#06180f)!important;border-top:1px solid var(--ln)!important;box-shadow:0 -18px 30px -18px #000!important;backdrop-filter:none!important}',
'html[data-tbp] .nav-icon-wrapper{background:rgba(255,255,255,.05)!important;border:1px solid rgba(255,255,255,.08)!important;color:#dfeee6!important}',
'html[data-tbp] .nav-icon-wrapper .iconify{background-color:currentColor!important}',
'html[data-tbp] .nav-icon-wrapper.active{background:linear-gradient(180deg,rgba(247,227,164,.22),rgba(217,181,106,.10))!important;border-color:var(--g2)!important;color:var(--g1)!important;box-shadow:0 0 16px rgba(217,181,106,.28)!important}',
'html[data-tbp] .nav-label{color:#cfe2d8!important}',
'html[data-tbp] .nav-label.active{color:var(--g1)!important}',
'html[data-tbp] .center-game-button{background:linear-gradient(180deg,#123c2b,#06180f)!important;box-shadow:0 0 0 2px var(--g2),0 0 22px rgba(217,181,106,.45)!important}',
'html[data-tbp] .center-game-button.center-game-button.center-game-button{border:2px solid var(--g2)!important}',
'html[data-tbp] .button-glow{background:radial-gradient(circle,rgba(217,181,106,.35),transparent 65%)!important}',
/* ===== pages after login ===== */
/* top bars */
'html[data-tbp] .glass-header-container,html[data-tbp] .glass-top-header{background:linear-gradient(180deg,#0d3324,#06180f)!important;border:1px solid var(--ln)!important;box-shadow:0 14px 30px -18px #000!important;backdrop-filter:none!important}',
'html[data-tbp] .header-icon-wrapper{background:rgba(217,181,106,.08)!important;border:1px solid var(--ln)!important;color:var(--g1)!important}',
/* main panel */
'html[data-tbp] .content-wrapper:not(.guest-content)>.liquid-glass-bg{background:linear-gradient(180deg,rgba(13,46,33,.92),rgba(6,22,16,.96) 46%,rgba(4,15,11,.98))!important;box-shadow:inset 0 0 0 1px var(--ln),0 40px 80px -40px #000;backdrop-filter:none!important}',
/* credit card */
'html[data-tbp] .credit-card-body,html[data-tbp] .card-liquid{background:linear-gradient(160deg,#0f3a29,#082016 55%,#06170f)!important;border:1px solid var(--ln)!important;box-shadow:inset 0 1px 0 rgba(247,227,164,.12);backdrop-filter:none!important}',
'html[data-tbp] .credit-label,html[data-tbp] .credit-username{color:var(--g2)!important}',
'html[data-tbp] .credit-amount{color:#fff!important}',
'html[data-tbp] .membership-strip{border-color:rgba(217,181,106,.2)!important}',
'html[data-tbp] .membership-emblem-glow{background:rgba(217,181,106,.3)!important}',
'html[data-tbp] .membership-next{color:var(--g2)!important}',
'html[data-tbp] .membership-progress{background:rgba(0,0,0,.5)!important}',
'html[data-tbp] .membership-progress-fill{background:linear-gradient(90deg,var(--g3),var(--g1))!important}',
'html[data-tbp] .credit-card-footer{background:linear-gradient(180deg,#f7e3a4,#d9b56a 60%,#b8924a)!important}',
'html[data-tbp] .credit-card-footer,html[data-tbp] .credit-card-footer *{color:#1d1403!important}',
/* shortcut icons + status bar */
'html[data-tbp] .action-menu-icon{background:linear-gradient(180deg,rgba(20,72,51,.9),rgba(8,30,21,.9))!important;border:1px solid var(--ln)!important;color:var(--g1)!important}',
'html[data-tbp] .action-menu-label{color:#e3efe8!important}',
'html[data-tbp] .glass-status-banner{background:linear-gradient(180deg,#0f3a29,#08200f)!important;border:1px solid var(--ln)!important;backdrop-filter:none!important}',
/* games page */
'html[data-tbp] .glass-sidebar,html[data-tbp] .glass-content{background:rgba(4,15,11,.72)!important;border-color:var(--ln)!important;backdrop-filter:none!important}',
'html[data-tbp] .game-category-item{background:linear-gradient(180deg,rgba(20,72,51,.55),rgba(8,30,21,.7))!important;border:1px solid rgba(217,181,106,.16)!important;color:#dfeee6!important}',
'html[data-tbp] .game-category-item.active.active.active{background:linear-gradient(180deg,rgba(247,227,164,.2),rgba(217,181,106,.08))!important;border-color:var(--g2)!important;color:var(--g1)!important;box-shadow:0 0 16px rgba(217,181,106,.25)!important}',
'html[data-tbp] .provider-card-new{background:linear-gradient(180deg,#0f3a29,#07190f)!important;border:1px solid rgba(217,181,106,.22)!important}',
'html[data-tbp] .provider-card-new:hover{border-color:var(--g2)!important}',
'html[data-tbp] .provider-name-text{color:#f1f7f3!important}',
/* deposit / withdrawal / history pages: the app paints its accent classes (…[#e0b762]) green — bring them back to gold */
'html[data-tbp] .card-liquid.card-liquid.card-liquid{border:1px solid var(--ln)!important}',
'html[data-tbp] .text-\\[\\#e0b762\\]{color:var(--g2)!important}',
'html[data-tbp] a.text-\\[\\#e0b762\\]:hover{color:var(--g1)!important}',
'html[data-tbp] .border-\\[\\#e0b762\\]{border-color:var(--g2)!important}',
'html[data-tbp] .rank-shortcut-arrow{color:var(--g2)!important;background-color:var(--g2)!important}',
'html[data-tbp] .back-icon-wrapper{background:rgba(217,181,106,.08)!important;border:1px solid var(--ln)!important;color:var(--g1)!important}',
'html[data-tbp] .pill-handle{background:rgba(217,181,106,.4)!important}',
'html[data-tbp] .bg-\\[\\#e0b762\\]{background:linear-gradient(180deg,#fbeab5,var(--g1) 30%,var(--g2) 68%,var(--g3))!important;color:#1d1403!important;border-radius:999px!important;box-shadow:0 14px 26px -12px rgba(217,181,106,.75),inset 0 1px 0 rgba(255,255,255,.7)!important}',
'html[data-tbp] .bg-\\[\\#e0b762\\]:disabled{filter:saturate(.7) brightness(.9)}',
/* cashback page + "more" (all menus) page */
'html[data-tbp] .glass-container.glass-container{border:1px solid var(--ln)!important}',
'html[data-tbp] .bg-\\[\\#212121\\]{background:linear-gradient(160deg,#0f3a29,#082016 55%,#06170f)!important;box-shadow:inset 0 0 0 1px rgba(217,181,106,.22)}',
'html[data-tbp] .glass-icon-container{background:linear-gradient(180deg,rgba(20,72,51,.9),rgba(8,30,21,.9))!important;border:1px solid var(--ln)!important;backdrop-filter:none!important}',
'html[data-tbp] .glass-icon-container .iconify{color:var(--g1)!important;background-color:var(--g1)!important}',
'html[data-tbp] .glass-back-button{background:rgba(217,181,106,.08)!important;border:1px solid var(--ln)!important;color:var(--g1)!important}'
  ].join('\n');
  /* menu icons: the app draws them as CSS masks — swap the heavy solid set for one thin-line set, filled with a gold gradient */
  var IC = {
    'i-game-icons\\:cash': '<path d="M3.5 7.5h15a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M3.5 7.5v-.7a2 2 0 0 1 1.6-2l10-2A1.6 1.6 0 0 1 17 4.4v3.1"/><path d="M20.5 12h-3.2a1.75 1.75 0 0 0 0 3.5h3.2"/>',
    'i-game-icons\\:receive-money': '<rect x="2.5" y="9" width="19" height="10.5" rx="2"/><circle cx="12" cy="14.25" r="2.4"/><path d="M6 12v.01M18 16.5v.01"/><path d="M12 6.5v-4M10 4.4l2-2 2 2"/>',
    'i-game-icons\\:backward-time': '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 4.5v3.6h3.6"/><path d="M12 7.5V12l3 1.8"/>',
    'i-game-icons\\:present': '<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12"/><path d="M12 8v12"/><path d="M12 8C10.8 4.8 9 3.5 7.6 3.5a2.1 2.1 0 0 0 0 4.2c1.3 0 2.9.3 4.4.3Zm0 0c1.2-3.2 3-4.5 4.4-4.5a2.1 2.1 0 0 1 0 4.2c-1.3 0-2.9.3-4.4.3Z"/>',
    'i-game-icons\\:coins': '<path d="M20.5 12a8.5 8.5 0 0 1-14.6 5.9"/><path d="M3.5 12a8.5 8.5 0 0 1 14.6-5.9"/><path d="M18.3 2.8v3.5h-3.5"/><path d="M5.7 21.2v-3.5h3.5"/><circle cx="12" cy="12" r="3.3"/><path d="M12 10.7v2.6"/>',
    'i-lucide\\:ticket': '<path d="M3.5 9V7.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2V9a3 3 0 0 0 0 6v1.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V15a3 3 0 0 0 0-6Z"/><path d="M14.5 5.5v2M14.5 11v2M14.5 16.5v2"/>',
    'i-game-icons\\:perspective-dice-six-faces-random': '<rect x="4" y="4" width="16" height="16" rx="3.5"/><path stroke-width="2.3" d="M8.5 8.5v.01M15.5 8.5v.01M12 12v.01M8.5 15.5v.01M15.5 15.5v.01"/>',
    'i-lucide\\:crown': '<path d="M3.5 8.5 7 16.5h10l3.5-8-4.8 3.4L12 5.5l-3.7 6.4z"/><path d="M6.5 19.5h11"/>',
    'i-game-icons\\:three-friends': '<circle cx="9" cy="8" r="3.2"/><path d="M2.8 19.5a6.2 6.2 0 0 1 12.4 0"/><path d="M15.5 5a3.2 3.2 0 0 1 0 6.1"/><path d="M17.8 14.2a6.2 6.2 0 0 1 3.4 5.3"/>',
    'i-heroicons\\:user': '<circle cx="12" cy="8" r="3.7"/><path d="M4.8 20a7.2 7.2 0 0 1 14.4 0"/>',
    'i-game-icons\\:return-arrow': '<path d="M19.5 12h-15"/><path d="m10.5 6-6 6 6 6"/>'
  };
  for (var k in IC) {
    var u = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + IC[k] + '</svg>') + '")';
    css += '\nhtml[data-tbp] .iconify.' + k + '{-webkit-mask-image:' + u + '!important;mask-image:' + u + '!important}';
  }
  css += '\nhtml[data-tbp] .action-menu-icon .iconify,html[data-tbp] .glass-icon-container .iconify{background:linear-gradient(180deg,#fff3c9,#f7e3a4 35%,#d9b56a 70%,#a8813a)!important}';
  /* 3D emerald + gold picture icons (files next to this script) for the main menu items; they replace the mask of the same icon class */
  var BASE = 'https://gunsk8r-eng.github.io/tb-member-theme/';
  try { var cu = d.currentScript && d.currentScript.src; if (cu && /tb-member-theme\.js/.test(cu)) BASE = cu.replace(/[^\/]*$/, ''); } catch (e) {}
  var PIC = {
    'i-game-icons\\:cash': 'deposit', 'i-game-icons\\:receive-money': 'withdraw', 'i-game-icons\\:backward-time': 'history',
    'i-game-icons\\:present': 'promo', 'i-game-icons\\:coins': 'cashback', 'i-lucide\\:ticket': 'ticket',
    'i-game-icons\\:perspective-dice-six-faces-random': 'dice', 'i-lucide\\:crown': 'crown',
    'i-game-icons\\:three-friends': 'friends', 'i-heroicons\\:user': 'profile'
  };
  var OV = window.__tbmtIcons || {};
  for (var p in PIC) {
    var src = OV[PIC[p]] || (BASE + 'ic-' + PIC[p] + '.webp');
    css += '\nhtml[data-tbp] .action-menu-icon .iconify.' + p + ',html[data-tbp] .glass-icon-container .iconify.' + p + '{-webkit-mask-image:none!important;mask-image:none!important;background:url("' + src + '") center/contain no-repeat!important}';
  }
  /* home page: show the cover slide (carousel) first, above the credit card (visual order only, the page markup is untouched) */
  css += '\nhtml[data-tbp] .liquid-glass-bg:has(>.glass-carousel){display:flex!important;flex-direction:column!important}';
  css += '\nhtml[data-tbp] .liquid-glass-bg>.glass-carousel{order:-1!important;margin-top:16px!important;flex:none!important}';
  /* promotion page: each promotion as one card (image on top, title, text, two buttons). Layout only - the list, texts, images and buttons still come from the back office */
  var PI = 'html[data-tbp] .space-y-8>.space-y-3:has(>.promotion-image-frame)';
  var PB = 'html[data-tbp] .promotion-image-frame~div>button.glass-button-primary.glass-button-primary.glass-button-primary.glass-button-primary';
  css += '\n' + [
    PI + '{position:relative;margin-top:22px!important;padding:0 0 16px!important;border-radius:22px!important;overflow:hidden!important;background:linear-gradient(180deg,rgba(13,58,40,.92),rgba(5,22,15,.96))!important;border:1px solid rgba(217,181,106,.5)!important;box-shadow:0 18px 34px -18px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.06)!important}',
    PI + ':first-child{margin-top:0!important}',
    PI + '>*{margin-top:0!important}',
    'html[data-tbp] .promotion-image-frame{border-radius:0!important;border:0!important;box-shadow:none!important;overflow:hidden!important;border-bottom:1px solid rgba(217,181,106,.45)!important}',
    'html[data-tbp] .promotion-image-frame .promotion-image{display:block!important;width:100%!important;border-radius:0!important}',
    PI + '>h3{margin:16px 18px 0!important;font:400 21px/1.35 Chonburi,"Bai Jamjuree",serif!important;background:linear-gradient(180deg,#fff3c9,#f7e3a4 40%,#d9b56a)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important}',
    PI + '>p{margin:8px 18px 0!important;font-size:13.5px!important;line-height:1.6!important;color:#bcd3c7!important}',
    PI + '>div.flex{margin:16px 18px 0!important;gap:12px!important}',
    PB + '{height:48px!important;border-radius:999px!important;font-size:15px!important}',
    PB + ':first-child{background:rgba(255,255,255,.04)!important;border:1.5px solid #d9b56a!important;color:#f7e3a4!important;box-shadow:none!important}',
    PB + ':first-child *{color:#f7e3a4!important}'
  ].join('\n');
  /* promotion page layout: two columns (short condition text hidden, buttons stacked) — the layout the user chose;
     other variants are kept in promo-layouts.js */
  var PL = 'html[data-tbp] .space-y-8:has(>.space-y-3>.promotion-image-frame)';
  css += '\n' + [
    PL + '{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:12px!important}',
    PI + '{display:flex!important;flex-direction:column!important;margin:0!important;padding-bottom:12px!important;border-radius:18px!important;min-width:0!important}',
    PI + '>.promotion-image-frame{flex:none!important}',
    /* the whole name is always shown; it wraps only between the phrases the script below marks (.tbw) */
    PI + '>h3{display:block!important;margin:10px 12px 0!important;font-size:clamp(12.5px,3.7vw,15px)!important;line-height:1.4!important;overflow:visible!important;-webkit-line-clamp:unset!important;text-align:center!important}',
    PI + '>h3 .tbw{display:inline-block!important;max-width:100%!important;background:inherit!important;-webkit-background-clip:text!important;background-clip:text!important}',
    PI + '>p{display:none!important}',
    PI + '>div.flex{margin:auto 12px 0!important;padding-top:10px!important;flex-direction:column!important;gap:8px!important}',
    PB + '{height:38px!important;min-height:38px!important;font-size:13px!important;flex:none!important;width:100%!important;padding:0 6px!important;white-space:nowrap!important}',
    /* phones: the grid reaches into the page's side padding (2 x 16px) so the two pictures get bigger */
    '@media (max-width:520px){' + PL + '{margin-left:-22px!important;margin-right:-22px!important;gap:8px!important}' + PI + '{border-radius:16px!important}}',
    '@media (max-width:380px){' + PI + '>h3{margin:9px 8px 0!important}' + PI + '>div.flex{margin:auto 10px 0!important;padding-top:9px!important}' + PB + '{font-size:12px!important}}'
  ].join('\n');
  /* promotion condition page (/promotion/condition/<id>) and promotion history page (/promotion/history) */
  var GT = 'font:400 22px/1.4 Chonburi,"Bai Jamjuree",serif!important;background:linear-gradient(180deg,#fff3c9,#f7e3a4 40%,#d9b56a)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important';
  var PC = 'html[data-tbv=pcond] .liquid-glass-bg .space-y-2>.mt-6', PH = 'html[data-tbv=phist] .liquid-glass-bg';
  css += '\n' + [
    PC + '>div:has(>img){border-radius:18px!important;border:1px solid rgba(217,181,106,.55)!important;box-shadow:0 20px 36px -20px rgba(0,0,0,.95),0 0 24px -8px rgba(217,181,106,.3)!important}',
    PC + '>h2{margin-top:18px!important;' + GT + ';font-size:clamp(18px,5.4vw,22px)!important}',
    PC + '>h2 .tbw{display:inline-block!important;max-width:100%!important;background:inherit!important;-webkit-background-clip:text!important;background-clip:text!important}',
    PC + '>h2+div{display:inline-flex!important;margin-top:10px!important;padding:5px 12px!important;border-radius:999px!important;border:1px solid rgba(217,181,106,.42)!important;background:rgba(217,181,106,.08)!important}',
    PC + '>h2+div span:not(.iconify){color:#f7e3a4!important;font-size:12.5px!important}',
    PC + '>h2+div .iconify{color:#f7e3a4!important;background-color:#f7e3a4!important}',
    PC + ' p.whitespace-pre-line{padding:16px 16px 18px!important;border-radius:16px!important;background:rgba(3,12,9,.55)!important;border:1px solid rgba(217,181,106,.3)!important;font-size:clamp(13.5px,3.8vw,14.5px)!important;line-height:1.85!important;color:#e6f1ea!important;overflow-wrap:anywhere!important}',
    PC + ' h3{font:400 17px/1.4 Chonburi,"Bai Jamjuree",serif!important;color:#f7e3a4!important;margin-bottom:12px!important}',
    PC + '>.flex.justify-center>button.glass-button-primary.glass-button-primary.glass-button-primary.glass-button-primary{max-width:none!important;width:100%!important;height:50px!important;border-radius:999px!important;font-size:16px!important}',
    PH + ' h2{' + GT + '}',
    PH + ' h2~p,' + PH + ' div:has(>h2)+p{color:#bcd3c7!important}',
    PH + ' .text-center.py-12{margin-top:6px!important;border-radius:18px!important;border:1px dashed rgba(217,181,106,.4)!important;background:rgba(3,12,9,.45)!important}',
    PH + ' .text-center.py-12 .iconify{color:#d9b56a!important;background-color:#d9b56a!important}',
    PH + ' .text-center.py-12 p{color:#e6f1ea!important;font-size:16px!important}',
    PH + ' .md\\:hidden.space-y-4>*{border-radius:16px!important;border:1px solid rgba(217,181,106,.4)!important;background:linear-gradient(180deg,rgba(13,58,40,.9),rgba(5,22,15,.95))!important}'
  ].join('\n');
  /* promotion page for visitors who are not logged in (section.public-promotions): same two-column cards.
     The short condition text is hidden; "more conditions" is a <details> — when open, that card spans both columns. */
  var GP = 'html[data-tbp] section.public-promotions', GA = GP + ' article';
  css += '\n' + [
    GP + '{background:linear-gradient(180deg,rgba(13,46,33,.92),rgba(6,22,16,.96) 46%,rgba(4,15,11,.98))!important;box-shadow:inset 0 0 0 1px var(--ln)!important}',
    GP + '>header>div{background:rgba(217,181,106,.1)!important;border:1px solid var(--ln)!important;color:#f7e3a4!important}',
    GP + '>header .iconify{color:#f7e3a4!important;background-color:#f7e3a4!important}',
    GP + ' h1{' + GT + '}',
    GP + '>.space-y-6{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:12px!important}',
    GP + '>.space-y-6>*{margin-top:0!important}',
    GA + '{display:flex!important;flex-direction:column!important;min-width:0!important;border-radius:18px!important;border:1px solid rgba(217,181,106,.5)!important;background:linear-gradient(180deg,rgba(13,58,40,.92),rgba(5,22,15,.96))!important;box-shadow:0 18px 34px -18px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.06)!important}',
    GA + ':has(details[open]){grid-column:1/-1!important}',
    GA + '>img{flex:none!important;border-bottom:1px solid rgba(217,181,106,.45)!important}',
    GA + '>div{display:flex!important;flex-direction:column!important;flex:1 1 auto!important;gap:8px!important;padding:10px 12px 12px!important}',
    GA + '>div>*{margin-top:0!important;margin-bottom:0!important}',
    GA + ' h2{font:400 15px/1.4 Chonburi,"Bai Jamjuree",serif!important;font-size:clamp(12.5px,3.7vw,15px)!important;text-align:center!important;background:linear-gradient(180deg,#fff3c9,#f7e3a4 40%,#d9b56a)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important}',
    GA + ' h2 .tbw{display:inline-block!important;max-width:100%!important;background:inherit!important;-webkit-background-clip:text!important;background-clip:text!important}',
    GA + ':has(details[open]) h2{font-size:clamp(16px,4.6vw,20px)!important}',
    GA + ' p.line-clamp-2{display:none!important}',
    GA + ' details{margin-top:auto!important;padding-top:2px!important;border-top:0!important}',
    GA + ' summary{display:flex!important;align-items:center!important;justify-content:center!important;height:38px!important;border-radius:999px!important;border:1.5px solid #d9b56a!important;background:rgba(255,255,255,.04)!important;color:#f7e3a4!important;font-size:13px!important;font-weight:600!important;list-style:none!important;white-space:nowrap!important}',
    GA + ' summary::-webkit-details-marker{display:none!important}',
    GA + ' details>p{margin-top:10px!important;padding:14px 14px 16px!important;border-radius:14px!important;background:rgba(3,12,9,.55)!important;border:1px solid rgba(217,181,106,.3)!important;font-size:clamp(13px,3.7vw,14.5px)!important;line-height:1.85!important;color:#e6f1ea!important;text-align:left!important;overflow-wrap:anywhere!important}',
    GA + ' a.glass-button-primary.glass-button-primary.glass-button-primary.glass-button-primary{height:38px!important;min-height:38px!important;border-radius:999px!important;font-size:13px!important;padding:0 8px!important;white-space:nowrap!important}',
    '@media (max-width:520px){' + GP + '{padding-left:11px!important;padding-right:11px!important}' + GP + '>.space-y-6{gap:8px!important}' + GA + '{border-radius:16px!important}}',
    '@media (max-width:380px){' + GA + '>div{padding:9px 9px 11px!important}' + GA + ' summary,' + GA + ' a.glass-button-primary.glass-button-primary.glass-button-primary.glass-button-primary{font-size:12px!important}}'
  ].join('\n');
  /* bottom menu bar: the same picture icons */
  var NAV = { 'i-lucide\\:home': 'home', 'i-lucide\\:hand-coins': 'deposit', 'i-lucide\\:gift': 'promo', 'i-lucide\\:headset': 'support' };
  for (var n in NAV) {
    var ns = OV[NAV[n]] || (BASE + 'ic-' + NAV[n] + '.webp');
    css += '\nhtml[data-tbp] .nav-icon-wrapper .iconify.' + n + '{-webkit-mask-image:none!important;mask-image:none!important;background:url("' + ns + '") center/contain no-repeat!important;width:30px!important;height:30px!important}';
  }
  css += '\nhtml[data-tbp] .action-menu-icon .iconify[class*="i-game-icons"]{width:34px!important;height:34px!important}';
  css += '\nhtml[data-tbp] .glass-icon-container .iconify{width:54px!important;height:54px!important}';
  /* pages that still had the system's green / grey accents: redeem code, mini games, member rank, refer a friend, profile */
  var X = 'html[data-tbp] ', GB = 'linear-gradient(180deg,rgba(15,42,31,.94),rgba(7,21,15,.94))', GD = 'linear-gradient(180deg,#f7e3a4,#d9b56a 55%,#b08a3f)';
  css += '\n' + [
    X + '.redeem-box{background:' + GB + '!important;border:1px solid rgba(217,181,106,.4)!important;border-radius:18px!important}',
    X + '.redeem-input-wrap{border-color:rgba(217,181,106,.4)!important;background:rgba(3,12,9,.78)!important}',
    X + '.redeem-input{font-size:16px!important}',
    X + '.redeem-submit.redeem-submit.redeem-submit{background:' + GD + '!important;color:#1c1405!important;border:0!important;border-radius:999px!important;font-weight:700!important}',
    X + '.redeem-submit .iconify{color:#1c1405!important}',
    X + '.text-\\[\\#8cff00\\]{color:#f7e3a4!important}',
    X + '.game-link{border-color:rgba(217,181,106,.32)!important;background:' + GB + '!important}',
    X + '.game-icon{background:rgba(217,181,106,.12)!important;border-color:rgba(217,181,106,.45)!important;color:#f7e3a4!important}',
    X + '.ranking-page{background-image:none!important}',
    X + '.rank-hero{border-color:rgba(217,181,106,.45)!important;background:' + GB + '!important}',
    X + '.rank-hero-shine{background-image:radial-gradient(circle at 50% 0,rgba(217,181,106,.22),transparent 60%)!important}',
    X + '.rank-orbit{border-color:rgba(217,181,106,.3)!important}',
    X + '.rank-kicker{background:rgba(217,181,106,.1)!important;border-color:rgba(217,181,106,.45)!important;color:#f7e3a4!important}',
    X + '.ranking-page .iconify:not(.lock-icon){color:#d9b56a!important}',
    X + '.rank-badge-glow{background:rgba(217,181,106,.3)!important;box-shadow:0 0 34px rgba(217,181,106,.4)!important}',
    X + '.next-rank{color:#f7e3a4!important}',
    X + '.exp-icon{background-image:linear-gradient(160deg,#fff3c9,#d9b56a)!important;box-shadow:0 0 18px rgba(217,181,106,.35)!important}',
    X + '.ranking-page .exp-icon .iconify,' + X + '.ranking-page .exp-cta .iconify,' + X + '.ranking-page .current-check .iconify{color:#1c1405!important}',
    X + '.exp-cta{background:' + GD + '!important;color:#1c1405!important}',
    X + '.battle-pass{border-color:rgba(217,181,106,.4)!important;background-image:' + GB + '!important}',
    X + '.rank-count{background:rgba(217,181,106,.1)!important;color:#f7e3a4!important;border-color:rgba(217,181,106,.45)!important}',
    X + '.journey-item--current{border-color:rgba(217,181,106,.6)!important;background-image:linear-gradient(180deg,rgba(217,181,106,.14),rgba(217,181,106,.04))!important;box-shadow:0 0 18px -4px rgba(217,181,106,.4)!important}',
    X + '.current-check{background:#d9b56a!important}',
    X + '.avatar-ring{background-image:linear-gradient(160deg,#fff3c9,#d9b56a 60%,#9a7a3c)!important;box-shadow:0 0 20px rgba(217,181,106,.35)!important}',
    X + '.verified-badge{background-image:' + GD + '!important}',
    X + '.phone-badge{border-color:rgba(217,181,106,.45)!important;background-image:none!important;background-color:rgba(217,181,106,.1)!important}',
    X + '.phone-badge,' + X + '.phone-badge *{color:#f7e3a4!important}',
    X + '.glass-profile-card{background:' + GB + '!important;border:1px solid rgba(217,181,106,.4)!important}',
    X + '.rank-exp-meta strong,' + X + '.rank-benefit-chip strong{color:#f7e3a4!important}',
    X + '.bg-\\[\\#1a1a1a\\]{background:rgba(3,12,9,.78)!important;border-color:rgba(217,181,106,.34)!important}',
    /* official-channel strip (login / register / home) and the note under the promotion list — inserted by ensureExtras() below */
    '.tbmt-trust{flex:none;margin:22px 16px 10px;padding:16px 14px;border:1px solid rgba(217,181,106,.35);border-radius:18px;background:rgba(3,12,9,.6);text-align:center;font-family:"Bai Jamjuree",system-ui,sans-serif;color:#c9d6cf;font-size:13px;line-height:1.55}',
    '.tbmt-nw{display:inline-block;white-space:nowrap}',
    '.tbmt-trust .tbmt-age{display:flex;align-items:center;justify-content:center;gap:10px;font-weight:600;color:#e3ece6}',
    '.tbmt-trust .tbmt-18{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;border:2px solid #e0685c;color:#ffb1a8;font-weight:700;font-size:12px}',
    '.tbmt-trust .tbmt-ot{margin:14px 0 8px;font:400 15px/1.3 Chonburi,"Bai Jamjuree",serif;color:#f7e3a4}',
    '.tbmt-trust .tbmt-ch{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}',
    '.tbmt-trust .tbmt-ch a{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 13px;border-radius:999px;border:1px solid rgba(217,181,106,.45);background:rgba(217,181,106,.08);color:#f7e3a4;font-weight:600;font-size:13px;text-decoration:none;white-space:nowrap}',
    '.tbmt-trust .tbmt-ch a.tbmt-ln{border-color:rgba(6,199,85,.5);background:rgba(6,199,85,.1);color:#d6ffe6}',
    '.tbmt-trust .tbmt-ch a.tbmt-ln:before{content:"";width:8px;height:8px;border-radius:50%;background:#06c755}',
    '.tbmt-trust .tbmt-wn{margin-top:12px;padding:9px 12px;border-radius:12px;border:1px solid rgba(255,160,90,.4);background:rgba(255,140,60,.08);color:#ffe2cc;font-size:12.5px}',
    '.tbmt-pnote{margin:18px 0 6px;padding:16px 14px;border:1px solid rgba(217,181,106,.35);border-radius:18px;background:rgba(3,12,9,.6);text-align:center;font-family:"Bai Jamjuree",system-ui,sans-serif;color:#c9d6cf;font-size:13.5px;line-height:1.6}',
    '.tbmt-pnote b{color:#f7e3a4;font-weight:600}',
    '.tbmt-pnote a{display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;height:42px;padding:0 20px;border-radius:999px;border:1px solid rgba(217,181,106,.6);color:#f7e3a4;font-weight:700;font-size:14px;text-decoration:none;white-space:nowrap}',
    '.tbmt-pnote a:before{content:"";width:8px;height:8px;border-radius:50%;background:#06c755}'
  ].join('\n');
  var s = d.createElement('style'); s.id = 'tbmt-css'; s.textContent = css; d.head.appendChild(s);
  /* page marker: the site is a single-page app, so follow route changes */
  var mark = function () {
    var p = location.pathname.replace(/\/+$/, '');
    var v = /^\/login$/.test(p) ? 'login' : /^\/register/.test(p) ? 'register' : 'other';
    if (H.getAttribute('data-tbp') !== v) H.setAttribute('data-tbp', v);
    var sv = /^\/promotion\/condition\//.test(p) ? 'pcond' : /^\/promotion\/history$/.test(p) ? 'phist' : '';
    if ((H.getAttribute('data-tbv') || '') !== sv) H.setAttribute('data-tbv', sv);
  };
  mark();
  ['pushState', 'replaceState'].forEach(function (k) { var o = history[k]; history[k] = function () { var r = o.apply(this, arguments); setTimeout(mark, 0); return r; }; });
  addEventListener('popstate', mark);
  /* promotion names: Thai text may be broken in the middle of a phrase ("วันละ / ครั้ง"), and CSS cannot stop that.
     Wrap each space-separated phrase in a span that stays in one piece (a number stays with the word before it).
     Presentation only: the text itself is not changed. */
  var wrapNames = function () {
    var hs = d.querySelectorAll('.promotion-image-frame~h3,html[data-tbv=pcond] .liquid-glass-bg .space-y-2>.mt-6>h2,section.public-promotions article h2');
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i];
      if (h.querySelector('.tbw') || h.children.length) continue;
      var t = (h.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t) continue;
      var w = t.split(' '), g = [];
      for (var j = 0; j < w.length; j++) {
        if (g.length && /^[\d(]*\d[\d,.]*%?\)?$/.test(w[j])) g[g.length - 1] += ' ' + w[j]; else g.push(w[j]);
      }
      h.textContent = '';
      for (var k = 0; k < g.length; k++) {
        var sp = d.createElement('span'); sp.className = 'tbw'; sp.textContent = g[k];
        h.appendChild(sp);
        if (k < g.length - 1) h.appendChild(d.createTextNode(' '));
      }
    }
  };
  /* two static information blocks the site owner asked for (text + links only; nothing is read from the page):
     - official channels / 18+ / fake-site warning at the end of the login, register and home panels
     - a note with a customer-service button under the promotion list */
  var LN1 = 'https://lin.ee/6ywKBzZ', LN2 = 'https://lin.ee/9Eye7Hr';
  var TRUST = '<div class="tbmt-age"><span class="tbmt-18">18+</span><span><span class="tbmt-nw">สำหรับผู้มีอายุ 18 ปีขึ้นไป</span> <span class="tbmt-nw">เล่นอย่างมีความรับผิดชอบ</span></span></div>' +
    '<div class="tbmt-ot">ช่องทาง Official</div><div class="tbmt-ch"><a href="https://tronbet123.com/" target="_blank" rel="noopener">tronbet123.com</a>' +
    '<a class="tbmt-ln" href="' + LN1 + '" target="_blank" rel="noopener">LINE @tronbet123</a><a class="tbmt-ln" href="' + LN2 + '" target="_blank" rel="noopener">LINE @trb123</a></div>' +
    '<div class="tbmt-wn"><span class="tbmt-nw">ระวังเว็บไซต์และบัญชี LINE ปลอม</span> <span class="tbmt-nw">ทีมงานจะไม่ขอรหัสผ่านหรือรหัส PIN</span></div>';
  var PNOTE = '<div><b>โบนัสแต่ละรายการมีเงื่อนไขของตัวเอง</b><br>กรุณาอ่าน "เงื่อนไขเพิ่มเติม" ให้ครบก่อนกดรับ</div><a href="' + LN1 + '" target="_blank" rel="noopener">สอบถามฝ่ายบริการลูกค้าทาง LINE</a>';
  var put = function (cls, html, parent, after, before) {
    var old = d.querySelector('.' + cls);
    if (!parent) { if (old) old.remove(); return; }
    if (old && old.parentNode === parent) return;
    if (old) old.remove();
    var e = d.createElement('div'); e.className = cls; e.innerHTML = html;
    if (before && before.parentNode === parent) parent.insertBefore(e, before); else if (after && after.parentNode === parent) parent.insertBefore(e, after.nextSibling); else parent.appendChild(e);
  };
  var ensureExtras = function () {
    if (window.name === 'tbchat') return;
    var p = location.pathname.replace(/\/+$/, '') || '/';
    var th = (p === '/' || p === '/login' || /^\/register/.test(p)) ? d.querySelector('.content-wrapper .liquid-glass-bg') : null;
    var tf = null; if (th) for (var ti = th.children.length - 1; ti >= 0; ti--) if (/(^| )border-t( |$)/.test(th.children[ti].className || '')) { tf = th.children[ti]; break; }
    put('tbmt-trust', TRUST, th, null, tf);
    var pp = null, pa = null;
    if (p === '/promotion') {
      var fr = d.querySelector('.promotion-image-frame'), gs = d.querySelector('section.public-promotions');
      if (fr && fr.parentNode && fr.parentNode.parentNode) { pa = fr.parentNode.parentNode; pp = pa.parentNode; }
      else if (gs && gs.querySelector('article')) pp = gs;
    }
    put('tbmt-pnote', PNOTE, pp, pa);
  };
  var wnT = 0, wnQ = function () { if (wnT) return; wnT = setTimeout(function () { wnT = 0; try { wrapNames(); } catch (e) {} try { ensureExtras(); } catch (e) {} }, 120); };
  try { new MutationObserver(wnQ).observe(d.documentElement, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  wnQ();
  /* live chat widget (requested by the site owner): load it once, unless the page already has it.
     Chat-only mode: when this page is opened inside the main site's chat frame (iframe name "tbchat"),
     hide the page, open the chat panel full-frame and tell the parent when it is closed / has unread replies.
     That way the chat on tronbet123.com and on m.tronbet123.com is one and the same visitor. */
  var CH = false; try { CH = window.name === 'tbchat' && window.parent !== window; } catch (e) {}
  if (CH) {
    H.setAttribute('data-tbchat', '1');
    var cs = d.createElement('style');
    cs.textContent = 'html[data-tbchat],html[data-tbchat] body{background:transparent!important;overflow:hidden!important}html[data-tbchat] body>*:not(#live-chat-widget){display:none!important}';
    d.head.appendChild(cs);
    window.__liveChatOpenRequested = true;
  }
  var LC = 'https://tronbet123.livechat.cv/widget.js?version=v2';
  if (!d.querySelector('script[src*="tronbet123.livechat.cv/widget.js"]')) {
    var lc = d.createElement('script'); lc.src = LC; lc.defer = true; d.head.appendChild(lc);
  }
  var say = function (o) { try { window.parent.postMessage(o, '*'); } catch (e) {} };
  /* style inside the widget's shadow root: normal pages = lift the button above the bottom menu bar on narrow screens */
  var n = 0, tm = setInterval(function () {
    var w = d.getElementById('live-chat-widget'), s = w && w.shadowRoot;
    if (s && !s.getElementById('tbmt-lc')) {
      var st = d.createElement('style'); st.id = 'tbmt-lc';
      st.textContent = CH
        ? '.lc-btn,.lc-visitor-control{display:none!important}.lc-panel{left:0!important;right:0!important;top:0!important;bottom:0!important;width:100%!important;max-width:100%!important;height:100%!important;max-height:100%!important;border-radius:0!important;box-shadow:none!important;animation:none!important}'
        : '@media (max-width:860px){.lc-btn{bottom:calc(112px + env(safe-area-inset-bottom,0px))!important;right:12px!important;width:52px!important;height:52px!important}.lc-visitor-control{top:auto!important;left:auto!important;bottom:calc(154px + env(safe-area-inset-bottom,0px))!important;right:8px!important}}';
      s.appendChild(st);
      if (CH) {
        var cl = s.querySelector('.lc-close'), bd = s.querySelector('.lc-badge');
        if (cl) cl.addEventListener('click', function () { say({ type: 'tb_chat_close' }); });
        if (bd && window.MutationObserver) new MutationObserver(function () { say({ type: 'tb_chat_unread', n: parseInt(bd.textContent, 10) || 0 }); }).observe(bd, { childList: true, characterData: true, subtree: true });
        if (window.LiveChat && window.LiveChat.open) window.LiveChat.open();
        say({ type: 'tb_chat_ready' });
      }
    }
    if ((s && s.getElementById('tbmt-lc')) || ++n > 60) clearInterval(tm);
  }, CH ? 150 : 500);
  if (CH) addEventListener('message', function (e) {
    if (e.source !== window.parent || !e.data) return;
    if (e.data.type === 'tb_chat_open' && window.LiveChat) window.LiveChat.open();
    if (e.data.type === 'tb_chat_hide' && window.LiveChat) window.LiveChat.close();
  });
})();