const fs = require('fs');

const monthsData = [
  {
    monthTitle: 'June 2026',
    dateStr: '30 June 2026',
    invNo: '2026-27 / 01',
    refStr: '2-Jun-26',
    grandTotal: '5,148.00',
    words: 'INR FIVE THOUSAND ONE HUNDRED AND FORTY EIGHT ONLY',
    items: [
      { sr: 1, name: 'हल्दी पाउडर (Haldi Powder)', qty: '0.596', unit: 'KG', rate: '249.00', tot: '148.40' },
      { sr: 2, name: 'धनिया पाउडर (Coriander Powder)', qty: '0.357', unit: 'KG', rate: '190.00', tot: '67.83' },
      { sr: 3, name: 'मिक्स मसाला (Mix Masala)', qty: '0.238', unit: 'KG', rate: '340.00', tot: '80.92' },
      { sr: 4, name: 'लाल मिर्च पाउडर (Red Chili Powder)', qty: '0.119', unit: 'KG', rate: '300.00', tot: '35.70' },
      { sr: 5, name: 'सरसों तेल (Mustard Oil)', qty: '3.750', unit: 'Lit', rate: '191.00', tot: '716.25' },
      { sr: 6, name: 'सोया बड़ी (Soya Chunks)', qty: '5.000', unit: 'KG', rate: '92.00', tot: '460.00' },
      { sr: 7, name: 'चना दाल (Chana Dal)', qty: '2.453', unit: 'KG', rate: '100.00', tot: '245.30' },
      { sr: 8, name: 'मूंग दाल (Moong Dal)', qty: '2.453', unit: 'KG', rate: '100.00', tot: '245.30' },
      { sr: 9, name: 'मसूर दाल (Masoor Dal)', qty: '2.454', unit: 'KG', rate: '100.00', tot: '245.40' },
      { sr: 10, name: 'लाल चना (Red Chana)', qty: '7.507', unit: 'KG', rate: '90.00', tot: '675.63' },
      { sr: 11, name: 'आलू (Potato)', qty: '9.000', unit: 'KG', rate: '30.00', tot: '270.00' },
      { sr: 12, name: 'प्याज (Onion)', qty: '4.137', unit: 'KG', rate: '39.00', tot: '161.34' },
      { sr: 13, name: 'कद्दू (Pumpkin)', qty: '4.137', unit: 'KG', rate: '39.00', tot: '161.34' },
      { sr: 14, name: 'झिंगा / नेनुआ (Vegetables)', qty: '4.137', unit: 'KG', rate: '39.00', tot: '161.34' },
      { sr: 15, name: 'टमाटर (Tomato)', qty: '4.137', unit: 'KG', rate: '39.00', tot: '161.35' },
      { sr: 16, name: 'सूखी मिर्च (Dry Chilli)', qty: '0.119', unit: 'KG', rate: '250.00', tot: '29.75' },
      { sr: 17, name: 'जीरा (Cumin)', qty: '0.119', unit: 'KG', rate: '485.00', tot: '57.72' },
      { sr: 18, name: 'नमक (Salt)', qty: '0.834', unit: 'KG', rate: '15.00', tot: '12.51' },
      { sr: 19, name: 'जलावन (Firewood / Fuel)', qty: '86.620', unit: 'KG', rate: '14.00', tot: '1212.68' }
    ]
  },
  {
    monthTitle: 'July 2026',
    dateStr: '31 July 2026',
    invNo: '2026-27 / 02',
    refStr: '2-Jul-26',
    grandTotal: '44,669.00',
    words: 'INR FORTY FOUR THOUSAND SIX HUNDRED AND SIXTY NINE ONLY',
    items: [
      { sr: 1, name: 'हल्दी पाउडर (Haldi Powder)', qty: '5.434', unit: 'KG', rate: '249.00', tot: '1353.07' },
      { sr: 2, name: 'धनिया पाउडर (Coriander Powder)', qty: '3.260', unit: 'KG', rate: '185.00', tot: '603.10' },
      { sr: 3, name: 'मिक्स मसाला (Mix Masala)', qty: '2.173', unit: 'KG', rate: '340.00', tot: '738.82' },
      { sr: 4, name: 'लाल मिर्च पाउडर (Red Chili Powder)', qty: '1.087', unit: 'KG', rate: '295.00', tot: '320.66' },
      { sr: 5, name: 'सरसों तेल (Mustard Oil)', qty: '31.867', unit: 'Lit', rate: '190.00', tot: '6054.73' },
      { sr: 6, name: 'सोया बड़ी (Soya Chunks)', qty: '34.000', unit: 'KG', rate: '92.00', tot: '3128.00' },
      { sr: 7, name: 'चना दाल (Chana Dal)', qty: '20.473', unit: 'KG', rate: '100.00', tot: '2047.30' },
      { sr: 8, name: 'मूंग दाल (Moong Dal)', qty: '20.473', unit: 'KG', rate: '100.00', tot: '2047.30' },
      { sr: 9, name: 'मसूर दाल (Masoor Dal)', qty: '20.474', unit: 'KG', rate: '100.00', tot: '2047.40' },
      { sr: 10, name: 'लाल चना (Red Chana)', qty: '95.505', unit: 'KG', rate: '90.00', tot: '8595.45' },
      { sr: 11, name: 'आलू (Potato)', qty: '82.000', unit: 'KG', rate: '30.00', tot: '2460.00' },
      { sr: 12, name: 'प्याज (Onion)', qty: '29.561', unit: 'KG', rate: '39.00', tot: '1152.88' },
      { sr: 13, name: 'कद्दू (Pumpkin)', qty: '29.561', unit: 'KG', rate: '39.00', tot: '1152.88' },
      { sr: 14, name: 'झिंगा / नेनुआ (Vegetables)', qty: '29.561', unit: 'KG', rate: '39.00', tot: '1152.88' },
      { sr: 15, name: 'टमाटर (Tomato)', qty: '29.562', unit: 'KG', rate: '39.00', tot: '1152.91' },
      { sr: 16, name: 'सूखी मिर्च (Dry Chilli)', qty: '1.087', unit: 'KG', rate: '240.00', tot: '260.88' },
      { sr: 17, name: 'जीरा (Cumin)', qty: '1.087', unit: 'KG', rate: '480.00', tot: '521.76' },
      { sr: 18, name: 'नमक (Salt)', qty: '7.606', unit: 'KG', rate: '15.00', tot: '114.09' },
      { sr: 19, name: 'जलावन (Firewood / Fuel)', qty: '697.500', unit: 'KG', rate: '14.00', tot: '9765.00' }
    ]
  },
  {
    monthTitle: 'August 2026',
    dateStr: '31 August 2026',
    invNo: '2026-27 / 03',
    refStr: '1-Aug-26',
    grandTotal: '33,465.00',
    words: 'INR THIRTY THREE THOUSAND FOUR HUNDRED AND SIXTY FIVE ONLY',
    items: [
      { sr: 1, name: 'हल्दी पाउडर (Haldi Powder)', qty: '4.093', unit: 'KG', rate: '249.00', tot: '1019.16' },
      { sr: 2, name: 'धनिया पाउडर (Coriander Powder)', qty: '2.456', unit: 'KG', rate: '190.00', tot: '466.64' },
      { sr: 3, name: 'मिक्स मसाला (Mix Masala)', qty: '1.637', unit: 'KG', rate: '340.00', tot: '556.58' },
      { sr: 4, name: 'लाल मिर्च पाउडर (Red Chili Powder)', qty: '0.819', unit: 'KG', rate: '285.00', tot: '233.42' },
      { sr: 5, name: 'सरसों तेल (Mustard Oil)', qty: '23.890', unit: 'Lit', rate: '190.00', tot: '4539.10' },
      { sr: 6, name: 'सोया बड़ी (Soya Chunks)', qty: '25.000', unit: 'KG', rate: '92.00', tot: '2300.00' },
      { sr: 7, name: 'चना दाल (Chana Dal)', qty: '18.123', unit: 'KG', rate: '100.00', tot: '1812.30' },
      { sr: 8, name: 'मूंग दाल (Moong Dal)', qty: '18.123', unit: 'KG', rate: '100.00', tot: '1812.30' },
      { sr: 9, name: 'मसूर दाल (Masoor Dal)', qty: '18.124', unit: 'KG', rate: '100.00', tot: '1812.40' },
      { sr: 10, name: 'लाल चना (Red Chana)', qty: '54.682', unit: 'KG', rate: '90.00', tot: '4921.38' },
      { sr: 11, name: 'आलू (Potato)', qty: '61.000', unit: 'KG', rate: '30.00', tot: '1830.00' },
      { sr: 12, name: 'प्याज (Onion)', qty: '26.626', unit: 'KG', rate: '39.00', tot: '1038.41' },
      { sr: 13, name: 'कद्दू (Pumpkin)', qty: '26.626', unit: 'KG', rate: '39.00', tot: '1038.41' },
      { sr: 14, name: 'झिंगा / नेनुआ (Vegetables)', qty: '26.626', unit: 'KG', rate: '39.00', tot: '1038.41' },
      { sr: 15, name: 'टमाटर (Tomato)', qty: '26.625', unit: 'KG', rate: '39.00', tot: '1038.39' },
      { sr: 16, name: 'सूखी मिर्च (Dry Chilli)', qty: '0.819', unit: 'KG', rate: '235.00', tot: '192.46' },
      { sr: 17, name: 'जीरा (Cumin)', qty: '0.819', unit: 'KG', rate: '480.00', tot: '393.12' },
      { sr: 18, name: 'नमक (Salt)', qty: '5.730', unit: 'KG', rate: '15.00', tot: '85.95' },
      { sr: 19, name: 'जलावन (Firewood / Fuel)', qty: '524.000', unit: 'KG', rate: '14.00', tot: '7336.00' }
    ]
  },
  {
    monthTitle: 'September 2026',
    dateStr: '30 September 2026',
    invNo: '2026-27 / 04',
    refStr: '1-Sep-26',
    grandTotal: '33,385.00',
    words: 'INR THIRTY THREE THOUSAND THREE HUNDRED AND EIGHTY FIVE ONLY',
    items: [
      { sr: 1, name: 'हल्दी पाउडर (Haldi Powder)', qty: '4.036', unit: 'KG', rate: '250.00', tot: '1009.00' },
      { sr: 2, name: 'धनिया पाउडर (Coriander Powder)', qty: '2.421', unit: 'KG', rate: '175.00', tot: '423.68' },
      { sr: 3, name: 'मिक्स मसाला (Mix Masala)', qty: '1.615', unit: 'KG', rate: '340.00', tot: '549.10' },
      { sr: 4, name: 'लाल मिर्च पाउडर (Red Chili Powder)', qty: '0.807', unit: 'KG', rate: '300.00', tot: '242.10' },
      { sr: 5, name: 'सरसों तेल (Mustard Oil)', qty: '23.981', unit: 'Lit', rate: '190.00', tot: '4556.39' },
      { sr: 6, name: 'सोया बड़ी (Soya Chunks)', qty: '35.900', unit: 'KG', rate: '92.00', tot: '3302.80' },
      { sr: 7, name: 'चना दाल (Chana Dal)', qty: '15.130', unit: 'KG', rate: '100.00', tot: '1513.00' },
      { sr: 8, name: 'मूंग दाल (Moong Dal)', qty: '15.130', unit: 'KG', rate: '100.00', tot: '1513.00' },
      { sr: 9, name: 'मसूर दाल (Masoor Dal)', qty: '15.130', unit: 'KG', rate: '100.00', tot: '1513.00' },
      { sr: 10, name: 'लाल चना (Red Chana)', qty: '60.907', unit: 'KG', rate: '90.00', tot: '5481.63' },
      { sr: 11, name: 'आलू (Potato)', qty: '76.560', unit: 'KG', rate: '30.00', tot: '2296.80' },
      { sr: 12, name: 'प्याज (Onion)', qty: '18.269', unit: 'KG', rate: '39.00', tot: '712.49' },
      { sr: 13, name: 'कद्दू (Pumpkin)', qty: '18.269', unit: 'KG', rate: '39.00', tot: '712.49' },
      { sr: 14, name: 'झिंगा / नेनुआ (Vegetables)', qty: '18.268', unit: 'KG', rate: '39.00', tot: '712.45' },
      { sr: 15, name: 'टमाटर (Tomato)', qty: '18.268', unit: 'KG', rate: '39.00', tot: '712.45' },
      { sr: 16, name: 'सूखी मिर्च (Dry Chilli)', qty: '0.807', unit: 'KG', rate: '250.00', tot: '201.75' },
      { sr: 17, name: 'जीरा (Cumin)', qty: '0.808', unit: 'KG', rate: '490.00', tot: '395.92' },
      { sr: 18, name: 'नमक (Salt)', qty: '5.654', unit: 'KG', rate: '15.00', tot: '84.81' },
      { sr: 19, name: 'जलावन (Firewood / Fuel)', qty: '532.296', unit: 'KG', rate: '14.00', tot: '7452.14' }
    ]
  },
  {
    monthTitle: 'October 2026',
    dateStr: '31 October 2026',
    invNo: '2026-27 / 05',
    refStr: '1-Oct-26',
    grandTotal: '29,096.00',
    words: 'INR TWENTY NINE THOUSAND NINETY SIX ONLY',
    items: [
      { sr: 1, name: 'हल्दी पाउडर (Haldi Powder)', qty: '3.533', unit: 'KG', rate: '250.00', tot: '883.25' },
      { sr: 2, name: 'धनिया पाउडर (Coriander Powder)', qty: '2.120', unit: 'KG', rate: '175.00', tot: '371.00' },
      { sr: 3, name: 'मिक्स मसाला (Mix Masala)', qty: '1.413', unit: 'KG', rate: '340.00', tot: '480.42' },
      { sr: 4, name: 'लाल मिर्च पाउडर (Red Chili Powder)', qty: '0.706', unit: 'KG', rate: '300.00', tot: '211.80' },
      { sr: 5, name: 'सरसों तेल (Mustard Oil)', qty: '20.759', unit: 'Lit', rate: '190.00', tot: '3944.21' },
      { sr: 6, name: 'सोया बड़ी (Soya Chunks)', qty: '21.125', unit: 'KG', rate: '92.00', tot: '1943.50' },
      { sr: 7, name: 'चना दाल (Chana Dal)', qty: '14.490', unit: 'KG', rate: '100.00', tot: '1449.00' },
      { sr: 8, name: 'मूंग दाल (Moong Dal)', qty: '14.490', unit: 'KG', rate: '100.00', tot: '1449.00' },
      { sr: 9, name: 'मसूर दाल (Masoor Dal)', qty: '14.490', unit: 'KG', rate: '100.00', tot: '1449.00' },
      { sr: 10, name: 'लाल चना (Red Chana)', qty: '57.821', unit: 'KG', rate: '90.00', tot: '5203.89' },
      { sr: 11, name: 'आलू (Potato)', qty: '60.873', unit: 'KG', rate: '30.00', tot: '1826.19' },
      { sr: 12, name: 'प्याज (Onion)', qty: '18.760', unit: 'KG', rate: '39.00', tot: '731.64' },
      { sr: 13, name: 'कद्दू (Pumpkin)', qty: '18.760', unit: 'KG', rate: '39.00', tot: '731.64' },
      { sr: 14, name: 'झिंगा / नेनुआ (Vegetables)', qty: '18.760', unit: 'KG', rate: '39.00', tot: '731.64' },
      { sr: 15, name: 'टमाटर (Tomato)', qty: '18.759', unit: 'KG', rate: '39.00', tot: '731.60' },
      { sr: 16, name: 'सूखी मिर्च (Dry Chilli)', qty: '0.706', unit: 'KG', rate: '250.00', tot: '176.50' },
      { sr: 17, name: 'जीरा (Cumin)', qty: '0.707', unit: 'KG', rate: '490.00', tot: '346.43' },
      { sr: 18, name: 'नमक (Salt)', qty: '4.943', unit: 'KG', rate: '15.00', tot: '74.14' },
      { sr: 19, name: 'जलावन (Firewood / Fuel)', qty: '454.409', unit: 'KG', rate: '14.00', tot: '6361.73' }
    ]
  },
  {
    monthTitle: 'November 2026',
    dateStr: '30 November 2026',
    invNo: '2026-27 / 06',
    refStr: '2-Nov-26',
    grandTotal: '21,354.00',
    words: 'INR TWENTY ONE THOUSAND THREE HUNDRED AND FIFTY FOUR ONLY',
    items: [
      { sr: 1, name: 'हल्दी पाउडर (Haldi Powder)', qty: '2.648', unit: 'KG', rate: '250.00', tot: '662.00' },
      { sr: 2, name: 'धनिया पाउडर (Coriander Powder)', qty: '1.576', unit: 'KG', rate: '175.00', tot: '275.80' },
      { sr: 3, name: 'मिक्स मसाला (Mix Masala)', qty: '1.054', unit: 'KG', rate: '340.00', tot: '358.36' },
      { sr: 4, name: 'लाल मिर्च पाउडर (Red Chili Powder)', qty: '0.527', unit: 'KG', rate: '300.00', tot: '158.10' },
      { sr: 5, name: 'सरसों तेल (Mustard Oil)', qty: '15.118', unit: 'Lit', rate: '190.00', tot: '2872.42' },
      { sr: 6, name: 'सोया बड़ी (Soya Chunks)', qty: '7.475', unit: 'KG', rate: '92.00', tot: '687.70' },
      { sr: 7, name: 'चना दाल (Chana Dal)', qty: '11.543', unit: 'KG', rate: '100.00', tot: '1154.30' },
      { sr: 8, name: 'मूंग दाल (Moong Dal)', qty: '11.543', unit: 'KG', rate: '100.00', tot: '1154.30' },
      { sr: 9, name: 'मसूर दाल (Masoor Dal)', qty: '11.544', unit: 'KG', rate: '100.00', tot: '1154.40' },
      { sr: 10, name: 'लाल चना (Red Chana)', qty: '47.122', unit: 'KG', rate: '90.00', tot: '4240.98' },
      { sr: 11, name: 'आलू (Potato)', qty: '43.877', unit: 'KG', rate: '30.00', tot: '1316.31' },
      { sr: 12, name: 'प्याज (Onion)', qty: '14.807', unit: 'KG', rate: '39.00', tot: '577.47' },
      { sr: 13, name: 'कद्दू (Pumpkin)', qty: '14.807', unit: 'KG', rate: '39.00', tot: '577.47' },
      { sr: 14, name: 'झिंगा / नेनुआ (Vegetables)', qty: '14.807', unit: 'KG', rate: '39.00', tot: '577.47' },
      { sr: 15, name: 'टमाटर (Tomato)', qty: '14.808', unit: 'KG', rate: '39.00', tot: '577.51' },
      { sr: 16, name: 'सूखी मिर्च (Dry Chilli)', qty: '0.527', unit: 'KG', rate: '250.00', tot: '131.75' },
      { sr: 17, name: 'जीरा (Cumin)', qty: '0.522', unit: 'KG', rate: '490.00', tot: '255.78' },
      { sr: 18, name: 'नमक (Salt)', qty: '3.684', unit: 'KG', rate: '15.00', tot: '55.26' },
      { sr: 19, name: 'जलावन (Firewood / Fuel)', qty: '326.187', unit: 'KG', rate: '14.00', tot: '4566.62' }
    ]
  },
  {
    monthTitle: 'December 2026',
    dateStr: '31 December 2026',
    invNo: '2026-27 / 07',
    refStr: '1-Dec-26',
    grandTotal: '31,625.00',
    words: 'INR THIRTY ONE THOUSAND SIX HUNDRED AND TWENTY FIVE ONLY',
    items: [
      { sr: 1, name: 'हल्दी पाउडर (Haldi Powder)', qty: '3.799', unit: 'KG', rate: '250.00', tot: '949.75' },
      { sr: 2, name: 'धनिया पाउडर (Coriander Powder)', qty: '2.278', unit: 'KG', rate: '175.00', tot: '398.65' },
      { sr: 3, name: 'मिक्स मसाला (Mix Masala)', qty: '1.519', unit: 'KG', rate: '340.00', tot: '516.46' },
      { sr: 4, name: 'लाल मिर्च पाउडर (Red Chili Powder)', qty: '0.760', unit: 'KG', rate: '300.00', tot: '228.00' },
      { sr: 5, name: 'सरसों तेल (Mustard Oil)', qty: '22.642', unit: 'Lit', rate: '190.00', tot: '4301.98' },
      { sr: 6, name: 'सोया बड़ी (Soya Chunks)', qty: '29.475', unit: 'KG', rate: '92.00', tot: '2711.70' },
      { sr: 7, name: 'चना दाल (Chana Dal)', qty: '13.720', unit: 'KG', rate: '100.00', tot: '1372.00' },
      { sr: 8, name: 'मूंग दाल (Moong Dal)', qty: '13.720', unit: 'KG', rate: '100.00', tot: '1372.00' },
      { sr: 9, name: 'मसूर दाल (Masoor Dal)', qty: '13.720', unit: 'KG', rate: '100.00', tot: '1372.00' },
      { sr: 10, name: 'लाल चना (Red Chana)', qty: '66.703', unit: 'KG', rate: '90.00', tot: '6003.27' },
      { sr: 11, name: 'आलू (Potato)', qty: '65.019', unit: 'KG', rate: '30.00', tot: '1950.57' },
      { sr: 12, name: 'प्याज (Onion)', qty: '18.066', unit: 'KG', rate: '39.00', tot: '704.57' },
      { sr: 13, name: 'कद्दू (Pumpkin)', qty: '18.066', unit: 'KG', rate: '39.00', tot: '704.57' },
      { sr: 14, name: 'झिंगा / नेनुआ (Vegetables)', qty: '18.066', unit: 'KG', rate: '39.00', tot: '704.57' },
      { sr: 15, name: 'टमाटर (Tomato)', qty: '18.067', unit: 'KG', rate: '39.00', tot: '704.61' },
      { sr: 16, name: 'सूखी मिर्च (Dry Chilli)', qty: '0.760', unit: 'KG', rate: '250.00', tot: '190.00' },
      { sr: 17, name: 'जीरा (Cumin)', qty: '0.757', unit: 'KG', rate: '490.00', tot: '370.93' },
      { sr: 18, name: 'नमक (Salt)', qty: '5.318', unit: 'KG', rate: '15.00', tot: '79.77' },
      { sr: 19, name: 'जलावन (Firewood / Fuel)', qty: '499.257', unit: 'KG', rate: '14.00', tot: '6989.60' }
    ]
  }
];

function generateHTML(pages) {
  let pagesHtml = pages.map((p, idx) => `
  <div class="page-container">
    <div class="voucher-container">
      <!-- Top Header -->
      <table class="top-table">
        <tr>
          <td style="width: 55%; border-right: 1.5px solid #000;">
            <div style="display: flex; justify-content: space-between; font-size: 8.5pt; font-weight: bold; margin-bottom: 2px;">
              <span>GSTIN: 10BGLPK7944K2Z3</span>
              <span>Mob.: 9973959953</span>
            </div>
            <div class="store-title">SANDEEP TRADERS</div>
            <div class="store-details">
              <strong>Main Road Kashichak (Nawada)</strong>, Bihar<br>
              Deals in: Grocery, Mid Day Meal Rations, Fuel &amp; General Goods
            </div>
          </td>
          <td style="width: 45%; padding-left: 9px;">
            <div class="invoice-box-title">TAX INVOICE-CUM BILL OF SUPPLY</div>
            <div class="invoice-meta">
              <table style="width: 100%; border-collapse: collapse; font-size: 9pt;">
                <tr>
                  <td>Invoice No. ${p.invNo}</td>
                  <td style="text-align: right; font-weight: bold;"></td>
                </tr>
                <tr>
                  <td colspan="2" style="text-align: right; padding-top: 3px;">Dated: <strong>${p.dateStr}</strong></td>
                </tr>
                <tr>
                  <td colspan="2" style="text-align: right; padding-top: 2px;">Mode of Supply: Cash / Credit</td>
                </tr>
              </table>
            </div>
          </td>
        </tr>
      </table>

      <!-- Receiver & Scheme Box -->
      <table class="sub-header-table">
        <tr>
          <td style="width: 53%; border-right: 1.5px solid #000;">
            <div class="sub-header-title">DETAILS OF RECEIVER / BILLED TO:</div>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 0; font-weight: bold; font-size: 10pt;">मध्य विद्यालय चण्डीनोवाँ</td>
                <td style="padding: 0; text-align: right; font-size: 8.5pt;">(M.S. Chandinowan)</td>
              </tr>
            </table>
            <div style="margin-top: 2px;">Prakhand / Block: <strong>Kashichak</strong></div>
            <div>District: <strong>Nawada (Bihar)</strong></div>
            <table style="width: 100%; border-collapse: collapse; margin-top: 2px;">
              <tr>
                <td style="padding: 0; font-weight: bold;">UDISE CODE:</td>
                <td style="padding: 0; text-align: right; font-weight: bold; padding-right: 25px; font-size: 9.5pt;">10360400501</td>
              </tr>
            </table>
          </td>
          <td style="width: 47%; padding-left: 9px;">
            <div class="sub-header-title">SCHEME / ORDER REFERENCE (${p.monthTitle}):</div>
            <table style="width: 100%; border-collapse: collapse; margin-top: 2px; font-size: 8.5pt;">
              <tr>
                <td style="padding: 1px 0; font-weight: bold; width: 42%;">Scheme:</td>
                <td style="padding: 1px 0; text-align: right;">Mid-Day Meal (मध्याह्न भोजन योजना)</td>
              </tr>
              <tr>
                <td style="padding: 1px 0; font-weight: bold;">Purpose:</td>
                <td style="padding: 1px 0; text-align: right;">Cooking Cost &amp; Fuel Material Purchase</td>
              </tr>
              <tr>
                <td style="padding: 1px 0; font-weight: bold;">Ref:</td>
                <td style="padding: 1px 0; text-align: right; font-weight: bold;">${p.refStr}</td>
              </tr>
              <tr>
                <td style="padding: 1px 0; font-weight: bold;">Authorized by:</td>
                <td style="padding: 1px 0; text-align: right;">Headmaster / Secretary</td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <!-- Product Table -->
      <table class="product-table">
        <thead>
          <tr>
            <th class="col-sr">Sr. No.</th>
            <th class="col-desc">Description of product</th>
            <th class="col-hsn">HNS Code</th>
            <th class="col-qty">QTY</th>
            <th class="col-unit">UNIT</th>
            <th class="col-rate">RATE (₹)</th>
            <th class="col-total">TOTAL<br>AMOUNT (₹)</th>
            <th class="col-taxable">TAXABLE<br>VALUE (₹)</th>
            <th class="col-gst">GST AMT (₹)</th>
          </tr>
        </thead>
        <tbody>
          ${p.items.map(it => `
          <tr>
            <td class="col-sr">${it.sr}</td>
            <td class="col-desc">${it.name}</td>
            <td class="col-hsn"></td>
            <td class="col-qty">${it.qty}</td>
            <td class="col-unit">${it.unit}</td>
            <td class="col-rate">${it.rate}</td>
            <td class="col-total">${it.tot}</td>
            <td class="col-taxable"></td>
            <td class="col-gst"></td>
          </tr>`).join('')}
          <!-- Total Row -->
          <tr style="font-weight: bold; background: rgba(0,0,0,0.02);">
            <td colspan="6" style="text-align: right; padding-right: 8px; font-size: 9pt;">
              TOTAL GROSS AMOUNT / NET PAYABLE :
            </td>
            <td class="col-total" style="font-size: 10pt; font-weight: 900;">${p.grandTotal}</td>
            <td class="col-taxable"></td>
            <td class="col-gst"></td>
          </tr>
        </tbody>
      </table>

      <!-- Lower Split Section -->
      <table class="lower-table">
        <tr>
          <!-- Lower Left -->
          <td style="width: 53%; border-right: 1.5px solid #000;">
            <table class="tax-table">
              <thead>
                <tr>
                  <th rowspan="2" style="width: 32%;">Hsin / SAC</th>
                  <th rowspan="2" style="width: 17%;">Taxable Value</th>
                  <th colspan="2" style="width: 25%;">CGST @</th>
                  <th colspan="2" style="width: 25%;">SGST @</th>
                  <th rowspan="2" style="width: 18%;">Total Tax<br>Amount (₹)</th>
                </tr>
                <tr>
                  <th style="font-size: 7pt; width: 10%;">Rate</th>
                  <th style="font-size: 7pt; width: 15%;">Amount (₹)</th>
                  <th style="font-size: 7pt; width: 10%;">Rate</th>
                  <th style="font-size: 7pt; width: 15%;">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="font-size: 7.5pt; text-align: left; padding-left: 3px;">Various</td>
                  <td></td>
                  <td>2.50%</td>
                  <td></td>
                  <td>2.50%</td>
                  <td></td>
                  <td></td>
                </tr>
                <tr style="font-weight: bold;">
                  <td style="text-align: right; padding-right: 4px;">Total Tax</td>
                  <td></td>
                  <td>-</td>
                  <td></td>
                  <td>-</td>
                  <td></td>
                  <td></td>
                </tr>
              </tbody>
            </table>

            <div class="amount-words-box">
              <div style="font-weight: bold; font-size: 8pt; margin-bottom: 2px;">AMOUNT CHARGEABLE (IN WORDS) :</div>
              <div style="font-size: 8.5pt; font-weight: bold;">${p.words}</div>
            </div>

            <div class="bank-details-box">
              <div style="font-weight: bold; font-size: 8.5pt; text-decoration: underline; margin-bottom: 3px;">Vendor Bank Details</div>
              <div><strong style="display:inline-block; width: 115px;">A/c Holder Name</strong>: <strong>DINESH KUMAR</strong></div>
              <div><strong style="display:inline-block; width: 115px;">Bank Name</strong>: <strong>P.N.B. CHANDI NUWAN (Nawada)</strong></div>
              <div><strong style="display:inline-block; width: 115px;">A/c No.</strong>: <strong style="font-size: 9.5pt; letter-spacing: 0.5px;">7840002100000312</strong></div>
              <div><strong style="display:inline-block; width: 115px;">Branch &amp; IFSC Code</strong>: <strong>PUNB0784000</strong></div>
            </div>
          </td>

          <!-- Lower Right -->
          <td style="width: 47%; padding: 4px 8px; vertical-align: top;">
            <div class="terms-box">
              <div style="font-weight: bold; font-size: 8pt; margin-bottom: 2px;">Terms &amp; Conditions:</div>
              <div>1. Goods once sold will not be taken back.</div>
              <div>2. All disputes are subject to Nawada jurisdiction.</div>
              <div>3. Certified that particulars given above are true and correct.</div>
            </div>

            <div class="signature-box" style="margin-top: 18px;">
              <div style="font-weight: bold; font-size: 8.5pt; text-align: right;">For SANDEEP TRADERS</div>
              <div style="height: 48px;"></div>
              <div style="text-align: right; font-weight: bold; font-size: 8.5pt; line-height: 1.25;">
                Authorised Signatory<br>
                <span style="font-size: 8pt; font-weight: normal;">Proprietor</span>
              </div>
            </div>
          </td>
        </tr>
      </table>

      <!-- Bottom Notice -->
      <div class="footer-notice">
        This is a Computer Generated Tax Invoice - Cum Bill of Supply No Signature Required for Digital Clearance.
      </div>
    </div>
  </div>
`).join('\n');

  return `<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<title>MDM Tax Invoices - 4 Months (June, July, August, September 2026)</title>
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  html, body {
    margin: 0;
    padding: 0;
    background-color: #FFF085 !important;
    font-family: 'Segoe UI', 'Calibri', 'Nirmala UI', 'Mangal', Arial, sans-serif;
    color: #000;
  }
  
  .page-container {
    width: 210mm;
    height: 297mm;
    max-height: 297mm;
    padding: 7mm 8mm 7mm 8mm;
    box-sizing: border-box;
    background-color: #FFF085 !important;
    page-break-inside: avoid;
    page-break-after: always;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }
  .page-container:last-child {
    page-break-after: avoid;
  }
  
  /* Voucher Paper Box - Natural Warm Voucher Yellow */
  .voucher-container {
    width: 100%;
    border: 1.5px solid #000;
    background-color: #FFF085 !important;
  }
  
  /* Top Section */
  .top-table {
    width: 100%;
    border-collapse: collapse;
  }
  .top-table td {
    vertical-align: top;
    padding: 5px 9px;
  }
  .store-title {
    font-size: 15.5pt;
    font-weight: 900;
    line-height: 1.15;
    letter-spacing: 0.4px;
    font-family: Arial, Helvetica, sans-serif;
  }
  .store-details {
    font-size: 8.5pt;
    margin-top: 2px;
    line-height: 1.35;
  }
  
  .invoice-box-title {
    border: 1.5px solid #000;
    font-size: 11pt;
    font-weight: bold;
    text-align: center;
    padding: 3px 6px;
    margin-bottom: 4px;
    font-family: Arial, Helvetica, sans-serif;
    letter-spacing: 0.3px;
  }
  .invoice-meta {
    font-size: 9pt;
    line-height: 1.4;
  }
  
  /* Receiver & Reference */
  .sub-header-table {
    width: 100%;
    border-collapse: collapse;
    border-top: 1.5px solid #000;
    border-bottom: 1.5px solid #000;
  }
  .sub-header-table td {
    padding: 4px 9px;
    vertical-align: top;
    font-size: 8.5pt;
    line-height: 1.3;
  }
  .sub-header-title {
    font-weight: bold;
    font-size: 8.5pt;
    margin-bottom: 2px;
    text-decoration: underline;
  }
  
  /* Product Table - 9 Columns */
  .product-table {
    width: 100%;
    border-collapse: collapse;
  }
  .product-table th, .product-table td {
    border: 1px solid #000;
    padding: 2.2px 3px;
    font-size: 8.5pt;
    line-height: 1.15;
    height: 18.5px;
  }
  .product-table th {
    background: transparent;
    font-weight: bold;
    text-align: center;
    font-size: 7.8pt;
    padding: 3px 2px;
  }
  
  .col-sr { width: 4.5%; text-align: center; }
  .col-desc { width: 34%; text-align: left; padding-left: 4px !important; }
  .col-hsn { width: 10%; text-align: center; }
  .col-qty { width: 7.5%; text-align: center; font-weight: 600; }
  .col-unit { width: 5.5%; text-align: center; font-size: 8pt; }
  .col-rate { width: 9%; text-align: right; padding-right: 4px !important; }
  .col-total { width: 10.5%; text-align: right; padding-right: 4px !important; font-weight: 600; }
  .col-taxable { width: 10%; text-align: right; padding-right: 4px !important; }
  .col-gst { width: 9.5%; text-align: right; padding-right: 4px !important; }
  
  /* Bottom Tables */
  .lower-table {
    width: 100%;
    border-collapse: collapse;
    border-top: 1.5px solid #000;
  }
  .lower-table td {
    vertical-align: top;
    padding: 0;
  }
  
  /* Tax Breakdown Table */
  .tax-table {
    width: 100%;
    border-collapse: collapse;
  }
  .tax-table th, .tax-table td {
    border: 1px solid #000;
    padding: 2px 2px;
    font-size: 7.5pt;
    text-align: center;
    line-height: 1.15;
  }
  .tax-table th {
    font-weight: bold;
  }
  
  .amount-words-box {
    border-top: 1.5px solid #000;
    border-bottom: 1.5px solid #000;
    padding: 4px 8px;
    font-size: 8.5pt;
    line-height: 1.35;
  }
  
  .bank-details-box {
    padding: 4px 8px;
    font-size: 8.5pt;
    line-height: 1.45;
  }
  
  .terms-box {
    padding: 5px 8px;
    font-size: 8pt;
    line-height: 1.35;
  }
  
  .signature-box {
    padding: 0 12px 8px 8px;
    text-align: right;
    font-size: 8.5pt;
  }
  
  .footer-notice {
    border-top: 1px solid #000;
    text-align: center;
    font-size: 8pt;
    font-weight: bold;
    padding: 3px 0;
    line-height: 1.2;
  }

  @media print {
    @page {
      margin: 0 !important;
      size: A4 portrait;
    }
    html, body {
      background-color: #FFF085 !important;
    }
    .page-container {
      padding: 7mm 8mm 7mm 8mm !important;
      background-color: #FFF085 !important;
      page-break-after: always !important;
    }
    .page-container:last-child {
      page-break-after: avoid !important;
    }
  }
</style>
</head>
<body>
${pagesHtml}
</body>
</html>`;
}

const fullHtml = generateHTML(monthsData);
fs.writeFileSync('C:/Users/rajka/OneDrive/Desktop/general/Yellow_Voucher_4_Months.html', fullHtml);
console.log('Successfully generated 4-month HTML template in general!');
