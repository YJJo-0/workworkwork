// slide 9 — S13 활용 개괄 (3 Profile → 4 활용, 팬아웃 구성)
window.SLIDES.push({
  "type": "slide",
  "n": 6,
  "foot": "06",
  "label": "S13 활용 개괄",
  "html": `<section class="slide">
  <div class="pad">
    <span class="tag">실무로 확장</span>
    <h2 class="h">LTV x MNO x Dynamic - 실무 확장</h2>
    <p class="sub">Profile 조합을 통해 AI 모델링부터 마케팅·고객 분석까지 실무 전반으로 가치 확장</p>
    <div style="position:relative; height:380px; margin:20px 0 auto 0;">
      <svg viewBox="0 0 1000 380" width="100%" height="100%" style="position:absolute; inset:0;" fill="none">
        <line x1="334" y1="190" x2="366" y2="190" stroke="#C6CDE1" stroke-width="2"/>
        <polygon points="366,182 366,198 376,190" fill="#AAB4DA"/>
      </svg>
      <div style="position:absolute; left:66px; top:6px; width:258px; height:362px; border:1.5px solid var(--line2); border-radius:18px; pointer-events:none;"></div>
      <div style="position:absolute; left:84px; top:-3px; background:#fff; padding:0 9px; font-size:16px; font-weight:700; color:var(--mut); letter-spacing:.01em;">Profile</div>
      <div style="position:absolute; left:386px; top:6px; width:548px; height:362px; border:1.5px solid var(--line2); border-radius:18px; pointer-events:none;"></div>
      <div style="position:absolute; left:404px; top:-3px; background:#fff; padding:0 9px; font-size:16px; font-weight:700; color:var(--mut); letter-spacing:.01em;">Application</div>
      <div style="position:absolute; left:80px; top:20px; width:230px; height:100px; background:#fff; border:1px solid var(--line); border-radius:14px; display:flex; align-items:center; gap:13px; padding:0 16px;">
        <svg width="34" height="34" viewBox="0 0 32 32" style="flex:none;"><rect x="2" y="2" width="8" height="8" rx="2" fill="#D9DEF2"/><rect x="12" y="2" width="8" height="8" rx="2" fill="#C3CBEE"/><rect x="22" y="2" width="8" height="8" rx="2" fill="#2A3A9E"/><rect x="2" y="12" width="8" height="8" rx="2" fill="#E4E7F5"/><rect x="12" y="12" width="8" height="8" rx="2" fill="#D0D7F0"/><rect x="22" y="12" width="8" height="8" rx="2" fill="#A9B4E1"/><rect x="2" y="22" width="8" height="8" rx="2" fill="#F5F6FC"/><rect x="12" y="22" width="8" height="8" rx="2" fill="#EFF2FB"/><rect x="22" y="22" width="8" height="8" rx="2" fill="#C3CBEE"/></svg>
        <div><div style="font-size:17px; font-weight:700; color:#2A3A9E;">LTV Profile</div><div style="font-size:12.5px; color:var(--mut); margin-top:3px;">고객 가치 · 누적×잔여</div></div>
      </div>
      <div style="position:absolute; left:80px; top:140px; width:230px; height:100px; background:#fff; border:1px solid var(--line); border-radius:14px; display:flex; align-items:center; gap:13px; padding:0 16px;">
        <svg width="34" height="34" viewBox="0 0 32 32" style="flex:none;"><rect x="2" y="3" width="26" height="4" rx="2" fill="#4257D8"/><rect x="2" y="10" width="21" height="4" rx="2" fill="#4257D8"/><rect x="2" y="17" width="24" height="4" rx="2" fill="#4257D8"/><rect x="2" y="24" width="16" height="4" rx="2" fill="#4257D8"/></svg>
        <div><div style="font-size:17px; font-weight:700; color:#4257D8;">MNO Profile</div><div style="font-size:12.5px; color:var(--mut); margin-top:3px;">이용 특성 · 5개 카테고리</div></div>
      </div>
      <div style="position:absolute; left:80px; top:260px; width:230px; height:100px; background:#fff; border:1px solid var(--line); border-radius:14px; display:flex; align-items:center; gap:13px; padding:0 16px;">
        <svg width="34" height="34" viewBox="0 0 32 32" style="flex:none;"><circle cx="12" cy="12" r="9" fill="#171E52" opacity="0.85"/><circle cx="21" cy="12" r="9" fill="#171E52" opacity="0.55"/><circle cx="16.5" cy="21" r="9" fill="#171E52" opacity="0.35"/></svg>
        <div><div style="font-size:17px; font-weight:700; color:#171E52;">Dynamic Profile</div><div style="font-size:12.5px; color:var(--mut); margin-top:3px;">관심사 추정 · 400+ 동적 Profile</div></div>
      </div>
      <div style="position:absolute; left:400px; top:16px; width:520px; height:75px; background:#fff; border:1px solid var(--line); border-radius:14px; display:flex; align-items:center; gap:16px; padding:0 22px;">
        <svg width="26" height="26" viewBox="0 0 20 20" fill="none" stroke="#3A4785" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="flex:none;"><rect x="6.5" y="6.5" width="7" height="7" rx="1.5"/><path d="M10 3.2v3.3M10 13.5v3.3M3.2 10h3.3M13.5 10h3.3"/></svg>
        <div><div style="font-size:18px; font-weight:700; color:#2E3A79;">AI Modeling</div><div style="font-size:13.5px; color:var(--gray-tx); margin-top:2px;">고객 이해 기반 AI 모델의 <b style="color:#2E3A79">핵심 Feature</b>로 결합</div></div>
      </div>
      <div style="position:absolute; left:400px; top:105px; width:520px; height:75px; background:#fff; border:1px solid var(--line); border-radius:14px; display:flex; align-items:center; gap:16px; padding:0 22px;">
        <svg width="26" height="26" viewBox="0 0 20 20" fill="none" stroke="#3A4785" stroke-width="1.5" style="flex:none;"><circle cx="10" cy="10" r="6.5"/><circle cx="10" cy="10" r="3.2"/><circle cx="10" cy="10" r="0.9" fill="#3A4785" stroke="none"/></svg>
        <div><div style="font-size:18px; font-weight:700; color:#2E3A79;">Target Marketing</div><div style="font-size:13.5px; color:var(--gray-tx); margin-top:2px;">Profile 조합을 통한 <b style="color:#2E3A79">고도화된 정밀 타겟팅</b></div></div>
      </div>
      <div style="position:absolute; left:400px; top:194px; width:520px; height:75px; background:#fff; border:1px solid var(--line); border-radius:14px; display:flex; align-items:center; gap:16px; padding:0 22px;">
        <svg width="26" height="26" viewBox="0 0 20 20" fill="none" stroke="#3A4785" stroke-width="1.4" stroke-linejoin="round" style="flex:none;"><path d="M4 4.8h12A1.6 1.6 0 0 1 17.6 6.4v5.2A1.6 1.6 0 0 1 16 13.2H9l-3.4 2.8v-2.8H4A1.6 1.6 0 0 1 2.4 11.6V6.4A1.6 1.6 0 0 1 4 4.8Z"/><circle cx="7.2" cy="9" r="0.75" fill="#3A4785" stroke="none"/><circle cx="10" cy="9" r="0.75" fill="#3A4785" stroke="none"/><circle cx="12.8" cy="9" r="0.75" fill="#3A4785" stroke="none"/></svg>
        <div><div style="font-size:18px; font-weight:700; color:#2E3A79;">Agent-Friendly Data</div><div style="font-size:13.5px; color:var(--gray-tx); margin-top:2px;">별도 전처리 없이 <b style="color:#2E3A79">AI Agent가 직관적으로 활용</b>하는 자연어 Profile</div></div>
      </div>
      <div style="position:absolute; left:400px; top:283px; width:520px; height:75px; background:#fff; border:1px solid var(--line); border-radius:14px; display:flex; align-items:center; gap:16px; padding:0 22px;">
        <svg width="26" height="26" viewBox="0 0 20 20" fill="none" stroke="#3A4785" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="flex:none;"><circle cx="8.6" cy="8.6" r="5"/><path d="M12.4 12.4 16.5 16.5"/><path d="M6.7 9.4V8M8.6 9.4V6.4M10.5 9.4V7.6"/></svg>
        <div><div style="font-size:18px; font-weight:700; color:#2E3A79;">Customer Insight</div><div style="font-size:13.5px; color:var(--gray-tx); margin-top:2px;">LTV·MNO·Dynamic Profile을 조합한 <b style="color:#2E3A79">입체적인 고객 분석</b></div></div>
      </div>
    </div>
  </div>
  <div class="foot">06</div>
</section>`
});
