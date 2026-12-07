/**
 * 3 Realistic Thai SME Logistics Demo Presets + Sample Thai Delivery Slip Canvas Generator
 */

export const DEMO_PRESETS = [
  {
    id: 'asok-beverage',
    title: 'ค้าส่งน้ำดื่ม อโศก–กทม.',
    subtitle: '10 จุด · ลดรถ 3 → 2 คัน',
    businessName: 'หจก. อโศก ซัพพลาย (ค้าส่งน้ำดื่ม & เครื่องดื่ม)',
    depot: {
      name: 'คลังสินค้า อโศก–ประสานมิตร (ใกล้ มศว)',
      lat: 13.7456,
      lng: 100.5652,
    },
    fleet: {
      truckCount: 3,
      maxWeightKg: 1000,
      fuelKmPerLiter: 9.0,
      dieselPricePerLiter: 33.0,
      vehicleType: 'รถกระบะตู้ทึบ 4 ล้อ',
    },
    rawChat: `1. ร้านเจ๊หมวย คาเฟ่ ซอยสุขุมวิท 23 สั่งน้ำแพ็ก 15 แพ็ก 180 กก. ส่งก่อน 11:30 โทร 089-412-8831
2. คาเฟ่ บ้านอารีย์ ซอยอารีย์ 1 โซดา+น้ำแร่ 140 กก. ส่ง 09:00-12:00 ติดต่อคุณเมย์ 081-775-2049
3. ร้านก๋วยเตี๋ยวเรือคลองเตย ถ.พระราม 4 น้ำดื่ม 220 กก. ด่วน 08:00-11:00 โทร 092-318-4410
4. โชห่วยเฮียตี๋ รัชดาซอย 7 ห้วยขวาง เครื่องดื่มชูกำลัง 190 กก. ส่ง 09:00-13:00 โทร 086-901-3372
5. บจก. สยามเทค ออฟฟิศ สีลม คอมเพล็กซ์ น้ำถัง 160 กก. ส่ง 10:00-14:00 คุณปอ 084-552-1904
6. ร้านอาหารป้าแดง ทองหล่อ ซอย 10 น้ำแข็ง+น้ำแพ็ก 210 กก. ก่อนเที่ยง 08:30-12:00 โทร 095-611-2830
7. มินิมาร์ทลาดพร้าว 71 คุณบอย สั่งน้ำยกลัง 175 กก. ส่ง 10:00-15:00 โทร 087-230-9915
8. ร้านชาบูเอกมัย 12 น้ำอัดลม 150 กก. ช่วงบ่าย 11:00-15:00 โทร 090-884-7721
9. ร้านข้าวแกงสามย่าน มิตรทาวน์ น้ำดื่ม 200 กก. ส่งเช้า 08:00-11:30 โทร 082-449-6120
10. ศูนย์อาหารอ่อนนุช ซอย 17 เอาชุดใหญ่เหมือนเดิม (ประมาณ 250 โล) ส่ง 10:00-14:00 โทร 098-112-5534`,
  },
  {
    id: 'fresh-coldchain',
    title: 'วัตถุดิบสด กทม.–นนท์',
    subtitle: '10 จุด · Time Window เช้า',
    businessName: 'บจก. เฟรชโปร ฟู้ด ซัพพลาย (กระจายวัตถุดิบอาหารสด)',
    depot: {
      name: 'ศูนย์กระจายสินค้า พระราม 9',
      lat: 13.7578,
      lng: 100.5661,
    },
    fleet: {
      truckCount: 3,
      maxWeightKg: 1100,
      fuelKmPerLiter: 8.0,
      dieselPricePerLiter: 33.0,
      vehicleType: 'รถ 4 ล้อตู้เย็น',
    },
    rawChat: `1. ครัวบ้านสวน งามวงศ์วาน นนทบุรี ผักสด+เนื้อไก่ 260 กก. ส่ง 06:30-09:30 โทร 081-334-9012
2. โรงแรมสยามพาร์ค ประตูน้ำ ถ.เพชรบุรี วัตถุดิบครัวเช้า 240 กก. ส่ง 06:30-09:00 โทร 089-667-1120
3. ร้านข้าวต้มปิ่นเกล้า บางพลัด หมูสด+ผัก 220 กก. ส่ง 07:00-10:30 โทร 094-228-7611
4. ภัตตาคารเจ้าพระยา พระราม 3 ยานนาวา อาหารทะเลแช่เย็น 280 กก. ส่ง 07:00-10:00 โทร 086-409-5521
5. ศูนย์อาหารแจ้งวัฒนะ หลักสี่ เนื้อสัตว์ 250 กก. ส่ง 07:30-10:30 โทร 082-991-3340
6. ร้านอาหารญี่ปุ่น สาทร ช่องนนทรี แซลมอน+ผักสลัด 190 กก. ส่ง 08:00-11:00 โทร 091-784-2093
7. ตลาดนัดเกษตร บางเขน ร้านเจ๊นิด ผักสลัด 230 กก. ส่ง 07:00-10:00 โทร 085-602-8814
8. คาเฟ่ครัวซองต์ พญาไท เนยสด+นม 160 กก. ส่ง 07:30-10:30 โทร 088-514-6629
9. ร้านสุกี้บางแค ถ.เพชรเกษม ชุดหมูสไลซ์ 210 กก. ส่ง 08:00-11:30 โทร 097-320-1198
10. ร้านบุฟเฟต์รามคำแหง บางกะปิ ของสดรวม (เช็กน้ำหนักหน้างาน ~240 กก.) ส่ง 08:00-11:00 โทร 083-774-5102`,
  },
  {
    id: 'bangna-packaging',
    title: 'บรรจุภัณฑ์ บางนา–สมุทรปราการ',
    subtitle: '8 จุด · รถ 6 ล้อของหนัก',
    businessName: 'บจก. บางนาแพ็ค โลจิสติกส์ (ค้าส่งกล่องกระดาษ & บรรจุภัณฑ์)',
    depot: {
      name: 'คลังบางนา กม.5',
      lat: 13.6669,
      lng: 100.6318,
    },
    fleet: {
      truckCount: 3,
      maxWeightKg: 2400,
      fuelKmPerLiter: 6.5,
      dieselPricePerLiter: 33.0,
      vehicleType: 'รถบรรทุก 6 ล้อ',
    },
    rawChat: `1. โรงงานขนมไทย สำโรง สมุทรปราการ กล่องลูกฟูก 580 กก. ส่ง 08:30-12:00 โทร 081-992-4410
2. คลังอีคอมเมิร์ซ ลาดกระบัง กล่องพัสดุ 620 กก. ส่ง 09:00-13:00 โทร 089-203-7715
3. โรงงานอะไหล่ ปากน้ำ สมุทรปราการ ลังแพ็กส่งออก 540 กก. ส่ง 09:00-14:00 โทร 086-312-9084
4. โกดังเครื่องสำอาง อุดมสุข สุขุมวิท 103 กล่องฝาชน 480 กก. ส่ง 08:30-12:00 โทร 092-551-6701
5. โรงงานอาหารแช่แข็ง กิ่งแก้ว บางพลี กล่องโฟม+ลัง 650 กก. ส่ง 10:00-15:00 โทร 084-819-3320
6. ร้านค้าส่งศรีนครินทร์ พัฒนาการ ถุง+กล่อง 490 กก. ส่ง 09:00-13:00 โทร 095-440-1182
7. โรงพิมพ์เทพารักษ์ กม.4 ม้วนกระดาษ 560 กก. ส่ง 10:00-14:30 โทร 087-621-8890
8. ศูนย์กระจายสินค้าแบริ่ง ลาซาล พาเลทกล่อง (ประมาณ 520 กก.) ส่ง 09:30-13:30 โทร 090-118-2460`,
  },
];

function buildReceiptRowsFromPreset(preset) {
  if (!preset || preset.id === 'asok-beverage') {
    return [
      ['1) ร้านเจ๊หมวย คาเฟ่ · ซอยสุขุมวิท 23 | น้ำดื่ม 180 กก. | ก่อน 11:30', '089-412-8831'],
      ['2) คาเฟ่ บ้านอารีย์ · ซอยอารีย์ 1 | น้ำแร่ 140 กก. | 09:00–12:00', 'คุณเมย์ 081-775-2049'],
      ['3) ก๋วยเตี๋ยวเรือคลองเตย · ถ.พระราม 4 | น้ำแพ็ก 220 กก. | 08:00–11:00', '092-318-4410'],
      ['4) โชห่วยเฮียตี๋ · รัชดาซอย 7 ห้วยขวาง | เครื่องดื่ม 190 กก. | 09:00–13:00', '086-901-3372'],
      ['5) บจก. สยามเทค · สีลม คอมเพล็กซ์ | น้ำถัง 160 กก. | 10:00–14:00', 'คุณปอ 084-552-1904'],
      ['6) ร้านป้าแดง · ทองหล่อ ซอย 10 | น้ำแพ็ก 210 กก. | 08:30–12:00', '095-611-2830'],
      ['7) มินิมาร์ทลาดพร้าว 71 · นาคนิวาส | น้ำยกลัง 175 กก. | 10:00–15:00', 'คุณบอย 087-230-9915'],
      ['8) ร้านชาบูเอกมัย 12 · เอกมัย | น้ำอัดลม 150 กก. | 11:00–15:00', '090-884-7721'],
      ['9) ข้าวแกงสามย่าน · สามย่าน มิตรทาวน์ | น้ำดื่ม 200 กก. | 08:00–11:30', '082-449-6120'],
      ['10) ศูนย์อาหารอ่อนนุช 17 · อ่อนนุช | ชุดใหญ่ (~250 กก.) | 10:00–14:00', '098-112-5534'],
    ];
  }

  return preset.rawChat
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 10)
    .map((line, idx) => {
      const phoneMatch = line.match(/(?:ติดต่อ\S+\s+|คุณ\S+\s+|โทร\.?\s*)?(0[2-9](?:[-\s]?\d){7,8})/);
      const phoneText = phoneMatch ? phoneMatch[0].replace(/^โทร\.?\s*/, '').trim() : '-';
      const leftRaw = phoneMatch
        ? line.slice(0, phoneMatch.index).trim()
        : line;
      const numbered = leftRaw.replace(/^\d+[.)]\s*/, `${idx + 1}) `);
      return [numbered, phoneText];
    });
}

/**
 * Programmatically renders a crisp, realistic Thai SME Delivery Slip PNG Data URL
 * using HTML5 Canvas so the user can demo Multimodal Image OCR in 1 click.
 */
export function generateSampleThaiReceiptImage(preset = DEMO_PRESETS[0]) {
  const active = preset && preset.rawChat ? preset : DEMO_PRESETS[0];
  const canvas = document.createElement('canvas');
  canvas.width = 820;
  canvas.height = 520;
  const ctx = canvas.getContext('2d');

  // Paper background
  ctx.fillStyle = '#fdfcf8';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Header band
  ctx.fillStyle = '#0f5132';
  ctx.fillRect(0, 0, canvas.width, 64);

  const shortBiz = active.businessName.split('(')[0].trim();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 21px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(`ใบสรุปรายการส่งของประจำวัน — ${shortBiz}`, 28, 40, 764);

  const todayLabel = new Date().toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  ctx.fillStyle = '#4a5d54';
  ctx.font = '14px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(
    `วันที่: ${todayLabel}  |  ผู้จัดส่ง: คุณสมศักดิ์ (แอดมิน)  |  คลังต้นทาง: ${active.depot.name}`,
    28,
    92,
    764
  );

  // Column header
  ctx.fillStyle = '#e8f4ec';
  ctx.fillRect(24, 108, 772, 28);
  ctx.fillStyle = '#0f5132';
  ctx.font = 'bold 13.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText('ร้านค้า / ย่านจัดส่ง / สินค้า / น้ำหนัก / ช่วงเวลา', 36, 127);
  ctx.fillText('ผู้ติดต่อ & เบอร์โทร (PII)', 638, 127);

  const rows = buildReceiptRowsFromPreset(active);

  ctx.font = '14.5px "IBM Plex Sans Thai", sans-serif';
  rows.forEach(([leftText, phoneText], idx) => {
    const y = 162 + idx * 33;
    if (idx % 2 === 1) {
      ctx.fillStyle = '#f4f7f5';
      ctx.fillRect(24, y - 21, 772, 30);
    }
    ctx.fillStyle = '#111c17';
    ctx.fillText(leftText, 36, y, 588);
    ctx.fillStyle = '#b91c1c';
    ctx.fillText(phoneText, 638, y, 152);
  });

  ctx.fillStyle = '#6b7d73';
  ctx.font = '12.5px "IBM Plex Sans Thai", sans-serif';
  ctx.fillText(
    'หมายเหตุ: คอลัมน์ขวา (สีแดง) มีข้อมูลส่วนบุคคล (PII) — ระบบจะคาดแถบดำบนเครื่องลูกค้าก่อนส่ง Gemini Vision',
    28,
    502
  );

  return canvas.toDataURL('image/png');
}
