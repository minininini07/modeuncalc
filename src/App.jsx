import React, { useEffect, useMemo, useState } from "react";

/* ===== 전역 CSS ===== */
function GlobalCSS() {
  return (
    <style>{`
      * { box-sizing: border-box; }
      body { margin:0 }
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
  page: { minHeight: "100vh", background: "#ffffff", color: "#0f172a", fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif' },
  max: { maxWidth: 1100, margin: "0 auto", padding: "0 24px" },

  /* Nav */
  nav: { position: "sticky", top: 0, zIndex: 50, background: "#fff", borderBottom: "1px solid #e5e7eb" },
  navRow: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 24px" },
  logo: { fontWeight: 800, fontSize: 18, cursor: "pointer" },
  catRow: { display: "flex", gap: 10 },
  catBtn: {
    border: "1px solid #e5e7eb", background: "#fff", padding: "6px 10px",
    borderRadius: 999, fontSize: 13, color: "#334155", cursor: "pointer"
  },
  catBtnActive: {
    border: "1px solid #cbd5e1", background: "#f1f5f9", color: "#0f172a",
  },

  /* Section */
  section: { padding: "48px 0" },
  h1: { fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 8px" },
  h2: { fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em", margin: 0 },
  p: { color: "#475569", lineHeight: 1.6, margin: 0 },

  /* 섹션 헤더(좌 제목/우 버튼들) */
  headRow: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 16 },

  /* 탭 */
  tabs: { display: "inline-flex", background: "#f1f5f9", padding: 4, borderRadius: 999, border: "1px solid #e5e7eb" },
  tab: { border: "none", background: "transparent", padding: "8px 14px", borderRadius: 999, cursor: "pointer", fontSize: 14, color: "#334155" },
  tabActive: { background: "#ffffff", boxShadow: "0 1px 2px rgba(0,0,0,.06)", border: "1px solid #e5e7eb", color: "#0f172a" },

  helpBtn: { border: "1px solid #e5e7eb", background:"#fff", padding:"8px 12px", borderRadius: 10, cursor:"pointer", fontSize: 13, color:"#334155" },
  helpWrap: { border:"1px solid #e5e7eb", borderRadius: 12, background:"#fafafa", padding:16, color:"#475569", fontSize:14, marginBottom:16 },

  /* 2열 카드 */
  cardRow: { display: "grid", gap: 16, gridTemplateColumns: "1fr 1fr" },

  /* 카드 */
  cardBox: { border: "1px solid #e5e7eb", borderRadius: 14, padding: 16, background: "#fff" },

  small: { color: "#64748b", fontSize: 13 },
  label: { fontSize: 13, color: "#64748b" },
  input: { marginTop: 6, width: "100%", display: "block", border: "1px solid #e5e7eb", borderRadius: 10, padding: "10px 12px", outline: "none", fontSize: 14 },

  bmi: { marginTop: 4, fontSize: 48, fontWeight: 900, letterSpacing: "-0.02em" },
  barBg: { marginTop: 6, height: 10, background: "#f1f5f9", borderRadius: 999, overflow: "hidden" },
  barFill: { height: "100%", background: "linear-gradient(90deg,#60a5fa,#34d399)" },
  barScale: { display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94a3b8", marginTop: 6 },

  legend: { marginTop: 16, border: "1px solid #e5e7eb", borderRadius: 12, padding: 16, background: "#fafafa", color: "#475569", fontSize: 14 },

  footer: { borderTop: "1px solid #e5e7eb", marginTop: 24, padding: "16px 24px", color: "#64748b", fontSize: 14 },
};

/* ===== 상단 네비: 카테고리 선택 시 해당 섹션만 표시 ===== */
function Navbar({ category, setCategory }) {
  const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const cats = ["건강", "금융", "세금", "도구"];
  return (
    <nav style={styles.nav}>
      <div style={{ ...styles.max, ...styles.navRow }}>
        <div style={styles.logo} onClick={goTop}>모든계산</div>
        <div style={styles.catRow}>
          {cats.map((c) => (
            <button
              key={c}
              style={{ ...styles.catBtn, ...(category === c ? styles.catBtnActive : {}) }}
              onClick={() => { setCategory(c); goTop(); }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
function Section({ children }) {
  return (
    <section style={styles.section}>
      <div style={styles.max}>{children}</div>
    </section>
  );
}

/* ====== 계산기 컴포넌트들 ====== */
/* BMI */
function BmiCard() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(60);
  const { bmi, label, bar } = useMemo(() => {
    const h = Number(height) / 100, w = Number(weight);
    const bmiVal = h > 0 ? +(w / (h * h)).toFixed(1) : 0;
    let label = "—";
    if (bmiVal) {
      if (bmiVal < 18.5) label = "저체중";
      else if (bmiVal < 23) label = "정상";
      else if (bmiVal < 25) label = "과체중 전단계";
      else if (bmiVal < 30) label = "과체중(비만 전단계)";
      else label = "비만";
    }
    const pct = Math.max(0, Math.min(100, (bmiVal / 40) * 100));
    return { bmi: bmiVal, label, bar: pct };
  }, [height, weight]);

  return (
    <>
      <div style={styles.cardRow}>
        <div style={styles.cardBox}>
          <label style={styles.label}>키 (cm)</label>
          <input type="number" min={80} max={250} value={height} onChange={(e) => setHeight(e.target.value)} style={styles.input} />
          <label style={{ ...styles.label, marginTop: 16 }}>몸무게 (kg)</label>
          <input type="number" min={20} max={250} step={0.1} value={weight} onChange={(e) => setWeight(e.target.value)} style={styles.input} />
        </div>
        <div style={styles.cardBox}>
          <div style={styles.small}>당신의 BMI</div>
          <div style={styles.bmi}>{bmi || "-"}</div>
          <div style={styles.small}>판정: <b>{label}</b></div>
          <div style={{ marginTop: 12 }}>
            <div style={styles.barBg}><div style={{ ...styles.barFill, width: `${bar}%` }} /></div>
            <div style={styles.barScale}><span>저체중</span><span>정상</span><span>과체중</span><span>비만</span></div>
          </div>
        </div>
      </div>
      <div style={styles.legend}>
        <b>BMI 해석 (대한민국/아시아 권장 기준)</b>
        <ul style={{ margin: "8px 0 0 18px" }}>
          <li>저체중: <b>&lt; 18.5</b></li>
          <li>정상: <b>18.5 ~ 22.9</b></li>
          <li>과체중 전단계: <b>23.0 ~ 24.9</b></li>
          <li>과체중(비만 전단계): <b>25.0 ~ 29.9</b></li>
          <li>비만: <b>≥ 30.0</b></li>
        </ul>
      </div>
    </>
  );
}

/* 대출 */
function LoanCard() {
  const [method, setMethod] = useState("원리금균등");
  const [principal, setPrincipal] = useState(10000000);
  const [years, setYears] = useState(3);
  const [annualRate, setAnnualRate] = useState(5);
  const [showSchedule, setShowSchedule] = useState(false);

  const months = Math.max(1, years * 12);
  const mRate = annualRate / 12 / 100;
  const fmt = (n, opt = {}) => new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0, ...opt }).format(Math.round(isFinite(n) ? n : 0));

  const monthlyPay = useMemo(() => {
    if (method === "원리금균등") {
      if (mRate === 0) return principal / months;
      return (principal * mRate) / (1 - Math.pow(1 + mRate, -months));
    }
    return principal / months + principal * mRate; // 원금균등 첫달
  }, [method, principal, months, mRate]);

  const schedule = useMemo(() => {
    const rows = [];
    let remain = principal, totalInterest = 0;
    for (let i = 1; i <= months; i++) {
      const interest = remain * mRate;
      let principalPart, payment;
      if (method === "원리금균등") {
        payment = mRate === 0 ? principal / months : monthlyPay;
        principalPart = payment - interest;
      } else {
        principalPart = principal / months;
        payment = principalPart + interest;
      }
      remain = Math.max(0, remain - principalPart);
      totalInterest += interest;
      rows.push({ n: i, payment, interest, principal: principalPart, balance: remain });
    }
    return {
      rows,
      totals: {
        totalPayment: rows.reduce((s, r) => s + r.payment, 0),
        totalInterest
      }
    };
  }, [method, principal, months, mRate, monthlyPay]);

  return (
    <>
      <div style={styles.cardRow}>
        <div style={styles.cardBox}>
          <label style={styles.label}>상환 방식</label>
          <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
            {["원리금균등", "원금균등"].map((m) => (
              <button key={m} onClick={() => setMethod(m)} style={{ ...styles.tab, ...(method === m ? styles.tabActive : {}) }}>{m}</button>
            ))}
          </div>

          <label style={{ ...styles.label, marginTop: 16 }}>대출금액(원)</label>
          <input type="number" value={principal} onChange={(e) => setPrincipal(Math.max(0, +e.target.value || 0))} style={styles.input} />

          <label style={{ ...styles.label, marginTop: 16 }}>기간(년)</label>
          <input type="number" value={years} onChange={(e) => setYears(Math.max(1, +e.target.value || 1))} style={styles.input} />

          <label style={{ ...styles.label, marginTop: 16 }}>연이자율(%)</label>
          <input type="number" value={annualRate} onChange={(e) => setAnnualRate(Math.max(0, +e.target.value || 0))} style={styles.input} />
        </div>

        <div style={styles.cardBox}>
          <div style={styles.small}>{method === "원리금균등" ? "월 상환액(고정)" : "첫 달 상환액"}</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>{fmt(monthlyPay)} 원</div>
          <div style={{ marginTop: 8 }}>
            총 이자: <b>{fmt(schedule.totals.totalInterest)}</b> 원<br />
            총 상환액: <b>{fmt(schedule.totals.totalPayment)}</b> 원
          </div>
          <div style={{ marginTop: 12 }}>
            <button onClick={() => setShowSchedule((v) => !v)} style={{ ...styles.tab, ...(styles.tabActive), padding: "8px 12px" }}>
              {showSchedule ? "스케줄 닫기" : "상환 스케줄 보기"}
            </button>
          </div>
        </div>
      </div>

      {showSchedule && (
        <div style={{ ...styles.cardBox, marginTop: 12 }}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>상환 스케줄 (월 단위)</div>
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th style={{ textAlign: "center" }}>회차</th>
                  <th>상환액</th>
                  <th>이자</th>
                  <th>원금</th>
                  <th>남은원금</th>
                </tr>
              </thead>
              <tbody>
                {schedule.rows.map((r) => (
                  <tr key={r.n}>
                    <td style={{ textAlign: "center" }}>{r.n}</td>
                    <td className="mono">{fmt(r.payment)}</td>
                    <td className="mono">{fmt(r.interest)}</td>
                    <td className="mono">{fmt(r.principal)}</td>
                    <td className="mono">{fmt(r.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}

/* 환율 (USD/JPY/CNY, KRW 기준) + 수수료 옵션 */
function FxCard() {
  const [mode, setMode] = useState("KRW→외화");
  const [ccy, setCcy] = useState("USD");
  const [krw, setKrw] = useState(10000);
  const [fx, setFx] = useState(0);
  const [rates, setRates] = useState(null);
  const [error, setError] = useState("");
  const [spread, setSpread] = useState(1.5);
  const [feeKrw, setFeeKrw] = useState(0);

  const currencies = ["USD", "JPY", "CNY"];
  const fmt = (n, opt = {}) => new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 6, ...opt }).format(isFinite(n) ? n : 0);

  const fetchRates = async () => {
    setError("");
    try {
      const r1 = await fetch("https://open.er-api.com/v6/latest/KRW");
      if (r1.ok) {
        const d1 = await r1.json();
        if (d1?.result === "success" && d1.rates) {
          setRates({ USD: d1.rates.USD, JPY: d1.rates.JPY, CNY: d1.rates.CNY });
          return;
        }
      }
      const r2 = await fetch("https://api.exchangerate.host/latest?base=KRW&symbols=USD,JPY,CNY");
      if (!r2.ok) throw new Error();
      const d2 = await r2.json();
      setRates(d2.rates);
    } catch {
      setError("환율을 불러오지 못했습니다. 새로고침을 눌러주세요.");
    }
  };
  useEffect(() => { fetchRates(); const t = setInterval(fetchRates, 10 * 60 * 1000); return () => clearInterval(t); }, []);

  const rate = rates ? rates[ccy] : null;        // 1 KRW => ? ccy
  const inv = rate ? 1 / rate : null;            // 1 ccy => ? KRW

  const s = spread / 100;
  const effRateKrwToCcy = rate ? rate * (1 - s) : null;
  const effRateCcyToKrw = inv ? inv * (1 - s) : null;

  const converted = (() => {
    if (!rate) return 0;
    if (mode === "KRW→외화") {
      const usableKrw = Math.max(0, krw - feeKrw);
      return usableKrw * effRateKrwToCcy;
    } else {
      const krwGross = fx * effRateCcyToKrw;
      return Math.max(0, krwGross - feeKrw);
    }
  })();

  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>모드</label>
        <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
          {["KRW→외화", "외화→KRW"].map((m) => (
            <button key={m} onClick={() => setMode(m)} style={{ ...styles.tab, ...(mode === m ? styles.tabActive : {}) }}>{m}</button>
          ))}
        </div>

        <label style={{ ...styles.label, marginTop: 16 }}>통화</label>
        <select value={ccy} onChange={(e) => setCcy(e.target.value)} style={styles.input}>
          {currencies.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        {mode === "KRW→외화" ? (
          <>
            <label style={{ ...styles.label, marginTop: 16 }}>원화 금액 (KRW)</label>
            <input type="number" value={krw} onChange={(e) => setKrw(+e.target.value || 0)} style={styles.input} />
          </>
        ) : (
          <>
            <label style={{ ...styles.label, marginTop: 16 }}>외화 금액 ({ccy})</label>
            <input type="number" value={fx} onChange={(e) => setFx(+e.target.value || 0)} style={styles.input} />
          </>
        )}

        <label style={{ ...styles.label, marginTop: 16 }}>수수료</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <input
            type="number"
            value={spread}
            onChange={(e)=>setSpread(Math.max(0, +e.target.value || 0))}
            style={styles.input}
            placeholder="스프레드 %"
          />
          <input
            type="number"
            value={feeKrw}
            onChange={(e)=>setFeeKrw(Math.max(0, +e.target.value || 0))}
            style={styles.input}
            placeholder="고정 수수료(원)"
          />
        </div>
      </div>

      <div style={styles.cardBox}>
        <div style={{ fontSize: 28, fontWeight: 800 }}>
          {mode === "KRW→외화" ? `${fmt(converted, { maximumFractionDigits: 4 })} ${ccy}` : `${fmt(converted, { maximumFractionDigits: 0 })} KRW`}
        </div>
        {rate && (
          <>
            <div style={{ marginTop: 6 }}>1 KRW = {fmt(rate)} {ccy}</div>
            <div>1 {ccy} = {fmt(inv, { maximumFractionDigits: 2 })} KRW</div>
          </>
        )}
        <div style={{ marginTop: 6, fontSize: 12, color: "#94a3b8" }}>
          * 스프레드 {spread}% 및 고정 수수료 {feeKrw.toLocaleString()}원 반영
        </div>
        {error && <div style={{ color: "#ef4444", marginTop: 8 }}>{error}</div>}
        <div style={{ marginTop: 10 }}>
          <button onClick={fetchRates} style={{ ...styles.tab, ...styles.tabActive }}>새로고침</button>
        </div>
      </div>
    </div>
  );
}

/* 적금 */
function SavingsCard() {
  const [monthly, setMonthly] = useState(200000);
  const [years, setYears] = useState(3);
  const [annualRate, setAnnualRate] = useState(3);
  const n = years * 12, i = annualRate / 12 / 100;
  const fv = i === 0 ? monthly * n : monthly * ((Math.pow(1 + i, n) - 1) / i);
  const principal = monthly * n, interest = fv - principal;
  const fmt = (n) => new Intl.NumberFormat("ko-KR").format(Math.round(n));
  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>매월 납입액(원)</label>
        <input type="number" value={monthly} onChange={(e)=>setMonthly(Math.max(0,+e.target.value||0))} style={styles.input}/>
        <label style={{...styles.label, marginTop:16}}>기간(년)</label>
        <input type="number" value={years} onChange={(e)=>setYears(Math.max(1,+e.target.value||1))} style={styles.input}/>
        <label style={{...styles.label, marginTop:16}}>연이율(%)</label>
        <input type="number" value={annualRate} onChange={(e)=>setAnnualRate(Math.max(0,+e.target.value||0))} style={styles.input}/>
      </div>
      <div style={styles.cardBox}>
        <div>원금 합계: <b>{fmt(principal)}원</b></div>
        <div>이자 합계(세전): <b>{fmt(interest)}원</b></div>
        <div>만기 수령액(세전): <b>{fmt(fv)}원</b></div>
        <div style={{marginTop:8, fontSize:12, color:"#94a3b8"}}>* 단순 계산(세금/우대이율 미반영)</div>
      </div>
    </div>
  );
}

/* 예금 */
function DepositCard() {
  const [principal, setPrincipal] = useState(10000000);
  const [years, setYears] = useState(2);
  const [annualRate, setAnnualRate] = useState(3);
  const n = years * 12, i = annualRate / 12 / 100;
  const amount = principal * Math.pow(1 + i, n);
  const interest = amount - principal;
  const fmt = (n) => new Intl.NumberFormat("ko-KR").format(Math.round(n));
  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>예치금(원)</label>
        <input type="number" value={principal} onChange={(e)=>setPrincipal(Math.max(0,+e.target.value||0))} style={styles.input}/>
        <label style={{...styles.label, marginTop:16}}>기간(년)</label>
        <input type="number" value={years} onChange={(e)=>setYears(Math.max(1,+e.target.value||1))} style={styles.input}/>
        <label style={{...styles.label, marginTop:16}}>연이율(%)</label>
        <input type="number" value={annualRate} onChange={(e)=>setAnnualRate(Math.max(0,+e.target.value||0))} style={styles.input}/>
      </div>
      <div style={styles.cardBox}>
        <div>이자(세전): <b>{fmt(interest)}원</b></div>
        <div>만기 수령액(세전): <b>{fmt(amount)}원</b></div>
        <div style={{marginTop:8, fontSize:12, color:"#94a3b8"}}>* 월복리 가정, 세금 미반영</div>
      </div>
    </div>
  );
}

/* 부가세 */
function VatCard() {
  const [rate, setRate] = useState(10);
  const [active, setActive] = useState("net");
  const [net, setNet] = useState(10000);
  const [gross, setGross] = useState(11000);
  const r = rate / 100;
  useEffect(() => { if (active === "net") setGross(Math.round(net * (1 + r))); else setNet(Math.round(gross / (1 + r))); }, [rate, net, gross, active, r]);
  const vatAmount = Math.abs(gross - net);
  const fmt = (n) => new Intl.NumberFormat("ko-KR").format(isFinite(n) ? n : 0);
  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>세율(%)</label>
        <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
          {[0,10].map(v=>(
            <button key={v} onClick={()=>setRate(v)} style={{ ...styles.tab, ...(rate===v?styles.tabActive:{}) }}>{v}%</button>
          ))}
        </div>
        <input type="number" value={rate} onChange={(e)=>setRate(Math.max(0,+e.target.value||0))} style={{...styles.input, marginTop:8}}/>
        <label style={{ ...styles.label, marginTop: 16 }}>VAT 제외 금액 (원)</label>
        <input type="number" value={net} onChange={(e)=>{setActive("net"); setNet(Math.max(0,+e.target.value||0));}} style={styles.input}/>
        <label style={{ ...styles.label, marginTop: 16 }}>VAT 포함 금액 (원)</label>
        <input type="number" value={gross} onChange={(e)=>{setActive("gross"); setGross(Math.max(0,+e.target.value||0));}} style={styles.input}/>
      </div>
      <div style={styles.cardBox}>
        <div>VAT 금액: <b>{fmt(vatAmount)}원</b></div>
        <div>VAT 제외 금액: <b>{fmt(net)}원</b></div>
        <div>VAT 포함 금액: <b>{fmt(gross)}원</b></div>
      </div>
    </div>
  );
}

/* 할인/마진 */
function DiscountCard() {
  const [listPrice, setListPrice] = useState(50000);
  const [salePrice, setSalePrice] = useState(45000);
  const [discount, setDiscount] = useState(10);
  const [active, setActive] = useState("sale");
  useEffect(()=>{
    if(active==="rate"){
      const sp = listPrice * (1 - (discount/100));
      setSalePrice(Math.max(0, Math.round(sp)));
    }else{
      const rate = listPrice ? (1 - (salePrice / listPrice)) * 100 : 0;
      setDiscount(Math.max(0, +rate.toFixed(2)));
    }
  },[listPrice, salePrice, discount, active]);
  const saved = Math.max(0, listPrice - salePrice);
  const fmt=(n)=>new Intl.NumberFormat("ko-KR").format(Math.round(n));
  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>정가(원)</label>
        <input type="number" value={listPrice} onChange={(e)=>setListPrice(Math.max(0,+e.target.value||0))} style={styles.input}/>
        <label style={{...styles.label, marginTop:16}}>판매가(원)</label>
        <input type="number" value={salePrice} onChange={(e)=>{setActive("sale"); setSalePrice(Math.max(0,+e.target.value||0));}} style={styles.input}/>
        <label style={{...styles.label, marginTop:16}}>할인율(%)</label>
        <input type="number" value={discount} onChange={(e)=>{setActive("rate"); setDiscount(Math.max(0,+e.target.value||0));}} style={styles.input}/>
      </div>
      <div style={styles.cardBox}>
        <div>절약 금액: <b>{fmt(saved)}원</b></div>
        <div>실제 할인율: <b>{(listPrice? ((1 - salePrice/listPrice)*100):0).toFixed(2)}%</b></div>
      </div>
    </div>
  );
}

/* 단위변환 */
function UnitCard() {
  const [tab, setTab] = useState("length");
  const [m, setM] = useState(1), cm = m * 100, inch = m * 39.3700787;
  const [kg, setKg] = useState(1), lb = kg * 2.20462262;
  const [c, setC] = useState(25), f = c * 9/5 + 32;
  const num = (x, d=2) => Number(x).toFixed(d);
  return (
    <>
      <div style={{ marginBottom: 10 }}>
        {["length","weight","temp"].map((t,i)=>(
          <button key={t} onClick={()=>setTab(t)} style={{ ...styles.tab, ...(tab===t?styles.tabActive:{}) }}>
            {["길이","무게","온도"][i]}
          </button>
        ))}
      </div>
      {tab==="length" && (
        <div style={styles.cardRow}>
          <div style={styles.cardBox}><label style={styles.label}>미터 (m)</label><input type="number" value={m} onChange={(e)=>setM(+e.target.value||0)} style={styles.input}/></div>
          <div style={styles.cardBox}><div>센티미터: <b>{num(cm)}</b> cm</div><div>인치: <b>{num(inch,4)}</b> in</div></div>
        </div>
      )}
      {tab==="weight" && (
        <div style={styles.cardRow}>
          <div style={styles.cardBox}><label style={styles.label}>킬로그램 (kg)</label><input type="number" value={kg} onChange={(e)=>setKg(+e.target.value||0)} style={styles.input}/></div>
          <div style={styles.cardBox}><div>파운드: <b>{num(lb,4)}</b> lb</div></div>
        </div>
      )}
      {tab==="temp" && (
        <div style={styles.cardRow}>
          <div style={styles.cardBox}><label style={styles.label}>섭씨 (℃)</label><input type="number" value={c} onChange={(e)=>setC(+e.target.value||0)} style={styles.input}/></div>
          <div style={styles.cardBox}><div>화씨: <b>{num(f,2)}</b> ℉</div></div>
        </div>
      )}
    </>
  );
}

/* 날짜계산 */
function DateCard() {
  const [start, setStart] = useState(() => new Date().toISOString().slice(0,10));
  const [end, setEnd] = useState(() => new Date().toISOString().slice(0,10));
  const [offset, setOffset] = useState(30);
  const diffDays = useMemo(()=>{
    const s = new Date(start), e = new Date(end);
    return Math.round((e - s) / (1000*60*60*24));
  },[start,end]);
  const future = useMemo(()=>{
    const d = new Date(start); d.setDate(d.getDate()+Number(offset||0));
    return d.toISOString().slice(0,10);
  },[start,offset]);
  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>시작 날짜</label>
        <input type="date" value={start} onChange={(e)=>setStart(e.target.value)} style={styles.input}/>
        <label style={{...styles.label, marginTop:16}}>끝 날짜</label>
        <input type="date" value={end} onChange={(e)=>setEnd(e.target.value)} style={styles.input}/>
        <div style={{marginTop:8}}>두 날짜 차이: <b>{isNaN(diffDays) ? "-" : `${diffDays}일`}</b></div>
      </div>
      <div style={styles.cardBox}>
        <label style={styles.label}>며칠 뒤?</label>
        <input type="number" value={offset} onChange={(e)=>setOffset(+e.target.value||0)} style={styles.input}/>
        <div style={{marginTop:8}}>{offset}일 뒤 날짜: <b>{future}</b></div>
      </div>
    </div>
  );
}

/* NEW: 비율·퍼센트 계산기 */
function PercentCard() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [tgtRate, setTgtRate] = useState("");

  const A = a === "" ? NaN : +a;
  const B = b === "" ? NaN : +b;
  const R = tgtRate === "" ? NaN : +tgtRate;

  const diff = (isNaN(A) || isNaN(B)) ? NaN : (B - A);
  const rate = (isNaN(A) || A === 0 || isNaN(B)) ? NaN : (diff / A * 100);
  const target = (isNaN(A) || isNaN(R)) ? NaN : (A * (1 + R/100));

  const num = (x, d=2)=> isNaN(x) ? "-" : new Intl.NumberFormat("ko-KR", {maximumFractionDigits:d}).format(x);

  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>기준값 A</label>
        <input type="number" value={a} onChange={(e)=>setA(e.target.value)} style={styles.input} />
        <label style={{...styles.label, marginTop:16}}>비교값 B</label>
        <input type="number" value={b} onChange={(e)=>setB(e.target.value)} style={styles.input} />
        <label style={{...styles.label, marginTop:16}}>목표 증감률(%)</label>
        <input type="number" value={tgtRate} onChange={(e)=>setTgtRate(e.target.value)} style={styles.input} />
      </div>
      <div style={styles.cardBox}>
        <div>증감액(B−A): <b>{num(diff, 2)}</b></div>
        <div>증감률: <b>{num(rate, 2)}%</b></div>
        <div>목표값(A×(1+%)): <b>{num(target, 2)}</b></div>
      </div>
    </div>
  );
}

/* NEW: 알바 급여(일/주/월) 계산기 */
function WageCard() {
  const [hourly, setHourly] = useState(10000);
  const [hoursPerDay, setHoursPerDay] = useState(8);
  const [daysPerWeek, setDaysPerWeek] = useState(5);
  const [includeWeeklyHoliday, setIncludeWeeklyHoliday] = useState(true);
  const WPM = 4.345;

  const weeklyHours = Math.max(0, hoursPerDay) * Math.max(0, daysPerWeek);
  const weeklyHolidayHours = includeWeeklyHoliday && daysPerWeek > 0 ? (weeklyHours / daysPerWeek) : 0;

  const dailyPay = Math.max(0, hoursPerDay) * Math.max(0, hourly);
  const weeklyPay = (weeklyHours + weeklyHolidayHours) * Math.max(0, hourly);
  const monthlyPay = weeklyPay * WPM;

  const fmt0 = (n)=> new Intl.NumberFormat("ko-KR").format(Math.round(n));
  const fmt1 = (n)=> new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 1 }).format(n);

  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>시급(원)</label>
        <input type="number" value={hourly} onChange={(e)=>setHourly(Math.max(0, +e.target.value || 0))} style={styles.input}/>
        <label style={{...styles.label, marginTop:16}}>하루 근무시간(시간)</label>
        <input type="number" step="0.5" value={hoursPerDay} onChange={(e)=>setHoursPerDay(Math.max(0, +e.target.value || 0))} style={styles.input}/>
        <label style={{...styles.label, marginTop:16}}>주당 근무일수(일)</label>
        <input type="number" step="1" value={daysPerWeek} onChange={(e)=>setDaysPerWeek(Math.max(0, +e.target.value || 0))} style={styles.input}/>
        <label style={{ display:"flex", alignItems:"center", gap:8, marginTop:16 }}>
          <input type="checkbox" checked={includeWeeklyHoliday} onChange={(e)=>setIncludeWeeklyHoliday(e.target.checked)} />
          주휴수당 포함
        </label>
        <div style={{ fontSize:12, color:"#94a3b8", marginTop:6 }}>
          * 단순 계산입니다. 실제 지급기준은 근로조건에 따라 달라질 수 있습니다.
        </div>
      </div>

      <div style={styles.cardBox}>
        <div>일급(추정): <b>{fmt0(dailyPay)}원</b></div>
        <div style={{ marginTop:6 }}>주급(추정): <b>{fmt0(weeklyPay)}원</b> <span style={{ color:"#94a3b8" }}>({fmt1(weeklyHours)}h + 주휴 {fmt1(weeklyHolidayHours)}h)</span></div>
        <div style={{ marginTop:6 }}>월급(추정): <b>{fmt0(monthlyPay)}원</b> <span style={{ color:"#94a3b8" }}>(주 {WPM}주 환산)</span></div>
      </div>
    </div>
  );
}

/* ===== 도움말 패널들 ===== */
function LoanHelp() {
  return (
    <div style={styles.helpWrap}>
      <b>대출 상환 방식 안내</b>
      <ul style={{ margin: "8px 0 0 18px", lineHeight: 1.7 }}>
        <li><b>원리금균등</b>: 매달 <u>같은 금액</u>을 냅니다. 초반엔 이자 비중이 크고, 후반엔 원금 비중이 커집니다.</li>
        <li><b>원금균등</b>: 매달 갚는 <u>원금이 일정</u>합니다. 초기 상환액이 크고 점점 줄어듭니다.</li>
        <li><b>상환 스케줄</b>: 매 회차의 상환액·이자·원금·잔액을 표로 보여줍니다.</li>
        <li><b>계산식(원리금균등)</b>: 월상환액 = P×r / (1−(1+r)⁻ⁿ)<br/>P: 대출원금, r: 월이율, n: 총개월수</li>
      </ul>
    </div>
  );
}
function VatHelp() {
  return (
    <div style={styles.helpWrap}>
      <b>부가가치세(VAT) 기본</b>
      <ul style={{ margin: "8px 0 0 18px", lineHeight: 1.7 }}>
        <li><b>세율</b>: 국내 일반 과세는 보통 <u>10%</u>를 사용합니다(영세/면세는 0%).</li>
        <li><b>계산</b>: 총액 = 공급가 × (1+세율), 세액 = 총액 − 공급가.</li>
        <li><b>역산</b>: 총액이 있을 때 공급가 = 총액 ÷ (1+세율), 세액 = 총액 − 공급가.</li>
        <li>이 계산기는 총액/제외 금액을 서로 자동 변환합니다.</li>
      </ul>
    </div>
  );
}

/* ===== 메인 페이지: 카테고리 선택에 따라 해당 섹션만 렌더 ===== */
export default function App() {
  const [category, setCategory] = useState("건강");
  const [tabFinance, setTabFinance] = useState("대출");
  const [tabTools, setTabTools] = useState("할인·마진");
  const [showLoanHelp, setShowLoanHelp] = useState(true);
  const [showVatHelp, setShowVatHelp] = useState(true);

  // 탭 바뀔 때 도움말 기본 열림 상태로 리셋(원하시면 false로 바꾸셔도 됩니다)
  useEffect(()=>{
    setShowLoanHelp(true);
    setShowVatHelp(true);
  }, [category, tabFinance]);

  return (
    <main style={styles.page}>
      <GlobalCSS />
      <Navbar category={category} setCategory={setCategory} />

      {/* 히어로 */}
      <Section>
        <h1 style={styles.h1}>필요한 계산기를 선택해서 바로 사용하세요</h1>
        <p style={styles.p}>상단 카테고리를 누르면 해당 계산기들만 보입니다. 화면을 길게 스크롤하지 않아도 됩니다.</p>
      </Section>

      {/* ===== 카테고리별 단일 섹션 표시 ===== */}
      {category === "건강" && (
        <Section>
          <div style={styles.headRow}>
            <h2 style={styles.h2}>건강</h2>
            <div style={styles.tabs}><button style={{...styles.tab, ...styles.tabActive}}>BMI</button></div>
          </div>
          <BmiCard />
        </Section>
      )}

      {category === "금융" && (
        <Section>
          <div style={styles.headRow}>
            <h2 style={styles.h2}>금융</h2>
            <div style={{ display:"flex", gap:8, alignItems:"center" }}>
              <div style={styles.tabs}>
                {["대출","환율","적금","예금","급여"].map((t)=>(
                  <button key={t} style={{...styles.tab, ...(tabFinance===t?styles.tabActive:{})}} onClick={()=>setTabFinance(t)}>{t}</button>
                ))}
              </div>
              {tabFinance === "대출" && (
                <button style={styles.helpBtn} onClick={()=>setShowLoanHelp(v=>!v)}>
                  {showLoanHelp ? "도움말 닫기" : "도움말"}
                </button>
              )}
            </div>
          </div>

          {tabFinance==="대출" && (<>{showLoanHelp && <LoanHelp />}<LoanCard /></>)}
          {tabFinance==="환율" && <FxCard />}
          {tabFinance==="적금" && <SavingsCard />}
          {tabFinance==="예금" && <DepositCard />}
          {tabFinance==="급여" && <WageCard />}
        </Section>
      )}

      {category === "세금" && (
        <Section>
          <div style={styles.headRow}>
            <h2 style={styles.h2}>세금</h2>
            <div style={{ display:"flex", gap:8, alignItems:"center" }}>
              <div style={styles.tabs}><button style={{...styles.tab, ...styles.tabActive}}>부가세</button></div>
              <button style={styles.helpBtn} onClick={()=>setShowVatHelp(v=>!v)}>
                {showVatHelp ? "도움말 닫기" : "도움말"}
              </button>
            </div>
          </div>
          {showVatHelp && <VatHelp />}
          <VatCard />
        </Section>
      )}

      {category === "도구" && (
        <Section>
          <div style={styles.headRow}>
            <h2 style={styles.h2}>도구</h2>
            <div style={styles.tabs}>
              {["할인·마진","단위변환","날짜계산","비율·퍼센트"].map((t)=>(
                <button key={t} style={{...styles.tab, ...(tabTools===t?styles.tabActive:{})}} onClick={()=>setTabTools(t)}>{t}</button>
              ))}
            </div>
          </div>
          {tabTools==="할인·마진" && <DiscountCard />}
          {tabTools==="단위변환" && <UnitCard />}
          {tabTools==="날짜계산" && <DateCard />}
          {tabTools==="비율·퍼센트" && <PercentCard />}
        </Section>
      )}

      {/* 문의 */}
      <Section>
        <h2 style={styles.h2}>문의</h2>
        <p style={styles.p}>
          개선 아이디어나 버그 제보는 이메일로 보내주시기 바랍니다:{" "}
          <a
            href="mailto:eggs8897@gmail.com"
            style={{ color: "#2563eb", textTransform: "none" }}
          >
            eggs8897@gmail.com
          </a>
        </p>
      </Section>

      <footer style={styles.footer}>
        <div style={styles.max}>© {new Date().getFullYear()} 모든계산</div>
      </footer>
    </main>
  );
}
