// slide 5 — Dynamic Profile 개요 (360 다이어그램 응용)
window.SLIDES.push({
  "type": "slide",
  "n": 5,
  "foot": "05",
  "label": "S7 Dynamic 개요 (360 응용)",
  "html": `<section class="slide">
  <div class="pad">
    <span class="tag">사용자 관점: Dynamic Profile</span>
    <h2 class="h">고객 행동 로그 × LLM — 관심사 추정</h2>
    <p class="sub">고객 가치와 MNO 특성에서 한 걸음 더 나아가, 실제 관심사 Profiling</p>
    <div style="position:absolute; left:60px; right:60px; top:164px;">
    <svg viewBox="0 0 1110 460" width="100%" style="display:block; max-height:356px;" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
      <rect x="20" y="93" width="280" height="367" rx="22" fill="#F5F7FD" stroke="#E3E9F7"/>
      <rect x="620" y="93" width="470" height="367" rx="22" fill="#F3F4FB" stroke="#E4E6F2"/>
      <text x="160" y="80" text-anchor="middle" font-size="19" font-weight="700" fill="#2A3A9E">서비스 공급자 관점</text>
      <text x="855" y="80" text-anchor="middle" font-size="19" font-weight="700" fill="#171E52">사용자 관점</text>
      <text x="160" y="114" text-anchor="middle" font-size="14.5" fill="#6E7280">고객 가치 기반 MNO 특성 이해</text>
      <text x="855" y="121" text-anchor="middle" font-size="14.5" fill="#6E7280">LLM의 고객 행동 로그 분석에 따른 관심사 추정</text>
      <circle cx="460" cy="278" r="160" fill="none" stroke="#DDE1EE" stroke-width="1.4" stroke-dasharray="4 6"/>
      <circle cx="460" cy="278" r="124" fill="none" stroke="#E4E7F1" stroke-width="1.2" stroke-dasharray="4 6"/>
      <path d="M460,278 H320 V230 H280" fill="none" stroke="#C6CDE1" stroke-width="3"/>
      <path d="M460,278 H320 V326 H280" fill="none" stroke="#C6CDE1" stroke-width="3"/>
      <path d="M460,278 H596 V177 H636" fill="none" stroke="#C6CDE1" stroke-width="3"/>
      <line x1="460" y1="278" x2="636" y2="278" stroke="#C6CDE1" stroke-width="3"/>
      <path d="M460,278 H596 V377 H636" fill="none" stroke="#C6CDE1" stroke-width="3"/>
      <rect x="40" y="140" width="240" height="117" rx="14" fill="#fff" stroke="#D9E0F2"/>
      <rect x="56" y="180" width="14" height="14" rx="3" fill="#D9DEF2"/>
      <rect x="72" y="180" width="14" height="14" rx="3" fill="#C3CBEE"/>
      <rect x="88" y="180" width="14" height="14" rx="3" fill="#2A3A9E"/>
      <rect x="56" y="196" width="14" height="14" rx="3" fill="#E4E7F5"/>
      <rect x="72" y="196" width="14" height="14" rx="3" fill="#D0D7F0"/>
      <rect x="88" y="196" width="14" height="14" rx="3" fill="#A9B4E1"/>
      <rect x="56" y="212" width="14" height="14" rx="3" fill="#F5F6FC"/>
      <rect x="72" y="212" width="14" height="14" rx="3" fill="#EFF2FB"/>
      <rect x="88" y="212" width="14" height="14" rx="3" fill="#C3CBEE"/>
      <text x="118" y="182" text-anchor="start" font-size="21" font-weight="700" fill="#2A3A9E">LTV Profile</text>
      <text x="118" y="210" text-anchor="start" font-size="15" fill="#6E7280">고객 가치</text>
      <text x="118" y="234" text-anchor="start" font-size="12.5" fill="#9AA0BE">누적×잔여 매트릭스</text>
      <rect x="40" y="284" width="240" height="117" rx="14" fill="#fff" stroke="#D9E0F2"/>
      <rect x="56" y="327" width="46" height="7" rx="3" fill="#4257D8"/>
      <rect x="56" y="337" width="38" height="7" rx="3" fill="#4257D8"/>
      <rect x="56" y="347" width="44" height="7" rx="3" fill="#4257D8"/>
      <rect x="56" y="357" width="30" height="7" rx="3" fill="#4257D8"/>
      <rect x="56" y="367" width="20" height="7" rx="3" fill="#4257D8"/>
      <text x="118" y="326" text-anchor="start" font-size="21" font-weight="700" fill="#4257D8">MNO Profile</text>
      <text x="118" y="354" text-anchor="start" font-size="15" fill="#6E7280">이용 특성</text>
      <text x="118" y="378" text-anchor="start" font-size="12.5" fill="#9AA0BE">5개 카테고리 특성</text>
      <rect x="636" y="145" width="204" height="58" rx="13" fill="#fff" stroke="#DADCEC"/>
      <text x="738" y="171" text-anchor="middle" font-size="17"><tspan font-weight="700" fill="#2A3A9E">CDR</tspan><tspan fill="#6E7280"> · 통화</tspan></text>
      <text x="738" y="193" text-anchor="middle" font-size="12.5" fill="#9AA0BE">어떤 업체와 통화했나</text>
      <rect x="636" y="245" width="204" height="58" rx="13" fill="#fff" stroke="#DADCEC"/>
      <text x="738" y="271" text-anchor="middle" font-size="17"><tspan font-weight="700" fill="#2A3A9E">XDR</tspan><tspan fill="#6E7280"> · 앱·웹</tspan></text>
      <text x="738" y="293" text-anchor="middle" font-size="12.5" fill="#9AA0BE">어떤 앱·웹에 접속했나</text>
      <rect x="636" y="345" width="204" height="58" rx="13" fill="#fff" stroke="#DADCEC"/>
      <text x="738" y="371" text-anchor="middle" font-size="17"><tspan font-weight="700" fill="#2A3A9E">LOC</tspan><tspan fill="#6E7280"> · 방문</tspan></text>
      <text x="738" y="393" text-anchor="middle" font-size="12.5" fill="#9AA0BE">어느 장소를 방문했나</text>
      <path d="M840,177 H850 V277 H860" fill="none" stroke="#C6CDE1" stroke-width="3" stroke-linejoin="round"/>
      <line x1="840" y1="277" x2="860" y2="277" stroke="#C6CDE1" stroke-width="3"/>
      <path d="M840,377 H850 V277 H860" fill="none" stroke="#C6CDE1" stroke-width="3" stroke-linejoin="round"/>
      <line x1="860" y1="277" x2="886" y2="277" stroke="#C6CDE1" stroke-width="3"/>
      <polygon points="878,269 878,285 892,277" fill="#C6CDE1"/>
      <rect x="894" y="217" width="180" height="120" rx="16" fill="#171E52"/>
      <text x="984" y="259" text-anchor="middle" font-size="24" font-weight="700" fill="#fff">Dynamic</text>
      <text x="984" y="285" text-anchor="middle" font-size="24" font-weight="700" fill="#fff">Profile</text>
      <text x="984" y="311" text-anchor="middle" font-size="12" fill="#B9C2E4">관심사 세그먼트 자동 추론</text>
      <circle cx="460" cy="278" r="90" fill="#171E52"/>
      <text x="460" y="289" text-anchor="middle" font-size="32" font-weight="700" fill="#fff">고객</text>
    </svg>
    <div style="margin-top:10px; font-size:13px; color:var(--mut); text-align:center;">전사공지 <b style="color:var(--gray-tx);">#32693</b> · “매달 새로고침되는 400+ 세그먼트 ⚡ 클릭만 하세요! #Dynamic Profile” 참고</div>
    </div>
  </div>
  <div class="foot">05</div>
</section>`
});
