# ทะเบียนเนื้อหาและสื่อ

- ข้อมูลกิจกรรมอ้างอิงเอกสารที่ครูส่งมา สรุปเล่ม ๑ เรียงร้อยถ้อยภาษา หน้า ๒–๓๑ และเล่ม ๒ เสียงร่ำหาจากหัวใจ หน้า ๒–๓๑ กับหน้ารวมสื่อท้ายเล่ม การเข้าถึงตัวอ่าน FlipHTML5 โดยตรงไม่สำเร็จ จึงยังไม่ยืนยันรายละเอียดทุกหน้าจากเล่มจริง
- ภาพ pond.png, house.png, book.png สร้างใหม่ด้วย OpenAI ImageGen สำหรับโครงการนี้ ไม่มีการนำภาพจากเล่มมาใช้เป็นพื้นผิว
- ฉาก คุณตาอิน วัตถุ เครื่องดนตรี และผังสามมิติเขียนใหม่ใน site/scene.js ด้วยเรขาคณิต Three.js โฟลเดอร์ models เป็นสำเนา GLB สำหรับปรับแก้ด้วยโปรแกรมสามมิติ เว็บสร้างรูปทรงจากโค้ดจึงไม่ต้องโหลด GLB แยก การเปลี่ยน GLB เพียงอย่างเดียวไม่มีผลกับเกม
- Three.js r170 เผยแพร่ภายใต้ MIT สำเนาใบอนุญาตอยู่ใน site/assets/LICENSE.txt และต้นไฟล์ไลบรารี เซิร์ฟเวอร์ใช้แพ็กเกจ ws จาก npm ให้คงใบอนุญาตของแพ็กเกจเมื่อติดตั้ง ฟอนต์เรียกจากระบบผู้ชม ไม่มีการแนบไฟล์ฟอนต์
- คำอ่านใน site/content.js ใช้ SpeechSynthesis ของระบบผู้ชม ไม่มีไฟล์เสียงแยก ชื่อที่ไม่มีคำอ่านกำกับใช้ตัวสะกดเป็นอินพุต รอตรวจเสียงทุกคำ คำอ่านที่มีความต่างให้ตรวจเล่มกับเอกสารราชาศัพท์ก่อนบันทึกเสียงจริง
- บทฝึกใช้ Web Audio สร้างจังหวะขึ้นใหม่ เสียงสังเคราะห์เป็นสื่อฝึกจังหวะ ไม่มีการตัดเสียงจากคลิป ใช้เครื่องเล่นทางการแบบเพิ่มความเป็นส่วนตัว เผยแพร่ตามสิทธิ์ของแต่ละช่อง ห้ามดาวน์โหลดแล้วเผยแพร่ซ้ำ QR06 ใช้ฉบับทดแทนตามเอกสารเท่านั้น ไม่ใช้รหัสที่ถูกบล็อก

## แหล่งที่ใช้ตรวจประกอบและรายการอ้างอิงจากเอกสารของครู

- https://online.fliphtml5.com/gvcah/xzja/
- https://sites.google.com/view/still-on-my-mind
- https://www.finearts.go.th/storage/contents/file/jsrgldqFkcmd3LpcaYAKmPW1WJJnyJOFPzWLuNu1.pdf
- https://www.thaipbs.or.th/now/infographic/645
- https://www.culture.go.th/culture_th/ewt_news.php?filename=i&nid=5601
- https://www.culture.go.th/culture_th/ewt_news.php?filename=index&nid=5617
- https://www.finearts.cmu.ac.th/e_learn/104301/003.pdf
- https://archive.lib.cmu.ac.th/full/T/2558/phil50558csk_ch2.pdf
- https://www.finearts.go.th/storage/contents/detail_file/sS7RvFe2GucCa7fEVBvG3jBR2OKjb5V70IBnlhPL.pdf
- https://www.lib.kmutt.ac.th/king-ramaix-chapter12/
- https://www.nesdc.go.th/wordpress/wp-content/uploads/2025/03/article_20150728110249.pdf#page=99
- https://region2.prd.go.th/th/content/category/detail/id/9/iid/451477
- https://www.finearts.go.th/storage/contents/2020/08/file/S6v1R5BPfLEBHVeelbVWnMdVD2CLpXjH3T22Dlvn.pdf#page=14
- https://www.finearts.go.th/storage/contents/file/6h4Fub5bXRYNa8tpwdfaJpLxZtpuctg1GeoXJjpX.pdf#page=56
- https://www.finearts.go.th/main/view/60887
- https://www.finearts.go.th/promotion/view/44994-
- https://so06.tci-thaijo.org/index.php/Mupabuujournal/article/download/257449/173249#page=14
- https://www.thaipbs.or.th/news/content/267234

## ตำแหน่งข้อมูล

- คำอ่านและบริบทดู WORDS.csv และ site/content.js
- ผู้เผยแพร่ สถานะและคำชวนสังเกตของคลิปดู MEDIA.csv
- ผังและรายการตรวจการเล่นดู CHECKLIST.md
- ทำนองพื้นหลังแต่งใหม่ใน site/story.js ใช้ Web Audio สังเคราะห์เสียงเลียนแบบระนาด ฆ้อง ฉิ่ง และขลุ่ยเพื่อสร้างบรรยากาศในเกม เสียงพูดมาจาก SpeechSynthesis ของอุปกรณ์ เสียงและสำเนียงอาจแตกต่างกันตามระบบ
- เมือง อวตารปรับชุด และตัวละครครูกลองตะโพนสร้างด้วยโค้ดใน site/village.js และ site/avatar.js โมเดล GLB เป็นตัวอย่างวัตถุของรุ่นแรก ไม่รวมฉากเมืองและชุดแบบปรับได้
- ภาพประกอบและโมเดลเป็นการตีความเพื่อการเรียนรู้ สัดส่วน สีและเครื่องประดับใช้เพื่อแยกองค์ประกอบ

## เรือนช่างของอากงชุน

- ใช้บทออกแบบฉบับเต็มของผู้จัดและข้อความที่ส่งในงานนี้ หนังสือ [วิเศษสุดเครื่องกระดาษ](https://online.fliphtml5.com/gvcah/wvzq/#p=10) หน้าพิมพ์ 18–19 ตรงกับหน้าที่ 10 ของตัวอ่านตามเอกสารผู้จัด การตรวจในรอบนี้เข้าถึงกรอบตัวอ่านแต่ไม่สามารถเทียบภาพครบทุกหน้า
- อากงชุน การเดินเข้าวังจำลอง และกิจกรรมเป็นงานแต่งใหม่ โมเดลสร้างด้วยโค้ดใน folds.js หุ่นวงแจ๊สเป็นตัวแทนชิ้นจัดแสดง ไม่มีภาพบุคคลจริงหรือเสียงเพลงพระราชนิพนธ์
- สื่อเสริมไปยังหน้าของผู้เผยแพร่โดยสมัครใจเท่านั้น ยังไม่ได้ตรวจการเล่นเต็มรายการ และไม่มีสำเนาสื่อในเกม
- Thai PBS https://www.thaipbs.or.th/program/JakRakSuRao/watch/Kojx6n
- ประชาชาติธุรกิจ https://www.youtube.com/watch?v=REg3gjvhVW4

