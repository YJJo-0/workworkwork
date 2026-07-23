// slide A2 — Table Meta (MNO)
window.SLIDES.push({
  "type": "slide",
  "n": 10,
  "foot": "A2",
  "label": "A2 Table Meta - MNO",
  "html": `<section class="slide">
  <div class="pad">
    <span class="tag mut" style="background:#F4F4F6;color:var(--gray-tx);border:1px solid var(--line);">부록 · Table Meta</span>
    <h2 class="h" style="font-size:30px;">MNO Profile</h2>
    <div style="display:flex; gap:24px; margin:auto 0; align-items:center; justify-content:center;">
      <div style="flex:0 0 50%; min-width:0;">
        <div class="dbtable">
          <div class="tname">di_cpm.mno_profile_meta</div>
          <div class="tm-hd"><span>컬럼</span><span>타입</span><span>파티션</span><span>설명</span></div>
          <div class="row"><span class="col">profile_nm</span><span class="type">string</span><span class="pt"></span><span class="desc">profile 명</span></div>
          <div class="row"><span class="col">profile_rule</span><span class="type">string</span><span class="pt"></span><span class="desc">profile 할당 규칙</span></div>
          <div class="row"><span class="col">feature_list</span><span class="type">string</span><span class="pt"></span><span class="desc">profile rule에 쓰이는 feature list</span></div>
          <div class="row"><span class="col">profile_category</span><span class="type">string</span><span class="pt"></span><span class="desc">MNO 특성 category</span></div>
          <div class="row"><span class="col">profile_id</span><span class="type">int</span><span class="pt"></span><span class="desc">profile id</span></div>
          <div class="row"><span class="col">ym</span><span class="type">string</span><span class="pt">Y</span><span class="desc">yyyymm</span></div>
        </div>
        <div class="dbtable">
          <div class="tname">di_cpm.mno_profile</div>
          <div class="tm-hd"><span>컬럼</span><span>타입</span><span>파티션</span><span>설명</span></div>
          <div class="row"><span class="col">svc_mgmt_num</span><span class="type">string</span><span class="pt"></span><span class="desc">서비스관리번호</span></div>
          <div class="row"><span class="col">profile_nm</span><span class="type">string</span><span class="pt"></span><span class="desc">profile 명</span></div>
          <div class="row"><span class="col">profile_category</span><span class="type">string</span><span class="pt"></span><span class="desc">MNO 특성 category</span></div>
          <div class="row"><span class="col">profile_id</span><span class="type">int</span><span class="pt"></span><span class="desc">profile id</span></div>
          <div class="row"><span class="col">ym</span><span class="type">string</span><span class="pt">Y</span><span class="desc">yyyymm</span></div>
        </div>
      </div>
      <div style="flex:0 0 30%; min-width:0; margin-top:32px;">
        <svg viewBox="0 0 440 400" width="100%" style="display:block; max-height:320px;" font-family="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif">
          <rect x="40" y="16" width="360" height="150" rx="12" fill="#fff" stroke="#D9E0F2"/>
          <text x="58" y="42" font-size="17" font-weight="700" fill="#2A3A9E">di_cpm.mno_profile_meta</text>
          <line x1="54" y1="54" x2="386" y2="54" stroke="#E7E7EC" stroke-width="1"/>
          <text x="58" y="72" font-size="15" fill="#33343A">profile_id</text><text x="382" y="72" font-size="12.5" fill="#9AA0BE" text-anchor="end">PK</text>
          <text x="58" y="88" font-size="15" fill="#33343A">profile_category</text><text x="382" y="88" font-size="12.5" fill="#9AA0BE" text-anchor="end">PK</text>
          <text x="58" y="104" font-size="15" fill="#33343A">profile_nm</text>
          <text x="58" y="120" font-size="15" fill="#33343A">profile_rule</text>
          <text x="58" y="136" font-size="15" fill="#33343A">feature_list</text>
          <text x="58" y="152" font-size="15" fill="#33343A">ym</text>
          <line x1="220" y1="166" x2="220" y2="222" stroke="#C6CDE1" stroke-width="2.5"/>
          <line x1="210" y1="176" x2="230" y2="176" stroke="#C6CDE1" stroke-width="2.5"/>
          <line x1="220" y1="222" x2="206" y2="236" stroke="#C6CDE1" stroke-width="2.5"/>
          <line x1="220" y1="222" x2="220" y2="236" stroke="#C6CDE1" stroke-width="2.5"/>
          <line x1="220" y1="222" x2="234" y2="236" stroke="#C6CDE1" stroke-width="2.5"/>
          <rect x="40" y="236" width="360" height="134" rx="12" fill="#fff" stroke="#D9E0F2"/>
          <text x="58" y="262" font-size="17" font-weight="700" fill="#2A3A9E">di_cpm.mno_profile</text>
          <line x1="54" y1="274" x2="386" y2="274" stroke="#E7E7EC" stroke-width="1"/>
          <text x="58" y="292" font-size="15" fill="#33343A">profile_id</text><text x="382" y="292" font-size="12.5" fill="#9AA0BE" text-anchor="end">FK</text>
          <text x="58" y="308" font-size="15" fill="#33343A">svc_mgmt_num</text>
          <text x="58" y="324" font-size="15" fill="#33343A">profile_nm</text>
          <text x="58" y="340" font-size="15" fill="#33343A">profile_category</text>
          <text x="58" y="356" font-size="15" fill="#33343A">ym</text>
        </svg>
      </div>
    </div>
  </div>
  <div class="foot">A2</div>
</section>`
});
