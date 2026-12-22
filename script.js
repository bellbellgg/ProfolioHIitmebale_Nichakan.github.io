// =====================================================================
//  ข้อมูลเว็บไซต์ (แปลงมาจาก config.py โดยตรง แก้ข้อมูลได้ที่นี่)
// =====================================================================
const CONFIG = {
  BG_MAIN: "about_bg.png",
  BG_VIEWS: {
    works: "about_bg.png",
    activities: "about_bg.png",
    skills: "about_bg.png",
    contacts: "about_bg.png",
  },
  BG_STARS: "",
  HERO_TITLE: "",
  HERO_SUBTITLE: "",
  HERO_VIDEO: "hero.mp4",

  ABOUT_WIDTH: 89,
  ABOUT_HEIGHT: 109,
  ABOUT_BACK: "about_back.png",
  ABOUT_CARD: { image: "card.png", x: -9, y: -30, width: 96 },
  ABOUT_ICONS: { image: "about_icons.png", x: 29, y: 8, width: 47 },
  ABOUT_FLOATS: [
    { image: "float_pen.png", speed: 8 },
    { image: "float_controller.png", speed: 10 },
  ],
  ABOUT_NOTE: { x: 84.5, y: 64 },

  ABOUT_TEXT: "สวัสดีค่ะ ดิฉันชื่อเบ่วเบ๊ว ชอบสร้างสร้างสรรค์จินตนาการให้เป็นงานภาพ 2D, 3D และ Animation เเละเป็นคนหนึ่งที่อยากเรียนรู้และพัฒนาตัวเองอยู่เสมอพร้อมเปิดรับคำแนะนำและตั้งใจลงมือทำอย่างเต็มที่ หวังว่าจะได้เป็นส่วนเล็กๆ ที่ช่วยสนับสนุนและผลักดันโปรเจกต์ของทีมให้ก้าวไปข้างหน้าค่ะ",

  JOURNEY_VIDEO_LOOP: "journey1.mp4",
  JOURNEY_VIDEO_GO: "journey2.mp4",
  JOURNEY_TEXT: "Journey to the stars",
  JOURNEY_SOUND: false,

  MENU_NAMES: {
    works: "ผลงาน",
    activities: "กิจกรรม",
    skills: "กลับบ้าน",
    contacts: "ช่องทางติดต่อ",
  },

  WORK_CATEGORIES: [
    {
      name: "งานวาด Drawing",
      layout: "board",
      title: "Drawing",
      text: "งานวาดด้วยดินสอ เละ สีไม้ ผลงานวาดภาพสเก็ตช์ภาพเหมือน และ งานวาดภาพอิสระ",
      images: ["draw1_a.png", "draw1_c.png", "draw2_a.png"],
    },
    {
      name: "งานดิจิทัล",
      layout: "digital",
      scale: 76,
      head1: "art style",
      text1: "เป็นผลงานดิจิทัลที่วาดด้วยโปรแกรม Procreate บน iPad และโปรแกรม medibang paint pro บน PC",
      gallery: [
        "DGT/dg_01.jpg", "DGT/dg_02.PNG", "DGT/dg_03.jpg", "DGT/dg_04.jpg",
        "DGT/dg_05.jpg", "DGT/dg_06.jpg", "DGT/dg_07.jpg", "DGT/dg_08.jpg", "DGT/dg_09.png"
      ],
      head2: "งานดออกแบบ Character Design",
      title2: "Kitsy Ghost",
      text2: "งานออกแบบ character โดยตัวละครนี้มีความเป็นทั้งแมวและผีผสมกันจึงออกมาเป็น Little Kitty Ghostie ที่มีความสดใสแต่ลึบลับวาดด้วย Procreate",
      big: "DGT/dg_big.jpg",
      pieces: [
        { images: ["DGT/dg_p1.jpg"], caption: "งานออกแบบ character โดยตัวละครนี้ เป็นสาวน้อยที่อาศัยอยู่ในดาวอังคารกับยานสำรวจดาวอังคาร หรือ ที่เรียกว่า Curiosity" },
        { images: ["DGT/dg_p2.jpg"], caption: "งานออกแบบ Chibi Plush Doll ตัวละคร Wolverine จากหนังเรื่อง X-Men" },
        { images: ["DGT/dg_p3a.jpg", "DGT/dg_p3b.jpg"], caption: "งานออกแบบ เกม ที่เป็นเกมไขปริศนาแนว Puzzle Game ธีม เทพนิยาย แฟนตาซี โดยมีตัวละครหลักเป็นสาวเพียงพนักงานเงินเดือนเท่านั้นที่ต้องไปติดในโลกลี้ลับเพื่อตามหาหนูแกสบี้ของเธอกลับมา" },
        { images: ["DGT/dg_p4a.jpg", "DGT/dg_p4b.jpg"], caption: "งานออกแบบ Character ให้กับ มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี เพื่อเป็นมาสคอตของสาขาพัฒนาเกมมัลติมีเดีย" },
      ],
    },
    {
      name: "งานอนิเมชั่น",
      layout: "animation",
      scale: 76,
      canvas: [440, 2480],
      controls: false,
      items: [
        { type: "head", box: [70, 18, 300, 40], text: "TikTok Animations" },
        { type: "image", file: "animation/TT_ig/top.png", box: [64, 60, 300, 44], href: "https://www.tiktok.com/@hi.it.me.bale", hint: "👈 กดที่นี่" },
        { type: "image", file: "animation/TT_ig/main.png", box: [66, 129, 289, 182] },
        { type: "video", file: "animation/TT_ig/rig1.mp4", box: [58, 328, 104, 80] },
        { type: "video", file: "animation/TT_ig/rig2.mp4", box: [167, 328, 104, 80] },
        { type: "video", file: "animation/TT_ig/rig3.mp4", box: [276, 328, 104, 80] },
        { type: "head", box: [95, 426, 250, 40], text: "IG Animations" },
        { type: "video", file: "animation/TT_ig/rig4.mp4", box: [82, 494, 155, 120] },
        { type: "video", file: "animation/TT_ig/rig5.mp4", box: [249, 482, 110, 144] },
        { type: "head", box: [100, 675, 240, 40], text: "Animations" },
        { type: "text", box: [100, 767, 100, 50], text: "Animation Commission \n https://www.tiktok.com/@jina_vr/video/7561754212317678849?_r=1&_t=ZS-9CPJx0P6Hjz" },
        { type: "video", file: "animation/AT/animation13.mp4", box: [217, 733, 159, 123] },
        { type: "video", file: "animation/AT/animation11.mp4", box: [52, 880, 145, 110] },
        { type: "image", file: "animation/AT/animation11_b.jpg", box: [207, 905, 58, 85] },
        { type: "image", file: "animation/AT/animation11_a.jpg", box: [270, 908, 60, 84] },
        { type: "text", box: [333, 928, 80, 45], text: "ผลงานในวิชาAnimation" },
        { type: "text", box: [100, 1038, 85, 45], text: "Animation character Mascot ประจำตัว2คน ได้เเก่ bale กับ bell และตัวละครสมมติประกอบ" },
        { type: "video", file: "animation/AT/animation1.mp4", box: [222, 1015, 166, 92] },
        { type: "video", file: "animation/AT/animation5.mp4", box: [64, 1123, 94, 55] },
        { type: "video", file: "animation/AT/animation10.mp4", box: [170, 1123, 95, 55] },
        { type: "video", file: "animation/AT/animation9.mp4", box: [277, 1123, 94, 55] },
        { type: "video", file: "animation/AT/animation2.mp4", box: [64, 1196, 94, 52] },
        { type: "video", file: "animation/AT/animation6.mp4", box: [170, 1193, 95, 55] },
        { type: "text", box: [277, 1198, 105, 42], text: "annimation เรื่องราวสสั้นๆพร้อมเพลงประกอบ" },
        { type: "video", file: "animation/AT/animation4.mp4", box: [107, 1291, 230, 129] },
        { type: "text", box: [140, 1433, 160, 24], text: "Animation fanart" },
        { type: "text", box: [74, 1515, 92, 45], text: "Animation สั้นๆพร้อมเพลงประกอบ โดยเรื่องราวเกี่ยวกับนักรบโรมันที่สูญเสียบ้านเเละมิตรจากภัยร้ายสงคราม" },
        { type: "video", file: "animation/AT/animation3.mp4", box: [194, 1480, 203, 112] },
        { type: "image", file: "animation/AT/animation3_c.PNG", box: [162, 1608, 55, 72] },
        { type: "image", file: "animation/AT/animation3_b.PNG", box: [223, 1608, 60, 72] },
        { type: "image", file: "animation/AT/animation3_a.PNG", box: [295, 1602, 102, 78] },
        { type: "head", box: [70, 1735, 300, 40], text: "Game Animation" },
        { type: "video", file: "animation/AT/animation7.mp4", box: [119, 1792, 147, 102] },
        { type: "text", box: [283, 1813, 120, 72], text: "ODELA เรื่องราว ของหญิงสาวพนักงานเสริฟอาหาร แต่ได้รับประตูไปเส้นทางวิเศษ โดยเครื่องประดับติดผมประดับเพชรที่ทำให้เธอแปลงเป็นหงส์ได้" },
        { type: "image", file: "animation/game/i07.png", box: [61, 1906, 114, 79] },
        { type: "video", file: "animation/game/ODELA.mp4", box: [182, 1906, 197, 109] },
        { type: "image", file: "animation/game/i08.png", box: [61, 2000, 96, 73] },
        { type: "image", file: "animation/game/i09.png", box: [163, 2026, 138, 64] },
        { type: "image", file: "animation/game/i010.png", box: [306, 2027, 73, 56] },
        { type: "video", file: "animation/game/ABCDE_PresentVideo.mp4", box: [130, 2130, 205, 113] },
        { type: "text", box: [100, 2247, 240, 36], text: "project Game academy Fighter ธีม มหาลัย นักศึกษาต้องต่อสู้แย่งเกรดกัน เพื่อให้ได้เกรด A และผ่านวิชาเรียนไปให้ได้ โดยมีตัวละครหลักเป็นนักศึกษา 5 ตัว รวมต่อสู้เพื่อเกรด A" },
        { type: "video", file: "animation/game/game3.mp4", box: [87, 2290, 85, 67] },
        { type: "video", file: "animation/game/game2.mp4", box: [187, 2290, 88, 67] },
        { type: "video", file: "animation/game/game4.mp4", box: [290, 2290, 88, 67] },
        { type: "video", file: "animation/game/game5.mp4", box: [130, 2373, 57, 67] },
        { type: "video", file: "animation/game/game1.mp4", box: [231, 2373, 59, 67] },
      ],
    },
    {
      name: "งาน 3D",
      layout: "animation",
      scale: 76,
      canvas: [440, 2120],
      controls: false,
      items: [
        { type: "head", box: [120, 30, 200, 48], text: "3 D" },
        { type: "text", box: [16, 152, 154, 120], text: "3D character mascot (Bale) ปั้นโมเดลด้วย Blender" },
        { type: "image", file: "3d/mk/p1_main.png", box: [178, 100, 150, 136] },
        { type: "image", file: "3d/mk/p1_r1.png", box: [336, 100, 74, 52] },
        { type: "image", file: "3d/mk/p1_r2.png", box: [336, 158, 74, 48] },
        { type: "image", file: "3d/mk/p1_r3.png", box: [336, 212, 74, 62] },
        { type: "image", file: "3d/mk/p1_b1.PNG", box: [172, 244, 78, 74] },
        { type: "image", file: "3d/mk/p1_b2.PNG", box: [254, 244, 76, 74] },
        { type: "video", file: "3d/game1/Video Project 14.mp4", box: [66, 370, 354, 148] },
        { type: "head", box: [16, 536, 166, 40], text: "3 D game" },
        { type: "text", box: [16, 594, 162, 92], text: "เกม จะให้ผู้เล่นที่รับบทเป็น “เด็กดื้อยา” ผู้เล่นจะต้องไขปริศนาต่างๆ เช่น หากุญแจมาเปิดกล่องแล้วในกล่องก็มีของมาไขปริศนาเพิ่มอีกเพื่อที่ผู้เล่นจะออกจากที่นี้ \n3 D game" },
        { type: "video", file: "3d/game1/ghost1.mp4", box: [186, 532, 96, 86] },
        { type: "video", file: "3d/game1/ghost2.mp4", box: [290, 532, 110, 86] },
        { type: "video", file: "3d/game1/boy_run.mp4", box: [182, 628, 122, 116] },
        { type: "image", file: "3D/game1/g_r1.png", box: [310, 628, 56, 56] },
        { type: "image", file: "3D/game1/g_r2.png", box: [370, 628, 56, 56] },
        { type: "image", file: "3D/game1/g_r3.png", box: [310, 688, 56, 56] },
        { type: "image", file: "3D/game1/g_r4.png", box: [370, 688, 56, 56] },
        { type: "head", box: [54, 796, 198, 40], text: "3 D model" },
        { type: "text", box: [18, 844, 160, 108], text: "งานออกแบบตัวละคร Original Character เพื่อนำไปสร้างเกม" },
        { type: "image", file: "3d/pp/m1_face.png", box: [182, 854, 80, 74] },
        { type: "image", file: "3d/pp/m1_tpose.png", box: [266, 774, 114, 154] },
        { type: "image", file: "3d/pp/m1_turn.png", box: [60, 936, 198, 92] },
        { type: "image", file: "3d/pp/m1_art.png", box: [266, 936, 78, 92] },
        { type: "head", box: [16, 1068, 130, 32], text: "3 D model" },
        { type: "image", file: "3d/pp/m2_a1.png", box: [14, 1104, 48, 72] },
        { type: "image", file: "3d/pp/m2_a2.png", box: [64, 1104, 48, 72] },
        { type: "image", file: "3d/pp/m2_a3.png", box: [114, 1104, 48, 72] },
        { type: "image", file: "3d/pp/m2_a4.png", box: [164, 1094, 54, 82] },
        { type: "text", box: [32, 1184, 170, 36], text: "งานออกแบบตัวละคร Original Character NPC เพื่อนำไปสร้างเกม" },
        { type: "head", box: [274, 1068, 130, 32], text: "3 D model" },
        { type: "image", file: "3d/model/m2_b1.png", box: [224, 1098, 52, 78] },
        { type: "image", file: "3d/model/m2_b2.png", box: [278, 1104, 46, 72] },
        { type: "image", file: "3d/model/m2_b3.png", box: [326, 1104, 46, 72] },
        { type: "image", file: "3d/model/m2_b4.png", box: [374, 1104, 50, 72] },
        { type: "text", box: [250, 1184, 160, 36], text: "งานปั้นตัวละคร Usagi ในการ์ตูนเรื่อง Chiikawa ในใส่ชุดในธีมหุ่นยนต์" },
        { type: "head", box: [100, 1264, 240, 40], text: "3 D model" },
        { type: "image", file: "3D/model/env_carousel_1.png", box: [36, 1320, 180, 96] },
        { type: "image", file: "3D/model/env_carousel_2.png", box: [224, 1320, 180, 96] },
        { type: "image", file: "3D/model/env_carousel_wip.png", box: [140, 1432, 160, 104] },
        { type: "image", file: "3D/model/env_shop_1.png", box: [42, 1554, 178, 126] },
        { type: "image", file: "3D/model/env_shop_2.png", box: [230, 1546, 174, 138] },
        { type: "image", file: "3D/model/env_shrine_1.png", box: [74, 1702, 98, 72] },
        { type: "image", file: "3D/model/env_shrine_2.png", box: [54, 1782, 126, 86] },
        { type: "image", file: "3D/model/env_shrine_3.png", box: [194, 1704, 198, 160] },
      ],
    },
  ],

    ACTIVITIES: [
    {
      title: "ชื่อกิจกรรมที่ 1",
      text: "รายละเอียดกิจกรรม / ปี พ.ศ.",
      images: ["act1_cert.png", "act1_a.png", "act1_b.png"],
    },
    {
      title: "ชื่อกิจกรรมที่ 2",
      text: "รายละเอียดกิจกรรม / ปี พ.ศ.",
      images: ["act2_cert.png", "act2_a.png", "act2_b.png"],
    },
  ],


  SKILLS: [
    { name: "Blender", level: 70 },
    { name: "Procreate", level: 90 },
    { name: "Maya", level: 50 },
    { name: "After Effects", level: 60 },
    { name: "Unity", level: 55 },
  ],

  CONTACT_IMAGE: "me.png",
  CONTACTS: {
    instagram: {
      link: "https://www.instagram.com/hi_it_me_bale?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==",
      images: ["ig1.png", "ig2.png", "ig3.png", "ig4.png", "ig5.png"],
    },
    tiktok: {
      link: "https://www.tiktok.com/@hi.it.me.bale?is_from_webapp=1&sender_device=pc",
      images: ["tt1.png", "tt2.png", "tt3.png", "tt4.png", "tt5.png"],
    },
  },
};

// =====================================================================
//  ฟังก์ชันแปลงลิงก์ข้อความ (เหมือนตัวกรอง _rich ใน app.py)
// =====================================================================
function esc(s) {
  return String(s).replace(/[&<>"']/g, m => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

function richText(text) {
  const re = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>"]+)/g;
  let s = String(text), out = '', pos = 0, m;
  while ((m = re.exec(s)) !== null) {
    out += esc(s.slice(pos, m.index));
    let label = m[1], url = m[2], bare = m[3];
    if (bare) {
      url = bare;
      const low = url.toLowerCase();
      label = low.includes("tiktok.com") ? "ดูผลงานบน TikTok"
            : low.includes("instagram.com") ? "ดูผลงานบน Instagram"
            : low.includes("youtu") ? "ดูผลงานบน YouTube"
            : "เปิดลิงก์ดูผลงาน";
    }
    out += `<a class="tl" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
    pos = re.lastIndex;
  }
  return out + esc(s.slice(pos));
}

// =====================================================================
//  สร้างโครงสร้าง HTML ทั้งหมดจาก CONFIG (แทน Jinja2 Template)
// =====================================================================
function renderSite() {
  // หน้า 1
  document.getElementById('world').style.setProperty('--bg-main', `url('static/${CONFIG.BG_MAIN}')`);
  const hv = document.getElementById('hero-video');
hv.src = `static/${CONFIG.HERO_VIDEO}`;
hv.load();

  document.getElementById('hero-title').textContent = CONFIG.HERO_TITLE;
  document.getElementById('hero-subtitle').textContent = CONFIG.HERO_SUBTITLE;

  // หน้า 2
  const about = document.getElementById('about');
  about.style.setProperty('--sw', CONFIG.ABOUT_WIDTH);
  about.style.setProperty('--sh', CONFIG.ABOUT_HEIGHT);
  document.getElementById('about-back').src = `static/${CONFIG.ABOUT_BACK}`;
  let stageHtml = '';
  CONFIG.ABOUT_FLOATS.forEach((s, i) => {
    const spd = s.speed ?? (6 + (i * 1.3) % 4);
    const dl = -((i * 1.7) % 6);
    stageHtml += `<img class="stk" src="static/${s.image}" alt="" style="--d:${spd}s;--dl:${dl}s" onerror="this.style.display='none'">`;
  });
  stageHtml += `<img class="cardimg" src="static/${CONFIG.ABOUT_CARD.image}" alt="" style="--x:${CONFIG.ABOUT_CARD.x}%;--y:${CONFIG.ABOUT_CARD.y}%;--w:${CONFIG.ABOUT_CARD.width}cqw" onerror="this.style.display='none'">`;
  if (CONFIG.ABOUT_ICONS) {
    stageHtml += `<img class="iconsimg" src="static/${CONFIG.ABOUT_ICONS.image}" alt="" style="--x:${CONFIG.ABOUT_ICONS.x}%;--y:${CONFIG.ABOUT_ICONS.y}%;--w:${CONFIG.ABOUT_ICONS.width}cqw" onerror="this.style.display='none'">`;
  }
  stageHtml += `<div class="notepad" style="--x:${CONFIG.ABOUT_NOTE.x}%;--y:${CONFIG.ABOUT_NOTE.y}%">${esc(CONFIG.ABOUT_TEXT)}</div>`;
  document.getElementById('about-stage').innerHTML = stageHtml;

  // หน้า 3 & เมนูดาว
  document.getElementById('vj1').src = `static/${CONFIG.JOURNEY_VIDEO_LOOP}`;
  document.getElementById('vj2').src = `static/${CONFIG.JOURNEY_VIDEO_GO}`;
  document.getElementById('journey').textContent = CONFIG.JOURNEY_TEXT;

  const starsEl = document.getElementById('stars');
  if (CONFIG.BG_STARS) starsEl.classList.add('own');
  starsEl.style.setProperty('--bg-stars', `url('static/${CONFIG.BG_STARS || CONFIG.BG_MAIN}')`);
  const mapEl = document.getElementById('stars-map');
  [['works', 'n1'], ['activities', 'n2'], ['skills', 'n3'], ['contacts', 'n4']].forEach(([key, cls]) => {
    const act = key === 'skills' ? 'goHome()' : `openView('${key}')`;
    mapEl.insertAdjacentHTML('beforeend',
      `<button class="node ${cls}" onclick="${act}"><span class="star"></span><span class="menu-label">${esc(CONFIG.MENU_NAMES[key])}</span></button>`);
  });

  // พื้นหลังหน้าย่อย
  ['works', 'activities', 'skills', 'contacts'].forEach(k => {
    document.getElementById(`v-${k}`).style.setProperty('--bg', `url('static/${CONFIG.BG_VIEWS[k]}')`);
  });

  // หน้าผลงาน
  const tabsEl = document.getElementById('works-tabs');
  const catsEl = document.getElementById('works-cats');
  CONFIG.WORK_CATEGORIES.forEach((cat, idx) => {
    tabsEl.insertAdjacentHTML('beforeend',
      `<button class="tab${idx === 0 ? ' on' : ''}" onclick="tab(${idx})">${esc(cat.name)}</button>`);

    let bodyHtml = '';
    if (cat.layout === 'board') {
      const imgs = cat.images || [];
      let frames = [0, 1, 2].map(k =>
        `<div class="bframe f${k + 1}">${imgs[k] ? `<img src="static/${imgs[k]}" alt="" onerror="this.remove()">` : ''}</div>`).join('');
      let more = imgs.length > 3
        ? `<div class="bmore">${imgs.slice(3).map(im => `<img src="static/${im}" alt="" onerror="this.remove()">`).join('')}</div>`
        : '';
      bodyHtml = `<div class="board"><div class="btitle"><h2>${esc(cat.title)}</h2><p>${esc(cat.text)}</p></div>${frames}</div>${more}`;
    } else if (cat.layout === 'digital') {
      const gal = cat.gallery || [];
      let gHtml = '';
      for (let k = 0; k < 9; k++) {
        const im = gal[k] || '';
        gHtml += im ? `<div class="s g g${k + 1}"><img src="static/${im}" alt="" onerror="this.parentElement.classList.add('empty');this.remove()"></div>`
                    : `<div class="s g g${k + 1} empty"></div>`;
      }
      let pHtml = (cat.pieces || []).slice(0, 4).map((it, i) => {
        const imgs = it.images || [];
        const pair = imgs.length > 1 ? ' pair' : '';
        return `<div class="s b it it${i + 1}${pair}">${imgs.map(im => `<img src="static/${im}" alt="" onerror="this.remove()">`).join('')}</div>
                <p class="dcap cap${i + 1}">${esc(it.caption || '')}</p>`;
      }).join('');
      bodyHtml = `<div class="dg" style="--dgw:${cat.scale || 76}%">
        <h2 class="dh dh1">${esc(cat.head1 || '')}</h2>
        ${cat.text1 ? `<p class="dtext dtext1">${esc(cat.text1)}</p>` : ''}
        ${gHtml}
        <h2 class="dh dh2">${esc(cat.head2 || '')}</h2>
        <p class="dtext">${esc(cat.text2 || '')}</p>
        ${cat.title2 ? `<h2 class="dh dtitle2">${esc(cat.title2)}</h2>` : ''}
        <div class="s b big${cat.big ? '' : ' empty'}">${cat.big ? `<img src="static/${cat.big}" alt="" onerror="this.remove()">` : ''}</div>
        ${pHtml}
      </div>`;
    } else if (cat.layout === 'animation') {
      const cv = cat.canvas || [440, 1830];
      const itemsHtml = (cat.items || []).map(it => {
        const b = it.box || [0, 0, 10, 10];
        const pos = `--l:${(b[0] / cv[0] * 100).toFixed(3)}%;--t:${(b[1] / cv[1] * 100).toFixed(3)}%;--w:${(b[2] / cv[0] * 100).toFixed(3)}%;--h:${(b[3] / cv[1] * 100).toFixed(3)}%`;
        const t = it.type || 'text';
        const f = it.file || '';
        const fit = it.fit || 'cover';
        const hasCtrl = it.controls ?? cat.controls;

        if (t === 'image' && it.href) {
          return `<div class="s${f ? '' : ' empty'}" data-t="IMAGE" style="${pos}">${f ? `<a class="ilink" href="${esc(it.href)}" target="_blank" rel="noopener" title="${esc(it.label || 'กดเพื่อเปิดช่องทาง')}"><img class="m ${fit}" src="static/${f}" alt="" loading="lazy" onerror="this.parentElement.parentElement.classList.add('empty');this.parentElement.remove()"></a>` : ''}</div>`;
        } else if (it.link || t === 'link') {
          const isImg = f && !/\.(mp4|webm|mov)$/i.test(f);
          return `<div class="s" style="${pos}"><a class="mlink" href="${esc(it.link || '#')}" target="_blank" rel="noopener">${isImg ? `<img class="m ${fit}" src="static/${f}" alt="" loading="lazy">` : ''}<span class="dplay"><span class="dp-ico">▶</span><span>${esc(it.label || 'เปิดดูคลิป')}</span></span></a></div>`;
        } else if (t === 'video' || t === 'image') {
          if (t === 'video') {
            return `<div class="s${f ? '' : ' empty'}" data-t="VIDEO" style="${pos}">${f ? `<video class="m ${fit}" data-src="static/${f}"${it.sound ? '' : ' muted'}${it.sound || it.controls ? ' data-manual="1"' : ''} loop playsinline preload="metadata"${hasCtrl ? ' controls' : ''}></video>${hasCtrl ? '' : `<span class="snd-badge" aria-hidden="true">${it.sound ? '🔊' : '🔇'}</span>`}` : ''}</div>`;
          }
          return `<div class="s${f ? '' : ' empty'}" data-t="IMAGE" style="${pos}">${f ? `<img class="m ${fit}" src="static/${f}" alt="" loading="lazy" onerror="this.parentElement.classList.add('empty');this.remove()">` : ''}</div>`;
        }
        return `<div class="at${t === 'head' ? ' h' : ''} ${it.align || 'center'}" style="${pos}">${richText(it.text || '')}</div>`;
      }).join('');
      bodyHtml = `<div class="an" style="--anw:${cat.scale || 76}%;--ar:${cv[0]} / ${cv[1]}">${itemsHtml}</div>`;
    } else {
      const works = cat.works || [];
      bodyHtml = works.length ? works.map(w => {
        const imgs = w.images || [];
        return `<div class="work"><div><h2>${esc(w.title)}</h2><p style="line-height:1.7">${esc(w.text)}</p></div>
          <div class="shots">${imgs.map(im => `<figure><img src="static/${im}" alt="" onerror="this.classList.add('missing')"></figure>`).join('')}</div></div>`;
      }).join('') : `<div class="empty">ยังไม่มีผลงานในหมวดนี้</div>`;
    }
    catsEl.insertAdjacentHTML('beforeend', `<div class="cat${idx === 0 ? ' on' : ''}">${bodyHtml}</div>`);
  });

  // กิจกรรม
  document.getElementById('slides').innerHTML = CONFIG.ACTIVITIES.map(a =>
    `<div class="slide"><div><h2>${esc(a.title)}</h2><p>${esc(a.text)}</p></div>
      <div class="pics">${a.images.map(im => `<figure><img src="static/${im}" alt="" onerror="this.classList.add('missing')"></figure>`).join('')}</div></div>`
  ).join('');

  // ความสามารถ
  document.getElementById('skills-title').textContent = CONFIG.MENU_NAMES.skills;
  document.getElementById('skills-list').innerHTML = CONFIG.SKILLS.map(s =>
    `<div>${esc(s.name)}</div><div class="bar"><i style="width:${s.level}%"></i></div>`
  ).join('');

  // ช่องทางติดต่อ
  const ig = CONFIG.CONTACTS.instagram, tt = CONFIG.CONTACTS.tiktok;
  const rollFigs = arr => [...arr, ...arr].map(im => `<figure><img src="static/${im}" alt="" onerror="this.classList.add('missing')"></figure>`).join('');
  document.getElementById('contacts-box').innerHTML = `
    <div class="ico" id="ico-instagram" onclick="pick('instagram')">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="#fff"/></svg>
      <a href="${esc(ig.link)}" target="_blank" rel="noopener">เปิด Instagram</a>
      <div class="strip up" hidden><div class="roll" style="--n:${ig.images.length}">${rollFigs(ig.images)}</div></div>
    </div>
    <img class="avatar" src="static/${CONFIG.CONTACT_IMAGE}" alt="" onerror="this.style.background='#ffffff22'">
    <div class="ico" id="ico-tiktok" onclick="pick('tiktok')">
      <svg viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="12" r="11" fill="#000"/><path d="M13 6v8.2a2.2 2.2 0 1 1-2-2.2v-2a4.2 4.2 0 1 0 4 4.2V10a5 5 0 0 0 3 1V9a3 3 0 0 1-3-3z"/></svg>
      <a href="${esc(tt.link)}" target="_blank" rel="noopener">เปิด TikTok</a>
      <div class="strip down" hidden><div class="roll" style="--n:${tt.images.length}">${rollFigs(tt.images)}</div></div>
    </div>`;
}

// =====================================================================
//  ระบบโต้ตอบทั้งหมด (เหมือนใน app.py เดิม)
// =====================================================================
renderSite();

let cur = null, idx = 0;
function updateSndGuide() {
  const g = document.getElementById('snd-guide'); if (!g) return;
  const worksOpen = document.getElementById('v-works').classList.contains('open');
  const activeCat = document.querySelector('#v-works .cat.on');
  const hasAnVid = activeCat && activeCat.querySelector('.an video:not([controls])');
  g.classList.toggle('show', Boolean(worksOpen && hasAnVid));
}
function openView(k) {
  cur = document.getElementById('v-' + k);
  cur.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (k === 'activities') { idx = 0; go(0); }
  updateSndGuide();
}
function closeView() {
  if (cur) { cur.classList.remove('open'); cur.scrollTop = 0; }
  cur = null; lock(); updateSndGuide();
  document.getElementById('menu').scrollIntoView();
}
function tab(i) {
  document.querySelectorAll('#v-works .tab').forEach((b, k) => b.classList.toggle('on', k === i));
  document.querySelectorAll('#v-works .cat').forEach((d, k) => d.classList.toggle('on', k === i));
  document.getElementById('v-works').scrollTop = 0;
  updateSndGuide();
}
function go(d) {
  const n = document.querySelectorAll('.slide').length;
  idx = Math.max(0, Math.min(n - 1, idx + d));
  document.getElementById('slides').style.transform = 'translateX(-' + idx * 100 + 'vw)';
}
function pick(name) {
  ['instagram', 'tiktok'].forEach(n => {
    const e = document.getElementById('ico-' + n), on = n === name;
    e.classList.toggle('on', on);
    e.querySelector('.strip').hidden = !on;
  });
}
document.addEventListener('keydown', e => {
  if (!cur) return;
  if (e.key === 'Escape') closeView();
  if (cur.id === 'v-activities') {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  }
});

const menuSec = document.getElementById('menu'), vj1 = document.getElementById('vj1'), vj2 = document.getElementById('vj2');
const starsEl = document.getElementById('stars');
function lock() {
  document.body.style.overflow = (cur || starsEl.classList.contains('open')) ? 'hidden' : '';
}
function finishJourney() {
  menuSec.classList.remove('playing'); menuSec.classList.add('done');
  starsEl.classList.add('open'); lock();
}
function goHome() {
  starsEl.classList.remove('open'); lock();
  menuSec.classList.remove('done', 'playing');
  vj2.pause(); vj2.currentTime = 0; vj2.classList.remove('on');
  if (vj1) { vj1.classList.remove('off'); const q = vj1.play(); if (q && q.catch) q.catch(() => {}); }
}
function startJourney() {
  menuSec.classList.add('playing'); if (vj1) vj1.classList.add('off');
  vj2.muted = !CONFIG.JOURNEY_SOUND;
  vj2.currentTime = 0; vj2.classList.add('on');
  const p = vj2.play(); if (p && p.catch) p.catch(finishJourney);
}
vj2.addEventListener('ended', finishJourney);
vj2.addEventListener('error', finishJourney);

const anIO = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) {
    if (!v.getAttribute('src')) v.src = v.dataset.src;
    if (!v.dataset.manual) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
  } else v.pause();
}), { rootMargin: '150px', threshold: 0.05 });

document.querySelectorAll('.an video').forEach(v => {
  anIO.observe(v);
  v.addEventListener('click', () => {
    if (!v.controls) {
      v.muted = !v.muted;
      const b = v.parentElement.querySelector('.snd-badge');
      if (b) b.textContent = v.muted ? '🔇' : '🔊';
    }
  });
});
