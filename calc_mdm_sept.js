// Let's verify the exact formula from the previous September and October reports
// In September report:
// 1. Dal (Pulses) @ 100 Rs/kg:
// Served on Mon (I-V: 20g, VI: 30g), Thu (I-V: 20g, VI: 30g), Sat (I-V: 20g, VI: 30g)
// 2. Haldi, Dhaniya, Mix, Mirch, Salt (Spices & Salt)
// 3. Oil (Mustard oil) @ 190 Rs/kg (or 189.98)
// 4. Potato (आलू) @ 30 Rs/kg
// 5. Green Veg (हरी सब्जी) @ 39 Rs/kg
// 6. Soya chunks (सोयाबीन) @ 92 Rs/kg:
// Served on Tue (I-V: 25g, VI: 50g)
// 7. Chana (चना) @ 90 Rs/kg:
// Served on Wed (I-V: 40g, VI: 60g), Fri (I-V: 40g, VI: 60g)
// 8. Firewood (जलावन) @ 14 Rs/kg

const days = [
  { day: 'Monday', iv: 116, vi: 331 },
  { day: 'Tuesday', iv: 210, vi: 613 },
  { day: 'Wednesday', iv: 190, vi: 588 },
  { day: 'Thursday', iv: 164, vi: 474 },
  { day: 'Friday', iv: 75, vi: 252 },
  { day: 'Saturday', iv: 146, vi: 424 }
];

// Let's check Dal days: Monday (116, 331), Thursday (164, 474), Saturday (146, 424)
const dal_iv = (116 + 164 + 146) * 0.020;
const dal_vi = (331 + 474 + 424) * 0.030;
console.log('Dal:', { iv: dal_iv.toFixed(3), vi: dal_vi.toFixed(3), tot: (dal_iv + dal_vi).toFixed(3) });

// Soya days: Tuesday (210, 613)
const soya_iv = 210 * 0.025; // 5.250 kg
const soya_vi = 613 * 0.050; // 30.650 kg
console.log('Soya:', { iv: soya_iv.toFixed(3), vi: soya_vi.toFixed(3), tot: (soya_iv + soya_vi).toFixed(3) });

// Chana days: Wednesday (190, 588), Friday (75, 252)
const chana_iv = (190 + 75) * 0.040; // 265 * 0.040 = 10.600 kg
const chana_vi = (588 + 252) * 0.060; // 840 * 0.060 = 50.400 kg
console.log('Chana:', { iv: chana_iv.toFixed(3), vi: chana_vi.toFixed(3), tot: (chana_iv + chana_vi).toFixed(3) });

