// slide 4 — S4 LTV × MNO (공급자 관점)
window.SLIDES.push({
  "type": "slide",
  "n": 4,
  "foot": "04",
  "label": "S4 LTV × MNO (공급자 관점)",
  "html": `<section class="slide">
  <div class="pad">
    <span class="tag">공급자 관점: LTVxMNO Profile</span>
    <h2 class="h">LTV × MNO — 가치 판단과 특성 이해</h2>
    <p class="sub">LTV 기반 고객의 <b>가치</b> 판단과 MNO 관점의 고객 <b>특성</b> 이해</p>
    <div class="combo2">
      <div class="cmx">
        <div style="display:flex; align-items:stretch; flex:1;">
          <div class="vaxis"><span>누적 LTV</span></div>
          <div style="display:flex; flex-direction:column; flex:1;">
            <div class="cmxgrid" style="flex:1;">
              <div class="mcell lab" style="grid-column:1;grid-row:1;">상</div>
              <div class="mcell lab" style="grid-column:1;grid-row:2;">중</div>
              <div class="mcell lab" style="grid-column:1;grid-row:3;">하</div>
              <div class="mcell" style="grid-column:2;grid-row:1 / span 2; background:linear-gradient(155deg,#D0D7F0,#BFC8E9); color:#2E3A79;"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5l3.5 3.5 2.5-2.5 4.5 5"/><path d="M11 11.5h3.5V8"/></svg>이탈 위험</div>
              <div class="mcell" style="grid-column:2;grid-row:3; background:linear-gradient(155deg,#F5F6FC,#ECEEF7); color:#8A8FA6;"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="8" cy="8" r="5.3"/><path d="M5.7 8h4.6"/></svg>저가치</div>
              <div class="mcell" style="grid-column:3;grid-row:1 / span 2; background:linear-gradient(155deg,#EFF2FB,#E4E9F6); color:#4C5585;"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3.5 6.2h9M3.5 9.8h9"/></svg>일반</div>
              <div class="mcell" style="grid-column:3;grid-row:3; background:linear-gradient(155deg,#E0E6F6,#CFD7F0); color:#39447F;"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 8a5.5 5.5 0 1 1-1.7-4"/><path d="M13.8 2.5V6h-3.5"/></svg>가치 관리</div>
              <div class="mcell" style="grid-column:4;grid-row:1; background:linear-gradient(155deg,#3848AE,#26338C); color:#fff; font-weight:700;"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.3l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 12.9 4.2 15l.7-4.3-3.1-3 4.3-.6z"/></svg>고가치 핵심</div>
              <div class="mcell" style="grid-column:4;grid-row:2 / span 2; background:linear-gradient(155deg,#C3CBEE,#A9B4E1); color:#2A3576;"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 11l3.5-3.5 2.5 2.5 4.5-5"/><path d="M11 4.5h3.5V8"/></svg>고가치 잠재</div>
              <div class="mcell lab" style="grid-column:2;grid-row:4;">하</div>
              <div class="mcell lab" style="grid-column:3;grid-row:4;">중</div>
              <div class="mcell lab" style="grid-column:4;grid-row:4;">상</div>
            </div>
            <div class="haxis">잔여 LTV</div>
          </div>
        </div>
        <div class="ltv-desc">
          <div><b>누적 LTV</b> 지금까지 벌어들인 가치</div>
          <div><b>잔여 LTV</b> 앞으로 더 벌 가치 · 소진 시 이탈 신호</div>
        </div>
      </div>
      <div class="conn"><span>가치</span></div>
      <div class="hub2">고객</div>
      <div class="mm-branches c2">
        <span class="stublab">특성</span>
        <div class="mm-row"><div class="mm-cat">가입상태<span>7</span></div><div class="mm-leaves"><span class="lf">온라인구매선호</span><span class="lf">선택약정만료임박</span><span class="lf">신규유입</span><span class="lf">2040</span><span class="lf">무약정</span><span class="lf">10년이상장기</span><span class="lf">저비용</span></div></div>
        <div class="mm-row"><div class="mm-cat">단말<span>7</span></div><div class="mm-leaves"><span class="lf">고가자급단말</span><span class="lf">플래그십얼리어답터</span><span class="lf">노후단말교체대기</span><span class="lf">단말제조사로열티</span><span class="lf">중고단말</span><span class="lf">다기기라이트</span><span class="lf">단말교체초기</span></div></div>
        <div class="mm-row"><div class="mm-cat">상품<span>12</span></div><div class="mm-leaves"><span class="lf">고가요금제</span><span class="lf">유료부가서비스</span><span class="lf">중간요금제</span><span class="lf">데이터갈증</span><span class="lf">LTE이하</span><span class="lf">저가요금제</span><span class="lf">무선월정액3만원미만</span><span class="lf">무선월정액3만원대</span><span class="lf" style="opacity:.55;">…</span></div></div>
        <div class="mm-row"><div class="mm-cat">혜택<span>4</span></div><div class="mm-leaves"><span class="lf">멤버십고사용</span><span class="lf">온가족결합락인</span><span class="lf">유무선락인</span><span class="lf">락인취약</span></div></div>
        <div class="mm-row"><div class="mm-cat">CS<span>1</span></div><div class="mm-leaves"><span class="lf">VOC제기</span></div></div>
      </div>
    </div>
  </div>
  <div class="foot">04</div>
</section>`
});
