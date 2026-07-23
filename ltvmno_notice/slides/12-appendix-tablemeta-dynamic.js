// slide A3 — Table Meta (Dynamic Profile)
window.SLIDES.push({
  "type": "slide",
  "n": 11,
  "foot": "A3",
  "label": "A3 Table Meta - Dynamic",
  "html": `<section class="slide">
  <div class="pad">
    <span class="tag mut" style="background:#F4F4F6;color:var(--gray-tx);border:1px solid var(--line);">부록 · Table Meta</span>
    <h2 class="h" style="font-size:30px;">Dynamic Profile</h2>
    <div style="display:flex; gap:24px; margin:auto 0; align-items:center; justify-content:center;">
      <div style="flex:0 0 50%; min-width:0;">
        <div class="dbtable">
          <div class="tname">data.meta_dynamic_profile_monthly</div>
          <div class="tm-hd"><span>컬럼</span><span>타입</span><span>파티션</span><span>설명</span></div>
          <div class="row"><span class="col">profile_id</span><span class="type">string</span><span class="pt"></span><span class="desc">profile ID</span></div>
          <div class="row"><span class="col">profile_category</span><span class="type">string</span><span class="pt"></span><span class="desc">profile category</span></div>
          <div class="row"><span class="col">profile_subcategory</span><span class="type">string</span><span class="pt"></span><span class="desc">profile subcategory</span></div>
          <div class="row"><span class="col">profile_name</span><span class="type">string</span><span class="pt"></span><span class="desc">profile 명</span></div>
          <div class="row"><span class="col">description</span><span class="type">string</span><span class="pt"></span><span class="desc">profile 설명</span></div>
          <div class="row"><span class="col">keywords</span><span class="type">string</span><span class="pt"></span><span class="desc">profile 연관 키워드</span></div>
          <div class="row"><span class="col">ageband</span><span class="type">string</span><span class="pt"></span><span class="desc">profile 할당 대상 연령대</span></div>
          <div class="row"><span class="col">create_ym</span><span class="type">string</span><span class="pt"></span><span class="desc">최초 생성년월</span></div>
          <div class="row"><span class="col">ym</span><span class="type">string</span><span class="pt">Y</span><span class="desc">기준년월</span></div>
        </div>
        <div class="dbtable">
          <div class="tname">data.interest_dynamic_profile_monthly</div>
          <div class="tm-hd"><span>컬럼</span><span>타입</span><span>파티션</span><span>설명</span></div>
          <div class="row"><span class="col">svc_mgmt_num</span><span class="type">string</span><span class="pt"></span><span class="desc">서비스관리번호</span></div>
          <div class="row"><span class="col">profile_id</span><span class="type">string</span><span class="pt"></span><span class="desc">Segment ID</span></div>
          <div class="row"><span class="col">score</span><span class="type">double</span><span class="pt"></span><span class="desc">할당 score</span></div>
          <div class="row"><span class="col">ym</span><span class="type">string</span><span class="pt">Y</span><span class="desc">기준년월</span></div>
        </div>
      </div>
      <div style="flex:0 0 30%; min-width:0; margin-top:32px;">
        <svg viewBox="0 0 440 420" width="100%" style="display:block; max-height:320px;" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
          <rect x="40" y="16" width="360" height="198" rx="12" fill="#fff" stroke="#D9E0F2"/>
          <text x="58" y="42" font-size="14.5" font-weight="700" fill="#2A3A9E">meta_dynamic_profile_monthly</text>
          <line x1="54" y1="54" x2="386" y2="54" stroke="#E7E7EC" stroke-width="1"/>
          <text x="58" y="72" font-size="15" fill="#33343A">profile_id</text><text x="382" y="72" font-size="12.5" fill="#9AA0BE" text-anchor="end">PK</text>
          <text x="58" y="88" font-size="15" fill="#33343A">profile_category</text>
          <text x="58" y="104" font-size="15" fill="#33343A">profile_subcategory</text>
          <text x="58" y="120" font-size="15" fill="#33343A">profile_name</text>
          <text x="58" y="136" font-size="15" fill="#33343A">description</text>
          <text x="58" y="152" font-size="15" fill="#33343A">keywords</text>
          <text x="58" y="168" font-size="15" fill="#33343A">ageband</text>
          <text x="58" y="184" font-size="15" fill="#33343A">create_ym</text>
          <text x="58" y="200" font-size="15" fill="#33343A">ym</text>
          <line x1="220" y1="214" x2="220" y2="270" stroke="#C6CDE1" stroke-width="2.5"/>
          <line x1="210" y1="224" x2="230" y2="224" stroke="#C6CDE1" stroke-width="2.5"/>
          <line x1="220" y1="270" x2="206" y2="284" stroke="#C6CDE1" stroke-width="2.5"/>
          <line x1="220" y1="270" x2="220" y2="284" stroke="#C6CDE1" stroke-width="2.5"/>
          <line x1="220" y1="270" x2="234" y2="284" stroke="#C6CDE1" stroke-width="2.5"/>
          <rect x="40" y="284" width="360" height="118" rx="12" fill="#fff" stroke="#D9E0F2"/>
          <text x="58" y="310" font-size="14.5" font-weight="700" fill="#2A3A9E">interest_dynamic_profile_monthly</text>
          <line x1="54" y1="322" x2="386" y2="322" stroke="#E7E7EC" stroke-width="1"/>
          <text x="58" y="340" font-size="15" fill="#33343A">profile_id</text><text x="382" y="340" font-size="12.5" fill="#9AA0BE" text-anchor="end">FK</text>
          <text x="58" y="356" font-size="15" fill="#33343A">svc_mgmt_num</text>
          <text x="58" y="372" font-size="15" fill="#33343A">score</text>
          <text x="58" y="388" font-size="15" fill="#33343A">ym</text>
        </svg>
      </div>
    </div>
  </div>
  <div class="foot">A3</div>
</section>`
});
