(function(){
var T = window.T || {};
function t(k, d){ return T[k] || d; }

var ls = document.querySelector('.lang-switch');
if (ls && !ls.querySelector('a[hreflang="zh"]')) {
  var za = document.createElement('a');
  za.href = '/zh/'; za.hreflang = 'zh'; za.textContent = '中文';
  ls.appendChild(za);
}

var SVG = {};

SVG.hero = function(){ return `<svg viewBox="0 0 520 330" xmlns="http://www.w3.org/2000/svg" style="width:100%;display:block;">
          <!-- bg -->
          <rect width="520" height="330" fill="#FAF8F3"/>
          <!-- sidebar -->
          <rect width="140" height="330" fill="#F3EDE2"/>
          <rect x="140" width="1" height="330" fill="#E0D9CE"/>
          <!-- sidebar logo -->
          <text x="16" y="26" font-family="Cormorant Garamond,serif" font-size="13.5" font-weight="600" fill="#1C1915">Atomic.<tspan fill="#1A5C45">eCTD</tspan></text>
          <line x1="10" y1="34" x2="132" y2="34" stroke="#E0D9CE" stroke-width="1"/>
          <!-- nav items -->
          <rect x="8" y="40" width="126" height="26" rx="5" fill="rgba(26,92,69,0.1)"/>
          <text x="22" y="57.5" font-family="Outfit,sans-serif" font-size="11.5" fill="#1A5C45" font-weight="500">Dashboard</text>
          <rect x="14" y="45.5" width="2.5" height="14" rx="1.5" fill="#1A5C45"/>
          <text x="22" y="86" font-family="Outfit,sans-serif" font-size="11.5" fill="#7A7068">Submissions</text>
          <text x="22" y="108" font-family="Outfit,sans-serif" font-size="11.5" fill="#7A7068">Validation</text>
          <text x="22" y="130" font-family="Outfit,sans-serif" font-size="11.5" fill="#7A7068">Reports</text>
          <text x="22" y="152" font-family="Outfit,sans-serif" font-size="11.5" fill="#7A7068">Settings</text>
          <line x1="10" y1="164" x2="132" y2="164" stroke="#E0D9CE" stroke-width="1"/>
          <text x="16" y="178" font-family="IBM Plex Mono,monospace" font-size="8" fill="#B8AFA4" letter-spacing="1.2">REGIONS</text>
          <rect x="10" y="184" width="52" height="17" rx="4" fill="rgba(26,92,69,0.08)"/>
          <text x="36" y="196.5" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#1A5C45" text-anchor="middle">EU EMA</text>
          <rect x="68" y="184" width="46" height="17" rx="4" fill="rgba(26,92,69,0.08)"/>
          <text x="91" y="196.5" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#1A5C45" text-anchor="middle">US FDA</text>
          <rect x="10" y="206" width="44" height="17" rx="4" fill="#EBE3D6"/>
          <text x="32" y="218.5" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#7A7068" text-anchor="middle">Canada</text>
          <rect x="60" y="206" width="34" height="17" rx="4" fill="#EBE3D6"/>
          <text x="77" y="218.5" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#7A7068" text-anchor="middle">Japan</text>
          <!-- main topbar -->
          <rect x="140" width="380" height="40" fill="#FFFFFF"/>
          <line x1="140" y1="40" x2="520" y2="40" stroke="#E0D9CE" stroke-width="1"/>
          <text x="156" y="25" font-family="Outfit,sans-serif" font-size="13" font-weight="500" fill="#1C1915">Validation Dashboard</text>
          <!-- pass badge -->
          <rect x="420" y="10" width="62" height="20" rx="5" fill="rgba(26,92,69,0.1)"/>
          <circle cx="432" cy="20" r="3.5" fill="#1A5C45"/>
          <text x="440" y="24" font-family="IBM Plex Mono,monospace" font-size="9" fill="#1A5C45">PASS</text>
          <!-- stat cards -->
          <rect x="156" y="52" width="80" height="58" rx="7" fill="#FAF8F3" stroke="#E0D9CE" stroke-width="1"/>
          <text x="168" y="70" font-family="IBM Plex Mono,monospace" font-size="7.5" fill="#B8AFA4" letter-spacing="0.8">CHECKS</text>
          <text x="168" y="96" font-family="Cormorant Garamond,serif" font-size="22" font-weight="600" fill="#1C1915">2,847</text>

          <rect x="246" y="52" width="80" height="58" rx="7" fill="#FAF8F3" stroke="#E0D9CE" stroke-width="1"/>
          <text x="258" y="70" font-family="IBM Plex Mono,monospace" font-size="7.5" fill="#B8AFA4" letter-spacing="0.8">PASSED</text>
          <text x="258" y="96" font-family="Cormorant Garamond,serif" font-size="22" font-weight="600" fill="#1A5C45">2,814</text>

          <rect x="336" y="52" width="76" height="58" rx="7" fill="#FAF8F3" stroke="#E0D9CE" stroke-width="1"/>
          <text x="348" y="70" font-family="IBM Plex Mono,monospace" font-size="7.5" fill="#B8AFA4" letter-spacing="0.8">WARNINGS</text>
          <text x="348" y="96" font-family="Cormorant Garamond,serif" font-size="22" font-weight="600" fill="#B8711A">33</text>

          <rect x="422" y="52" width="74" height="58" rx="7" fill="#FAF8F3" stroke="#E0D9CE" stroke-width="1"/>
          <text x="434" y="70" font-family="IBM Plex Mono,monospace" font-size="7.5" fill="#B8AFA4" letter-spacing="0.8">ERRORS</text>
          <text x="434" y="96" font-family="Cormorant Garamond,serif" font-size="22" font-weight="600" fill="#C04040">0</text>

          <!-- results table -->
          <rect x="156" y="122" width="250" height="196" rx="7" fill="#FFFFFF" stroke="#E0D9CE" stroke-width="1"/>
          <text x="170" y="141" font-family="Outfit,sans-serif" font-size="11.5" font-weight="500" fill="#1C1915">Validation Results</text>
          <line x1="156" y1="150" x2="406" y2="150" stroke="#E0D9CE" stroke-width="1"/>
          <text x="170" y="163" font-family="IBM Plex Mono,monospace" font-size="7.5" fill="#B8AFA4" letter-spacing="1">RULE</text>
          <text x="230" y="163" font-family="IBM Plex Mono,monospace" font-size="7.5" fill="#B8AFA4" letter-spacing="1">DESCRIPTION</text>
          <text x="367" y="163" font-family="IBM Plex Mono,monospace" font-size="7.5" fill="#B8AFA4" letter-spacing="1">STATUS</text>
          <!-- rows -->
          <line x1="156" y1="171" x2="406" y2="171" stroke="#F3EDE2" stroke-width="1"/>
          <text x="170" y="184" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#7A7068">M1-001</text>
          <text x="230" y="184" font-family="Outfit,sans-serif" font-size="9.5" fill="#7A7068">Regional M1 completeness</text>
          <rect x="362" y="174" width="36" height="14" rx="3.5" fill="rgba(26,92,69,0.1)"/>
          <text x="380" y="184.5" font-family="IBM Plex Mono,monospace" font-size="8" fill="#1A5C45" text-anchor="middle">PASS</text>

          <line x1="156" y1="193" x2="406" y2="193" stroke="#F3EDE2" stroke-width="1"/>
          <text x="170" y="206" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#7A7068">M2-101</text>
          <text x="230" y="206" font-family="Outfit,sans-serif" font-size="9.5" fill="#7A7068">CTD summary documents</text>
          <rect x="362" y="196" width="36" height="14" rx="3.5" fill="rgba(26,92,69,0.1)"/>
          <text x="380" y="206.5" font-family="IBM Plex Mono,monospace" font-size="8" fill="#1A5C45" text-anchor="middle">PASS</text>

          <rect x="156" y="203" width="250" height="22" fill="rgba(184,113,26,0.04)"/>
          <line x1="156" y1="215" x2="406" y2="215" stroke="#F3EDE2" stroke-width="1"/>
          <text x="170" y="228" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#7A7068">M3-204</text>
          <text x="230" y="228" font-family="Outfit,sans-serif" font-size="9.5" fill="#7A7068">Sequence number gap</text>
          <rect x="358" y="218" width="44" height="14" rx="3.5" fill="rgba(184,113,26,0.12)"/>
          <text x="380" y="228.5" font-family="IBM Plex Mono,monospace" font-size="8" fill="#B8711A" text-anchor="middle">WARN</text>

          <line x1="156" y1="237" x2="406" y2="237" stroke="#F3EDE2" stroke-width="1"/>
          <text x="170" y="250" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#7A7068">M4-001</text>
          <text x="230" y="250" font-family="Outfit,sans-serif" font-size="9.5" fill="#7A7068">Nonclinical study reports</text>
          <rect x="362" y="240" width="36" height="14" rx="3.5" fill="rgba(26,92,69,0.1)"/>
          <text x="380" y="250.5" font-family="IBM Plex Mono,monospace" font-size="8" fill="#1A5C45" text-anchor="middle">PASS</text>

          <line x1="156" y1="259" x2="406" y2="259" stroke="#F3EDE2" stroke-width="1"/>
          <text x="170" y="272" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#7A7068">FDA-V4</text>
          <text x="230" y="272" font-family="Outfit,sans-serif" font-size="9.5" fill="#7A7068">eCTD v4 schema check</text>
          <rect x="362" y="262" width="36" height="14" rx="3.5" fill="rgba(26,92,69,0.1)"/>
          <text x="380" y="272.5" font-family="IBM Plex Mono,monospace" font-size="8" fill="#1A5C45" text-anchor="middle">PASS</text>

          <!-- score -->
          <text x="170" y="302" font-family="IBM Plex Mono,monospace" font-size="7.5" fill="#B8AFA4" letter-spacing="0.8">COMPLIANCE</text>
          <rect x="170" y="308" width="226" height="5" rx="2.5" fill="#EBE3D6"/>
          <rect x="170" y="308" width="218" height="5" rx="2.5" fill="#1A5C45"/>
          <text x="406" y="313" font-family="IBM Plex Mono,monospace" font-size="8" fill="#1A5C45" text-anchor="end">98.8%</text>

          <!-- right panel -->
          <rect x="416" y="122" width="90" height="196" rx="7" fill="#FFFFFF" stroke="#E0D9CE" stroke-width="1"/>
          <text x="430" y="141" font-family="Outfit,sans-serif" font-size="10.5" font-weight="500" fill="#1C1915">Submission</text>
          <line x1="416" y1="150" x2="506" y2="150" stroke="#E0D9CE" stroke-width="1"/>
          <text x="430" y="165" font-family="IBM Plex Mono,monospace" font-size="7.5" fill="#B8AFA4" letter-spacing="0.8">SEQUENCE</text>
          <text x="430" y="182" font-family="Cormorant Garamond,serif" font-size="20" font-weight="600" fill="#1C1915">0005</text>
          <text x="430" y="200" font-family="IBM Plex Mono,monospace" font-size="7.5" fill="#B8AFA4" letter-spacing="0.8">AUTHORITY</text>
          <rect x="430" y="206" width="48" height="15" rx="3.5" fill="rgba(26,92,69,0.1)"/>
          <text x="454" y="217" font-family="IBM Plex Mono,monospace" font-size="8" fill="#1A5C45" text-anchor="middle">EU EMA</text>
          <text x="430" y="238" font-family="IBM Plex Mono,monospace" font-size="7.5" fill="#B8AFA4" letter-spacing="0.8">MODULES</text>
          <text x="430" y="253" font-family="Outfit,sans-serif" font-size="9.5" fill="#1C1915">M1 Regional</text>
          <text x="430" y="267" font-family="Outfit,sans-serif" font-size="9.5" fill="#7A7068">M2 Summary</text>
          <text x="430" y="281" font-family="Outfit,sans-serif" font-size="9.5" fill="#7A7068">M3 Quality</text>
          <text x="430" y="295" font-family="Outfit,sans-serif" font-size="9.5" fill="#7A7068">M5 Clinical</text>
          <!-- export btn -->
          <rect x="416" y="290" width="90" height="28" rx="0 0 7 7" fill="#1A5C45"/>
          <text x="461" y="309" font-family="Outfit,sans-serif" font-size="9.5" font-weight="500" fill="#fff" text-anchor="middle">Export PDF</text>
        </svg>`; };

SVG.atom = function(){ return `<svg viewBox="0 0 340 380" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:340px;">

          <!-- background card -->
          <rect x="10" y="10" width="320" height="360" rx="16" fill="#FFFFFF" stroke="#E0D9CE" stroke-width="1"/>

          <!-- header -->
          <rect x="10" y="10" width="320" height="52" rx="16" fill="#F3EDE2"/>
          <rect x="10" y="46" width="320" height="16" fill="#F3EDE2"/>
          <line x1="10" y1="62" x2="330" y2="62" stroke="#E0D9CE" stroke-width="1"/>
          <text x="170" y="41" font-family="Cormorant Garamond,serif" font-size="14" font-weight="600" fill="#1C1915" text-anchor="middle">${t('atomTitle','Atomic Transaction Model')}</text>

          <!-- central nucleus -->
          <circle cx="170" cy="185" r="34" fill="#EEF6F1" stroke="rgba(26,92,69,0.25)" stroke-width="1.5"/>
          <circle cx="170" cy="185" r="22" fill="rgba(26,92,69,0.12)" stroke="rgba(26,92,69,0.35)" stroke-width="1"/>
          <circle cx="170" cy="185" r="11" fill="rgba(26,92,69,0.3)"/>
          <text x="170" y="181" font-family="IBM Plex Mono,monospace" font-size="7" fill="#1A5C45" text-anchor="middle">eCTD</text>
          <text x="170" y="192" font-family="Cormorant Garamond,serif" font-size="9" font-weight="600" fill="#1A5C45" text-anchor="middle">DB</text>

          <!-- orbits -->
          <ellipse cx="170" cy="185" rx="110" ry="44" stroke="rgba(26,92,69,0.15)" stroke-width="1.2" fill="none" stroke-dasharray="4 3"/>
          <ellipse cx="170" cy="185" rx="110" ry="44" stroke="rgba(26,92,69,0.1)" stroke-width="1.2" fill="none" stroke-dasharray="4 3" transform="rotate(60 170 185)"/>
          <ellipse cx="170" cy="185" rx="110" ry="44" stroke="rgba(26,92,69,0.1)" stroke-width="1.2" fill="none" stroke-dasharray="4 3" transform="rotate(120 170 185)"/>

          <!-- animated electrons -->
          <circle r="5" fill="#1A5C45" opacity="0.8">
            <animateMotion dur="5s" repeatCount="indefinite"><mpath href="#db1"/></animateMotion>
          </circle>
          <circle r="4" fill="#B8711A" opacity="0.7">
            <animateMotion dur="4s" repeatCount="indefinite" begin="1.5s"><mpath href="#db2"/></animateMotion>
          </circle>
          <circle r="3.5" fill="#1A5C45" opacity="0.55">
            <animateMotion dur="6s" repeatCount="indefinite" begin="0.8s"><mpath href="#db3"/></animateMotion>
          </circle>
          <defs>
            <path id="db1" d="M280,185 A110,44 0 1,1 280,184.9"/>
            <path id="db2" d="M280,185 A110,44 0 1,1 280,184.9" transform="rotate(60 170 185)"/>
            <path id="db3" d="M280,185 A110,44 0 1,1 280,184.9" transform="rotate(120 170 185)"/>
          </defs>

          <!-- satellite nodes -->
          <!-- Viewer -->
          <rect x="18" y="100" width="72" height="42" rx="8" fill="#EEF6F1" stroke="rgba(26,92,69,0.2)" stroke-width="1"/>
          <text x="54" y="118" font-family="Outfit,sans-serif" font-size="9" font-weight="500" fill="#1A5C45" text-anchor="middle">${t('viewer','Viewer')}</text>
          <text x="54" y="133" font-family="IBM Plex Mono,monospace" font-size="8" fill="#7A7068" text-anchor="middle">${t('readOnly','read-only')}</text>
          <line x1="90" y1="121" x2="136" y2="160" stroke="rgba(26,92,69,0.2)" stroke-width="1" stroke-dasharray="3 2"/>

          <!-- Validator -->
          <rect x="18" y="220" width="72" height="42" rx="8" fill="#EEF6F1" stroke="rgba(26,92,69,0.2)" stroke-width="1"/>
          <text x="54" y="238" font-family="Outfit,sans-serif" font-size="9" font-weight="500" fill="#1A5C45" text-anchor="middle">${t('validator','Validator')}</text>
          <text x="54" y="253" font-family="IBM Plex Mono,monospace" font-size="8" fill="#7A7068" text-anchor="middle">${t('atomicCheck','atomic check')}</text>
          <line x1="90" y1="241" x2="136" y2="205" stroke="rgba(26,92,69,0.2)" stroke-width="1" stroke-dasharray="3 2"/>

          <!-- Compiler -->
          <rect x="250" y="100" width="72" height="42" rx="8" fill="#FDF3E7" stroke="rgba(184,113,26,0.25)" stroke-width="1"/>
          <text x="286" y="118" font-family="Outfit,sans-serif" font-size="9" font-weight="500" fill="#B8711A" text-anchor="middle">${t('compiler','Compiler')}</text>
          <text x="286" y="133" font-family="IBM Plex Mono,monospace" font-size="8" fill="#7A7068" text-anchor="middle">${t('atomicWrite','atomic write')}</text>
          <line x1="250" y1="121" x2="204" y2="160" stroke="rgba(184,113,26,0.2)" stroke-width="1" stroke-dasharray="3 2"/>

          <!-- Reports -->
          <rect x="250" y="220" width="72" height="42" rx="8" fill="#EEF6F1" stroke="rgba(26,92,69,0.2)" stroke-width="1"/>
          <text x="286" y="238" font-family="Outfit,sans-serif" font-size="9" font-weight="500" fill="#1A5C45" text-anchor="middle">${t('reports','Reports')}</text>
          <text x="286" y="253" font-family="IBM Plex Mono,monospace" font-size="8" fill="#7A7068" text-anchor="middle">${t('consistentRead','consistent read')}</text>
          <line x1="250" y1="241" x2="204" y2="205" stroke="rgba(26,92,69,0.2)" stroke-width="1" stroke-dasharray="3 2"/>

          <!-- guarantee label at bottom -->
          <rect x="30" y="308" width="280" height="46" rx="8" fill="#F3EDE2" stroke="#E0D9CE" stroke-width="1"/>
          <text x="170" y="326" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#B8AFA4" text-anchor="middle" letter-spacing="1">${t('guarantee','GUARANTEE')}</text>
          <text x="170" y="344" font-family="Cormorant Garamond,serif" font-size="13" font-weight="600" fill="#1C1915" text-anchor="middle">${t('guaranteeText','Complete or not at all. Never half-done.')}</text>
        </svg>`; };

SVG.v4 = function(){ return `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;">
        <defs>
          <radialGradient id="ng" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#EEF6F1"/>
            <stop offset="100%" stop-color="#F3EDE2"/>
          </radialGradient>
        </defs>
        <circle cx="150" cy="150" r="148" fill="url(#ng)" stroke="#E0D9CE" stroke-width="1"/>
        <!-- orbits -->
        <ellipse cx="150" cy="150" rx="120" ry="46" stroke="rgba(26,92,69,0.18)" stroke-width="1.5" fill="none"/>
        <ellipse cx="150" cy="150" rx="120" ry="46" stroke="rgba(26,92,69,0.13)" stroke-width="1.5" fill="none" transform="rotate(60 150 150)"/>
        <ellipse cx="150" cy="150" rx="120" ry="46" stroke="rgba(26,92,69,0.13)" stroke-width="1.5" fill="none" transform="rotate(120 150 150)"/>
        <!-- electrons -->
        <circle r="6" fill="#1A5C45" opacity="0.85">
          <animateMotion dur="4.5s" repeatCount="indefinite"><mpath href="#o1"/></animateMotion>
        </circle>
        <circle r="5" fill="#B8711A" opacity="0.75">
          <animateMotion dur="3.5s" repeatCount="indefinite" begin="1.2s"><mpath href="#o2"/></animateMotion>
        </circle>
        <circle r="4.5" fill="#1A5C45" opacity="0.6">
          <animateMotion dur="5.5s" repeatCount="indefinite" begin="0.6s"><mpath href="#o3"/></animateMotion>
        </circle>
        <defs>
          <path id="o1" d="M270,150 A120,46 0 1,1 270,149.9"/>
          <path id="o2" d="M270,150 A120,46 0 1,1 270,149.9" transform="rotate(60 150 150)"/>
          <path id="o3" d="M270,150 A120,46 0 1,1 270,149.9" transform="rotate(120 150 150)"/>
        </defs>
        <!-- nucleus -->
        <circle cx="150" cy="150" r="38" fill="rgba(26,92,69,0.06)" stroke="rgba(26,92,69,0.2)" stroke-width="1.5"/>
        <circle cx="150" cy="150" r="26" fill="rgba(26,92,69,0.1)" stroke="rgba(26,92,69,0.3)" stroke-width="1"/>
        <circle cx="150" cy="150" r="14" fill="rgba(26,92,69,0.25)"/>
        <text x="150" y="146" font-family="IBM Plex Mono,monospace" font-size="8" fill="#1A5C45" text-anchor="middle" font-weight="400">eCTD</text>
        <text x="150" y="159" font-family="Cormorant Garamond,serif" font-size="11" fill="#1A5C45" text-anchor="middle" font-weight="600">v4</text>
        <!-- authority labels -->
        <text x="274" y="148" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#B8AFA4">FDA</text>
        <text x="18" y="148" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#B8AFA4">EMA</text>
        <text x="136" y="26" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#B8AFA4">PMDA</text>
        <text x="130" y="284" font-family="IBM Plex Mono,monospace" font-size="8.5" fill="#B8AFA4">ANVISA</text>
      </svg>`; };

document.querySelectorAll('[data-svg]').forEach(function(el){
  var f = SVG[el.getAttribute('data-svg')];
  if (f) el.outerHTML = f();
});
})();

const els = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver(entries => {
  entries.forEach((e,i) => {
    if(e.isIntersecting){
      setTimeout(()=>e.target.classList.add('in'), i*90);
      obs.unobserve(e.target);
    }
  });
},{threshold:0.08,rootMargin:'0px 0px -30px 0px'});
els.forEach(el=>obs.observe(el));

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',function(e){
    const t=document.querySelector(this.getAttribute('href'));
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}
  });
});
