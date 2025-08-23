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
      body { padding-top: env(safe-area-inset-top); }
      input[type=number]::-webkit-outer-spin-button,
      input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
      input[type=number] { -moz-appearance: textfield; }
      table { border-collapse: collapse; width: 100%; }
      th, td { border: 1px solid #e5e7eb; padding: 6px; text-align: center; font-size: 13px; }
      th { background:#f8fafc; }
      .mono { font-variant-numeric: tabular-nums; }
      button { white-space: nowrap; word-break: keep-all; }

      /* ===== 사이드 광고 ===== */
      .side-ads {
        position: fixed;
        top: 120px;
        width: 160px;
        height: 600px;
        border: 1px dashed #cbd5e1;
        border-radius: 12px;
        display: grid;
        place-items: center;
        color: #94a3b8;
        background: #fff;
        z-index: 40;
        box-shadow: 0 1px 2px rgba(0,0,0,.06);
        padding: 8px;
      }
      .side-ads.left {
        left: max(16px, calc((100vw - 1100px)/2 - 176px));
      }
      .side-ads.right {
        right: max(16px, calc((100vw - 1100px)/2 - 176px));
      }
      @media (max-width: 1400px) {
        .side-ads { display: none; }
      }
    `}</style>
  );
}

/* ===== 공용 스타일 ===== */
const styles = {
  page: { minHeight: "100vh", background: "#fff", color: "#0f172a",
    fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif' },
  max: { maxWidth: 1100, margin: "0 auto", padding: "0 16px" },
  nav: { position: "sticky", top: 0, zIndex: 50, background: "#fff", borderBottom: "1px solid #e5e7eb" },
  navRow: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", gap: 10, flexWrap: "wrap" },
  logo: { fontWeight: 800, fontSize: 18, cursor: "pointer" },
  catRow: { display: "flex", gap: 8, flexWrap: "wrap" },
  catBtn: { border: "1px solid #e5e7eb", background: "#fff", padding: "6px 10px", borderRadius: 999, fontSize: 13, color: "#334155", cursor: "pointer" },
  catBtnActive: { border: "1px solid #cbd5e1", background: "#f1f5f9", color: "#0f172a" },
  section: { padding: "32px 0" },
  h1: { fontSize: "clamp(22px, 5vw, 28px)", fontWeight: 800, margin: "0 0 8px" },
  h2: { fontSize: "clamp(18px, 4.2vw, 22px)", fontWeight: 800, margin: 0 },
  p: { color: "#475569", lineHeight: 1.6, margin: 0 },
  headRow: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 16, flexWrap: "wrap" },
  tabs: { display: "flex", flexWrap: "wrap", gap: 6, background: "#f1f5f9", padding: 4, borderRadius: 999, border: "1px solid #e5e7eb" },
  tab: { border: "none", background: "transparent", padding: "8px 12px", borderRadius: 999, cursor: "pointer", fontSize: 14, color: "#334155", whiteSpace: "nowrap", wordBreak: "keep-all" },
  tabActive: { background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,.06)", border: "1px solid #e5e7eb", color: "#0f172a" },
  cardRow: { display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" },
  cardBox: { border: "1px solid #e5e7eb", borderRadius: 14, padding: 16, background: "#fff", minWidth: 0 },
  input: { marginTop: 6, width: "100%", border: "1px solid #e5e7eb", borderRadius: 10, padding: "10px 12px", fontSize: 16 },
};

/* ===== 네비 ===== */
function Navbar({ category, setCategory }) {
  const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const cats = ["건강", "금융", "세금", "도구", "직구"];
  return (
    <nav style={styles.nav}>
      <div style={{ ...styles.max, ...styles.navRow }}>
        <div style={styles.logo} onClick={goTop}>모든계산</div>
        <div style={styles.catRow}>
          {cats.map((c) => (
            <button key={c}
              style={{ ...styles.catBtn, ...(category === c ? styles.catBtnActive : {}) }}
              onClick={() => { setCategory(c); goTop(); }}>
              {c}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
function Section({ children }) {
  return <section style={styles.section}><div style={styles.max}>{children}</div></section>;
}

/* ===== 페이지 양옆 고정 사이드 광고 ===== */
function SideAds() {
  return (
    <>
      <div className="side-ads left">광고 영역(좌측)</div>
      <div className="side-ads right">광고 영역(우측)</div>
    </>
  );
}

/* ===== 예시: BMI 카드 ===== */
function BmiCard() {
  const [h, setH] = useState(170);
  const [w, setW] = useState(60);
  const bmi = h > 0 ? +(w / ((h/100) ** 2)).toFixed(1) : 0;
  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label>키(cm)</label>
        <input type="number" value={h} onChange={e=>setH(+e.target.value)} style={styles.input}/>
        <label>몸무게(kg)</label>
        <input type="number" value={w} onChange={e=>setW(+e.target.value)} style={styles.input}/>
      </div>
      <div style={styles.cardBox}>
        <div>당신의 BMI</div>
        <div style={{fontSize:32,fontWeight:800}}>{bmi||"-"}</div>
      </div>
    </div>
  );
}

/* ===== 환율 (금융) ===== */
function FxCard() {
  const [rates, setRates] = useState(null);
  const [status, setStatus] = useState("loading");
  const [currency, setCurrency] = useState("USD");
  const [krw, setKrw] = useState(10000);

  const fetchRates = async () => {
    setStatus("loading");
    try {
      const r1 = await fetch("https://open.er-api.com/v6/latest/KRW");
      if (r1.ok) {
        const d1 = await r1.json();
        if (d1?.result === "success") { setRates(d1.rates); setStatus("ok"); return; }
      }
      const r2 = await fetch("https://api.exchangerate.host/latest?base=KRW");
      const d2 = await r2.json(); setRates(d2.rates); setStatus("ok");
    } catch { setStatus("fail"); }
  };
  useEffect(()=>{fetchRates();},[]);

  const fx = rates?.[currency] ? 1 / rates[currency] : null;
  const result = fx ? krw / (1 / fx) : 0;
  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <select value={currency} onChange={e=>setCurrency(e.target.value)} style={styles.input}>
          {["USD","JPY","CNY"].map(c=><option key={c}>{c}</option>)}
        </select>
        <input type="number" value={krw} onChange={e=>setKrw(+e.target.value)} style={styles.input}/>
      </div>
      <div style={styles.cardBox}>
        {status==="ok" && fx ? `1 ${currency} = ${fx.toFixed(2)} KRW` : "불러오는 중…"}
        <div>환산: {Math.round(result)} {currency}</div>
      </div>
    </div>
  );
}

/* ===== 날짜 계산기 (두 날짜 차이 + 달력) ===== */
function DateCard() {
  const [start, setStart] = useState(new Date().toISOString().slice(0,10));
  const [end, setEnd] = useState(new Date().toISOString().slice(0,10));
  const diff = useMemo(()=>{
    const s=new Date(start), e=new Date(end);
    return Math.round((e-s)/(1000*60*60*24));
  },[start,end]);
  const today=new Date();
  const [view,setView]=useState(new Date(today.getFullYear(),today.getMonth(),1));
  const year=view.getFullYear(), month=view.getMonth();
  const goPrev=()=>setView(new Date(year,month-1,1));
  const goNext=()=>setView(new Date(year,month+1,1));
  const goToday=()=>setView(new Date(today.getFullYear(),today.getMonth(),1));
  const weeks=useMemo(()=>{
    const first=new Date(year,month,1).getDay();
    const last=new Date(year,month+1,0).getDate();
    const cells=[]; for(let i=0;i<first;i++)cells.push(null);
    for(let d=1;d<=last;d++)cells.push(new Date(year,month,d));
    while(cells.length%7!==0)cells.push(null);
    const rows=[]; for(let i=0;i<cells.length;i+=7)rows.push(cells.slice(i,i+7));
    return rows;
  },[year,month]);
  const isSame=(a,b)=>a&&b&&a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
  return (
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <label>시작</label><input type="date" value={start} onChange={e=>setStart(e.target.value)} style={styles.input}/>
        <label>끝</label><input type="date" value={end} onChange={e=>setEnd(e.target.value)} style={styles.input}/>
        <div>차이: {isNaN(diff)?"-":`${diff}일`}</div>
      </div>
      <div style={styles.cardBox}>
        <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8,flexWrap:"wrap"}}>
          <button onClick={goPrev} style={{...styles.tab,...styles.tabActive}}>◀ 이전달</button>
          <div style={{fontWeight:700}}>{year}년 {month+1}월</div>
          <button onClick={goNext} style={{...styles.tab,...styles.tabActive}}>다음달 ▶</button>
          <button onClick={goToday} style={{...styles.tab,...styles.tabActive,marginLeft:"auto"}}>오늘로</button>
          <input type="month"
            value={`${year}-${String(month+1).padStart(2,"0")}`}
            onChange={e=>{const [y,m]=e.target.value.split("-").map(Number);setView(new Date(y,m-1,1));}}
            style={{...styles.input,maxWidth:140}}/>
        </div>
        <table><thead><tr>{["일","월","화","수","목","금","토"].map(d=><th key={d}>{d}</th>)}</tr></thead>
          <tbody>
          {weeks.map((row,i)=><tr key={i}>
            {row.map((d,j)=><td key={j} style={{background:isSame(d,today)?"#fef9c3":"#fff"}}>{d?d.getDate():""}</td>)}
          </tr>)}
          </tbody></table>
      </div>
    </div>
  );
}

/* ===== 직구 계산기 (환율 API 금융과 동일 적용) ===== */
function JikguCard() {
  const [currency,setCurrency]=useState("USD");
  const [price,setPrice]=useState(0);
  const [intlShip,setIntlShip]=useState(0);
  const [discount,setDiscount]=useState(0);
  const [localShip,setLocalShip]=useState(0);
  const [dutyRate,setDutyRate]=useState(0);
  const [vatRate,setVatRate]=useState(10);
  const [includeDuty,setIncludeDuty]=useState(true);
  const [includeVAT,setIncludeVAT]=useState(true);
  const [thAmount,setThAmount]=useState(150);

  const [rates,setRates]=useState(null); const [status,setStatus]=useState("loading");
  const fetchRates=async()=>{setStatus("loading");try{
    const r1=await fetch("https://open.er-api.com/v6/latest/KRW");
    if(r1.ok){const d1=await r1.json(); if(d1?.result==="success"){setRates(d1.rates);setStatus("ok");return;}}
    const r2=await fetch("https://api.exchangerate.host/latest?base=KRW");
    const d2=await r2.json();setRates(d2.rates);setStatus("ok");
  }catch{setStatus("fail");}};
  useEffect(()=>{fetchRates();},[]);

  const fx=rates?.[currency]?1/rates[currency]:null;
  const subtotal=(Math.max(0,price-discount)+Math.max(0,intlShip))*(fx||0);
  const duty=includeDuty?subtotal*(dutyRate/100):0;
  const vat=includeVAT?(subtotal+duty)*(vatRate/100):0;
  const total=subtotal+duty+vat+localShip;
  const thKrw=(fx||0)*thAmount; const taxable=subtotal>=thKrw;
  const fmt=n=>new Intl.NumberFormat("ko-KR",{maximumFractionDigits:0}).format(Math.round(n));

  return(
    <div style={styles.cardRow}>
      <div style={styles.cardBox}>
        <select value={currency} onChange={e=>setCurrency(e.target.value)} style={styles.input}>
          {["USD","JPY","CNY","EUR","GBP"].map(c=><option key={c}>{c}</option>)}
        </select>
        <input type="number" value={price} onChange={e=>setPrice(+e.target.value)} style={styles.input} placeholder="상품가"/>
        <input type="number" value={intlShip} onChange={e=>setIntlShip(+e.target.value)} style={styles.input} placeholder="해외배송비"/>
        <input type="number" value={discount} onChange={e=>setDiscount(+e.target.value)} style={styles.input} placeholder="할인"/>
        <input type="number" value={localShip} onChange={e=>setLocalShip(+e.target.value)} style={styles.input} placeholder="국내배송비(KRW)"/>
        <div style={{marginTop:8}}>관세율<input type="number" value={dutyRate} onChange={e=>setDutyRate(+e.target.value)} style={styles.input}/></div>
        <div>부가세율<input type="number" value={vatRate} onChange={e=>setVatRate(+e.target.value)} style={styles.input}/></div>
        <button onClick={()=>{setDutyRate(13);setVatRate(10);}} style={{...styles.tab,...styles.tabActive}}>의류 예시</button>
        <button onClick={()=>{setDutyRate(0);setVatRate(10);}} style={{...styles.tab,...styles.tabActive}}>전자기기 예시</button>
        <button onClick={fetchRates} style={{...styles.tab,...styles.tabActive}}>환율 새로고침</button>
      </div>
      <div style={styles.cardBox}>
        <div style={{fontSize:24,fontWeight:900}}>총액 {fmt(total)}원</div>
        <div>(관부가세 전: {fmt(subtotal)} / 관세 {fmt(duty)} / 부가세 {fmt(vat)})</div>
        <div>면세기준: {fmt(thKrw)} / 현재: {taxable?"과세":"면세"}</div>
        <div style={{marginTop:16,height:100,border:"1px dashed #cbd5e1",borderRadius:12,display:"grid",placeItems:"center",color:"#94a3b8"}}>광고 영역(좌측)</div>
      </div>
    </div>
  );
}

/* ===== 메인 ===== */
export default function App() {
  const [category,setCategory]=useState("직구");
  return (
    <main style={styles.page}>
      <HeadMeta/><GlobalCSS/><Navbar category={category} setCategory={setCategory}/><SideAds/>
      <Section><h1 style={styles.h1}>필요한 계산기를 선택하세요</h1></Section>

      {category==="건강"&&<Section><h2 style={styles.h2}>건강</h2><BmiCard/></Section>}
      {category==="금융"&&<Section><h2 style={styles.h2}>금융</h2><FxCard/></Section>}
      {category==="도구"&&<Section><h2 style={styles.h2}>도구</h2><DateCard/></Section>}
      {category==="직구"&&<Section><h2 style={styles.h2}>직구</h2><JikguCard/></Section>}
    </main>
  );
}
