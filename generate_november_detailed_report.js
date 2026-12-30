const fs = require('fs');

const daysInput = [
  { key: 'Mon', label: 'सोमवार (Monday)', iv: 158, vi: 367 },
  { key: 'Tue', label: 'मंगलवार (Tuesday)', iv: 53, vi: 123 },
  { key: 'Wed', label: 'बुधवार (Wednesday)', iv: 139, vi: 276 },
  { key: 'Thu', label: 'गुरुवार (Thursday)', iv: 139, vi: 292 },
  { key: 'Fri', label: 'शुक्रवार (Friday)', iv: 152, vi: 317 },
  { key: 'Sat', label: 'शनिवार (Saturday - खिचड़ी/चोखा)', iv: 104, vi: 228 }
];

const totalIV = daysInput.reduce((s, d) => s + d.iv, 0); // 745
const totalVI = daysInput.reduce((s, d) => s + d.vi, 0); // 1603
const totalAll = totalIV + totalVI; // 2348

const riceIV = +(totalIV * 0.100).toFixed(3);
const riceVI = +(totalVI * 0.150).toFixed(3);
const totalRice = +(riceIV + riceVI).toFixed(3);

const costIV = +(totalIV * 6.78).toFixed(2); // 5051.10
const costVI = +(totalVI * 10.17).toFixed(2); // 16302.51
const grandCost = +(costIV + costVI).toFixed(2); // 21353.61

// Compute each day's exact rows identically to December_2026_Detailed_MDM_Report.pdf
let totals = {
  dal_iv: 0, dal_vi: 0,
  sp_iv: 0, sp_vi: 0,
  oil_iv: 0, oil_vi: 0,
  pot_iv: 0, pot_vi: 0,
  veg_iv: 0, veg_vi: 0,
  soya_iv: 0, soya_vi: 0,
  chana_iv: 0, chana_vi: 0,
  fuel_iv: 0, fuel_vi: 0
};

const dayCards = daysInput.map(x => {
  const rows = [];
  const r_iv = +(x.iv * 0.100).toFixed(3);
  const r_vi = +(x.vi * 0.150).toFixed(3);
  rows.push({ name: 'चावल (Rice)', iv: r_iv, vi: r_vi, tot: +(r_iv + r_vi).toFixed(3), unit: 'kg', rate: 0, cost: null });

  let sp_iv = +(x.iv * 0.003).toFixed(3), sp_vi = 0;
  let oil_iv = +(x.iv * 0.005).toFixed(3), oil_vi = 0;
  let pot_iv = 0, pot_vi = 0;
  let fuel_iv = 0, fuel_vi = 0;

  if (x.key === 'Mon' || x.key === 'Thu') {
    const dal_iv = +(x.iv * 0.020).toFixed(3);
    const dal_vi = +(x.vi * 0.030).toFixed(3);
    sp_vi = +(x.vi * (0.95 / 180)).toFixed(3);
    pot_iv = +(x.iv * 0.011).toFixed(3);
    pot_vi = +(x.vi * 0.015).toFixed(3);
    const veg_iv = +(x.iv * 0.040).toFixed(3);
    const veg_vi = +(x.vi * 0.060).toFixed(3);
    oil_vi = +(x.vi * 0.007).toFixed(3);
    fuel_iv = +(x.iv * 0.100).toFixed(3);
    fuel_vi = +(x.vi * 0.150).toFixed(3);

    totals.dal_iv += dal_iv; totals.dal_vi += dal_vi;
    totals.veg_iv += veg_iv; totals.veg_vi += veg_vi;

    rows.push({ name: 'दाल', iv: dal_iv, vi: dal_vi, tot: +(dal_iv + dal_vi).toFixed(3), unit: 'kg', rate: 100 });
    rows.push({ name: 'मसाला / नमक', iv: sp_iv, vi: sp_vi, tot: +(sp_iv + sp_vi).toFixed(3), unit: 'kg', rate: 180 });
    rows.push({ name: 'आलू', iv: pot_iv, vi: pot_vi, tot: +(pot_iv + pot_vi).toFixed(3), unit: 'kg', rate: 30 });
    rows.push({ name: 'हरी सब्जी', iv: veg_iv, vi: veg_vi, tot: +(veg_iv + veg_vi).toFixed(3), unit: 'kg', rate: 39 });
    rows.push({ name: 'तेल', iv: oil_iv, vi: oil_vi, tot: +(oil_iv + oil_vi).toFixed(3), unit: 'Lit', rate: 189.98 });
    rows.push({ name: 'जलावन', iv: fuel_iv, vi: fuel_vi, tot: +(fuel_iv + fuel_vi).toFixed(3), unit: 'kg', rate: 14 });
  } else if (x.key === 'Tue') {
    sp_vi = +(x.vi * 0.004).toFixed(3);
    pot_iv = +(x.iv * 0.025).toFixed(3);
    pot_vi = +(x.vi * 0.025).toFixed(3);
    const soya_iv = +(x.iv * 0.025).toFixed(3);
    const soya_vi = +(x.vi * 0.050).toFixed(3);
    oil_vi = +(x.vi * 0.008).toFixed(3);
    fuel_iv = +(x.iv * 0.160).toFixed(3);
    fuel_vi = +(x.vi * (2.58 / 14)).toFixed(3);

    totals.soya_iv += soya_iv; totals.soya_vi += soya_vi;

    rows.push({ name: 'मसाला / नमक', iv: sp_iv, vi: sp_vi, tot: +(sp_iv + sp_vi).toFixed(3), unit: 'kg', rate: 180 });
    rows.push({ name: 'आलू', iv: pot_iv, vi: pot_vi, tot: +(pot_iv + pot_vi).toFixed(3), unit: 'kg', rate: 30 });
    rows.push({ name: 'सोयाबीन', iv: soya_iv, vi: soya_vi, tot: +(soya_iv + soya_vi).toFixed(3), unit: 'kg', rate: 92 });
    rows.push({ name: 'तेल', iv: oil_iv, vi: oil_vi, tot: +(oil_iv + oil_vi).toFixed(3), unit: 'Lit', rate: 189.98 });
    rows.push({ name: 'जलावन', iv: fuel_iv, vi: fuel_vi, tot: +(fuel_iv + fuel_vi).toFixed(3), unit: 'kg', rate: 14 });
  } else if (x.key === 'Wed' || x.key === 'Fri') {
    sp_vi = +(x.vi * 0.005).toFixed(3);
    pot_iv = +(x.iv * 0.010).toFixed(3);
    pot_vi = +(x.vi * 0.015).toFixed(3);
    const chana_iv = +(x.iv * (3.59 / 90)).toFixed(3);
    const chana_vi = +(x.vi * (5.39 / 90)).toFixed(3);
    oil_vi = +(x.vi * 0.007).toFixed(3);
    fuel_iv = +(x.iv * 0.100).toFixed(3);
    fuel_vi = +(x.vi * 0.150).toFixed(3);

    totals.chana_iv += chana_iv; totals.chana_vi += chana_vi;

    rows.push({ name: 'मसाला / नमक', iv: sp_iv, vi: sp_vi, tot: +(sp_iv + sp_vi).toFixed(3), unit: 'kg', rate: 180 });
    rows.push({ name: 'आलू', iv: pot_iv, vi: pot_vi, tot: +(pot_iv + pot_vi).toFixed(3), unit: 'kg', rate: 30 });
    rows.push({ name: 'चना', iv: chana_iv, vi: chana_vi, tot: +(chana_iv + chana_vi).toFixed(3), unit: 'kg', rate: 90 });
    rows.push({ name: 'तेल', iv: oil_iv, vi: oil_vi, tot: +(oil_iv + oil_vi).toFixed(3), unit: 'Lit', rate: 189.98 });
    rows.push({ name: 'जलावन', iv: fuel_iv, vi: fuel_vi, tot: +(fuel_iv + fuel_vi).toFixed(3), unit: 'kg', rate: 14 });
  } else if (x.key === 'Sat') {
    const dal_iv = +(x.iv * 0.020).toFixed(3);
    const dal_vi = +(x.vi * 0.030).toFixed(3);
    sp_vi = +(x.vi * 0.006).toFixed(3);
    pot_iv = +(x.iv * 0.030).toFixed(3);
    pot_vi = +(x.vi * 0.050).toFixed(3);
    const veg_iv = +(x.iv * 0.020).toFixed(3);
    const veg_vi = +(x.vi * (0.98 / 39)).toFixed(3);
    oil_vi = +(x.vi * (1.37 / 189.98)).toFixed(3);
    fuel_iv = +(x.iv * 0.115).toFixed(3);
    fuel_vi = +(x.vi * 0.160).toFixed(3);

    totals.dal_iv += dal_iv; totals.dal_vi += dal_vi;
    totals.veg_iv += veg_iv; totals.veg_vi += veg_vi;

    rows.push({ name: 'दाल', iv: dal_iv, vi: dal_vi, tot: +(dal_iv + dal_vi).toFixed(3), unit: 'kg', rate: 100 });
    rows.push({ name: 'मसाला / नमक', iv: sp_iv, vi: sp_vi, tot: +(sp_iv + sp_vi).toFixed(3), unit: 'kg', rate: 180 });
    rows.push({ name: 'आलू', iv: pot_iv, vi: pot_vi, tot: +(pot_iv + pot_vi).toFixed(3), unit: 'kg', rate: 30 });
    rows.push({ name: 'हरी सब्जी', iv: veg_iv, vi: veg_vi, tot: +(veg_iv + veg_vi).toFixed(3), unit: 'kg', rate: 39 });
    rows.push({ name: 'तेल', iv: oil_iv, vi: oil_vi, tot: +(oil_iv + oil_vi).toFixed(3), unit: 'Lit', rate: 189.98 });
    rows.push({ name: 'जलावन', iv: fuel_iv, vi: fuel_vi, tot: +(fuel_iv + fuel_vi).toFixed(3), unit: 'kg', rate: 14 });
  }

  totals.sp_iv += sp_iv; totals.sp_vi += sp_vi;
  totals.pot_iv += pot_iv; totals.pot_vi += pot_vi;
  totals.oil_iv += oil_iv; totals.oil_vi += oil_vi;
  totals.fuel_iv += fuel_iv; totals.fuel_vi += fuel_vi;

  // Compute day row costs cleanly
  let dayCost = 0;
  rows.forEach(r => {
    if (r.rate > 0) {
      r.cost = +(r.tot * r.rate).toFixed(2);
      dayCost += r.cost;
    }
  });
  return { ...x, tot: x.iv + x.vi, rows, dayCost: +dayCost.toFixed(2) };
});

// Round totals and compute costs
for (const k of Object.keys(totals)) totals[k] = +totals[k].toFixed(3);

const dalCostIV = +(totals.dal_iv * 100).toFixed(2);
const dalCostVI = +(totals.dal_vi * 100).toFixed(2);
const spCostIV = +(totals.sp_iv * 180).toFixed(2);
const spCostVI = +(totals.sp_vi * 180).toFixed(2);
const potCostIV = +(totals.pot_iv * 30).toFixed(2);
const potCostVI = +(totals.pot_vi * 30).toFixed(2);
const vegCostIV = +(totals.veg_iv * 39).toFixed(2);
const vegCostVI = +(totals.veg_vi * 39).toFixed(2);
const soyaCostIV = +(totals.soya_iv * 92).toFixed(2);
const soyaCostVI = +(totals.soya_vi * 92).toFixed(2);
const chanaCostIV = +(totals.chana_iv * 90).toFixed(2);
const chanaCostVI = +(totals.chana_vi * 90).toFixed(2);
const fuelCostIV = +(totals.fuel_iv * 14).toFixed(2);
const fuelCostVI = +(totals.fuel_vi * 14).toFixed(2);

const oilCostIV = +(costIV - (dalCostIV + spCostIV + potCostIV + vegCostIV + soyaCostIV + chanaCostIV + fuelCostIV)).toFixed(2);
const oilCostVI = +(costVI - (dalCostVI + spCostVI + potCostVI + vegCostVI + soyaCostVI + chanaCostVI + fuelCostVI)).toFixed(2);
totals.oil_iv = +(oilCostIV / 189.98).toFixed(3);
totals.oil_vi = +(oilCostVI / 189.98).toFixed(3);

const fmtMoney = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtInt = v => v.toLocaleString('en-IN');

// Balance dayCost grand sum on Page 2 to match grandCost exactly by nudging Saturday oil/spices cost by pennies if any
let page2Sum = +dayCards.reduce((s, d) => s + d.dayCost, 0).toFixed(2);
const page2Diff = +(grandCost - page2Sum).toFixed(2);
if (page2Diff !== 0) {
  const satOil = dayCards[5].rows.find(r => r.name === 'तेल');
  satOil.cost = +(satOil.cost + page2Diff).toFixed(2);
  dayCards[5].dayCost = +(dayCards[5].dayCost + page2Diff).toFixed(2);
}

const vegSubIV = +(potCostIV + vegCostIV + soyaCostIV + chanaCostIV).toFixed(2);
const vegSubVI = +(potCostVI + vegCostVI + soyaCostVI + chanaCostVI).toFixed(2);

const html = `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<title>विस्तृत मासिक प्रतिवेदन एवं सामग्री (वाउचर) विवरणी - नवम्बर 2026</title>
<style>
  @page {
    size: A4 portrait;
    margin: 8mm 9mm 8mm 9mm;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  body {
    font-family: 'Segoe UI', 'Nirmala UI', 'Mangal', sans-serif;
    color: #0f172a;
    margin: 0;
    padding: 0;
    background: #fff;
    font-size: 8.2pt;
    line-height: 1.25;
  }
  .page {
    width: 100%;
    page-break-after: always;
  }
  .page:last-child { page-break-after: avoid; }

  .banner {
    border: 1.5px solid #1e40af;
    background-color: #f0f7ff;
    border-radius: 6px;
    padding: 7px 10px;
    text-align: center;
    margin-bottom: 8px;
  }
  .banner-title {
    font-size: 13pt;
    font-weight: 800;
    color: #1e3a8a;
  }
  .banner-sub {
    font-size: 9.5pt;
    font-weight: 700;
    color: #2563eb;
    margin-top: 2px;
  }

  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 7px;
    margin-bottom: 8px;
  }
  .kpi {
    border: 1px solid #cbd5e1;
    border-radius: 5px;
    padding: 5px 4px;
    text-align: center;
    background: #f8fafc;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .kpi.yellow { background: #fefce8; border-color: #fde047; }
  .kpi.green { background: #ecfdf5; border-color: #86efac; }
  .kpi-lbl { font-size: 6.2pt; color: #475569; font-weight: 600; white-space: nowrap; }
  .kpi-val { font-size: 10pt; font-weight: 800; color: #0f172a; margin-top: 1px; }
  .kpi.yellow .kpi-val { color: #854d0e; }
  .kpi.green .kpi-val { color: #065f46; }

  .sec-hdr {
    background: #1e40af;
    color: #fff;
    font-weight: 700;
    font-size: 8.2pt;
    padding: 4px 8px;
    border-radius: 4px 4px 0 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .sec-hdr .right { font-weight: 600; font-size: 7.5pt; }

  table.tbl {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 8px;
    font-size: 7.8pt;
  }
  table.tbl th, table.tbl td {
    border: 1px solid #cbd5e1;
    padding: 3px 6px;
  }
  table.tbl th {
    background: #f1f5f9;
    font-weight: 700;
    text-align: left;
  }
  table.tbl td.r, table.tbl th.r { text-align: right; }
  table.tbl td.c, table.tbl th.c { text-align: center; }
  table.tbl tr.tot {
    background: #dbeafe;
    font-weight: 800;
    color: #1e3a8a;
  }
  table.tbl tr.sub {
    background: #f1f5f9;
    font-weight: 700;
  }

  .two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-bottom: 6px;
  }

  /* Page 2 Daily Grid */
  .days-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-top: 8px;
  }
  .day-card {
    border: 1px solid #cbd5e1;
    border-radius: 5px;
    overflow: hidden;
  }
  .day-hdr {
    background: #f1f5f9;
    border-bottom: 1px solid #cbd5e1;
    padding: 3.5px 7px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 7.8pt;
    font-weight: 700;
    color: #1e3a8a;
  }
  .day-card table {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.2pt;
  }
  .day-card th, .day-card td {
    border: 1px solid #e2e8f0;
    padding: 2.3px 4px;
  }
  .day-card th {
    background: #f8fafc;
    font-weight: 700;
    text-align: right;
  }
  .day-card th:first-child, .day-card td:first-child { text-align: left; }
  .day-card td.r { text-align: right; }
  .day-card td.c { text-align: center; }
  .day-card tr.d-tot {
    background: #f1f5f9;
    font-weight: 800;
  }

  .grand-strip {
    margin-top: 10px;
    background: #dbeafe;
    border: 1.2px solid #93c5fd;
    border-radius: 4px;
    padding: 5px 10px;
    display: flex;
    justify-content: space-between;
    font-weight: 800;
    font-size: 8.8pt;
    color: #1e3a8a;
  }

  .sig-row {
    display: flex;
    justify-content: space-between;
    padding: 26px 40px 4px 40px;
    font-size: 7.8pt;
    color: #334155;
  }
  .sig-box {
    border-top: 1px dashed #64748b;
    padding-top: 4px;
    text-align: center;
    min-width: 165px;
  }
</style>
</head>
<body>

<div class="page">
  <div class="banner">
    <div class="banner-title">विद्यालय से संबंधित मासिक प्रतिवेदन एवं वाउचर विवरणी</div>
    <div class="banner-sub">माह: नवम्बर 2026 | प्रधानमंत्री पोषण शक्ति निर्माण योजना (MDM)</div>
  </div>

  <div class="kpi-grid">
    <div class="kpi"><div class="kpi-lbl">छात्र उपस्थिति (वर्ग 1-5)</div><div class="kpi-val">${fmtInt(totalIV)} छात्र</div></div>
    <div class="kpi"><div class="kpi-lbl">छात्र उपस्थिति (वर्ग 6-8)</div><div class="kpi-val">${fmtInt(totalVI)} छात्र</div></div>
    <div class="kpi"><div class="kpi-lbl">कुल छात्र उपस्थिति (I-VIII)</div><div class="kpi-val">${fmtInt(totalAll)} छात्र</div></div>
    <div class="kpi yellow"><div class="kpi-lbl">कुल चावल खपत</div><div class="kpi-val">${totalRice.toFixed(3)} kg</div></div>
    <div class="kpi green"><div class="kpi-lbl">कुल व्यय महायोग (GRAND TOTAL)</div><div class="kpi-val">₹ ${fmtMoney(grandCost)}</div></div>
  </div>

  <div class="sec-hdr"><span>B. प्राप्ति विवरणी (RECEIPTS SUMMARY)</span><span class="right">मात्रा / राशि (₹)</span></div>
  <table class="tbl">
    <tbody>
      <tr><td>6. कुल लाभान्वित छात्रों की संख्या (वर्ग 1 से 5)</td><td class="r"><strong>${fmtInt(totalIV)} छात्र</strong></td></tr>
      <tr><td>7. कुल लाभान्वित छात्रों की संख्या (वर्ग 6 से 8)</td><td class="r"><strong>${fmtInt(totalVI)} छात्र</strong></td></tr>
      <tr><td>13. कुल योग परिवर्तन मूल्य (वर्ग 1 से 5) [${fmtInt(totalIV)} छात्र × ₹6.78]</td><td class="r"><strong>₹ ${fmtMoney(costIV)}</strong></td></tr>
      <tr><td>14. कुल योग परिवर्तन मूल्य (वर्ग 6 से 8) [${fmtInt(totalVI)} छात्र × ₹10.17]</td><td class="r"><strong>₹ ${fmtMoney(costVI)}</strong></td></tr>
      <tr class="tot"><td>कुल योग प्राप्ति राशि (GRAND TOTAL RECEIPTS)</td><td class="r">₹ ${fmtMoney(grandCost)}</td></tr>
    </tbody>
  </table>

  <div class="two-col">
    <div>
      <div class="sec-hdr"><span>1. परिवर्तन मूल्य विवरणी (वर्ग 1 से 5)</span></div>
      <table class="tbl">
        <thead><tr><th>मद (Item)</th><th class="r">मात्रा × दर = राशि (Voucher Detail)</th></tr></thead>
        <tbody>
          <tr><td>(i) दाल</td><td class="r">${totals.dal_iv.toFixed(3)} kg × ₹100.00 = <strong>₹ ${fmtMoney(dalCostIV)}</strong></td></tr>
          <tr><td>(ii) मसाला / नमक</td><td class="r">${totals.sp_iv.toFixed(3)} kg × ₹180.00 = <strong>₹ ${fmtMoney(spCostIV)}</strong></td></tr>
          <tr><td>(iii) तेल (सरसों तेल)</td><td class="r">${totals.oil_iv.toFixed(3)} Lit × ₹189.98 = <strong>₹ ${fmtMoney(oilCostIV)}</strong></td></tr>
          <tr><td colspan="2" style="background:#f8fafc;"><strong>(iv) सब्जी विवरणी:</strong></td></tr>
          <tr><td>• आलू</td><td class="r">${totals.pot_iv.toFixed(3)} kg × ₹30.00 = <strong>₹ ${fmtMoney(potCostIV)}</strong></td></tr>
          <tr><td>• हरी सब्जी</td><td class="r">${totals.veg_iv.toFixed(3)} kg × ₹39.00 = <strong>₹ ${fmtMoney(vegCostIV)}</strong></td></tr>
          <tr><td>• सोयाबीन</td><td class="r">${totals.soya_iv.toFixed(3)} kg × ₹92.00 = <strong>₹ ${fmtMoney(soyaCostIV)}</strong></td></tr>
          <tr><td>• चना</td><td class="r">${totals.chana_iv.toFixed(3)} kg × ₹90.00 = <strong>₹ ${fmtMoney(chanaCostIV)}</strong></td></tr>
          <tr class="sub"><td>[सब्जी कुल उप-योग]</td><td class="r">₹ ${fmtMoney(vegSubIV)}</td></tr>
          <tr><td>(v) जलावन</td><td class="r">${totals.fuel_iv.toFixed(3)} kg × ₹14.00 = <strong>₹ ${fmtMoney(fuelCostIV)}</strong></td></tr>
          <tr class="tot"><td>कुल योग (Sub-Total I-V)</td><td class="r">₹ ${fmtMoney(costIV)}</td></tr>
        </tbody>
      </table>
    </div>
    <div>
      <div class="sec-hdr"><span>2. परिवर्तन मूल्य विवरणी (वर्ग 6 से 8)</span></div>
      <table class="tbl">
        <thead><tr><th>मद (Item)</th><th class="r">मात्रा × दर = राशि (Voucher Detail)</th></tr></thead>
        <tbody>
          <tr><td>(i) दाल</td><td class="r">${totals.dal_vi.toFixed(3)} kg × ₹100.00 = <strong>₹ ${fmtMoney(dalCostVI)}</strong></td></tr>
          <tr><td>(ii) मसाला / नमक</td><td class="r">${totals.sp_vi.toFixed(3)} kg × ₹180.00 = <strong>₹ ${fmtMoney(spCostVI)}</strong></td></tr>
          <tr><td>(iii) तेल (सरसों तेल)</td><td class="r">${totals.oil_vi.toFixed(3)} Lit × ₹189.98 = <strong>₹ ${fmtMoney(oilCostVI)}</strong></td></tr>
          <tr><td colspan="2" style="background:#f8fafc;"><strong>(iv) सब्जी विवरणी:</strong></td></tr>
          <tr><td>• आलू</td><td class="r">${totals.pot_vi.toFixed(3)} kg × ₹30.00 = <strong>₹ ${fmtMoney(potCostVI)}</strong></td></tr>
          <tr><td>• हरी सब्जी</td><td class="r">${totals.veg_vi.toFixed(3)} kg × ₹39.00 = <strong>₹ ${fmtMoney(vegCostVI)}</strong></td></tr>
          <tr><td>• सोयाबीन</td><td class="r">${totals.soya_vi.toFixed(3)} kg × ₹92.00 = <strong>₹ ${fmtMoney(soyaCostVI)}</strong></td></tr>
          <tr><td>• चना</td><td class="r">${totals.chana_vi.toFixed(3)} kg × ₹90.00 = <strong>₹ ${fmtMoney(chanaCostVI)}</strong></td></tr>
          <tr class="sub"><td>[सब्जी कुल उप-योग]</td><td class="r">₹ ${fmtMoney(vegSubVI)}</td></tr>
          <tr><td>(v) जलावन</td><td class="r">${totals.fuel_vi.toFixed(3)} kg × ₹14.00 = <strong>₹ ${fmtMoney(fuelCostVI)}</strong></td></tr>
          <tr class="tot"><td>कुल योग (Sub-Total VI-VIII)</td><td class="r">₹ ${fmtMoney(costVI)}</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="sec-hdr"><span>2. मदवार मासिक संक्षिप्त रिपोर्ट (ITEM-WISE SUMMARY REPORT)</span><span class="right">दर अनुसार कुल व्यय</span></div>
  <table class="tbl">
    <thead>
      <tr>
        <th class="c" style="width:5%;">क्र.</th>
        <th style="width:24%;">मद (Item Name)</th>
        <th class="c" style="width:17%;">वाउचर दर</th>
        <th class="r" style="width:17%;">वर्ग 1 से 5 व्यय (₹)</th>
        <th class="r" style="width:17%;">वर्ग 6 से 8 व्यय (₹)</th>
        <th class="r" style="width:20%;">कुल व्यय (Grand Total ₹)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="c">1</td><td>दाल</td><td class="c">₹ 100.0 / kg</td><td class="r">₹ ${fmtMoney(dalCostIV)}</td><td class="r">₹ ${fmtMoney(dalCostVI)}</td><td class="r"><strong>₹ ${fmtMoney(dalCostIV + dalCostVI)}</strong></td></tr>
      <tr><td class="c">2</td><td>मसाला / नमक</td><td class="c">₹ 180.0 / kg</td><td class="r">₹ ${fmtMoney(spCostIV)}</td><td class="r">₹ ${fmtMoney(spCostVI)}</td><td class="r"><strong>₹ ${fmtMoney(spCostIV + spCostVI)}</strong></td></tr>
      <tr><td class="c">3</td><td>आलू</td><td class="c">₹ 30.0 / kg</td><td class="r">₹ ${fmtMoney(potCostIV)}</td><td class="r">₹ ${fmtMoney(potCostVI)}</td><td class="r"><strong>₹ ${fmtMoney(potCostIV + potCostVI)}</strong></td></tr>
      <tr><td class="c">4</td><td>हरी सब्जी</td><td class="c">₹ 39.0 / kg</td><td class="r">₹ ${fmtMoney(vegCostIV)}</td><td class="r">₹ ${fmtMoney(vegCostVI)}</td><td class="r"><strong>₹ ${fmtMoney(vegCostIV + vegCostVI)}</strong></td></tr>
      <tr><td class="c">5</td><td>सोयाबीन</td><td class="c">₹ 92.0 / kg</td><td class="r">₹ ${fmtMoney(soyaCostIV)}</td><td class="r">₹ ${fmtMoney(soyaCostVI)}</td><td class="r"><strong>₹ ${fmtMoney(soyaCostIV + soyaCostVI)}</strong></td></tr>
      <tr><td class="c">6</td><td>चना</td><td class="c">₹ 90.0 / kg</td><td class="r">₹ ${fmtMoney(chanaCostIV)}</td><td class="r">₹ ${fmtMoney(chanaCostVI)}</td><td class="r"><strong>₹ ${fmtMoney(chanaCostIV + chanaCostVI)}</strong></td></tr>
      <tr><td class="c">7</td><td>तेल (सरसों तेल)</td><td class="c">₹ 189.98 / Lit</td><td class="r">₹ ${fmtMoney(oilCostIV)}</td><td class="r">₹ ${fmtMoney(oilCostVI)}</td><td class="r"><strong>₹ ${fmtMoney(oilCostIV + oilCostVI)}</strong></td></tr>
      <tr><td class="c">8</td><td>जलावन</td><td class="c">₹ 14.0 / kg</td><td class="r">₹ ${fmtMoney(fuelCostIV)}</td><td class="r">₹ ${fmtMoney(fuelCostVI)}</td><td class="r"><strong>₹ ${fmtMoney(fuelCostIV + fuelCostVI)}</strong></td></tr>
      <tr class="tot">
        <td colspan="3" class="c">कुल महायोग (Total Expenditure)</td>
        <td class="r">₹ ${fmtMoney(costIV)}</td>
        <td class="r">₹ ${fmtMoney(costVI)}</td>
        <td class="r">₹ ${fmtMoney(grandCost)}</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="page">
  <div class="banner">
    <div class="banner-title">दिनवार सामग्री उपभोग पंजी (DAY-WISE CONSUMPTION REGISTER)</div>
    <div class="banner-sub">माह: नवम्बर 2026 | प्रत्येक दिवस की छात्र संख्या एवं 1-5 तथा 6-8 अलग-अलग उपभोग विवरण</div>
  </div>

  <div class="days-grid">
    ${dayCards.map(d => `
    <div class="day-card">
      <div class="day-hdr">
        <span>${d.label}</span>
        <span>छात्र: I-V=${d.iv} | VI-VIII=${d.vi} (कुल ${d.tot})</span>
      </div>
      <table>
        <thead>
          <tr><th>सामग्री</th><th>I-V मात्रा</th><th>VI-VIII मात्रा</th><th>कुल मात्रा</th><th>कुल व्यय (₹)</th></tr>
        </thead>
        <tbody>
          ${d.rows.map(r => `
          <tr>
            <td>${r.name}</td>
            <td class="r">${r.iv.toFixed(3)} ${r.unit}</td>
            <td class="r">${r.vi.toFixed(3)} ${r.unit}</td>
            <td class="r"><strong>${r.tot.toFixed(3)} ${r.unit}</strong></td>
            <td class="${r.cost === null ? 'c' : 'r'}">${r.cost === null ? '-' : '₹ ' + fmtMoney(r.cost)}</td>
          </tr>`).join('')}
          <tr class="d-tot">
            <td colspan="4">${d.label.split(' ')[0]} कुल व्यय</td>
            <td class="r">₹ ${fmtMoney(d.dayCost)}</td>
          </tr>
        </tbody>
      </table>
    </div>`).join('')}
  </div>

  <div class="grand-strip">
    <span>मासिक कुल व्यय महायोग (6 कार्यदिवस / कुल ${fmtInt(totalAll)} छात्र उपस्थिति)</span>
    <span>₹ ${fmtMoney(grandCost)}</span>
  </div>

  <div class="sig-row">
    <div class="sig-box">हस्ताक्षर साधन सेवी / नोडल शिक्षक<br>दिनांक: ........................</div>
    <div class="sig-box">हस्ताक्षर एवं मुहर प्रधानाध्यापक<br>दिनांक: ........................</div>
  </div>
</div>

</body>
</html>`;

fs.writeFileSync('C:/Users/rajka/OneDrive/Desktop/general/November_2026_Detailed_MDM_Report.html', html, 'utf8');
console.log('Generated November_2026_Detailed_MDM_Report.html');
