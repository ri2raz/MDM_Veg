const fs = require('fs');

const daysOrig = [
  {
    name: 'सोमवार (Monday)',
    iv: 116, vi: 331,
    items: [
      { name: 'चावल (Rice)', unit: 'kg', iv: 11.600, vi: 49.650, rate: 0 },
      { name: 'दाल', unit: 'kg', iv: 2.320, vi: 9.930, rate: 100 },
      { name: 'मसाला / नमक', unit: 'kg', iv: 0.348, vi: 1.747, rate: 180 },
      { name: 'आलू', unit: 'kg', iv: 1.276, vi: 4.965, rate: 30 },
      { name: 'हरी सब्जी', unit: 'kg', iv: 4.640, vi: 19.860, rate: 39 },
      { name: 'तेल', unit: 'Lit', iv: 0.580, vi: 2.317, rate: 190 },
      { name: 'जलावन', unit: 'kg', iv: 11.600, vi: 49.650, rate: 14 }
    ]
  },
  {
    name: 'मंगलवार (Tuesday)',
    iv: 210, vi: 613,
    items: [
      { name: 'चावल (Rice)', unit: 'kg', iv: 21.000, vi: 91.950, rate: 0 },
      { name: 'मसाला / नमक', unit: 'kg', iv: 0.630, vi: 2.452, rate: 180 },
      { name: 'आलू', unit: 'kg', iv: 5.250, vi: 15.325, rate: 30 },
      { name: 'सोयाबीन', unit: 'kg', iv: 5.250, vi: 30.650, rate: 92 },
      { name: 'तेल', unit: 'Lit', iv: 1.050, vi: 4.904, rate: 190 },
      { name: 'जलावन', unit: 'kg', iv: 33.600, vi: 112.967, rate: 14 }
    ]
  },
  {
    name: 'बुधवार (Wednesday)',
    iv: 190, vi: 588,
    items: [
      { name: 'चावल (Rice)', unit: 'kg', iv: 19.000, vi: 88.200, rate: 0 },
      { name: 'मसाला / नमक', unit: 'kg', iv: 0.570, vi: 2.940, rate: 180 },
      { name: 'आलू', unit: 'kg', iv: 1.900, vi: 8.820, rate: 30 },
      { name: 'चना', unit: 'kg', iv: 7.600, vi: 35.215, rate: 90 },
      { name: 'तेल', unit: 'Lit', iv: 0.950, vi: 4.116, rate: 190 },
      { name: 'जलावन', unit: 'kg', iv: 19.000, vi: 88.200, rate: 14 }
    ]
  },
  {
    name: 'गुरुवार (Thursday)',
    iv: 164, vi: 474,
    items: [
      { name: 'चावल (Rice)', unit: 'kg', iv: 16.400, vi: 71.100, rate: 0 },
      { name: 'दाल', unit: 'kg', iv: 3.280, vi: 14.220, rate: 100 },
      { name: 'मसाला / नमक', unit: 'kg', iv: 0.492, vi: 2.502, rate: 180 },
      { name: 'आलू', unit: 'kg', iv: 1.804, vi: 7.110, rate: 30 },
      { name: 'हरी सब्जी', unit: 'kg', iv: 6.560, vi: 28.440, rate: 39 },
      { name: 'तेल', unit: 'Lit', iv: 0.820, vi: 3.318, rate: 190 },
      { name: 'जलावन', unit: 'kg', iv: 16.400, vi: 71.100, rate: 14 }
    ]
  },
  {
    name: 'शुक्रवार (Friday)',
    iv: 75, vi: 252,
    items: [
      { name: 'चावल (Rice)', unit: 'kg', iv: 7.500, vi: 37.800, rate: 0 },
      { name: 'मसाला / नमक', unit: 'kg', iv: 0.225, vi: 1.260, rate: 180 },
      { name: 'आलू', unit: 'kg', iv: 0.750, vi: 3.780, rate: 30 },
      { name: 'चना', unit: 'kg', iv: 3.000, vi: 15.092, rate: 90 },
      { name: 'तेल', unit: 'Lit', iv: 0.375, vi: 1.764, rate: 190 },
      { name: 'जलावन', unit: 'kg', iv: 7.500, vi: 37.800, rate: 14 }
    ]
  },
  {
    name: 'शनिवार (Saturday - खिचड़ी/चोखा)',
    iv: 146, vi: 424,
    items: [
      { name: 'चावल (Rice)', unit: 'kg', iv: 14.600, vi: 63.600, rate: 0 },
      { name: 'दाल', unit: 'kg', iv: 2.920, vi: 12.720, rate: 100 },
      { name: 'मसाला / नमक', unit: 'kg', iv: 0.438, vi: 2.544, rate: 180 },
      { name: 'आलू', unit: 'kg', iv: 4.380, vi: 21.200, rate: 30 },
      { name: 'हरी सब्जी', unit: 'kg', iv: 2.920, vi: 10.654, rate: 39 },
      { name: 'तेल', unit: 'Lit', iv: 0.730, vi: 3.057, rate: 190 },
      { name: 'जलावन', unit: 'kg', iv: 16.598, vi: 67.840, rate: 14 }
    ]
  }
];

let grandTotalRegisterCost = 0;
daysOrig.forEach(d => {
  let dayCost = 0;
  d.items.forEach(it => {
    let tot_qty = +(it.iv + it.vi).toFixed(3);
    let cost = +(tot_qty * it.rate).toFixed(2);
    if (it.rate > 0) dayCost += cost;
  });
  dayCost = +dayCost.toFixed(2);
  grandTotalRegisterCost += dayCost;
  console.log(`${d.name}: ₹ ${dayCost.toFixed(2)}`);
});
grandTotalRegisterCost = +grandTotalRegisterCost.toFixed(2);
console.log('Grand Total of 6 days:', grandTotalRegisterCost.toFixed(2));
