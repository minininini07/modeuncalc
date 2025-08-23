import React, { useEffect, useMemo, useState } from "react";

/* ===== 뷰포트 메타 ===== */
function HeadMeta() {
  useEffect(() => {
    const id = "viewport-meta";
    if (!document.getElementById(id)) {
      const m = document.createElement("meta");
      m.id = id;
      m.name = "viewport";
      m.content = "width=device-width, initial-scale=1, viewport-fit=cover";
      document.head.appendChild(m);
    }
  }, []);
  return null;
}

/* ===== 전역 CSS ===== */
function GlobalCSS() {
  return (
    <style>{`
      * { box-sizing: border-box; }
      html, body { margin:0; padding:0; }
      input[type=number]::-webkit-outer-spin-button,
      input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
      input[type=number] { -moz-appearance: textfield; }
      table { border-collapse: collapse; width: 100%; }
      th, td { border: 1px solid #e5e7eb; padding: 8px; text-align: right; font-size: 13px; }
      th { background:#f8fafc; }
      .mono { font-variant-numeric: tabular-nums; }
    `}</style>
  );
}

/* ===== 공용 스타일 ===== */
const styles = {
  page: { minHeight: "100vh", background: "#fff", color: "#0f172a", fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif' },
  max: { maxWidth: 1100, margin: "0 auto", padding: "0 16px" },
  nav: { position: "sticky", top: 0, zIndex: 50, background: "#fff", borderBottom: "1px solid #e5e7eb" },
  navRow: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", gap: 10, flexWrap: "wrap" },
  logo: { fontWeight: 800, fontSize: 18, cursor: "pointer" },
  catRow: { display: "flex", gap: 8, flexWrap: "wrap" },
  catBtn: { border: "1px solid #e5e7eb", background: "#fff", padding: "6px 10px", borderRadius: 999, fontSize: 13, color: "#334155", cursor: "pointer" },
  catBtnActive: { border: "1px solid #cbd5e1", background: "#f1f5f9", color: "#0f172a" },
  section: { padding: "32px 0" },
  h1: { fontSize: "clamp(22px, 5vw, 28px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 8px" },
  h2: { fontSize: "clamp(18px, 4.2vw, 22px)", fontWeight: 800, letterSpacing: "-0.02em", margin: 0 },
  p: { color: "#475569", lineHeight: 1.6, margin: 0 },
  headRow: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 16, flexWrap: "wrap" },
  tabs: { display: "flex", flexWrap: "wrap", gap: 6, background: "#f1f5f9", padding: 4, borderRadius: 999, border: "1px solid #e5e7eb" },
  tab: { border: "none", background: "transparent", padding: "8px 12px", borderRadius: 999, cursor: "pointer", fontSize: 14, color: "#334155", whiteSpace: "nowrap" },
  tabActive: { background: "#ffffff", boxShadow: "0 1px 2px rgba(0,0,0,.06)", border: "1px solid #e5e7eb", color: "#0f172a" },
  helpBtn: { border: "1px solid #e5e7eb", background: "#fff", padding: "8px 12px", borderRadius: 10, cursor: "pointer", fontSize: 13, color: "#334155" },
  helpWrap: { border: "1px solid #e5e7eb", borderRadius: 12, background: "#fafafa", padding: 16, color: "#475569", fontSize: 14, marginBottom: 16 },
  cardRow: { display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" },
  cardBox: { border: "1px solid #e5e7eb", borderRadius: 14, padding: 16, background: "#fff", minWidth: 0 },
  small: { color: "#64748b", fontSize: 13 },
  label: { fontSize: 13, color: "#64748b" },
  input: { marginTop: 6, width: "100%", display: "block", border: "1px solid #e5e7eb", borderRadius: 10, padding: "12px 12px", outline: "none", fontSize: 16 },
  footer: { borderTop: "1px solid #e5e7eb", marginTop: 24, padding: "16px 16px", color: "#64748b", fontSize: 14 },
};

/* ===== 네비게이션 ===== */
function Navbar({ category, setCategory }) {
  const cats = ["건강", "금융", "세금", "도구", "직구"];
  return (
    <nav style={styles.nav}>
      <div style={{ ...styles.max, ...styles.navRow }}>
        <div style={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>모든계산</div>
        <div style={styles.catRow}>
          {cats.map((c) => (
            <button key={c} style={{ ...styles.catBtn, ...(category === c ? styles.catBtnActive : {}) }} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </div>
    </nav>
  );
}
function Section({ children }) {
  return <section style={styles.section}><div style={styles.max}>{children}</div></section>;
}

/* ===== 직구 도움말 ===== */
function JikguHelp() {
  return (
    <div style={styles.helpWrap}>
      <b>해외직구 계산기 사용법</b>
      <ul style={{ margin: "8px 0 0 18px", lineHeight: 1.7 }}>
        <li>상품가, 해외배송비, 할인 금액을 통화 단위로 입력하세요.</li>
        <li>국내 배송비는 원화(KRW)로 입력하세요.</li>
        <li>관세율/부가세율은 품목에 맞게 조정하세요. (의류·전자기기 예시 버튼 제공)</li>
        <li>면세 기준(De Minimis) 금액을 초과하면 자동으로 관부가세가 계산됩니다.</li>
        <li>최종 결제 예상액은 상품+배송+세금이 모두 포함된 값입니다.</li>
      </ul>
    </div>
  );
}

/* ===== 메인 앱 ===== */
export default function App() {
  const [category, setCategory] = useState("건강");
  const [tabFinance, setTabFinance] = useState("대출");
  const [tabTools, setTabTools] = useState("할인·마진");
  const [showJikguHelp, setShowJikguHelp] = useState(true);

  return (
    <main style={styles.page}>
      <HeadMeta /><GlobalCSS /><Navbar category={category} setCategory={setCategory} />
      <Section>
        <h1 style={styles.h1}>필요한 계산기를 선택해서 바로 사용하세요</h1>
        <p style={styles.p}>상단 카테고리를 누르면 해당 계산기들만 보입니다.</p>
      </Section>

      {/* 직구 */}
      {category === "직구" && (
        <Section>
          <div style={styles.headRow}>
            <h2 style={styles.h2}>직구</h2>
            <button style={styles.helpBtn} onClick={() => setShowJikguHelp((v) => !v)}>
              {showJikguHelp ? "도움말 닫기" : "도움말"}
            </button>
          </div>
          {showJikguHelp && <JikguHelp />}
          <JikguCard />
          <div style={{ marginTop: 16, border: "1px dashed #cbd5e1", borderRadius: 12, padding: 20, textAlign: "center", color: "#94a3b8" }}>
            광고 영역 (좌/우 배치 가능)
          </div>
        </Section>
      )}

      {/* 문의 */}
      <Section>
        <h2 style={styles.h2}>문의</h2>
        <p style={styles.p}>
          개선 아이디어나 버그 제보는 이메일:{" "}
          <a href="mailto:eggs8897@gmail.com" style={{ color: "#2563eb" }}>eggs8897@gmail.com</a>
        </p>
      </Section>
      <footer style={styles.footer}><div style={styles.max}>© {new Date().getFullYear()} 모든계산</div></footer>
    </main>
  );
}

/* ===== 직구 계산기 카드 ===== */
function JikguCard() {
  const [currency, setCurrency] = useState("USD");
  const [price, setPrice] = useState(0);
  const [intlShip, setIntlShip] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [localShip, setLocalShip] = useState(0);
  const [dutyRate, setDutyRate] = useState(0);
  const [vatRate, setVatRate] = useState(10);
  const [includeDuty, setIncludeDuty] = useState(true);
  const [includeVAT, setIncludeVAT] = useState(true);
  const [thAmount, setThAmount] = useState(150);
  const [fx, setFx] = useState(null);

  useEffect(() => {
    fetch(`https://api.exchangerate.host/latest?base=${currency}&symbols=KRW`)
      .then((r) => r.json())
      .then((d) => setFx(d.rates.KRW))
      .catch(() => setFx(null));
  }, [currency]);

  const subtotal = (Math.max(0, price - discount) + intlShip) * (fx || 0);
  const duty = includeDuty ? subtotal * (dutyRate / 100) : 0;
  const vat = includeVAT ? (subtotal + duty) * (vatRate / 100) : 0;
  const total = subtotal + duty + vat + localShip;

  const fmt = (n) => new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 }).format(Math.round(n));

  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>통화</label>
        <select value={currency} onChange={(e) => setCurrency(e.target.value)} style={styles.input}>
          {["USD", "JPY", "CNY", "EUR", "GBP"].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input type="number" placeholder="상품가" style={styles.input} value={price} onChange={(e) => setPrice(+e.target.value)} />
        <input type="number" placeholder="해외배송비" style={styles.input} value={intlShip} onChange={(e) => setIntlShip(+e.target.value)} />
        <input type="number" placeholder="할인" style={styles.input} value={discount} onChange={(e) => setDiscount(+e.target.value)} />
        <input type="number" placeholder="국내배송비 (KRW)" style={styles.input} value={localShip} onChange={(e) => setLocalShip(+e.target.value)} />
        <div style={{ marginTop: 8 }}>
          <label><input type="checkbox" checked={includeDuty} onChange={(e) => setIncludeDuty(e.target.checked)} /> 관세 적용</label>
          <label style={{ marginLeft: 12 }}><input type="checkbox" checked={includeVAT} onChange={(e) => setIncludeVAT(e.target.checked)} /> 부가세 적용</label>
        </div>
        <input type="number" placeholder="관세율 (%)" style={styles.input} value={dutyRate} onChange={(e) => setDutyRate(+e.target.value)} />
        <input type="number" placeholder="부가세율 (%)" style={styles.input} value={vatRate} onChange={(e) => setVatRate(+e.target.value)} />
        <input type="number" placeholder="면세 기준 금액 (USD)" style={styles.input} value={thAmount} onChange={(e) => setThAmount(+e.target.value)} />
        <div style={{ marginTop: 10, fontSize: 12, color: "#94a3b8" }}>* 총액 = (상품가−할인+해외배송)×환율 + 관세 + 부가세 + 국내배송</div>
      </div>
      <div style={styles.cardBox}>
        <div style={{ fontWeight: 800, fontSize: 20 }}>최종 결제 예상액: {fmt(total)} 원</div>
        <div style={{ marginTop: 8, fontSize: 13 }}>
          (관부가세 전) 환산합계: {fmt(subtotal)} 원 <br />
          관세: {fmt(duty)} 원 / 부가세: {fmt(vat)} 원 <br />
          국내배송: {fmt(localShip)} 원
        </div>
        <div style={{ marginTop: 6, fontSize: 12, color: subtotal > thAmount * (fx || 0) ? "red" : "green" }}>
          면세 기준: {fmt(thAmount * (fx || 0))} 원 → {subtotal > thAmount * (fx || 0) ? "과세" : "면세"}
        </div>
        <div style={{ marginTop: 10 }}>
          <button style={styles.tab} onClick={() => { setDutyRate(13); setVatRate(10); }}>의류 샘플</button>
          <button style={styles.tab} onClick={() => { setDutyRate(0); setVatRate(10); }}>전자기기 샘플</button>
        </div>
      </div>
    </div>
  );
}
