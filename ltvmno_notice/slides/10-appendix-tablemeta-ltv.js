// slide A1 — Table Meta (LTV)
window.SLIDES.push({
  "type": "slide",
  "n": 9,
  "foot": "A1",
  "label": "A1 Table Meta - LTV",
  "html": `<section class="slide">
  <div class="pad">
    <span class="tag mut" style="background:#F4F4F6;color:var(--gray-tx);border:1px solid var(--line);">부록 · Table Meta</span>
    <h2 class="h" style="font-size:30px;">LTV Profile</h2>
    <div style="display:flex; gap:24px; margin:auto 0; align-items:center; justify-content:center;">
      <div style="flex:0 0 50%; min-width:0;">
        <div class="dbtable">
          <div class="tname">di_cpm.ltv_profile_meta</div>
          <div class="tm-hd"><span>컬럼</span><span>타입</span><span>파티션</span><span>설명</span></div>
          <div class="row"><span class="col">profile_nm</span><span class="type">string</span><span class="pt"></span><span class="desc">profile 명</span></div>
          <div class="row"><span class="col">profile_rule</span><span class="type">string</span><span class="pt"></span><span class="desc">profile 할당 규칙</span></div>
          <div class="row"><span class="col">profile_id</span><span class="type">int</span><span class="pt"></span><span class="desc">profile id</span></div>
          <div class="row"><span class="col">ym</span><span class="type">string</span><span class="pt">Y</span><span class="desc">yyyymm</span></div>
        </div>
        <div class="dbtable">
          <div class="tname">di_cpm.ltv_profile</div>
          <div class="tm-hd"><span>컬럼</span><span>타입</span><span>파티션</span><span>설명</span></div>
          <div class="row"><span class="col">svc_mgmt_num</span><span class="type">string</span><span class="pt"></span><span class="desc">서비스관리번호</span></div>
          <div class="row"><span class="col">profile_id</span><span class="type">int</span><span class="pt"></span><span class="desc">할당 profile id</span></div>
          <div class="row"><span class="col">profile_nm</span><span class="type">string</span><span class="pt"></span><span class="desc">할당 profile 명</span></div>
          <div class="row"><span class="col">ym</span><span class="type">string</span><span class="pt">Y</span><span class="desc">yyyymm</span></div>
        </div>
      </div>
      <div style="flex:0 0 30%; min-width:0; margin-top:32px;">
        <svg viewBox="0 0 440 350" width="100%" style="display:block; max-height:320px;" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
          <rect x="40" y="16" width="360" height="118" rx="12" fill="#fff" stroke="#D9E0F2"/>
          <text x="58" y="42" font-size="17" font-weight="700" fill="#2A3A9E">di_cpm.ltv_profile_meta</text>
          <line x1="54" y1="54" x2="386" y2="54" stroke="#E7E7EC" stroke-width="1"/>
          <text x="58" y="72" font-size="15" fill="#33343A">profile_id</text><text x="382" y="72" font-size="12.5" fill="#9AA0BE" text-anchor="end">PK</text>
          <text x="58" y="90" font-size="15" fill="#33343A">profile_nm</text>
          <text x="58" y="108" font-size="15" fill="#33343A">profile_rule</text>
          <text x="58" y="126" font-size="15" fill="#33343A">ym</text>
          <line x1="220" y1="134" x2="220" y2="190" stroke="#C6CDE1" stroke-width="2.5"/>
          <line x1="210" y1="146" x2="230" y2="146" stroke="#C6CDE1" stroke-width="2.5"/>
          <line x1="220" y1="190" x2="206" y2="204" stroke="#C6CDE1" stroke-width="2.5" fill="none"/>
          <line x1="220" y1="190" x2="220" y2="204" stroke="#C6CDE1" stroke-width="2.5"/>
          <line x1="220" y1="190" x2="234" y2="204" stroke="#C6CDE1" stroke-width="2.5" fill="none"/>
          <rect x="40" y="204" width="360" height="118" rx="12" fill="#fff" stroke="#D9E0F2"/>
          <text x="58" y="230" font-size="17" font-weight="700" fill="#2A3A9E">di_cpm.ltv_profile</text>
          <line x1="54" y1="242" x2="386" y2="242" stroke="#E7E7EC" stroke-width="1"/>
          <text x="58" y="260" font-size="15" fill="#33343A">profile_id</text><text x="382" y="260" font-size="12.5" fill="#9AA0BE" text-anchor="end">FK</text>
          <text x="58" y="278" font-size="15" fill="#33343A">svc_mgmt_num</text>
          <text x="58" y="296" font-size="15" fill="#33343A">profile_nm</text>
          <text x="58" y="314" font-size="15" fill="#33343A">ym</text>
        </svg>
      </div>
    </div>
  </div>
  <div class="foot">A1</div>
</section>`
});
