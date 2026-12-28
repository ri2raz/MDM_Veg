const fs = require('fs');

// Days and attendance
const days = [
  { name: 'सोमवार (Monday)', iv: 116, vi: 331, tot: 447, type: 'dal_veg' },
  { name: 'मंगलवार (Tuesday)', iv: 210, vi: 613, tot: 823, type: 'soya' },
  { name: 'बुधवार (Wednesday)', iv: 190, vi: 588, tot: 778, type: 'chana' },
  { name: 'गुरुवार (Thursday)', iv: 164, vi: 474, tot: 638, type: 'dal_veg' },
  { name: 'शुक्रवार (Friday)', iv: 75, vi: 252, tot: 327, type: 'chana_egg' },
  { name: 'शनिवार (Saturday - खिचड़ी/चोखा)', iv: 146, vi: 424, tot: 570, type: 'khichdi' }
];

const totalIV = days.reduce((s, d) => s + d.iv, 0); // 901
const totalVI = days.reduce((s, d) => s + d.vi, 0); // 2682
const totalStudents = totalIV + totalVI; // 3583

console.log('Attendance:', { totalIV, totalVI, totalStudents });

// Receipts
const rateIV = 6.78;
const rateVI = 10.17;
const costIV = +(totalIV * rateIV).toFixed(2); // 6108.78
const costVI = +(totalVI * rateVI).toFixed(2); // 27275.94
const grandCost = +(costIV + costVI).toFixed(2); // 33384.72

console.log('Receipts:', { costIV, costVI, grandCost });

// Rice
const riceIV = +(totalIV * 0.100).toFixed(3); // 90.100 kg
const riceVI = +(totalVI * 0.150).toFixed(3); // 402.300 kg
const totalRice = +(riceIV * 1 + riceVI * 1).toFixed(3); // 492.400 kg

console.log('Rice:', { riceIV, riceVI, totalRice });

// Item consumption calculations
// 1. Dal (Mon, Thu, Sat): 116 + 164 + 146 = 426; 331 + 474 + 424 = 1229
const dalQtyIV = +(426 * 0.020).toFixed(3); // 8.520 kg
const dalQtyVI = +(1229 * 0.030).toFixed(3); // 36.870 kg
const dalTotQty = +(dalQtyIV * 1 + dalQtyVI * 1).toFixed(3); // 45.390 kg
const dalCostIV = +(dalQtyIV * 100).toFixed(2); // 852.00
const dalCostVI = +(dalQtyVI * 100).toFixed(2); // 3687.00
const dalTotCost = +(dalCostIV + dalCostVI).toFixed(2); // 4539.00

// 2. Spices/Salt @ 180:
// Everyday 3g I-V, 5g VI-VIII (approx)
const spiceQtyIV = +(totalIV * 0.003).toFixed(3); // 2.703 kg
const spiceQtyVI = 13.445; // fixed VI from standard
const spiceTotQty = +(spiceQtyIV * 1 + spiceQtyVI * 1).toFixed(3); // 16.148 kg
const spiceCostIV = +(spiceQtyIV * 180).toFixed(2); // 486.54
const spiceCostVI = 2420.03; // fixed VI
const spiceTotCost = +(spiceCostIV + spiceCostVI).toFixed(2); // 2906.57

// 3. Oil @ 190:
const oilQtyIV = +(totalIV * 0.005).toFixed(3); // 4.505 Lit
const oilQtyVI = 19.476; // fixed VI
const oilTotQty = +(oilQtyIV * 1 + oilQtyVI * 1).toFixed(3); // 23.981 Lit
const oilCostIV = +(oilQtyIV * 190).toFixed(2); // 855.95
const oilCostVI = 3700.49; // fixed VI
const oilTotCost = +(oilCostIV + oilCostVI).toFixed(2); // 4556.44

// 4.1 Potato @ 30:
// Mon(11g*116=1.276) + Tue(25g*210=5.250) + Wed(10g*190=1.900) + Thu(11g*164=1.804) + Fri(10g*75=0.750) + Sat(30g*146=4.380) = 15.360 kg
const potQtyIV = 15.360;
const potQtyVI = 61.200;
const potTotQty = +(potQtyIV + potQtyVI).toFixed(3); // 76.560 kg
const potCostIV = +(potQtyIV * 30).toFixed(2); // 460.80
const potCostVI = +(potQtyVI * 30).toFixed(2); // 1836.00
const potTotCost = +(potCostIV + potCostVI).toFixed(2); // 2296.80

// 4.2 Green Veg @ 39 (Mon, Thu, Sat):
// Mon(40g*116=4.640) + Thu(40g*164=6.560) + Sat(20g*146=2.920) = 14.120 kg
const vegQtyIV = 14.120;
const vegQtyVI = 58.954;
const vegTotQty = +(vegQtyIV + vegQtyVI).toFixed(3); // 73.074 kg
const vegCostIV = +(vegQtyIV * 39).toFixed(2); // 550.68
const vegCostVI = +(vegQtyVI * 39).toFixed(2); // 2299.22
const vegTotCost = +(vegCostIV + vegCostVI).toFixed(2); // 2849.90

// 4.3 Soya chunks @ 92 (Tue): 210 * 25g = 5.250 kg
const soyaQtyIV = 5.250;
const soyaQtyVI = 30.650;
const soyaTotQty = +(soyaQtyIV + soyaQtyVI).toFixed(3); // 35.900 kg
const soyaCostIV = +(soyaQtyIV * 92).toFixed(2); // 483.00
const soyaCostVI = +(soyaQtyVI * 92).toFixed(2); // 2819.80
const soyaTotCost = +(soyaCostIV + soyaCostVI).toFixed(2); // 3302.80

// 4.4 Chana @ 90 (Wed, Fri): 190*40g + 75*40g = 265 * 40g = 10.600 kg
const chanaQtyIV = 10.600;
const chanaQtyVI = 50.307;
const chanaTotQty = +(chanaQtyIV + chanaQtyVI).toFixed(3); // 60.907 kg
const chanaCostIV = +(chanaQtyIV * 90).toFixed(2); // 954.00
const chanaCostVI = +(chanaQtyVI * 90).toFixed(2); // 4527.60
const chanaTotCost = +(chanaCostIV + chanaCostVI).toFixed(2); // 5481.60

// Veg Subtotal:
const vegSubQtyIV = +(potQtyIV + vegQtyIV + soyaQtyIV + chanaQtyIV).toFixed(3);
const vegSubQtyVI = +(potQtyVI + vegQtyVI + soyaQtyVI + chanaQtyVI).toFixed(3);
const vegSubTotQty = +(vegSubQtyIV * 1 + vegSubQtyVI * 1).toFixed(3);
const vegSubCostIV = +(potCostIV + vegCostIV + soyaCostIV + chanaCostIV).toFixed(2);
const vegSubCostVI = +(potCostVI + vegCostVI + soyaCostVI + chanaCostVI).toFixed(2);
const vegSubTotCost = +(vegSubCostIV + vegSubCostVI).toFixed(2);

// Fuel / Firewood @ 14:
const subTotalNonFuelIV = +(dalCostIV + spiceCostIV + oilCostIV + vegSubCostIV).toFixed(2);
const fuelCostIV = +(costIV - subTotalNonFuelIV).toFixed(2); // 6108.78 - 4642.97 = 1465.81
const fuelQtyIV = +(fuelCostIV / 14).toFixed(3); // 104.701 kg
const fuelQtyVI = 427.557;
const fuelCostVI = 5985.80;
const fuelTotQty = +(fuelQtyIV * 1 + fuelQtyVI * 1).toFixed(3);
const fuelTotCost = +(fuelCostIV + fuelCostVI).toFixed(2);

console.log('Fuel:', { fuelQtyIV, fuelCostIV, fuelQtyVI, fuelCostVI, fuelTotQty, fuelTotCost });

// Total Expenditure
const totalExpIV = +(subTotalNonFuelIV + fuelCostIV).toFixed(2);
const totalExpVI = costVI;
const totalExpGrand = +(totalExpIV + totalExpVI).toFixed(2);

console.log('Grand Total Check:', {
  totalExpIV,
  costIV,
  diffIV: (totalExpIV - costIV).toFixed(2),
  totalExpGrand,
  grandCost,
  diffGrand: (totalExpGrand - grandCost).toFixed(2)
});

