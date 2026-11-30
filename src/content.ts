/* Resolve public assets against the deploy base (works on GitHub Pages subpaths) */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;

export const person = {
  name: '胡灿',
  latin: 'HUCAN',
  handle: '@hucan',
  role: '艺术设计在读 · 产品 / 平面 / 三维',
  email: '3288345686@qq.com',
  location: '江西 · 南昌',
  school: '江西现代职业技术学院',
};

export const nav = [
  {label: '作品', en: 'Work', href: '#/work'},
  {label: '关于', en: 'About', href: '#/about'},
];

export const links = {
  email: `mailto:3288345686@qq.com`,
  resume: asset('/files/hucan-resume-2026.pdf'),
  resumeName: '胡灿-产品与平面设计-2026.pdf',
};

export const bio = [
  '做产品、平面与三维渲染。',
  '51 件作品，从界面到香氛器物，从海报到游戏道具。建模、渲染、版式，一个人收口。',
  '江西现代职业技术学院 · 艺术设计，2027 年 7 月毕业，找产品设计与平面设计的实习。',
];

/** 履历条，替代原版的媒体 logo 带，全部可核验。 */
export const honors = [
  {year: '2025', name: '江西省职业技能大赛', note: '产品艺术设计 · 团体三等奖' },
  {year: '2025', name: '第十五届「挑战杯」', note: '大学生创业计划竞赛 · 省级银奖' },
  {year: '2024–2025', name: '优秀学生干部', note: '连续两学年' },
  {year: '2025', name: '督教督学', note: '优秀主席' },
  {year: '2025', name: '高级互联网营销师', note: '职业证书' },
];

export const capabilities = [
  {
    n: '01',
    title: '三维建模与渲染',
    body: '3ds Max 建模、KeyShot 布光出图。25 件器物与香氛的材质、倒角、场景光都由我一个人做，省赛产品艺术设计团体三等奖里负责的就是这一段。',
    tag: '3ds Max · KeyShot',
  },
  {
    n: '02',
    title: '平面版式',
    body: '17 张海报、三折页、票券与画册。从网格、字号到出血线自己排，挑战杯省银奖负责的是项目视觉排版。',
    tag: 'Illustrator · Photoshop',
  },
  {
    n: '03',
    title: '界面设计',
    body: '活力帧 Runrun：6 页提案、18 个界面、一套颜色与图标规范。把运动数据和社交关系拆成两条动线。',
    tag: 'Illustrator · Figma',
  },
  {
    n: '04',
    title: '文创产品开发',
    body: '香氛 13 件、器物 12 件，从纹样考据、瓶型比例到礼盒结构，都能落到打样和成本。',
    tag: '文创 · 包装',
  },
];

export const experience = [
  {when: '2024.09 — 至今', what: '江西现代职业技术学院 · 艺术设计', note: '专科，2027 年 7 月毕业；主修版式、三维、界面、文创开发。'},
  {when: '2025', what: '江西省职业技能大赛 · 产品艺术设计', note: '高职组团体三等奖，负责产品三维建模与渲染输出。'},
  {when: '2025', what: '第十五届「挑战杯」江西省大学生创业计划竞赛', note: '省级银奖，负责文创产品设计与项目视觉排版。'},
  {when: '2025.09 — 至今', what: '学院督教督学 · 组织负责人', note: '统筹 50 余人；课堂督查、教务数据核对、学风复盘，牵头校级辩论赛。'},
  {when: '2024 — 2025', what: '荣誉与证书', note: '连续两学年优秀学生干部、学院重大项目任务贡献奖、高级互联网营销师。'},
];

export type CategoryKey = 'ui' | 'product' | 'scent' | 'poster' | 'prop';

export const categories: {key: CategoryKey | 'all'; label: string; en: string}[] = [
  {key: 'all', label: '全部', en: 'All'},
  {key: 'ui', label: 'UI 设计', en: 'Interface'},
  {key: 'product', label: '产品设计', en: 'Product'},
  {key: 'scent', label: '香氛器物', en: 'Scent'},
  {key: 'poster', label: '平面海报', en: 'Poster'},
  {key: 'prop', label: '三维道具', en: 'Props'},
];

export type Work = {
  slug: string;
  name: string;
  sub?: string;
  cat: CategoryKey;
  blurb: string;
  role: string;
  tools: string;
  project?: string;
  long?: boolean;
  featured?: boolean;
};

const T3D = '3ds Max · KeyShot · Photoshop';
const T2D = 'Illustrator · Photoshop';

export const works: Work[] = [
  // UI —— 活力帧 Runrun，6 页提案
  {slug: 'runrun-01', name: '活力帧 · 封面', sub: 'RUNRUN 01', cat: 'ui', blurb: '把运动社交的界面提案做成一本能翻的小册子。', role: '独立完成：信息架构、界面、视觉规范、提案排版', tools: 'Illustrator · Photoshop · Figma', featured: true, project: 'runrun'},
  {slug: 'runrun-02', name: '活力帧 · 项目背景', sub: 'RUNRUN 02', cat: 'ui', blurb: '先讲清楚为什么做，再放界面，顺序不能反。', role: '独立完成：调研梳理、文案结构', tools: 'Illustrator · Photoshop'},
  {slug: 'runrun-03', name: '活力帧 · 视觉规范', sub: 'RUNRUN 03', cat: 'ui', blurb: '紫色做底，膨胀色只给关键动作。', role: '独立完成：色彩、图标、字体规范', tools: 'Illustrator · Figma'},
  {slug: 'runrun-04', name: '活力帧 · 运动功能', sub: 'RUNRUN 04', cat: 'ui', blurb: '记录、路线、心率，一屏只做一件事。', role: '独立完成：功能界面与动线', tools: 'Illustrator · Figma'},
  {slug: 'runrun-05', name: '活力帧 · 社交功能', sub: 'RUNRUN 05', cat: 'ui', blurb: '排行榜、组队、动态，收进同一条动线。', role: '独立完成：社区界面与组件', tools: 'Illustrator · Figma'},
  {slug: 'runrun-06', name: '活力帧 · 界面总览', sub: 'RUNRUN 06', cat: 'ui', blurb: '十八个界面排开，检查节奏是不是一致。', role: '独立完成：界面总览与走查', tools: 'Illustrator · Photoshop'},

  // 产品
  {slug: 'cailuan', name: '彩峦', sub: 'CAILUAN', cat: 'product', blurb: '山峦做成水箱，出雾口就是山谷。', role: '独立完成：造型、材质、场景渲染', tools: T3D},
  {slug: 'miaoying', name: '喵影', sub: 'MIAOYING', cat: 'product', blurb: '猫耳台灯兼收纳，桌面只留一盏灯的位置。', role: '独立完成：造型、结构、渲染', tools: T3D},
  {slug: 'qiju', name: '栖居', sub: 'QIJU', cat: 'product', blurb: '床体藏下阅读、收纳与夜灯，一间房只占一张床。', role: '独立完成：结构、场景、渲染', tools: T3D},
  {slug: 'chengguang', name: '橙光', sub: 'CHENGGUANG', cat: 'product', blurb: '灯臂上挂笔筒，写字时伸手就够得到。', role: '独立完成：造型、材质、渲染', tools: T3D},
  {slug: 'qinggui', name: '清桂', sub: 'QINGGUI', cat: 'product', blurb: '六只小杯围着一壶，桂花落在青瓷釉面上。', role: '独立完成：器型、釉色、场景渲染', tools: T3D},
  {slug: 'yushan', name: '玉山', sub: 'YUSHAN', cat: 'product', blurb: '山水纹理压进随身器物，握感随山势起伏。', role: '独立完成：造型、纹理、渲染', tools: T3D},
  {slug: 'pipayu', name: '琵琶语', sub: 'PIPAYU', cat: 'product', blurb: '餐具收进琵琶形的盒子，打开就是一套席面。', role: '独立完成：造型、餐具配套、渲染', tools: T3D},
  {slug: 'fulu-tea', name: '福禄', sub: 'FULU / TEA', cat: 'product', blurb: '葫芦做炉身，煮茶时像捧着一小团火。', role: '独立完成：造型、材质、场景渲染', tools: T3D},
  {slug: 'liying', name: '荔影 · 唐韵', sub: 'LIYING', cat: 'product', blurb: '仕女、荔枝与团扇，做成可以随身带的挂饰。', role: '独立完成：造型、服饰细节、渲染、包装', tools: T3D, featured: true, project: 'liying'},
  {slug: 'mengyou', name: '萌友', sub: 'MENGYOU', cat: 'product', blurb: '行李箱长出猫耳朵，孩子愿意自己拖着走。', role: '独立完成：造型、结构、渲染', tools: T3D},
  {slug: 'jinshu', name: '锦书', sub: 'JINSHU', cat: 'product', blurb: '笔与尺卷进一册书，摊开就是案头工具台。', role: '独立完成：结构、纹样、渲染', tools: T3D},
  {slug: 'qingluan', name: '青鸾', sub: 'QINGLUAN', cat: 'product', blurb: '青花缠枝落在壶身，一壶四杯刚好一席。', role: '独立完成：器型、青花绘制、渲染', tools: T3D, featured: true},

  // 香氛
  {slug: 'jianhua', name: '剪华', sub: 'PAPER-CUT', cat: 'scent', blurb: '剪纸纹样镂进瓶身，光穿过时香影像窗花。', role: '独立完成：瓶型、纹样、渲染', tools: T3D},
  {slug: 'shierchen', name: '十二辰', sub: 'ZODIAC', cat: 'scent', blurb: '十二只兽首排成一列，像一支小小的仪仗队。', role: '独立完成：系列瓶型、陈列、渲染', tools: T3D},
  {slug: 'shuangzhui', name: '双锥', sub: 'HOURGLASS', cat: 'scent', blurb: '两只锥形玻璃瓶，一个立着，一个躺下。', role: '独立完成：瓶型、玻璃材质、渲染', tools: T3D},
  {slug: 'tianlu', name: '天禄', sub: 'PIXIU', cat: 'scent', blurb: '貔貅伏在瓶盖上，朱红礼盒压着金线。', role: '独立完成：瓶型、瑞兽、礼盒', tools: T3D},
  {slug: 'ranyun', name: '染韵', sub: 'TIE-DYE', cat: 'scent', blurb: '把扎染的晕边做进瓶身，每只花纹都不同。', role: '独立完成：纹样、瓶型、渲染', tools: T3D},
  {slug: 'yanjian', name: '檐间铃语', sub: 'EAVES', cat: 'scent', blurb: '瓶盖取自檐角，绿釉像一片刚落下的瓦。', role: '独立完成：瓶盖造型、釉色、渲染', tools: T3D},
  {slug: 'liuguang', name: '流光', sub: 'LACQUER', cat: 'scent', blurb: '大漆的月相印在磨砂瓶上，光一斜就变。', role: '独立完成：瓶身工艺、纹样、渲染', tools: T3D},
  {slug: 'fulu-scent', name: '福禄', sub: 'FULU / SCENT', cat: 'scent', blurb: '葫芦瓶配三只小葫芦，摆在茶席上像供果。', role: '独立完成：瓶型、礼盒、陈列', tools: T3D},
  {slug: 'pixie', name: '辟邪', sub: 'GUARDIAN', cat: 'scent', blurb: '辟邪纹样压在朱红瓶身，礼盒做成卷轴。', role: '独立完成：瓶型、纹样、礼盒', tools: T3D},
  {slug: 'dianlan', name: '钿兰', sub: 'MOTHER-OF-PEARL', cat: 'scent', blurb: '螺钿拼出一枝兰，黑瓶盖压住花心。', role: '独立完成：螺钿纹样、瓶型、渲染', tools: T3D},
  {slug: 'qingyi', name: '青漪', sub: 'AZURE', cat: 'scent', blurb: '青黛色的瓶排成一组，像水面上的涟漪。', role: '独立完成：系列瓶型、礼盒、陈列', tools: T3D},
  {slug: 'dingrui', name: '鼎瑞', sub: 'RITUAL DING', cat: 'scent', blurb: '透明鼎身装着蜡烛，烧到哪一层都看得见。', role: '独立完成：器物复刻、蜡腔结构、渲染', tools: T3D, featured: true, project: 'dingrui'},
  {slug: 'longfeng', name: '龙凤和鸣', sub: 'DRAGON & PHOENIX', cat: 'scent', blurb: '一龙一凤两只瓶，对放着才成一套。', role: '独立完成：对瓶造型、纹样、渲染', tools: T3D},

  // 海报
  {slug: 'sanzhe-a', name: '长沙三折页 · 正面', sub: 'CITY GUIDE', cat: 'poster', blurb: '把长沙的街巷、口味与方言折进一张纸。', role: '独立完成：内容编排、版式、图片处理', tools: T2D, long: true},
  {slug: 'sanzhe-b', name: '长沙三折页 · 反面', sub: 'CITY GUIDE', cat: 'poster', blurb: '反面留给路线与店铺，游客照着走就行。', role: '独立完成：信息图表、版式', tools: T2D, long: true},
  {slug: 'ticket-a', name: '音乐节入场券 · 正面', sub: 'TICKET / A', cat: 'poster', blurb: '票面留出打孔位，撕下来还能当书签。', role: '独立完成：票面版式、字体', tools: T2D, long: true},
  {slug: 'ticket-b', name: '音乐节入场券 · 背面', sub: 'TICKET / B', cat: 'poster', blurb: '背面印须知，字小，但一条不落。', role: '独立完成：信息排版、校对', tools: T2D, long: true},
  {slug: 'nezha', name: '哪吒', sub: 'NE ZHA', cat: 'poster', blurb: '重画哪吒的水与火，压成一张电影海报。', role: '独立完成：插画、标题字、版式', tools: T2D},
  {slug: 'tiantan', name: '天坛', sub: 'TIANTAN', cat: 'poster', blurb: '把天坛的轴线调成对称，蓝调压住朱红。', role: '独立完成：合成、调色、版式', tools: T2D},
  {slug: 'valentine', name: '情人节', sub: 'VALENTINE', cat: 'poster', blurb: '粉色做底，只留一句手写体的告白。', role: '独立完成：字体、版式', tools: T2D},
  {slug: 'mama-a', name: '我妈妈 · 一', sub: 'MY MOTHER / A', cat: 'poster', blurb: '把母亲的旧照片排成报纸，字与图各让一半。', role: '独立完成：采访整理、版式', tools: T2D, long: true},
  {slug: 'mama-b', name: '我妈妈 · 二', sub: 'MY MOTHER / B', cat: 'poster', blurb: '换一版图文比例，让照片自己说话。', role: '独立完成：版式、插画', tools: T2D, long: true},
  {slug: 'photo-expo', name: '呼吸摄影展', sub: 'HUXI / 2025', cat: 'poster', blurb: '雨夜人像做主图，标题压在人脸上。', role: '独立完成：合成、标题字、版式', tools: T2D},
  {slug: 'gugong', name: '故宫', sub: 'THE PALACE', cat: 'poster', blurb: '红墙与石狮做前景，故宫退到雾里。', role: '独立完成：合成、调色、版式', tools: T2D},
  {slug: 'fashion', name: 'IN THE MOOD', sub: 'S/S 2025', cat: 'poster', blurb: '春夏订货会，模特与留白各占一半。', role: '独立完成：版式、字体、图像处理', tools: T2D},
  {slug: 'arbor', name: '植树节', sub: 'ARBOR DAY', cat: 'poster', blurb: '树冠做成负形，留白处才是要种的树。', role: '独立完成：概念、插画、版式', tools: T2D},
  {slug: 'tengwang', name: '滕王阁', sub: 'TENGWANG PAVILION', cat: 'poster', blurb: '把楼阁抬到画面上方，江水在下面接住。', role: '独立完成：合成、调色、竖排标题', tools: T2D, featured: true},
  {slug: 'invite', name: '音乐节邀请函', sub: 'INVITATION', cat: 'poster', blurb: '唱片、手势与音符，拼成一张邀请函。', role: '独立完成：插画、信息、版式', tools: T2D, long: true},
  {slug: 'magazine', name: '校园音乐节画册', sub: 'ZINE / 2025', cat: 'poster', blurb: '两页对读，左边节目单，右边插画。', role: '独立完成：编辑、插画、版式', tools: T2D, featured: true, long: true},
  {slug: 'food', name: '油炸虾仁饭', sub: 'NEW MENU', cat: 'poster', blurb: '红油、白字、一只虾，夜市摊的亮度。', role: '独立完成：摄影后期、字体、版式', tools: T2D},

  // 道具
  {slug: 'bayonet', name: '刺刀', sub: 'BAYONET', cat: 'prop', blurb: '低模也要有重量，刀脊的高光不能断。', role: '独立完成：建模、贴图、渲染', tools: '3ds Max · KeyShot'},
  {slug: 'axe', name: '战斧', sub: 'AXE', cat: 'prop', blurb: '木柄与铁刃分开做旧，磨损方向要一致。', role: '独立完成：建模、贴图、渲染', tools: '3ds Max · KeyShot'},
  {slug: 'pistol', name: '手枪', sub: 'PISTOL', cat: 'prop', blurb: '粉白配色压住武器感，像一件玩具。', role: '独立完成：建模、贴图、渲染', tools: '3ds Max · KeyShot'},
];

export const selected = ['runrun-01', 'liying', 'dingrui', 'qingluan', 'tengwang', 'magazine'];

export const worksBySlug = Object.fromEntries(works.map((w) => [w.slug, w]));
export const workCount = (key: CategoryKey | 'all') =>
  key === 'all' ? works.length : works.filter((w) => w.cat === key).length;

export type Project = {
  slug: string;
  index: string;
  name: string;
  en: string;
  cat: CategoryKey;
  lead: string;
  cover: string;
  role: string;
  tools: string;
  period: string;
  overview: string;
  processTitle: string;
  processNote: string;
  process: {src: string; cap: string}[];
  result: {src: string; cap: string}[];
  review: string;
};

export const projects: Project[] = [
  {
    slug: 'runrun',
    index: '01',
    name: '活力帧',
    en: 'RUNRUN',
    cat: 'ui',
    lead: '把运动数据和社交关系放进同一套界面，跑步的人不用在两个 App 之间来回切。',
    cover: asset('/works/f/runrun-01.webp'),
    role: '独立完成：信息架构、界面设计、视觉规范、提案排版',
    tools: 'Illustrator、Photoshop、Figma',
    period: '课程项目',
    overview:
      '面向 18–35 岁的城市青年，把跑步、骑行、健身的记录和好友动态放到一个 App 里。市面上记录数据的产品不讲社交，讲社交的产品不认真记数据，用户只好两边都装。活力帧要解决的就是这个割裂：首页只回答“今天练了什么”，社交退到二级入口。',
    processTitle: '过程',
    processNote: '六页提案按“为什么做—怎么统一—怎么用—怎么排”推进，每一页只解决一个问题。',
    process: [
      {src: asset('/works/f/runrun-02.webp'), cap: '02 项目背景：用户分层与竞品缺口'},
      {src: asset('/works/f/runrun-03.webp'), cap: '03 视觉规范：颜色、图标、字体三张表'},
      {src: asset('/works/f/runrun-04.webp'), cap: '04 运动功能：记录、路线、心率'},
      {src: asset('/works/f/runrun-05.webp'), cap: '05 社交功能：排行榜与组队'},
    ],
    result: [
      {src: asset('/works/f/runrun-06.webp'), cap: '18 个界面总览'},
      {src: asset('/works/f/runrun-04.webp'), cap: '运动首页与心率详情'},
      {src: asset('/works/f/runrun-05.webp'), cap: '社区与组队界面'},
    ],
    review:
      '第一版把心率、路线、好友塞进同一屏，信息互相打架。第二版按“一屏一件事”重排，社交降级到二级入口，首页只留今日目标。下一版会补深色模式和无障碍对比度，并把图标从线性换成双色，弱化选项卡的边界。',
  },
  {
    slug: 'liying',
    index: '02',
    name: '荔影 · 唐韵',
    en: 'LIYING',
    cat: 'product',
    lead: '把唐代仕女、荔枝与团扇缩成一件能挂在包上的小器物。',
    cover: asset('/works/f/liying.webp'),
    role: '独立完成：造型、服饰与妆造细节、材质渲染、包装',
    tools: '3ds Max、KeyShot、Photoshop',
    period: '文创产品',
    overview:
      '景区文创店里，仕女形象大多停在平面印刷上，做成器物就容易变成廉价的旅游纪念品。这件挂饰把仕女的发髻、披帛和团扇拆成三个可看的层次，用比例和材质把它拉回“可以摆在案头”的物件，而不是钥匙扣。',
    processTitle: '同批研究',
    processNote: '同期做了三种器物方向：茶席、文具、挂饰。最后选挂饰，因为它最能测出造型的识别度。',
    process: [
      {src: asset('/works/f/jinshu.webp'), cap: '方向 A · 锦书：把工具收进一册书'},
      {src: asset('/works/f/qingluan.webp'), cap: '方向 B · 青鸾：青花与器型的关系'},
      {src: asset('/works/f/pipayu.webp'), cap: '方向 C · 琵琶语：把器物做成乐器'},
    ],
    result: [
      {src: asset('/works/f/liying.webp'), cap: '挂饰定妆图 · 正面'},
      {src: asset('/works/f/detail-liying-1.webp'), cap: '发髻、金冠与妆面'},
      {src: asset('/works/f/detail-liying-2.webp'), cap: '花灯、披帛与手部动作'},
    ],
    review:
      '仕女的脸做了四版，前三版都太像手办。最后把眉眼压低、下颌收窄，才有一点唐俑的钝感。下一版会把挂绳换成可拆结构，让它可以立在桌面，而不只是挂着。',
  },
  {
    slug: 'dingrui',
    index: '03',
    name: '鼎瑞',
    en: 'RITUAL DING',
    cat: 'scent',
    lead: '把青铜鼎的形制，做成一只能看见蜡烛燃烧的透明器皿。',
    cover: asset('/works/f/dingrui.webp'),
    role: '独立完成：器物复刻、蜡腔结构、材质渲染',
    tools: '3ds Max、KeyShot、Photoshop',
    period: '香氛器物',
    overview:
      '香薰蜡烛的容器大多是一次性玻璃杯，蜡烧到一半就看不见剩多少。鼎的形制自带礼器感：三足、双耳、一圈回纹。这版把鼎腹做成透明蜡腔，蜡体就是鼎身，烧到哪一层都看得见；三足落在木座上，蜡尽后换芯继续用。',
    processTitle: '同批研究',
    processNote: '同一批香氛里试了三种传统器型：鼎、辟邪、葫芦。鼎最难，因为三足要受力，蜡面还要平。',
    process: [
      {src: asset('/works/f/pixie.webp'), cap: '器型 A · 辟邪：纹样压瓶身'},
      {src: asset('/works/f/tianlu.webp'), cap: '器型 B · 天禄：瑞兽做瓶盖'},
      {src: asset('/works/f/longfeng.webp'), cap: '器型 C · 龙凤和鸣：对瓶成组'},
    ],
    result: [
      {src: asset('/works/f/dingrui.webp'), cap: '定妆图 · 侧 45°'},
      {src: asset('/works/f/detail-dingrui-1.webp'), cap: '双耳、蜡面与回纹细节'},
      {src: asset('/works/f/detail-dingrui-2.webp'), cap: '三足、玻璃厚度与木座'},
    ],
    review:
      '第一版用磨砂材质，蜡面看不清，等于丢掉了“看得见燃烧”这个意思。第二版改全透明，把回纹刻在侧壁上，靠光斜过来才显形。下一版会把三足做成可拆的铝件，解决清洗和换芯。',
  },
];

export const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

export const about = {
  intro:
    '我是胡灿，江西现代职业技术学院艺术设计专业在读，2027 年 7 月毕业。做产品造型与三维渲染，也做平面版式和界面。习惯先把结构想清楚再动手：一个器物要先能站住、能开合、能清洗，然后才谈纹样好不好看。',
  skills: [
    {name: 'Photoshop', level: '熟练', note: '合成、修图、海报后期'},
    {name: 'Illustrator', level: '熟练', note: '版式、字体、图标、画册'},
    {name: '3ds Max', level: '熟练', note: '产品建模、倒角、结构拆分'},
    {name: 'KeyShot Studio', level: '熟练', note: '布光、材质、场景出图'},
    {name: 'Figma', level: '掌握', note: '界面、组件、走查'},
    {name: 'Office / PowerPoint', level: '熟练', note: '提案、数据整理与输出'},
  ],
  team:
    '2025 年 9 月起在学院督教督学做组织负责人，统筹 50 余人：拆岗位职责、定工作流程、做课堂督查与教务数据核对，也牵头筹备校级辩论赛。这段经历给我的不是头衔，是把一件事拆成可交付步骤的习惯。',
};

export const faceZh: Record<string, string> = {
  chill: '放松',
  'watching you': '盯着你',
  suspicious: '怀疑',
  goofy: '鬼脸',
  startled: '吓一跳',
  cackling: '大笑',
  unconvinced: '不服',
  innocent: '无辜',
  smug: '得意',
  'seeing stars': '眼冒金星',
  'being squeezed': '被捏住',
  OW: '疼',
  pinched: '被掐',
};

/**
 * Every expression is registered to the same 2:3 bust framing, padded to a
 * square, so they swap in place. A file that fails to load falls back to the base face
 * (a missing grab face falls back to g_grimace).
 */
export const faces = {
  base: {src: asset('/faces/base.webp'), mood: 'chill'},
  l_left: {src: asset('/faces/l_left.webp'), mood: 'watching you'},
  l_right: {src: asset('/faces/l_right.webp'), mood: 'watching you'},
  x_cross: {src: asset('/faces/x_cross.webp'), mood: 'suspicious'},
  x_tongue: {src: asset('/faces/x_tongue.webp'), mood: 'goofy'},
  x_shock: {src: asset('/faces/x_shock.webp'), mood: 'startled'},
  x_laugh: {src: asset('/faces/x_laugh.webp'), mood: 'cackling'},
  x_skeptic: {src: asset('/faces/x_skeptic.webp'), mood: 'unconvinced'},
  x_whistle: {src: asset('/faces/x_whistle.webp'), mood: 'innocent'},
  x_smug: {src: asset('/faces/x_smug.webp'), mood: 'smug'},
  x_dizzy: {src: asset('/faces/x_dizzy.webp'), mood: 'seeing stars'},
  g_grimace: {src: asset('/faces/g_grimace.webp'), mood: 'being squeezed'},
  g_ouch: {src: asset('/faces/g_ouch.webp'), mood: 'OW'},
  g_squish: {src: asset('/faces/g_squish.webp'), mood: 'pinched'},
} as const;

export type FaceKey = keyof typeof faces;

/** Faces dealt at random when a stretch is let go. */
export const releaseFaces: FaceKey[] = ['x_tongue', 'x_laugh', 'x_skeptic', 'x_whistle', 'x_smug', 'x_cross'];

/** Landmarks measured on the prepared faces (2:3 busts padded to square). */
export const rig = {
  disc: {x: 0.5, y: 0.58, r: 0.41},
  nose: {x: 0.5, y: 0.525, r: 0.045},
  cheeks: [
    {x: 0.345, y: 0.55},
    {x: 0.655, y: 0.55},
  ],
  face: {x: 0.5, y: 0.52, rx: 0.2, ry: 0.19},
  hairLine: 0.3,
  sides: 0.21,
};

/* Real pixel dimensions, so every thumbnail keeps its own proportion */
export const dims: Record<string, [number, number]> = {
  'runrun-01': [3508, 2480],
  'runrun-02': [3508, 2480],
  'runrun-03': [3508, 2480],
  'runrun-04': [3508, 2480],
  'runrun-05': [3508, 2480],
  'runrun-06': [3508, 2480],
  'cailuan': [1773, 1330],
  'miaoying': [1773, 1330],
  'qiju': [1773, 1330],
  'chengguang': [1773, 1330],
  'qinggui': [1773, 1330],
  'yushan': [1773, 1330],
  'pipayu': [1773, 1330],
  'fulu-tea': [1773, 1330],
  'liying': [1773, 1330],
  'mengyou': [1773, 1330],
  'jinshu': [1773, 1330],
  'qingluan': [1773, 1330],
  'jianhua': [1773, 1330],
  'shierchen': [1773, 1330],
  'shuangzhui': [1773, 1330],
  'tianlu': [1773, 1330],
  'ranyun': [1773, 1330],
  'yanjian': [1773, 1330],
  'liuguang': [1773, 1330],
  'fulu-scent': [1773, 1330],
  'pixie': [1773, 1330],
  'dianlan': [1773, 1330],
  'qingyi': [1773, 1330],
  'dingrui': [1773, 1330],
  'longfeng': [1773, 1330],
  'sanzhe-a': [4961, 3508],
  'sanzhe-b': [4961, 3508],
  'ticket-a': [1890, 827],
  'ticket-b': [1890, 827],
  'nezha': [3508, 4961],
  'tiantan': [4370, 6378],
  'valentine': [2480, 3508],
  'mama-a': [4961, 3508],
  'mama-b': [4916, 3455],
  'photo-expo': [2480, 3508],
  'gugong': [4370, 6378],
  'fashion': [2480, 3508],
  'arbor': [2480, 3508],
  'tengwang': [4370, 6378],
  'invite': [3508, 2480],
  'magazine': [6732, 4961],
  'food': [2480, 3508],
  'bayonet': [1212, 649],
  'axe': [1212, 649],
  'pistol': [1212, 649],
};



