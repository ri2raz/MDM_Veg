const orig = [
  { day: 'सोमवार (Monday)', iv: 154, vi: 331 },
  { day: 'मंगलवार (Tuesday)', iv: 280, vi: 613 },
  { day: 'बुधवार (Wednesday)', iv: 253, vi: 588 },
  { day: 'गुरुवार (Thursday)', iv: 218, vi: 474 },
  { day: 'शुक्रवार (Friday)', iv: 100, vi: 252 },
  { day: 'शनिवार (Saturday)', iv: 194, vi: 424 }
];

const totalOrigIV = 1199;
const targetIV = 901;
const ratio = targetIV / totalOrigIV;

console.log('Ratio:', ratio);
let sumScaled = 0;
orig.forEach(d => {
  const scaled = Math.round(d.iv * ratio);
  sumScaled += scaled;
  console.log(`${d.day}: ${d.iv} -> ${scaled}`);
});
console.log('Sum scaled:', sumScaled);

