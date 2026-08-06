# เพลงประกอบวิดีโอโฆษณา — 3 แบบให้ทดสอบ

> วิดีโอยาว **28.07 วินาที** · โครงเรื่อง: เปิด 0–3.6 → บริการ 4 ช่วง 3.4–22.3 → พื้นที่บริการ 21.8–24.4 → CTA 24–28.1
> เพลงควรมี **ช่วงเปิดเบาๆ → เข้ากรูฟช่วงกลาง → ยกตอนจบรับ CTA**

## ⚠️ อ่านก่อน — เรื่องลิขสิทธิ์

โฆษณาแบบเสียเงินเข้มกว่าโพสต์ทั่วไป **ต้องมีสิทธิ์ใช้เชิงพาณิชย์ชัดเจน** ไม่งั้นโดนปิดกั้นการเข้าถึงหรือถอดโฆษณา

| แหล่ง | ใช้ในโฆษณาได้ไหม |
|---|---|
| **Suno / Udio** (AI) | ต้อง**แพ็กเกจเสียเงิน**ถึงจะได้สิทธิ์เชิงพาณิชย์ — เช็คเงื่อนไขล่าสุดก่อนใช้ |
| **Artlist / Epidemic Sound / Musicbed** | ✅ ปลอดภัยสุด มีใบอนุญาตสำหรับโฆษณาชัดเจน |
| **Meta Sound Collection** | ออกแบบมาสำหรับคอนเทนต์บนแพลตฟอร์ม Meta — **เงื่อนไขสำหรับโฆษณาต่างจากโพสต์ทั่วไป ต้องอ่านก่อน** |
| เพลงมีลิขสิทธิ์ทั่วไป | ❌ ห้ามเด็ดขาด |

> 💡 คนดู Facebook ~85% ดูแบบปิดเสียง วิดีโอนี้ออกแบบให้อ่านรู้เรื่องอยู่แล้ว — **เพลงคือของเสริม ไม่ใช่ของจำเป็น** ถ้าเงื่อนไขลิขสิทธิ์ยุ่งยาก ปล่อยเงียบก็ได้ผลดีไม่ต่างกันมาก

---

## แบบ A — Corporate Uplifting (ปลอดภัยที่สุด แนะนำเริ่มจากอันนี้)

ให้ความรู้สึก **มืออาชีพ น่าเชื่อถือ สดใส** เหมาะกับกลุ่มลูกค้ากว้าง ทั้งเจ้าของบ้านและธุรกิจ

```
Upbeat corporate background music for a home cleaning service advertisement.
Bright and optimistic, clean and professional, not cheesy. 118 BPM, 4/4.
Instruments: soft plucked synth, light marimba, warm bass, subtle claps,
gentle piano accents. Airy and spacious mix — leaves room for on-screen text.
Structure: soft 4-bar intro, energy builds at 0:04, steady confident groove
through the middle, uplifting lift and clean resolve in the final 4 seconds.
Instrumental only, no vocals, no lyrics. Length 30 seconds.
```

## แบบ B — Modern Minimal / Deep House เบาๆ (โทนพรีเมียม)

ให้ความรู้สึก **หรู สะอาดตา สงบแต่มั่นใจ** เหมาะถ้าอยากเจาะพูลวิลล่า โรงแรม รีสอร์ท

```
Minimal modern deep house instrumental for a premium cleaning service ad.
Calm confidence, clean and airy, sophisticated and understated. 122 BPM.
Instruments: soft filtered pad, muted plucks, deep round sub bass,
crisp light hi-hats, occasional glassy bell. Lots of space, no clutter.
Structure: filtered ambient intro, filter opens at 0:04 into a smooth
steady groove, soft build with rising pad in the last 5 seconds,
clean ending on a single sustained chord. No vocals, no lyrics.
Length 30 seconds.
```

## แบบ C — Light Acoustic / Friendly (โทนอบอุ่นเป็นกันเอง)

ให้ความรู้สึก **อบอุ่น เป็นมิตร บ้านน่าอยู่** เหมาะกับลูกค้าบ้านและครอบครัว

```
Light acoustic instrumental for a friendly home cleaning service advert.
Warm, welcoming, fresh and homey. 108 BPM, relaxed but positive.
Instruments: fingerpicked acoustic guitar, soft ukulele, light hand claps,
shaker, gentle glockenspiel, soft upright bass. Organic and unhurried.
Structure: single guitar intro, full band enters at 0:04, steady cheerful
groove, warm swell and gentle resolve in the last 4 seconds.
Instrumental only, no vocals, no whistling. Length 30 seconds.
```

---

## คำสั่งต่อเสียงเข้าวิดีโอ

ได้ไฟล์เพลงมาแล้ว (เช่น `music-a.mp3`) วางไว้ในโฟลเดอร์ `video/` แล้วรัน:

```bash
cd video && node add-music.mjs music-a.mp3
```

จะได้ `out/phuket-maid-service-fb-ad-music-a.mp4` — ตัดเพลงให้พอดี 28.07 วิ
เฟดเข้า 1 วิ เฟดออก 2 วิท้าย และลดเสียงเหลือ 85% เพื่อไม่ให้แสบหู

ทำทั้ง 3 แบบแล้วเทียบกันได้เลย ตัววิดีโอไม่ถูกเข้ารหัสใหม่ (`-c:v copy`) จึงเร็วมากและคุณภาพไม่ตก
