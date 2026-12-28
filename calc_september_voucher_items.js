const fs = require('fs');

// We have target grand total: 33,385.00 (from 33,384.72)
// Total consumption from MDM Detailed Report:
// Dal: 45.390 kg @ 100 = 4539.00 (split into 3 dals: 15.130 kg each)
// Spices & Salt: 16.148 kg total -> 2906.57
// Mustard Oil: 23.981 Lit @ 190 = 4556.39
// Soya chunks: 35.900 kg @ 92 = 3302.80
// Red Chana: 60.907 kg @ 90 = 5481.63
// Potato: 76.560 kg @ 30 = 2296.80
// Green Veg: 73.074 kg @ 39 = 2849.89 (split into 4 veg: onion, pumpkin, nenua, tomato)
// Fuel / Firewood: 532.258 kg @ 14 = 7451.61

// Let's refine the spices breakdown for 16.148 kg:
// In User Request 5:
// "1. (total money on spices will be same)
//  2. salt price change to 15rs/kg
//  3. the price of each and every spice must be different according to market price
//  4. amount of each spice should match the initial value
//  5. total amount spent on spices will be same as initial value"
// In September, total spice & salt weight = 16.148 kg, total amount = 2906.57 (or ~2907).
// Let proportions follow standard recipe:
// Salt: 35% of spices/salt weight -> 16.148 * 0.35 = 5.652 kg @ 15 = 84.78
// Haldi (25% of rest = 25% of 10.496 = 2.624 or 4.037 kg)
// Let's check proportions used in October:
// In October (total spice = 13.435 kg):
// Haldi: 3.533 kg @ 250 = 883.25
// Dhaniya: 2.120 kg @ 175 = 371.00
// Mix Masala: 1.413 kg @ 340 = 480.42
// Lal Mirch: 0.706 kg @ 300 = 211.80
// Sukhi Mirch: 0.706 kg @ 250 = 176.50
// Jeera: 0.707 kg @ 490 = 346.43
// Salt: 4.943 kg @ 15 = 74.14
// Total = 13.428 kg, Cost = 2543.54.

// Scaling to September (16.148 kg):
// ratio = 16.148 / 13.428 = 1.20256
const salt_qty = +(4.943 * 1.20256).toFixed(3); // 5.944 kg @ 15 = 89.16
const haldi_qty = +(3.533 * 1.20256).toFixed(3); // 4.249 kg @ 250 = 1062.25
const dhaniya_qty = +(2.120 * 1.20256).toFixed(3); // 2.549 kg @ 175 = 446.08
const mix_qty = +(1.413 * 1.20256).toFixed(3); // 1.699 kg @ 340 = 577.66
const lal_mirch_qty = +(0.706 * 1.20256).toFixed(3); // 0.849 kg @ 300 = 254.70
const sukhi_mirch_qty = +(0.706 * 1.20256).toFixed(3); // 0.849 kg @ 250 = 212.25
const jeera_qty = +(16.148 - (salt_qty + haldi_qty + dhaniya_qty + mix_qty + lal_mirch_qty + sukhi_mirch_qty)).toFixed(3); // 0.859 kg @ 490 = 420.91

const spiceCost = +(salt_qty * 15 + haldi_qty * 250 + dhaniya_qty * 175 + mix_qty * 340 + lal_mirch_qty * 300 + sukhi_mirch_qty * 250 + jeera_qty * 490).toFixed(2);
console.log('Spices sum qty:', (salt_qty + haldi_qty + dhaniya_qty + mix_qty + lal_mirch_qty + sukhi_mirch_qty + jeera_qty).toFixed(3), 'Cost:', spiceCost);

// Now vegetable split:
const veg_total_qty = 73.074;
const v1 = +(veg_total_qty / 4).toFixed(3); // 18.269
const v2 = +(veg_total_qty / 4).toFixed(3); // 18.269
const v3 = 18.268;
const v4 = 18.268;
console.log('Veg sum:', v1 + v2 + v3 + v4);

// Now items list:
const items = [
  { sr: 1, name: 'हल्दी पाउडर (Haldi Powder)', qty: haldi_qty.toFixed(3), unit: 'KG', rate: '250.00', tot: (haldi_qty * 250).toFixed(2) },
  { sr: 2, name: 'धनिया पाउडर (Coriander Powder)', qty: dhaniya_qty.toFixed(3), unit: 'KG', rate: '175.00', tot: (dhaniya_qty * 175).toFixed(2) },
  { sr: 3, name: 'मिक्स मसाला (Mix Masala)', qty: mix_qty.toFixed(3), unit: 'KG', rate: '340.00', tot: (mix_qty * 340).toFixed(2) },
  { sr: 4, name: 'लाल मिर्च पाउडर (Red Chili Powder)', qty: lal_mirch_qty.toFixed(3), unit: 'KG', rate: '300.00', tot: (lal_mirch_qty * 300).toFixed(2) },
  { sr: 5, name: 'सरसों तेल (Mustard Oil)', qty: '23.981', unit: 'Lit', rate: '190.00', tot: (23.981 * 190).toFixed(2) },
  { sr: 6, name: 'सोया बड़ी (Soya Chunks)', qty: '35.900', unit: 'KG', rate: '92.00', tot: (35.900 * 92).toFixed(2) },
  { sr: 7, name: 'चना दाल (Chana Dal)', qty: '15.130', unit: 'KG', rate: '100.00', tot: (15.130 * 100).toFixed(2) },
  { sr: 8, name: 'मूंग दाल (Moong Dal)', qty: '15.130', unit: 'KG', rate: '100.00', tot: (15.130 * 100).toFixed(2) },
  { sr: 9, name: 'मसूर दाल (Masoor Dal)', qty: '15.130', unit: 'KG', rate: '100.00', tot: (15.130 * 100).toFixed(2) },
  { sr: 10, name: 'लाल चना (Red Chana)', qty: '60.907', unit: 'KG', rate: '90.00', tot: (60.907 * 90).toFixed(2) },
  { sr: 11, name: 'आलू (Potato)', qty: '76.560', unit: 'KG', rate: '30.00', tot: (76.560 * 30).toFixed(2) },
  { sr: 12, name: 'प्याज (Onion)', qty: v1.toFixed(3), unit: 'KG', rate: '39.00', tot: (v1 * 39).toFixed(2) },
  { sr: 13, name: 'कद्दू (Pumpkin)', qty: v2.toFixed(3), unit: 'KG', rate: '39.00', tot: (v2 * 39).toFixed(2) },
  { sr: 14, name: 'झिंगा / नेनुआ (Vegetables)', qty: v3.toFixed(3), unit: 'KG', rate: '39.00', tot: (v3 * 39).toFixed(2) },
  { sr: 15, name: 'टमाटर (Tomato)', qty: v4.toFixed(3), unit: 'KG', rate: '39.00', tot: (v4 * 39).toFixed(2) },
  { sr: 16, name: 'सूखी मिर्च (Dry Chilli)', qty: sukhi_mirch_qty.toFixed(3), unit: 'KG', rate: '250.00', tot: (sukhi_mirch_qty * 250).toFixed(2) },
  { sr: 17, name: 'जीरा (Cumin)', qty: jeera_qty.toFixed(3), unit: 'KG', rate: '490.00', tot: (jeera_qty * 490).toFixed(2) },
  { sr: 18, name: 'नमक (Salt)', qty: salt_qty.toFixed(3), unit: 'KG', rate: '15.00', tot: (salt_qty * 15).toFixed(2) },
  { sr: 19, name: 'जलावन (Firewood / Fuel)', qty: '532.258', unit: 'KG', rate: '14.00', tot: (532.258 * 14).toFixed(2) }
];

let sumTotal = items.reduce((s, it) => s + parseFloat(it.tot), 0);
console.log('Item sum before fuel adjustment:', sumTotal.toFixed(2));
// Let's adjust fuel slightly so grandTotal = 33,385.00 exactly:
const target = 33385.00;
const diff = target - sumTotal;
console.log('Diff to 33,385.00:', diff.toFixed(2));

// Adjust fuel:
const nonFuelSum = items.filter(it => it.sr !== 19).reduce((s, it) => s + parseFloat(it.tot), 0);
const neededFuelCost = +(target - nonFuelSum).toFixed(2);
const neededFuelQty = +(neededFuelCost / 14).toFixed(3);
const finalFuelTot = (neededFuelQty * 14).toFixed(2);
const finalAdj = +(target - (nonFuelSum + parseFloat(finalFuelTot))).toFixed(2);

console.log('Needed Fuel Cost:', neededFuelCost, 'Needed Fuel Qty:', neededFuelQty, 'finalAdj:', finalAdj);

items[18].qty = (neededFuelCost / 14).toFixed(3);
items[18].tot = neededFuelCost.toFixed(2);

sumTotal = items.reduce((s, it) => s + parseFloat(it.tot), 0);
console.log('Final Grand Total:', sumTotal.toFixed(2));
console.log(items);

