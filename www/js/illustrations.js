// Схематичные офлайн-иллюстрации упражнений (SVG)
window.EXERCISE_SVG = {
  warmup_joints: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="120" cy="30" r="12" stroke="currentColor" stroke-width="3"/>
    <path d="M120 42V92M120 92L98 140M120 92L142 140" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M84 62C96 52 144 52 156 62" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
    <path d="M82 54A42 42 0 0 1 158 54" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 4"/>
    <circle cx="120" cy="60" r="4" fill="var(--accent)"/>
    <circle cx="120" cy="92" r="4" fill="var(--accent)"/>
  </svg>`,
  jump_rope: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="120" cy="34" r="11" stroke="currentColor" stroke-width="3"/>
    <path d="M120 45V88M120 88L108 128M120 88L132 128M120 56L92 72M120 56L148 72" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M92 72C60 110 80 146 120 146C160 146 180 110 148 72" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="5 3"/>
    <path d="M104 142L136 142" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
  </svg>`,
  cat_cow: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="40" y1="132" x2="200" y2="132" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="66" cy="78" r="10" stroke="currentColor" stroke-width="3"/>
    <path d="M76 80C102 58 138 58 164 82" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M82 82L82 130M162 82L162 112L184 130" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M120 48L120 34M114 40L120 34L126 40" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  squat: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="50" y1="142" x2="190" y2="142" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="110" cy="44" r="11" stroke="currentColor" stroke-width="3"/>
    <path d="M110 55L96 94L134 104L122 140" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M110 64L136 74" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <rect x="130" y="66" width="16" height="10" rx="3" fill="var(--accent)"/>
    <path d="M76 74L76 102M70 96L76 102L82 96" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  rdl: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="50" y1="142" x2="190" y2="142" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="152" cy="64" r="11" stroke="currentColor" stroke-width="3"/>
    <path d="M142 70L98 84L106 140" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M134 73L130 112" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <rect x="121" y="110" width="18" height="10" rx="3" fill="var(--accent)"/>
    <path d="M84 84L68 84" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  bent_row: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="50" y1="142" x2="190" y2="142" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="154" cy="60" r="11" stroke="currentColor" stroke-width="3"/>
    <path d="M144 66L100 84L94 114L104 140" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M134 70L116 54L126 92" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="118" y="90" width="18" height="9" rx="3" fill="var(--accent)"/>
  </svg>`,
  floor_press: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="35" y1="132" x2="205" y2="132" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="62" cy="118" r="10" stroke="currentColor" stroke-width="3"/>
    <path d="M74 126H136L162 96L182 128" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M98 126V74" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <rect x="88" y="66" width="20" height="9" rx="3" fill="var(--accent)"/>
    <path d="M116 96V74M111 80L116 74L121 80" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  plank: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="35" y1="130" x2="205" y2="130" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="62" cy="92" r="10" stroke="currentColor" stroke-width="3"/>
    <path d="M74 96L178 116L182 128" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M84 98L84 126H68" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="80" y1="84" x2="174" y2="102" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 4"/>
  </svg>`,
  lunge: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="40" y1="142" x2="200" y2="142" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="118" cy="36" r="11" stroke="currentColor" stroke-width="3"/>
    <path d="M118 47V88M118 88L152 92L152 140M118 88L88 124L68 124" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M118 58L118 84" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <rect x="110" y="82" width="16" height="9" rx="3" fill="var(--accent)"/>
  </svg>`,
  ohp: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="60" y1="146" x2="180" y2="146" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="120" cy="54" r="11" stroke="currentColor" stroke-width="3"/>
    <path d="M120 65V106M120 106L108 144M120 106L132 144" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M120 74L96 58V28M120 74L144 58V28" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="86" y="20" width="68" height="8" rx="4" fill="var(--accent)"/>
  </svg>`,
  lateral_raise: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="60" y1="146" x2="180" y2="146" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="120" cy="40" r="11" stroke="currentColor" stroke-width="3"/>
    <path d="M120 51V98M120 98L108 144M120 98L132 144" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M68 62H172" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <rect x="56" y="57" width="14" height="10" rx="3" fill="var(--accent)"/>
    <rect x="170" y="57" width="14" height="10" rx="3" fill="var(--accent)"/>
  </svg>`,
  arms: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="120" cy="38" r="11" stroke="currentColor" stroke-width="3"/>
    <path d="M120 49V100M120 100L108 144M120 100L132 144" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M120 60L100 84L112 62" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M120 60L140 84L128 62" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="112" cy="58" r="5" fill="var(--accent)"/>
    <circle cx="128" cy="58" r="5" fill="var(--accent)"/>
  </svg>`,
  bicycle: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="35" y1="132" x2="205" y2="132" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="68" cy="96" r="10" stroke="currentColor" stroke-width="3"/>
    <path d="M76 104L116 124L134 94L114 88" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M116 124L174 106" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M78 96L106 88" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="174" cy="106" r="4" fill="var(--accent)"/>
  </svg>`,
  glute_bridge: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="35" y1="134" x2="205" y2="134" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="58" cy="122" r="10" stroke="currentColor" stroke-width="3"/>
    <path d="M70 128L126 90L164 94L172 132" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="116" y="79" width="22" height="10" rx="3" fill="var(--accent)"/>
    <line x1="152" y1="88" x2="152" y2="104" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,
  kickback: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="40" y1="142" x2="200" y2="142" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <line x1="76" y1="36" x2="76" y2="142" stroke="currentColor" stroke-width="3" opacity="0.4"/>
    <circle cx="104" cy="38" r="10" stroke="currentColor" stroke-width="3"/>
    <path d="M104 48V92M104 92L104 140M104 62L78 68" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M104 92L156 124" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
    <rect x="148" y="118" width="12" height="8" rx="2" fill="var(--accent)"/>
  </svg>`,
  side_leg: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="35" y1="132" x2="205" y2="132" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="62" cy="112" r="10" stroke="currentColor" stroke-width="3"/>
    <path d="M70 120L122 126L184 128" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M122 126L176 82" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
    <rect x="166" y="78" width="12" height="8" rx="2" fill="var(--accent)"/>
  </svg>`,
  dead_bug: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="35" y1="134" x2="205" y2="134" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="62" cy="120" r="10" stroke="currentColor" stroke-width="3"/>
    <path d="M74 128H134" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M94 128V84M134 128V94H162" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M94 128L56 116M134 128L182 114" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
  </svg>`,
  donkey_kick: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="35" y1="134" x2="205" y2="134" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="66" cy="84" r="10" stroke="currentColor" stroke-width="3"/>
    <path d="M76 86H136M82 86V132M132 86V132" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M136 86H168V52" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="162" y="54" width="12" height="8" rx="2" fill="var(--accent)"/>
  </svg>`,
  clamshell: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="35" y1="132" x2="205" y2="132" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="62" cy="110" r="10" stroke="currentColor" stroke-width="3"/>
    <path d="M70 118L116 124L154 126L136 130" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M116 124L150 92L136 128" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="142" y1="98" x2="146" y2="122" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="3 3"/>
  </svg>`,
  band_row: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="35" y1="134" x2="205" y2="134" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="84" cy="68" r="10" stroke="currentColor" stroke-width="3"/>
    <path d="M84 78V128H172" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M84 90L68 104L98 106" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="98" y1="106" x2="172" y2="122" stroke="var(--accent)" stroke-width="3"/>
  </svg>`,
  stretch: `<svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="35" y1="134" x2="205" y2="134" stroke="currentColor" stroke-width="2" opacity="0.3"/>
    <circle cx="152" cy="116" r="10" stroke="currentColor" stroke-width="3"/>
    <path d="M64 130H116L138 112" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M144 122L192 128" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
  </svg>`
};
