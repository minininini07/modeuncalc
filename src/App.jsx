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
      /* 버튼 줄바꿈 방지 */
      button { white-space: nowrap; word-break: keep-all; }
    `}</style>
  );
}

/* ===== 공용 스타일 ===== */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#ffffff",
    color: "#0f172a",
    fontFamily:
      '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif',
  },
  max: { maxWidth: 1100, margin: "0 auto", padding: "0 16px" },

  nav: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    background: "#fff",
    borderBottom: "1px solid #e5e7eb",
  },
  navRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 16px",
    gap: 10,
    flexWrap: "wrap",
  },
  logo: { fontWeight: 800, fontSize: 18, cursor: "pointer" },
  catRow: { display: "flex", gap: 8, flexWrap: "wrap" },
  catBtn: {
    border: "1px solid #e5e7eb",
    background: "#fff",
    padding: "6px 10px",
    borderRadius: 999,
    fontSize: 13,
    color: "#334155",
    cursor: "pointer",
  },
  catBtnActive: {
    border: "1px solid #cbd5e1",
    background: "#f1f5f9",
    color: "#0f172a",
  },

  section: { padding: "32px 0" },
  h1: {
    fontSize: "clamp(22px, 5vw, 28px)",
    fontWeight: 800,
    letterSpacing: "-0.02em",
    margin: "0 0 8px",
  },
  h2: {
    fontSize: "clamp(18px, 4.2vw, 22px)",
    fontWeight: 800,
    letterSpacing: "-0.02em",
    margin: 0,
  },
  p: { color: "#475569", lineHeight: 1.6, margin: 0 },

  headRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 16,
    flexWrap: "wrap",
  },

  tabs: {
    display: "flex",
    flexWrap: "wrap",
    gap: 6,
    background: "#f1f5f9",
    padding: 4,
    borderRadius: 999,
    border: "1px solid #e5e7eb",
  },
  tab: {
    border: "none",
    background: "transparent",
    padding: "8px 12px",
    borderRadius: 999,
    cursor: "pointer",
    fontSize: 14,
    color: "#334155",
    whiteSpace: "nowrap",
    wordBreak: "keep-all",
  },
  tabActive: {
    background: "#ffffff",
    boxShadow: "0 1px 2px rgba(0,0,0,.06)",
    border: "1px solid #e5e7eb",
    color: "#0f172a",
  },

  helpBtn: {
    border: "1px solid #e5e7eb",
    background: "#fff",
    padding: "8px 12px",
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 13,
    color: "#334155",
  },
  helpWrap: {
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    background: "#fafafa",
    padding: 16,
    color: "#475569",
    fontSize: 14,
    marginBottom: 16,
  },

  cardRow: {
    display: "grid",
    gap: 16,
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  },

  cardBox: {
    border: "1px solid #e5e7eb",
    borderRadius: 14,
    padding: 16,
    background: "#fff",
    minWidth: 0,
  },

  small: { color: "#64748b", fontSize: 13 },
  label: { fontSize: 13, color: "#64748b" },

  input: {
    marginTop: 6,
    width: "100%",
    display: "block",
    border: "1px solid #e5e7eb",
    borderRadius: 10,
    padding: "12px 12px",
    outline: "none",
    fontSize: 16,
  },

  footer: {
    borderTop: "1px solid #e5e7eb",
    marginTop: 24,
    padding: "16px 16px",
    color: "#64748b",
    fontSize: 14,
  },
};

/* ===== 상단 네비 ===== */
function Navbar({ category, setCategory }) {
  const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const cats = ["건강", "금융", "세금", "도구", "직구"];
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

/* ===== 계산기들 ===== */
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

  const barBg = { marginTop: 6, height: 10, background: "#f1f5f9", borderRadius: 999, overflow: "hidden" };
  const barFill = { height: "100%", background: "linear-gradient(90deg,#60a5fa,#34d399)" };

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
          <div style={{ marginTop: 4, fontSize: 48, fontWeight: 900, letterSpacing: "-0.02em" }}>{bmi || "-"}</div>
          <div style={styles.small}>판정: <b>{label}</b></div>
          <div style={{ marginTop: 12 }}>
            <div style={barBg}><div style={{ ...barFill, width: `${bar}%` }} /></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94a3b8", marginTop: 6 }}>
              <span>저체중</span><span>정상</span><span>과체중</span><span>비만</span>
            </div>
          </div>
        </div>
      </div>
      <div style={styles.helpWrap}>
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
  const fmt = (n, opt = {}) =>
    new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0, ...opt }).format(
      Math.round(isFinite(n) ? n : 0)
    );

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
        totalInterest,
      },
    };
  }, [method, principal, months, mRate, monthlyPay]);

  return (
    <>
      <div style={styles.cardRow}>
        <div style={styles.cardBox}>
          <label style={styles.label}>상환 방식</label>
          <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
            {["원리금균등", "원금균등"].map((m) => (
              <button key={m} onClick={() => setMethod(m)} style={{ ...styles.tab, ...(method === m ? styles.tabActive : {}) }}>
                {m}
              </button>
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
            총 이자: <b>{fmt(schedule.totals.totalInterest)}</b> 원
            <br />총 상환액: <b>{fmt(schedule.totals.totalPayment)}</b> 원
          </div>
          <div style={{ marginTop: 12 }}>
            <button onClick={() => setShowSchedule((v) => !v)} style={{ ...styles.tab, ...styles.tabActive, padding: "8px 12px" }}>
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

/* 환율 (금융) */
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
  const fmt = (n, opt = {}) =>
    new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 6, ...opt }).format(
      isFinite(n) ? n : 0
    );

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
      const r2 = await fetch(
        "https://api.exchangerate.host/latest?base=KRW&symbols=USD,JPY,CNY"
      );
      if (!r2.ok) throw new Error();
      const d2 = await r2.json();
      setRates(d2.rates);
    } catch {
      setError("환율을 불러오지 못했습니다. 새로고침을 눌러주세요.");
    }
  };
  useEffect(() => {
    fetchRates();
    const t = setInterval(fetchRates, 10 * 60 * 1000);
    return () => clearInterval(t);
  }, []);

  const rate = rates ? rates[ccy] : null; // 1 KRW => ? ccy
  const inv = rate ? 1 / rate : null; // 1 ccy => ? KRW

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
        <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
          {["KRW→외화", "외화→KRW"].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{ ...styles.tab, ...(mode === m ? styles.tabActive : {}) }}
            >
              {m}
            </button>
          ))}
        </div>

        <label style={{ ...styles.label, marginTop: 16 }}>통화</label>
        <select value={ccy} onChange={(e) => setCcy(e.target.value)} style={styles.input}>
          {currencies.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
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
          <input type="number" value={spread} onChange={(e) => setSpread(Math.max(0, +e.target.value || 0))} style={styles.input} placeholder="스프레드 %" />
          <input type="number" value={feeKrw} onChange={(e) => setFeeKrw(Math.max(0, +e.target.value || 0))} style={styles.input} placeholder="고정 수수료(원)" />
        </div>
      </div>

      <div style={styles.cardBox}>
        <div style={{ fontSize: 28, fontWeight: 800 }}>
          {mode === "KRW→외화"
            ? `${fmt(converted, { maximumFractionDigits: 4 })} ${ccy}`
            : `${fmt(converted, { maximumFractionDigits: 0 })} KRW`}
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
        <input type="number" value={monthly} onChange={(e) => setMonthly(Math.max(0, +e.target.value || 0))} style={styles.input} />
        <label style={{ ...styles.label, marginTop: 16 }}>기간(년)</label>
        <input type="number" value={years} onChange={(e) => setYears(Math.max(1, +e.target.value || 1))} style={styles.input} />
        <label style={{ ...styles.label, marginTop: 16 }}>연이율(%)</label>
        <input type="number" value={annualRate} onChange={(e) => setAnnualRate(Math.max(0, +e.target.value || 0))} style={styles.input} />
      </div>
      <div style={styles.cardBox}>
        <div>원금 합계: <b>{fmt(principal)}원</b></div>
        <div>이자 합계(세전): <b>{fmt(interest)}원</b></div>
        <div>만기 수령액(세전): <b>{fmt(fv)}원</b></div>
        <div style={{ marginTop: 8, fontSize: 12, color: "#94a3b8" }}>* 단순 계산(세금/우대이율 미반영)</div>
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
        <input type="number" value={principal} onChange={(e) => setPrincipal(Math.max(0, +e.target.value || 0))} style={styles.input} />
        <label style={{ ...styles.label, marginTop: 16 }}>기간(년)</label>
        <input type="number" value={years} onChange={(e) => setYears(Math.max(1, +e.target.value || 1))} style={styles.input} />
        <label style={{ ...styles.label, marginTop: 16 }}>연이율(%)</label>
        <input type="number" value={annualRate} onChange={(e) => setAnnualRate(Math.max(0, +e.target.value || 0))} style={styles.input} />
      </div>
      <div style={styles.cardBox}>
        <div>이자(세전): <b>{fmt(interest)}원</b></div>
        <div>만기 수령액(세전): <b>{fmt(amount)}원</b></div>
        <div style={{ marginTop: 8, fontSize: 12, color: "#94a3b8" }}>* 월복리 가정, 세금 미반영</div>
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
  useEffect(() => {
    if (active === "net") setGross(Math.round(net * (1 + r)));
    else setNet(Math.round(gross / (1 + r)));
  }, [rate, net, gross, active, r]);
  const vatAmount = Math.abs(gross - net);
  const fmt = (n) => new Intl.NumberFormat("ko-KR").format(isFinite(n) ? n : 0);
  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>세율(%)</label>
        <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
          {[0, 10].map((v) => (
            <button key={v} onClick={() => setRate(v)} style={{ ...styles.tab, ...(rate === v ? styles.tabActive : {}) }}>
              {v}%
            </button>
          ))}
        </div>
        <input type="number" value={rate} onChange={(e) => setRate(Math.max(0, +e.target.value || 0))} style={{ ...styles.input, marginTop: 8 }} />
        <label style={{ ...styles.label, marginTop: 16 }}>VAT 제외 금액 (원)</label>
        <input type="number" value={net} onChange={(e) => { setActive("net"); setNet(Math.max(0, +e.target.value || 0)); }} style={styles.input} />
        <label style={{ ...styles.label, marginTop: 16 }}>VAT 포함 금액 (원)</label>
        <input type="number" value={gross} onChange={(e) => { setActive("gross"); setGross(Math.max(0, +e.target.value || 0)); }} style={styles.input} />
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
  useEffect(() => {
    if (active === "rate") {
      const sp = listPrice * (1 - discount / 100);
      setSalePrice(Math.max(0, Math.round(sp)));
    } else {
      const rate = listPrice ? (1 - salePrice / listPrice) * 100 : 0;
      setDiscount(Math.max(0, +rate.toFixed(2)));
    }
  }, [listPrice, salePrice, discount, active]);
  const saved = Math.max(0, listPrice - salePrice);
  const fmt = (n) => new Intl.NumberFormat("ko-KR").format(Math.round(n));
  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>정가(원)</label>
        <input type="number" value={listPrice} onChange={(e) => setListPrice(Math.max(0, +e.target.value || 0))} style={styles.input} />
        <label style={{ ...styles.label, marginTop: 16 }}>판매가(원)</label>
        <input type="number" value={salePrice} onChange={(e) => { setActive("sale"); setSalePrice(Math.max(0, +e.target.value || 0)); }} style={styles.input} />
        <label style={{ ...styles.label, marginTop: 16 }}>할인율(%)</label>
        <input type="number" value={discount} onChange={(e) => { setActive("rate"); setDiscount(Math.max(0, +e.target.value || 0)); }} style={styles.input} />
      </div>
      <div style={styles.cardBox}>
        <div>절약 금액: <b>{fmt(saved)}원</b></div>
        <div>실제 할인율: <b>{(listPrice ? (1 - salePrice / listPrice) * 100 : 0).toFixed(2)}%</b></div>
      </div>
    </div>
  );
}

/* 단위변환 */
function UnitCard() {
  const [tab, setTab] = useState("length");
  const [m, setM] = useState(1), cm = m * 100, inch = m * 39.3700787;
  const [kg, setKg] = useState(1), lb = kg * 2.20462262;
  const [c, setC] = useState(25), f = (c * 9) / 5 + 32;
  const num = (x, d = 2) => Number(x).toFixed(d);
  return (
    <>
      <div style={{ marginBottom: 10 }}>
        {["length", "weight", "temp"].map((t, i) => (
          <button key={t} onClick={() => setTab(t)} style={{ ...styles.tab, ...(tab === t ? styles.tabActive : {}) }}>
            {["길이", "무게", "온도"][i]}
          </button>
        ))}
      </div>
      {tab === "length" && (
        <div style={styles.cardRow}>
          <div style={styles.cardBox}>
            <label style={styles.label}>미터 (m)</label>
            <input type="number" value={m} onChange={(e) => setM(+e.target.value || 0)} style={styles.input} />
          </div>
          <div style={styles.cardBox}>
            <div>센티미터: <b>{num(cm)}</b> cm</div>
            <div>인치: <b>{num(inch, 4)}</b> in</div>
          </div>
        </div>
      )}
      {tab === "weight" && (
        <div style={styles.cardRow}>
          <div style={styles.cardBox}>
            <label style={styles.label}>킬로그램 (kg)</label>
            <input type="number" value={kg} onChange={(e) => setKg(+e.target.value || 0)} style={styles.input} />
          </div>
          <div style={styles.cardBox}>
            <div>파운드: <b>{num(lb, 4)}</b> lb</div>
          </div>
        </div>
      )}
      {tab === "temp" && (
        <div style={styles.cardRow}>
          <div style={styles.cardBox}>
            <label style={styles.label}>섭씨 (℃)</label>
            <input type="number" value={c} onChange={(e) => setC(+e.target.value || 0)} style={styles.input} />
          </div>
          <div style={styles.cardBox}>
            <div>화씨: <b>{num(f, 2)}</b> ℉</div>
          </div>
        </div>
      )}
    </>
  );
}

/* 날짜계산 — 두 날짜 차이 + 달력(며칠 뒤 제거) */
function DateCard() {
  // 날짜 차이
  const [start, setStart] = useState(() => new Date().toISOString().slice(0, 10));
  const [end, setEnd] = useState(() => new Date().toISOString().slice(0, 10));
  const diffDays = useMemo(() => {
    const s = new Date(start), e = new Date(end);
    if (isNaN(s) || isNaN(e)) return NaN;
    return Math.round((e - s) / (1000 * 60 * 60 * 24));
  }, [start, end]);

  // 달력
  const today = new Date();
  const [view, setView] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const viewYear = view.getFullYear();
  const viewMonth = view.getMonth();
  const goPrevMonth = () => setView(new Date(viewYear, viewMonth - 1, 1));
  const goNextMonth = () => setView(new Date(viewYear, viewMonth + 1, 1));
  const goToday = () => setView(new Date(today.getFullYear(), today.getMonth(), 1));

  const weeks = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const lastDate = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= lastDate; d++) cells.push(new Date(viewYear, viewMonth, d));
    while (cells.length % 7 !== 0) cells.push(null);
    const rows = [];
    for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
    return rows;
  }, [viewYear, viewMonth]);

  const isSameDay = (a, b) =>
    a && b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>시작 날짜</label>
        <input type="date" value={start} onChange={(e) => setStart(e.target.value)} style={styles.input} />
        <label style={{ ...styles.label, marginTop: 16 }}>끝 날짜</label>
        <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} style={styles.input} />
        <div style={{ marginTop: 8 }}>
          두 날짜 차이: <b>{isNaN(diffDays) ? "-" : `${diffDays}일`}</b>
        </div>
      </div>

      <div style={styles.cardBox}>
        {/* 달력 헤더 */}
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8, flexWrap: "wrap" }}>
          <button onClick={goPrevMonth} style={{ ...styles.tab, ...styles.tabActive, display: "inline-flex", alignItems: "center" }}>◀ 이전달</button>
          <div style={{ fontWeight: 700, padding: "8px 10px", border: "1px solid #e5e7eb", borderRadius: 999, whiteSpace: "nowrap", wordBreak: "keep-all" }}>
            {viewYear}년 {viewMonth + 1}월
          </div>
          <button onClick={goNextMonth} style={{ ...styles.tab, ...styles.tabActive, display: "inline-flex", alignItems: "center" }}>다음달 ▶</button>
          <button onClick={goToday} style={{ ...styles.tab, ...styles.tabActive, marginLeft: "auto" }}>오늘로</button>
          <input
            type="month"
            value={`${viewYear}-${String(viewMonth + 1).padStart(2, "0")}`}
            onChange={(e) => {
              const [y, m] = e.target.value.split("-").map(Number);
              if (!isNaN(y) && !isNaN(m)) setView(new Date(y, m - 1, 1));
            }}
            style={{ ...styles.input, maxWidth: 160, margin: 0 }}
          />
        </div>

        {/* 달력 */}
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                {["일", "월", "화", "수", "목", "금", "토"].map((d) => (
                  <th key={d} style={{ textAlign: "center" }}>{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((row, i) => (
                <tr key={i}>
                  {row.map((d, j) => (
                    <td key={j} style={{ textAlign: "center", background: isSameDay(d, today) ? "#fef9c3" : "#fff" }}>
                      {d ? d.getDate() : ""}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* 비율·퍼센트 */
function PercentCard() {
  const [a, setA] = useState(""), [b, setB] = useState(""), [tgtRate, setTgtRate] = useState("");
  const A = a === "" ? NaN : +a, B = b === "" ? NaN : +b, R = tgtRate === "" ? NaN : +tgtRate;
  const diff = isNaN(A) || isNaN(B) ? NaN : B - A;
  const rate = isNaN(A) || A === 0 || isNaN(B) ? NaN : (diff / A) * 100;
  const target = isNaN(A) || isNaN(R) ? NaN : A * (1 + R / 100);
  const num = (x, d = 2) => (isNaN(x) ? "-" : new Intl.NumberFormat("ko-KR", { maximumFractionDigits: d }).format(x));
  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>기준값 A</label>
        <input type="number" value={a} onChange={(e) => setA(e.target.value)} style={styles.input} />
        <label style={{ ...styles.label, marginTop: 16 }}>비교값 B</label>
        <input type="number" value={b} onChange={(e) => setB(e.target.value)} style={styles.input} />
        <label style={{ ...styles.label, marginTop: 16 }}>목표 증감률(%)</label>
        <input type="number" value={tgtRate} onChange={(e) => setTgtRate(e.target.value)} style={styles.input} />
      </div>
      <div style={styles.cardBox}>
        <div>증감액(B−A): <b>{num(diff, 2)}</b></div>
        <div>증감률: <b>{num(rate, 2)}%</b></div>
        <div>목표값(A×(1+%)): <b>{num(target, 2)}</b></div>
      </div>
    </div>
  );
}

/* 알바 급여 */
function WageCard() {
  const [hourly, setHourly] = useState(10000);
  const [hoursPerDay, setHoursPerDay] = useState(8);
  const [daysPerWeek, setDaysPerWeek] = useState(5);
  const [includeWeeklyHoliday, setIncludeWeeklyHoliday] = useState(true);
  const WPM = 4.345;

  const weeklyHours = Math.max(0, hoursPerDay) * Math.max(0, daysPerWeek);
  const weeklyHolidayHours = includeWeeklyHoliday && daysPerWeek > 0 ? weeklyHours / daysPerWeek : 0;

  const dailyPay = Math.max(0, hoursPerDay) * Math.max(0, hourly);
  const weeklyPay = (weeklyHours + weeklyHolidayHours) * Math.max(0, hourly);
  const monthlyPay = weeklyPay * WPM;

  const fmt0 = (n) => new Intl.NumberFormat("ko-KR").format(Math.round(n));
  const fmt1 = (n) => new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 1 }).format(n);

  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label style={styles.label}>시급(원)</label>
        <input type="number" value={hourly} onChange={(e) => setHourly(Math.max(0, +e.target.value || 0))} style={styles.input} />
        <label style={{ ...styles.label, marginTop: 16 }}>하루 근무시간(시간)</label>
        <input type="number" step="0.5" value={hoursPerDay} onChange={(e) => setHoursPerDay(Math.max(0, +e.target.value || 0))} style={styles.input} />
        <label style={{ ...styles.label, marginTop: 16 }}>주당 근무일수(일)</label>
        <input type="number" step="1" value={daysPerWeek} onChange={(e) => setDaysPerWeek(Math.max(0, +e.target.value || 0))} style={styles.input} />
        <label style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16 }}>
          <input type="checkbox" checked={includeWeeklyHoliday} onChange={(e) => setIncludeWeeklyHoliday(e.target.checked)} />
          주휴수당 포함
        </label>
        <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 6 }}>
          * 단순 계산입니다. 실제 지급기준은 근로조건에 따라 달라질 수 있습니다.
        </div>
      </div>

      <div style={styles.cardBox}>
        <div>일급(추정): <b>{fmt0(dailyPay)}원</b></div>
        <div style={{ marginTop: 6 }}>
          주급(추정): <b>{fmt0(weeklyPay)}원</b>{" "}
          <span style={{ color: "#94a3b8" }}>({fmt1(weeklyHours)}h + 주휴 {fmt1(weeklyHolidayHours)}h)</span>
        </div>
        <div style={{ marginTop: 6 }}>
          월급(추정): <b>{fmt0(monthlyPay)}원</b>{" "}
          <span style={{ color: "#94a3b8" }}>(주 {WPM}주 환산)</span>
        </div>
      </div>
    </div>
  );
}

/* ===== 직구 도움말 ===== */
function JikguHelp() {
  return (
    <div style={styles.helpWrap}>
      <b>해외직구 계산기 사용법</b>
      <ul style={{ margin: "8px 0 0 18px", lineHeight: 1.7 }}>
        <li>상품가/해외배송비/할인은 해당 <b>상품 통화</b>로 입력, 국내배송비는 <b>KRW</b>로 입력하세요.</li>
        <li>관세율·부가세율은 품목별로 다릅니다. <b>예시 버튼</b>으로 빠르게 적용 후 필요 시 수정하세요.</li>
        <li>면세 기준(De Minimis)은 <b>통화·금액</b>을 선택할 수 있으며, 기준 미만이면 관부가세는 0원으로 계산됩니다.</li>
        <li>환율은 금융의 환율과 <b>동일한 로직</b>(오류 시 폴백)으로 자동 갱신됩니다.</li>
      </ul>
    </div>
  );
}

/* ===== 직구 계산기 — 금융 환율 API 로직 동일(open.er-api → exchangerate.host 폴백) ===== */
function JikguCard() {
  // 입력
  const [currency, setCurrency] = useState("USD");
  const [price, setPrice] = useState(0);
  const [intlShip, setIntlShip] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [localShip, setLocalShip] = useState(0);

  // 세금
  const [dutyRate, setDutyRate] = useState(0);
  const [vatRate, setVatRate] = useState(10);
  const [includeDuty, setIncludeDuty] = useState(true);
  const [includeVAT, setIncludeVAT] = useState(true);

  // 면세 기준
  const [thCurrency, setThCurrency] = useState("USD");
  const [thAmount, setThAmount] = useState(150);

  // 환율 (기준: KRW)
  const [ratesKRWBase, setRatesKRWBase] = useState(null); // 1 KRW -> ? CCY
  const [fxStatus, setFxStatus] = useState("loading"); // loading|ok|fail
  const [fxDate, setFxDate] = useState("");

  const fetchRatesKRWBase = async () => {
    setFxStatus("loading");
    try {
      // 1) open.er-api
      const r1 = await fetch("https://open.er-api.com/v6/latest/KRW");
      if (r1.ok) {
        const d1 = await r1.json();
        if (d1?.result === "success" && d1.rates) {
          setRatesKRWBase(d1.rates);
          setFxDate(d1.time_last_update_utc?.slice(0, 16) || "");
          setFxStatus("ok");
          return;
        }
      }
      // 2) fallback: exchangerate.host
      const r2 = await fetch("https://api.exchangerate.host/latest?base=KRW");
      if (!r2.ok) throw new Error("fallback http");
      const d2 = await r2.json();
      if (!d2?.rates) throw new Error("fallback payload");
      setRatesKRWBase(d2.rates);
      setFxDate(d2.date || "");
      setFxStatus("ok");
    } catch {
      setFxStatus("fail");
    }
  };

  useEffect(() => {
    fetchRatesKRWBase();
    const t = setInterval(fetchRatesKRWBase, 10 * 60 * 1000);
    return () => clearInterval(t);
  }, []);

  // 포맷
  const fmt0 = (n) => new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 }).format(Math.round(n));
  const fmt4 = (n) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 }).format(n);

  // 1 CCY -> KRW (금융과 동일: 역수)
  const toKRW = (ccy) => {
    if (!ratesKRWBase || !ratesKRWBase[ccy]) return null;
    const krwToCcy = ratesKRWBase[ccy]; // 1 KRW -> ? CCY
    if (!(krwToCcy > 0)) return null;
    return 1 / krwToCcy; // 1 CCY -> KRW
  };

  const mainFx = toKRW(currency);     // 상품 통화
  const thFx  = toKRW(thCurrency);    // 면세 통화

  // 계산
  const subtotal = (Math.max(0, price - discount) + Math.max(0, intlShip)) * (mainFx || 0);
  const duty = includeDuty ? subtotal * (dutyRate / 100) : 0;
  const vat = includeVAT ? (subtotal + duty) * (vatRate / 100) : 0;
  const total = subtotal + duty + vat + Math.max(0, localShip);

  // 면세
  const thKrw = (thFx || 0) * Math.max(0, thAmount);
  const taxable = thAmount > 0 ? subtotal >= thKrw : true;

  // 예시 버튼
  const applyPreset = (kind) => {
    if (kind === "clothes") { setDutyRate(13); setVatRate(10); }
    if (kind === "electronics") { setDutyRate(0); setVatRate(10); }
  };

  return (
    <div style={styles.cardRow}>
      {/* 좌측: 입력 */}
      <div style={styles.cardBox}>
        <label style={styles.label}>상품 통화</label>
        <select value={currency} onChange={(e) => setCurrency(e.target.value)} style={styles.input}>
          {["USD","JPY","CNY","EUR","GBP","TWD","HKD"].map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>
          {fxStatus === "loading" && "환율 불러오는 중…"}
          {fxStatus === "ok" && mainFx
            ? `1 ${currency} = ${fmt4(mainFx)} KRW (기준 ${fxDate})`
            : fxStatus === "ok" ? "해당 통화 환율 없음" : "환율 로딩 실패 — 새로고침을 누르세요"}
        </div>

        <label style={{ ...styles.label, marginTop: 12 }}>상품가 ({currency})</label>
        <input type="number" value={price} onChange={(e) => setPrice(+e.target.value || 0)} style={styles.input} />

        <label style={{ ...styles.label, marginTop: 12 }}>해외배송비 ({currency})</label>
        <input type="number" value={intlShip} onChange={(e) => setIntlShip(+e.target.value || 0)} style={styles.input} />

        <label style={{ ...styles.label, marginTop: 12 }}>할인 ({currency})</label>
        <input type="number" value={discount} onChange={(e) => setDiscount(+e.target.value || 0)} style={styles.input} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" checked={includeDuty} onChange={(e) => setIncludeDuty(e.target.checked)} /> 관세 적용
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" checked={includeVAT} onChange={(e) => setIncludeVAT(e.target.checked)} /> 부가세 적용
          </label>
          <input type="number" placeholder="관세율(%)" value={dutyRate} onChange={(e) => setDutyRate(+e.target.value || 0)} style={styles.input} />
          <input type="number" placeholder="부가세율(%)" value={vatRate} onChange={(e) => setVatRate(+e.target.value || 0)} style={styles.input} />
        </div>

        <label style={{ ...styles.label, marginTop: 12 }}>국내배송비 (KRW)</label>
        <input type="number" value={localShip} onChange={(e) => setLocalShip(+e.target.value || 0)} style={styles.input} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
          <div>
            <label style={styles.label}>면세 기준 통화</label>
            <select value={thCurrency} onChange={(e) => setThCurrency(e.target.value)} style={styles.input}>
              {["USD","JPY","CNY","EUR","GBP","TWD","HKD"].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={styles.label}>면세 기준 금액</label>
            <input type="number" value={thAmount} onChange={(e) => setThAmount(+e.target.value || 0)} style={styles.input} />
          </div>
          <div style={{ gridColumn: "1 / -1", fontSize: 12, color: "#94a3b8" }}>
            * 면세 기준은 국가/FTA/물품에 따라 다릅니다. 실제 통관 세액과 차이날 수 있습니다.
          </div>
        </div>

        <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button style={{ ...styles.tab, ...styles.tabActive }} onClick={() => applyPreset("clothes")}>의류 예시</button>
          <button style={{ ...styles.tab, ...styles.tabActive }} onClick={() => applyPreset("electronics")}>전자기기 예시</button>
          <button style={{ ...styles.tab, ...styles.tabActive }} onClick={fetchRatesKRWBase}>환율 새로고침</button>
        </div>

        {/* 좌측 광고 자리 */}
        <div style={{ height: 120, border: "1px dashed #cbd5e1", borderRadius: 12, marginTop: 16, display: "grid", placeItems: "center", color: "#94a3b8" }}>
          광고 영역(좌측)
        </div>
      </div>

      {/* 우측: 결과 */}
      <div style={styles.cardBox}>
        <div style={{ fontSize: 24, fontWeight: 900 }}>최종 결제 예상액: {fmt0(total)} 원</div>
        <div style={{ marginTop: 8, fontSize: 13, lineHeight: 1.8 }}>
          (관부가세 전) 환산합계: <b>{fmt0(subtotal)}</b> 원<br />
          관세: <b>{fmt0(duty)}</b> 원 / 부가세: <b>{fmt0(vat)}</b> 원<br />
          국내배송: <b>{fmt0(localShip)}</b> 원
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: taxable ? "#dc2626" : "#059669", fontWeight: 700 }}>
          면세 기준(KRW 환산): {fmt0(thKrw)} · 현재: {taxable ? "과세" : "면세"}
        </div>

        {/* 우측 광고 자리 */}
        <div style={{ height: 160, border: "1px dashed #cbd5e1", borderRadius: 12, marginTop: 16, display: "grid", placeItems: "center", color: "#94a3b8" }}>
          광고 영역(우측)
        </div>
      </div>
    </div>
  );
}

/* ===== 메인 ===== */
export default function MainApp() {
  const [category, setCategory] = useState("건강");
  const [tabFinance, setTabFinance] = useState("대출");
  const [tabTools, setTabTools] = useState("할인·마진");
  const [showJikguHelp, setShowJikguHelp] = useState(true);
  const [showLoanHelp, setShowLoanHelp] = useState(true);
  const [showVatHelp, setShowVatHelp] = useState(true);

  useEffect(() => {
    setShowLoanHelp(true);
    setShowVatHelp(true);
  }, [category, tabFinance]);

  return (
    <main style={styles.page}>
      <HeadMeta />
      <GlobalCSS />
      <Navbar category={category} setCategory={setCategory} />

      <Section>
        <h1 style={styles.h1}>필요한 계산기를 선택해서 바로 사용하세요</h1>
        <p style={styles.p}>상단 카테고리를 누르면 해당 계산기들만 보입니다. 화면을 길게 스크롤하지 않아도 됩니다.</p>
      </Section>

      {category === "건강" && (
        <Section>
          <div style={styles.headRow}>
            <h2 style={styles.h2}>건강</h2>
            <div style={styles.tabs}>
              <button style={{ ...styles.tab, ...styles.tabActive }}>BMI</button>
            </div>
          </div>
          <BmiCard />
        </Section>
      )}

      {category === "금융" && (
        <Section>
          <div style={styles.headRow}>
            <h2 style={styles.h2}>금융</h2>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <div style={styles.tabs}>
                {["대출", "환율", "적금", "예금", "급여"].map((t) => (
                  <button key={t} style={{ ...styles.tab, ...(tabFinance === t ? styles.tabActive : {}) }} onClick={() => setTabFinance(t)}>{t}</button>
                ))}
              </div>
              {tabFinance === "대출" && (
                <button style={styles.helpBtn} onClick={() => setShowLoanHelp((v) => !v)}>
                  {showLoanHelp ? "도움말 닫기" : "도움말"}
                </button>
              )}
            </div>
          </div>
          {tabFinance === "대출" && (
            <>
              {showLoanHelp && (
                <div style={styles.helpWrap}>
                  <b>대출 상환 방식 안내</b>
                  <ul style={{ margin: "8px 0 0 18px", lineHeight: 1.7 }}>
                    <li><b>원리금균등</b>: 매달 같은 금액을 냅니다.</li>
                    <li><b>원금균등</b>: 매달 갚는 원금이 일정합니다.</li>
                    <li><b>계산식(원리금균등)</b>: 월상환액 = P×r / (1−(1+r)⁻ⁿ)</li>
                  </ul>
                </div>
              )}
              <LoanCard />
            </>
          )}
          {tabFinance === "환율" && <FxCard />}
          {tabFinance === "적금" && <SavingsCard />}
          {tabFinance === "예금" && <DepositCard />}
          {tabFinance === "급여" && <WageCard />}
        </Section>
      )}

      {category === "세금" && (
        <Section>
          <div style={styles.headRow}>
            <h2 style={styles.h2}>세금</h2>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <div style={styles.tabs}>
                <button style={{ ...styles.tab, ...styles.tabActive }}>부가세</button>
              </div>
              <button style={styles.helpBtn} onClick={() => setShowVatHelp((v) => !v)}>
                {showVatHelp ? "도움말 닫기" : "도움말"}
              </button>
            </div>
          </div>
          {showVatHelp && (
            <div style={styles.helpWrap}>
              <b>부가가치세(VAT) 기본</b>
              <ul style={{ margin: "8px 0 0 18px", lineHeight: 1.7 }}>
                <li><b>세율</b>: 국내 일반 과세는 보통 10% 사용</li>
                <li><b>계산</b>: 총액 = 공급가 × (1+세율), 세액 = 총액 − 공급가</li>
                <li><b>역산</b>: 총액이 있을 때 공급가 = 총액 ÷ (1+세율)</li>
              </ul>
            </div>
          )}
          <VatCard />
        </Section>
      )}

      {category === "도구" && (
        <Section>
          <div style={styles.headRow}>
            <h2 style={styles.h2}>도구</h2>
            <div style={styles.tabs}>
              {["할인·마진", "단위변환", "날짜계산", "비율·퍼센트"].map((t) => (
                <button key={t} style={{ ...styles.tab, ...(tabTools === t ? styles.tabActive : {}) }} onClick={() => setTabTools(t)}>{t}</button>
              ))}
            </div>
          </div>
          {tabTools === "할인·마진" && <DiscountCard />}
          {tabTools === "단위변환" && <UnitCard />}
          {tabTools === "날짜계산" && <DateCard />}
          {tabTools === "비율·퍼센트" && <PercentCard />}
        </Section>
      )}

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
            광고 영역 (하단 배너)
          </div>
        </Section>
      )}

      <Section>
        <h2 style={styles.h2}>문의</h2>
        <p style={styles.p}>
          개선 아이디어나 버그 제보:{" "}
          <a href="mailto:eggs8897@gmail.com" style={{ color: "#2563eb", textTransform: "none" }}>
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
