# C2CRS UI Pro — additive upgrade

ชุดปรับปรุง UI สำหรับ repository `thammaapiraomps-commits/c2crs` (ตรวจจาก public source บน branch main ณ 20 ธ.ค. 2026) โดยเก็บข้อมูลและข้อความเดิม ไม่รวมไฟล์ข้อมูลบุคลากรในชุดดาวน์โหลด

## ติดตั้งผ่าน GitHub (ไม่ต้องใช้ Python)

1. แตก ZIP แล้วอัปโหลด `ui-pro.css` และ `ui-pro.js` ไว้ระดับเดียวกับ `index.html` และ `data.js` ใน branch ทดสอบ
2. เปิด `index.html` เพิ่มบรรทัดนี้ก่อน `</head>` (หลัง style เดิม):

```html
<link rel="stylesheet" href="ui-pro.css">
```

3. เพิ่มบรรทัดนี้ก่อน `</body>` (หลัง script เดิมและ `render()`):

```html
<script src="ui-pro.js"></script>
```

4. ทดสอบก่อน merge เข้า main. ไม่แก้ data.js, bg.webp.png หรือข้อความใด ๆ ใน index.html

## ติดตั้งอัตโนมัติ (ทางเลือก)

```bash
python apply_ui.py /path/to/c2crs
```

โปรแกรมจะเพิ่มสอง tag, สำรอง index.html เป็น index.before-ui-pro.html และคัดลอก assets. Publish เฉพาะ index.html, ui-pro.css, ui-pro.js (ไม่ต้อง commit backup)

ย้อนกลับ: `python apply_ui.py /path/to/c2crs --remove` หรือเอาสอง tag ที่เพิ่มออกด้วยมือ แล้วจึงลบ assets หากไม่ใช้

## สิ่งที่เพิ่ม

- PIC fade/slide in + outgoing fade, stagger, halo ที่ไม่ทำให้ภาพโปร่งใสสูญเสียพื้นหลัง; ไม่เปลี่ยนรูปคนจริง
- ปรับกล่อง PIC เดสก์ท็อปและมือถือ พร้อมไอคอนโทรศัพท์และลิงก์ tel: เดิม
- ภาพเวกเตอร์ SVG ที่สร้างด้วยโค้ดสำหรับทั้งเจ็ดกลุ่มงาน, sidebar, รายการลิงก์ และปุ่มหลัก; ไม่มี CDN ใหม่
- สีประจำกลุ่มงาน, header watermark, ปุ่ม/สถานะ/กล่อง Admin และ dialog; รองรับ dark mode และ reduced motion
- เก็บ Carousel transform/opacity ไว้ใน JavaScript เดิม; ไม่กำหนด CSS transition บน transform ของ card
- ไม่แตะ schema, ลิงก์, ข้อมูล, สิทธิ์ผู้ดูแล หรือ local/session storage

## ผลทดสอบและขอบเขต

- `node --check` และ Python compile ผ่าน
- ติดตั้งซ้ำและย้อนกลับบน fixture ได้ โดย byte ของ index.html กลับเท่าต้นฉบับ และ data.js ไม่เปลี่ยน
- Chromium fixture desktop 1024×768 และ mobile 390×844 ผ่านการทดสอบสลับ PIC, สลับเร็ว, การลบ ghost, icon ซ้ำ, ข้อความเดิม และ reduced motion โดยไม่มี pageerror
- fixture คือหน้า HTML จำลอง DOM และฟังก์ชันหลัก ไม่ใช่เว็บไซต์ production; ยังไม่ได้ทดสอบรูปจริง, ทุก interaction, layout ของ Carousel บนเว็บไซต์จริง หรือ deploy
- สภาพแวดล้อมไม่สามารถ clone/download repository ได้ จึงตรวจ public source เป็นช่วง ๆ ไม่ใช่ audit ครบทุกบรรทัด

## Checklist ก่อนเผยแพร่

- ตรวจทุก Card, 1/2/3 PIC, รูปโปร่งใสและ fallback, กลุ่มที่ไม่กำหนด PIC, ข้อความยาว
- ตรวจ 320/390/768/1024/1440px, แนวนอน, dark mode, keyboard, touch/wheel, สลับเร็ว และ reduced motion
- ตรวจลิงก์จริง/ว่าง, tel:, โหมด admin/preview, เพิ่ม/แก้/ลบ/เลือก PIC, draft, export data.js
- เปรียบเทียบข้อความทั้งหมดกับต้นฉบับและตรวจ git diff; data.js ต้องไม่เปลี่ยน
- ข้อจำกัดเดิม: login ฝั่ง client ไม่ใช่ระบบควบคุมสิทธิ์ที่ปลอดภัย และ wheel/touch บน carousel อาจรบกวนการเลื่อนใน card; ไม่ได้แก้ logic เหล่านี้ใน visual patch นี้
