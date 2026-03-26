const state = {
  portal: "system",
  page: "subjects",
  subjectTab: "public",
  selectedMajorKey: "\u88c5\u5907\u5236\u9020\u5927\u7c7b|\u673a\u68b0\u7c7b",
  selectedTextbookId: "tb-1",
  selectedSchoolTextbookId: "stb-1",
  selectedKnowledgeView: "graph",
  selectedSchoolKnowledgeView: "graph",
  selectedKnowledgeSubjectId: "math",
  selectedSchoolKnowledgeSubjectId: "math",
  selectedClassId: "class-1",
  classPageMode: "list",
  selectedStudentClassId: "class-1",
  selectedQuestionSubjectId: "math",
  selectedPaperIds: [],
  questionSideView: "chapter",
  expandedQuestionKnowledgeNodes: {
    "qk-1": true,
    "qk-1-1": true,
    "qk-2": true,
  },
  selectedQuestionTextbook: "楂樻暀鐗?2024",
  questionTextbookDropdownOpen: false,
  questionFilters: {
    status: "鍏ㄩ儴",
    type: "鍏ㄩ儴",
    difficulty: "鍏ㄩ儴",
    category: "鍏ㄩ儴",
  },
  subjectFilters: {
    keyword: "",
    status: "鍏ㄩ儴",
    category: "鍏ㄩ儴",
    major: "鍏ㄩ儴",
    courseKeyword: "",
    categoryKeyword: "",
  },
  textbookFilters: {
    keyword: "",
    status: "鍏ㄩ儴",
    subjectType: "鍏ㄩ儴",
  },
  tagFilters: {
    groupKeyword: "",
    itemKeyword: "",
  },
  paperFilters: {
    keyword: "",
  },
  knowledgeFilters: {
    term: "",
    subjectTerm: "",
  },
  knowledgeSearch: {
    matches: [],
    activeIndex: -1,
  },
  chapterFilters: {
    term: "",
  },
  chapterSearch: {
    matches: [],
    activeIndex: -1,
  },
  selectedQuestionIds: [],
  paperDraftTags: [],
  expandedKnowledgeNodes: {
    k1: true,
    k2: true,
    nk1: true,
    nk2: true,
    sk1: true,
  },
  expandedChapterNodes: {
    c1: true,
    c2: true,
    s1: true,
    s2: true,
    n1: true,
    sc1: true,
    sc2: true,
  },
  highlightedChapterId: "",
  highlightedKnowledgeId: "",
  selectedTagGroupId: "tg-1",
  modal: null,
  modalContext: null,
  toasts: [],
};

const app = document.getElementById("app");

const subjectTree = [
  {
    id: "public",
    name: "\u516c\u5171\u8bfe",
    type: "group",
    description: "\u9762\u5411\u6240\u6709\u5b66\u6821\u5171\u4eab\u7684\u901a\u8bc6\u5b66\u79d1\uff0c\u6559\u6750\u4e0e\u77e5\u8bc6\u70b9\u7edf\u4e00\u6c89\u6dc0\u3002",
    children: [
      { id: "cn", name: "璇枃", type: "subject", status: "鍚敤", textbooks: 12, knowledge: 268 },
      { id: "math", name: "鏁板", type: "subject", status: "鍚敤", textbooks: 16, knowledge: 312 },
      { id: "eng", name: "鑻辫", type: "subject", status: "鍚敤", textbooks: 14, knowledge: 295 },
      { id: "pol", name: "鎬濇兂鏀挎不", type: "subject", status: "鍚敤", textbooks: 7, knowledge: 118 },
      { id: "his", name: "鍘嗗彶", type: "subject", status: "鍚敤", textbooks: 9, knowledge: 156 },
      { id: "geo", name: "鍦扮悊", type: "subject", status: "鍚敤", textbooks: 9, knowledge: 148 },
      { id: "phy", name: "鐗╃悊", type: "subject", status: "鍚敤", textbooks: 10, knowledge: 201 },
      { id: "chem", name: "鍖栧", type: "subject", status: "鍚敤", textbooks: 10, knowledge: 184 },
      { id: "bio", name: "鐢熺墿", type: "subject", status: "鍚敤", textbooks: 8, knowledge: 143 },
    ],
  },
  {
    id: "major",
    name: "\u4e13\u4e1a\u8bfe",
    type: "group",
    description: "\u6309\u6280\u8003\u5927\u7c7b - \u4e13\u4e1a - \u79d1\u76ee\u9010\u5c42\u7ef4\u62a4\uff0c\u5b66\u6821\u7aef\u53ea\u505a\u542f\u505c\u4e0e\u4f7f\u7528\u914d\u7f6e\u3002",
    children: [
      {
        id: "major-zbzz",
        name: "\u6280\u8003\u5927\u7c7b\uff1a\u88c5\u5907\u5236\u9020\u5927\u7c7b",
        type: "category",
        children: [
          {
            id: "major-machine",
            name: "涓撲笟锛氭満姊扮被",
            type: "major",
            children: [
              { id: "machine-drawing", name: "鏈烘鍒跺浘", type: "subject", status: "鍚敤", textbooks: 5, knowledge: 96 },
              { id: "machine-basic", name: "鏈烘鍩虹", type: "subject", status: "鍚敤", textbooks: 4, knowledge: 84 },
              { id: "tolerance", name: "\u6781\u9650\u914d\u5408\u4e0e\u6280\u672f\u6d4b\u91cf", type: "subject", status: "\u542f\u7528", textbooks: 3, knowledge: 52 },
              { id: "machining-tech", name: "\u673a\u68b0\u52a0\u5de5\u6280\u672f", type: "subject", status: "\u542f\u7528", textbooks: 4, knowledge: 68 },
            ],
          },
          {
            id: "major-cnc",
            name: "\u4e13\u4e1a\uff1a\u6570\u63a7\u6280\u672f\u5e94\u7528",
            type: "major",
            children: [
              { id: "cnc-mill", name: "\u6570\u63a7\u94e3\u5e8a\u7f16\u7a0b\u4e0e\u64cd\u4f5c", type: "subject", status: "\u542f\u7528", textbooks: 3, knowledge: 58 },
              { id: "cnc-lathe", name: "\u6570\u63a7\u8f66\u5e8a\u7f16\u7a0b\u4e0e\u64cd\u4f5c", type: "subject", status: "\u542f\u7528", textbooks: 3, knowledge: 61 },
              { id: "metal-basic", name: "閲戝睘鍔犲伐鍩虹", type: "subject", status: "鍚敤", textbooks: 2, knowledge: 43 },
              { id: "benchwork", name: "\u94b3\u5de5\u52a0\u5de5\u6280\u672f", type: "subject", status: "\u542f\u7528", textbooks: 2, knowledge: 39 },
            ],
          },
          {
            id: "major-mecha-tech",
            name: "\u4e13\u4e1a\uff1a\u673a\u68b0\u5236\u9020\u6280\u672f",
            type: "major",
            children: [
              { id: "electrical-skill", name: "\u7535\u5de5\u7535\u5b50\u6280\u672f\u4e0e\u6280\u80fd", type: "subject", status: "\u542f\u7528", textbooks: 3, knowledge: 47 },
              { id: "hydraulic", name: "\u6db2\u538b\u4e0e\u6c14\u538b\u4f20\u52a8", type: "subject", status: "\u542f\u7528", textbooks: 2, knowledge: 35 },
            ],
          },
          {
            id: "major-smart",
            name: "涓撲笟锛氭櫤鑳借澶囪繍琛屼笌缁存姢",
            type: "major",
            children: [
              { id: "smart-maintain", name: "鏅鸿兘璁惧杩愯涓庣淮鎶ゅ熀纭€", type: "subject", status: "鍚敤", textbooks: 2, knowledge: 31 },
            ],
          },
          {
            id: "major-motor",
            name: "涓撲笟锛氱數鏈虹數鍣ㄥ埗閫犱笌缁翠慨",
            type: "major",
            children: [
              { id: "motor-repair", name: "鐢垫満鐢靛櫒鍒堕€犱笌缁翠慨鍩虹", type: "subject", status: "鍚敤", textbooks: 2, knowledge: 28 },
            ],
          },
          {
            id: "major-new-energy",
            name: "\u4e13\u4e1a\uff1a\u65b0\u80fd\u6e90\u88c5\u5907\u8fd0\u884c\u4e0e\u7ef4\u62a4",
            type: "major",
            children: [
              { id: "new-energy-equip", name: "鏂拌兘婧愯澶囪繍琛屼笌缁存姢鍩虹", type: "subject", status: "鍚敤", textbooks: 2, knowledge: 26 },
            ],
          },
          {
            id: "major-mechatronics",
            name: "\u4e13\u4e1a\uff1a\u673a\u7535\u6280\u672f\u5e94\u7528",
            type: "major",
            children: [
              { id: "mechatronics-basic", name: "鏈虹數鎶€鏈簲鐢ㄥ熀纭€", type: "subject", status: "鍚敤", textbooks: 2, knowledge: 30 },
            ],
          },
          {
            id: "major-electronic",
            name: "涓撲笟锛氱數姘旂數瀛愮被",
            type: "major",
            children: [
              { id: "electronic-basic", name: "鐢垫皵鐢靛瓙鎶€鏈熀纭€", type: "subject", status: "鍚敤", textbooks: 2, knowledge: 29 },
            ],
          },
        ],
      },
      {
        id: "major-jtys",
        name: "\u6280\u8003\u5927\u7c7b\uff1a\u4ea4\u901a\u8fd0\u8f93\u5927\u7c7b",
        type: "category",
        children: [
          {
            id: "major-car-repair",
            name: "涓撲笟锛氭苯杞︾淮淇被",
            type: "major",
            children: [
              { id: "car-maintain", name: "姹借溅缁翠慨鎶€鏈熀纭€", type: "subject", status: "鍚敤", textbooks: 3, knowledge: 44 },
            ],
          },
        ],
      },
      { id: "major-dzxx", name: "\u6280\u8003\u5927\u7c7b\uff1a\u7535\u5b50\u4e0e\u4fe1\u606f\u5927\u7c7b", type: "category", children: [] },
      { id: "major-cjsm", name: "鎶€鑰冨ぇ绫伙細璐㈢粡鍟嗚锤澶х被", type: "category", children: [] },
      { id: "major-yyws", name: "鎶€鑰冨ぇ绫伙細鍖昏嵂鍗敓澶х被", type: "category", children: [] },
      { id: "major-jyty", name: "\u6280\u8003\u5927\u7c7b\uff1a\u6559\u80b2\u4e0e\u4f53\u80b2\u5927\u7c7b", type: "category", children: [] },
      { id: "major-tour", name: "鎶€鑰冨ぇ绫伙細鏃呮父澶х被", type: "category", children: [] },
      { id: "major-tmjz", name: "鎶€鑰冨ぇ绫伙細鍦熸湪寤虹瓚澶х被", type: "category", children: [] },
      { id: "major-ggfw", name: "\u6280\u8003\u5927\u7c7b\uff1a\u516c\u5171\u7ba1\u7406\u4e0e\u670d\u52a1\u5927\u7c7b", type: "category", children: [] },
      { id: "major-nlmy", name: "鎶€鑰冨ぇ绫伙細鍐滄灄鐗ф笖澶х被", type: "category", children: [] },
      { id: "major-qgfz", name: "鎶€鑰冨ぇ绫伙細杞诲伐绾虹粐澶х被", type: "category", children: [] },
      { id: "major-swyhg", name: "\u6280\u8003\u5927\u7c7b\uff1a\u751f\u7269\u4e0e\u5316\u5de5\u5927\u7c7b", type: "category", children: [] },
    ],
  },
  {
    id: "q-4",
    code: "Q-PUB-0004",
    subjectId: "math",
    subject: "\u6570\u5b66",
    textbook: "\u4eba\u6559\u7248 2024",
    chapter: "\u51fd\u6570\u4e0e\u5bfc\u6570",
    type: "\u586b\u7a7a\u9898",
    difficulty: "\u57fa\u7840",
    category: "\u540c\u6b65\u9898",
    status: "\u6b63\u5e38",
    title: "\u5df2\u77e5 f(x)=x^2-2x+1\uff0c\u5219 f'(x)=____\u3002",
    stem: "\u8bf7\u5199\u51fa\u51fd\u6570\u7684\u5bfc\u6570\u8868\u8fbe\u5f0f\uff0c\u5e76\u5b8c\u6210\u586b\u7a7a\u3002",
    tags: ["\u5bfc\u6570", "\u57fa\u7840\u8fd0\u7b97"],
    updatedAt: "2026-03-20",
  },
  {
    id: "q-5",
    code: "Q-PUB-0005",
    subjectId: "math",
    subject: "\u6570\u5b66",
    textbook: "\u4eba\u6559\u7248 2024",
    chapter: "\u96c6\u5408\u4e0e\u5e38\u7528\u903b\u8f91\u7528\u8bed",
    type: "\u5355\u9009\u9898",
    difficulty: "\u4e2d\u7b49",
    category: "\u5178\u578b\u9898",
    status: "\u5f85\u5b8c\u5584",
    title: "\u5df2\u77e5\u96c6\u5408 A={1,2,3}\uff0cB={2,3,4}\uff0c\u5219 A\u2229B \u7b49\u4e8e\uff08 \uff09",
    stem: "\u8bf7\u4ece\u9009\u9879\u4e2d\u9009\u51fa A \u4e0e B \u7684\u4ea4\u96c6\u7ed3\u679c\u3002",
    tags: ["\u96c6\u5408", "\u4ea4\u96c6"],
    updatedAt: "2026-03-19",
  },
  {
    id: "q-6",
    code: "Q-MAJ-0006",
    subjectId: "machine-drawing",
    subject: "\u673a\u68b0\u5236\u56fe",
    textbook: "\u673a\u68b0\u5236\u56fe\u57fa\u7840\u6559\u6750",
    chapter: "\u6295\u5f71\u57fa\u7840",
    type: "\u5355\u9009\u9898",
    difficulty: "\u57fa\u7840",
    category: "\u540c\u6b65\u9898",
    status: "\u6b63\u5e38",
    title: "\u5728\u4e09\u89c6\u56fe\u4e2d\uff0c\u4e3b\u89c6\u56fe\u4e3b\u8981\u7528\u4e8e\u53cd\u6620\u7269\u4f53\u7684\u54ea\u4e00\u65b9\u5411\u5f62\u72b6\uff1f",
    stem: "\u8bf7\u7ed3\u5408\u673a\u68b0\u5236\u56fe\u57fa\u672c\u89c4\u5219\uff0c\u9009\u51fa\u6700\u5408\u9002\u7684\u8bf4\u660e\u3002",
    tags: ["\u4e09\u89c6\u56fe", "\u6295\u5f71"],
    updatedAt: "2026-03-18",
  },
  {
    id: "q-7",
    code: "Q-MAJ-0007",
    subjectId: "machine-drawing",
    subject: "\u673a\u68b0\u5236\u56fe",
    textbook: "\u673a\u68b0\u5236\u56fe\u57fa\u7840\u6559\u6750",
    chapter: "\u5c3a\u5bf8\u6807\u6ce8",
    type: "\u89e3\u7b54\u9898",
    difficulty: "\u4e2d\u7b49",
    category: "\u7efc\u5408\u9898",
    status: "\u5f85\u5b8c\u5584",
    title: "\u8bf7\u8bf4\u660e\u673a\u68b0\u56fe\u6837\u4e2d\u57fa\u672c\u5c3a\u5bf8\u6807\u6ce8\u7684\u89c4\u5219\u4e0e\u5e38\u89c1\u9519\u8bef\u3002",
    stem: "\u7ed3\u5408\u5b9e\u9645\u5236\u56fe\u573a\u666f\uff0c\u56de\u7b54\u5c3a\u5bf8\u6807\u6ce8\u4f4d\u7f6e\u3001\u7bad\u5934\u53ca\u6570\u503c\u4e66\u5199\u8981\u6c42\u3002",
    tags: ["\u5c3a\u5bf8\u6807\u6ce8", "\u89c4\u8303"],
    updatedAt: "2026-03-16",
  },
  {
    id: "q-8",
    code: "Q-PUB-0008",
    subjectId: "math",
    subject: "\u6570\u5b66",
    textbook: "\u4eba\u6559\u7248 2024",
    chapter: "\u6570\u5217",
    type: "\u5224\u65ad\u9898",
    difficulty: "\u57fa\u7840",
    category: "\u538b\u8f74\u9898",
    status: "\u6b63\u5e38",
    title: "\u7b49\u5dee\u6570\u5217\u7684\u516c\u5dee\u4e00\u5b9a\u662f\u5e38\u6570\u3002",
    stem: "\u8bf7\u5224\u65ad\u8be5\u8868\u8ff0\u662f\u5426\u6b63\u786e\uff0c\u5e76\u8bf4\u660e\u7406\u7531\u3002",
    tags: ["\u6570\u5217", "\u5224\u65ad"],
    updatedAt: "2026-03-15",
  },
];

const systemTextbooks = [
  { id: "tb-1", name: "浜烘暀鐗?, subjectPath: "鍏叡璇?/ 鏁板", version: "浜烘暀鐗?/ 蹇呬慨涓€", status: "鍚敤", tags: ["鍚屾鏁欐潗", "鏍稿績鐩綍"], note: "闈㈠悜楂樹腑璧峰闃舵锛屾敮鎸佺珷鑺傚鍏ヤ笌鐩綍璇嗗埆銆? },
  { id: "tb-1-su", name: "鑻忔暀鐗?, subjectPath: "鍏叡璇?/ 鏁板", version: "鑻忔暀鐗?/ 蹇呬慨涓€", status: "鍚敤", tags: ["鍚屾鏁欐潗", "鏍稿績鐩綍"], note: "鍚岀鐩笉鍚屾暀鏉愮増鏈紝渚夸簬瀛︽牎鍒囨崲鐗堟湰鍚庣嫭绔嬬淮鎶ょ珷鑺傘€? },
  { id: "tb-2", name: "璁＄畻鏈虹綉缁滃熀纭€", subjectPath: "涓撲笟璇?/ 淇℃伅鎶€鏈?/ 缃戠粶鎶€鏈?/ 璁＄畻鏈虹綉缁滃熀纭€", version: "鏍′紒鑱斿悎鐗?/ 涓婂唽", status: "鍚敤", tags: ["涓撲笟鏍稿績"], note: "閫傚悎涓亴缃戠粶鎶€鏈笓涓氥€? },
  { id: "tb-3", name: "鎶ょ悊鍩虹瀹炲姟", subjectPath: "涓撲笟璇?/ 鍖昏嵂鍗敓 / 鎶ょ悊 / 鎶ょ悊鍩虹", version: "楂樻暀鐗?/ 绗竴鍐?, status: "鍋滅敤", tags: ["瀹為獙瀵煎悜"], note: "褰撳墠宸插仠鐢紝淇濈暀鍘嗗彶绔犺妭缁撴瀯銆? },
];

const schoolTextbooks = [
  { id: "stb-1", name: "楂樹腑鏁板蹇呬慨涓€", subjectPath: "鍏叡璇?/ 鏁板", source: "绯荤粺鍚屾", status: "鍚敤", sync: "2026-03-20 10:30", editor: "鐜嬫檽鎱? },
  { id: "stb-2", name: "鏍″洯缃戠粶瀹炶鏁欐潗", subjectPath: "涓撲笟璇?/ 淇℃伅鎶€鏈?/ 缃戠粶鎶€鏈?/ 璁＄畻鏈虹綉缁滃熀纭€", source: "瀛︽牎鑷缓", status: "鍚敤", sync: "鏃?, editor: "闄堢" },
];

const chapterMap = {
  "tb-1": [
    {
      id: "c1",
      title: "绗竴绔?闆嗗悎涓庡父鐢ㄩ€昏緫鐢ㄨ",
      sort: 10,
      tag: "鍩虹涓荤嚎",
      children: [
        { id: "c1-1", title: "1.1 闆嗗悎鐨勬蹇?, sort: 11, tag: "閲嶇偣" },
        { id: "c1-2", title: "1.2 闆嗗悎闂寸殑鍩烘湰鍏崇郴", sort: 12, tag: "鏄撻敊" },
      ],
    },
    {
      id: "c2",
      title: "绗簩绔?涓€鍏冧簩娆″嚱鏁颁笌鏂圭▼",
      sort: 20,
      tag: "鏍稿績鑳藉姏",
      children: [
        { id: "c2-1", title: "2.1 鍑芥暟妯″瀷", sort: 21, tag: "閲嶇偣" },
        { id: "c2-2", title: "2.2 闆剁偣涓庢柟绋?, sort: 22, tag: "鍘嬭酱" },
      ],
    },
  ],
  "tb-1-su": [
    {
      id: "s1",
      title: "绗竴绔?闆嗗悎涓庢暟瀛﹁瑷€",
      sort: 10,
      tag: "鍩虹",
      children: [
        { id: "s1-1", title: "1.1 闆嗗悎鍙婂叾琛ㄧず", sort: 11, tag: "閲嶇偣" },
        { id: "s1-2", title: "1.2 闆嗗悎闂寸殑鍏崇郴涓庤繍绠?, sort: 12, tag: "閲嶇偣" },
      ],
    },
    {
      id: "s2",
      title: "绗簩绔?浜屾鍑芥暟涓庝笉绛夊紡",
      sort: 20,
      tag: "鏍稿績",
      children: [
        { id: "s2-1", title: "2.1 浜屾鍑芥暟鍥惧儚涓庢€ц川", sort: 21, tag: "閲嶇偣" },
        { id: "s2-2", title: "2.2 涓€鍏冧簩娆′笉绛夊紡", sort: 22, tag: "鍘嬭酱" },
      ],
    },
  ],
  "tb-2": [
    {
      id: "n1",
      title: "绗竴绔?缃戠粶鍒嗗眰妯″瀷",
      sort: 10,
      tag: "鍏ラ棬",
      children: [
        { id: "n1-1", title: "1.1 OSI 涓冨眰妯″瀷", sort: 11, tag: "鏈" },
        { id: "n1-2", title: "1.2 TCP/IP 鍥涘眰妯″瀷", sort: 12, tag: "閲嶇偣" },
      ],
    },
  ],
  "stb-1": [
    {
      id: "sc1",
      title: "绗竴绔?闆嗗悎涓庣畝鏄撻€昏緫",
      sort: 10,
      tag: "鍚屾鍚庢牎鏈井璋?,
      children: [{ id: "sc1-1", title: "1.1 闆嗗悎琛ㄧず娉?, sort: 11, tag: "鍛ㄦ祴鑼冨洿" }],
    },
  ],
  "stb-2": [
    {
      id: "sc2",
      title: "绗竴绔?缃戠粶鎼缓鍏ラ棬",
      sort: 10,
      tag: "鏍℃湰瀹炶",
      children: [{ id: "sc2-1", title: "1.1 璁惧璇嗗埆", sort: 11, tag: "瀹炴搷" }],
    },
  ],
};

const knowledgeMap = {
  math: {
    subject: "鏁板",
    tree: [
      {
        id: "k1",
        name: "闆嗗悎",
        tag: "鏍稿績姒傚康",
        children: [
          { id: "k1-1", name: "闆嗗悎鐨勮〃绀?, tag: "鍩虹" },
          { id: "k1-2", name: "闆嗗悎闂村叧绯?, tag: "閲嶇偣" },
        ],
      },
      {
        id: "k2",
        name: "鍑芥暟",
        tag: "鏍稿績鑳藉姏",
        children: [
          { id: "k2-1", name: "鍑芥暟鍗曡皟鎬?, tag: "楂橀" },
          { id: "k2-2", name: "鍑芥暟闆剁偣", tag: "鍘嬭酱" },
        ],
      },
    ],
    graph: {
      nodes: [
        { id: "g1", name: "闆嗗悎", type: "姒傚康鏍稿績", x: 8, y: 20 },
        { id: "g2", name: "闆嗗悎琛ㄧず", type: "瀛愮煡璇?, x: 32, y: 8 },
        { id: "g3", name: "闆嗗悎鍏崇郴", type: "瀛愮煡璇?, x: 34, y: 30 },
        { id: "g4", name: "鍑芥暟", type: "鎵╁睍妯″潡", x: 63, y: 18 },
      ],
      links: [
        { from: "闆嗗悎", type: "鍖呭惈", to: "闆嗗悎琛ㄧず" },
        { from: "闆嗗悎", type: "鍖呭惈", to: "闆嗗悎鍏崇郴" },
        { from: "闆嗗悎鍏崇郴", type: "鍏宠仈", to: "鍑芥暟" },
      ],
    },
  },
  "net-basic": {
    subject: "璁＄畻鏈虹綉缁滃熀纭€",
    tree: [
      {
        id: "nk1",
        name: "缃戠粶浣撶郴缁撴瀯",
        tag: "鍏ラ棬妗嗘灦",
        children: [
          { id: "nk1-1", name: "OSI 涓冨眰", tag: "鏈" },
          { id: "nk1-2", name: "TCP/IP 鍥涘眰", tag: "閲嶇偣" },
        ],
      },
      {
        id: "nk2",
        name: "\u4f20\u8f93\u5c42\u534f\u8bae",
        tag: "瀹炶蹇呬細",
        children: [{ id: "nk2-1", name: "TCP 涓?UDP 瀵规瘮", tag: "楂橀" }],
      },
    ],
    graph: {
      nodes: [
        { id: "ng1", name: "缃戠粶浣撶郴缁撴瀯", type: "涓诲共", x: 10, y: 18 },
        { id: "ng2", name: "OSI 涓冨眰", type: "鎷嗗垎", x: 38, y: 8 },
        { id: "ng3", name: "TCP/IP", type: "鎷嗗垎", x: 38, y: 30 },
        { id: "ng4", name: "浼犺緭灞傚崗璁?, type: "搴旂敤", x: 68, y: 18 },
      ],
      links: [
        { from: "缃戠粶浣撶郴缁撴瀯", type: "鍖呭惈", to: "OSI 涓冨眰" },
        { from: "缃戠粶浣撶郴缁撴瀯", type: "鍖呭惈", to: "TCP/IP" },
        { from: "TCP/IP", type: "鍏堜慨", to: "浼犺緭灞傚崗璁? },
      ],
    },
  },
};

const schoolKnowledgeMap = {
  math: {
    subject: "鏁板",
    tree: [
      {
        id: "sk1",
        name: "闆嗗悎",
        tag: "绯荤粺鍚屾",
        children: [
          { id: "sk1-1", name: "闆嗗悎琛ㄧず娉?, tag: "鏍℃湰缁冧範" },
          { id: "sk1-2", name: "闆嗗悎杩愮畻", tag: "鍛ㄦ祴鑰冪偣" },
        ],
      },
    ],
    graph: {
      nodes: [
        { id: "sg1", name: "闆嗗悎", type: "涓诲共", x: 8, y: 20 },
        { id: "sg2", name: "闆嗗悎琛ㄧず娉?, type: "鍚屾", x: 35, y: 8 },
        { id: "sg3", name: "闆嗗悎杩愮畻", type: "鏍℃湰鎵╁睍", x: 35, y: 30 },
      ],
      links: [
        { from: "闆嗗悎", type: "鍖呭惈", to: "闆嗗悎琛ㄧず娉? },
        { from: "闆嗗悎", type: "鍖呭惈", to: "闆嗗悎杩愮畻" },
      ],
    },
  },
};

const tagGroups = [
  {
    id: "tg-1",
    name: "棰樼洰闅惧害",
    chooseType: "鍗曢€?,
    scope: "鐭ヨ瘑鐐? 棰樼洰",
    status: "鍚敤",
    sort: 10,
    remark: "鐢ㄤ簬娴嬭瘎鍦烘櫙锛屾墍鏈夊璞′竴娆′粎鍏佽鍛戒腑涓€涓爣绛鹃」銆?,
  },
  {
    id: "tg-2",
    name: "棰樼洰鍒嗙被",
    chooseType: "澶氶€?,
    scope: "鐭ヨ瘑鐐? 棰樼洰, 绔犺妭",
    status: "鍚敤",
    sort: 20,
    remark: "閫傚悎鍏稿瀷棰樸€佹槗閿欓銆佸帇杞撮绛夊彲骞跺瓨鍦烘櫙銆?,
  },
  {
    id: "tg-3",
    name: "\u6559\u6750\u5c5e\u6027",
    chooseType: "澶氶€?,
    scope: "鏁欐潗, 绔犺妭",
    status: "鍚敤",
    sort: 30,
    remark: "鏀拺鏁欐潗杩愯惀銆佸悓姝ョ瓫閫変笌绔犺妭璐ㄩ噺鏍囨敞銆?,
  },
];

const tagItems = {
  "tg-1": [
    { name: "鍩虹", status: "鍚敤", sort: 10, relation: "鏁欐潗 0 / 绔犺妭 0 / 鐭ヨ瘑鐐?43", remark: "閫傚悎鍏ラ棬棰樹笌璇惧墠棰勪範" },
    { name: "鎻愬崌", status: "鍚敤", sort: 20, relation: "鏁欐潗 0 / 绔犺妭 3 / 鐭ヨ瘑鐐?31", remark: "甯歌鎻愰珮棰? },
    { name: "鎸戞垬", status: "鍚敤", sort: 30, relation: "鏁欐潗 0 / 绔犺妭 2 / 鐭ヨ瘑鐐?11", remark: "鍘嬭酱涓庣珵璧涘€惧悜" },
  ],
  "tg-2": [
    { name: "鍏稿瀷棰?, status: "鍚敤", sort: 10, relation: "鏁欐潗 1 / 绔犺妭 12 / 鐭ヨ瘑鐐?28", remark: "鏃ュ父璁茶瘎楂橀浣跨敤" },
    { name: "鏄撻敊棰?, status: "鍚敤", sort: 20, relation: "鏁欐潗 0 / 绔犺妭 18 / 鐭ヨ瘑鐐?39", remark: "閫傚悎閿欓褰掑洜" },
    { name: "鍘嬭酱棰?, status: "鍚敤", sort: 30, relation: "鏁欐潗 0 / 绔犺妭 7 / 鐭ヨ瘑鐐?16", remark: "澶氱敤浜庝笓棰樿缁? },
  ],
  "tg-3": [
    { name: "鍚屾鏁欐潗", status: "鍚敤", sort: 10, relation: "鏁欐潗 21 / 绔犺妭 0 / 鐭ヨ瘑鐐?0", remark: "骞冲彴缁熶竴涓嬪彂" },
    { name: "鏍℃湰鎵╁睍", status: "鍚敤", sort: 20, relation: "鏁欐潗 8 / 绔犺妭 17 / 鐭ヨ瘑鐐?0", remark: "瀛︽牎鑷缓鎴栦簩娆″姞宸? },
  ],
};

const schoolSubjectConfig = [
  { path: "鍏叡璇?/ 鏁板", status: "鍚敤", textbookImpact: 4, knowledgeImpact: 126, teacherImpact: 8 },
  { path: "鍏叡璇?/ 鑻辫", status: "鍋滅敤", textbookImpact: 3, knowledgeImpact: 86, teacherImpact: 6 },
  { path: "涓撲笟璇?/ 淇℃伅鎶€鏈?/ 缃戠粶鎶€鏈?/ 璁＄畻鏈虹綉缁滃熀纭€", status: "鍚敤", textbookImpact: 2, knowledgeImpact: 57, teacherImpact: 4 },
  { path: "涓撲笟璇?/ 杞欢鎶€鏈?/ 鏁版嵁搴撳簲鐢?, status: "鍋滅敤", textbookImpact: 1, knowledgeImpact: 23, teacherImpact: 2 },
];

const questionStats = [
  { label: "鍏叡璇捐瘯棰?, value: "1,286", tone: "primary" },
  { label: "涓撲笟璇捐瘯棰?, value: "842", tone: "success" },
  { label: "宸插仠鐢ㄨ瘯棰?, value: "76", tone: "muted" },
];

const questionSubjects = [
  { id: "math", name: "鏁板", textbooks: ["楂樻暀鐗?2024", "浜烘暀鐗?蹇呬慨涓€"], chapter: "鍑芥暟涓庡鏁? },
  { id: "machine-drawing", name: "鏈烘鍒跺浘", textbooks: ["涓亴鏈烘鍒跺浘"], chapter: "涓夎鍥惧熀纭€" },
  { id: "net-basic", name: "璁＄畻鏈虹綉缁滃熀纭€", textbooks: ["缃戠粶鍩虹瀹炶"], chapter: "缃戠粶鍒嗗眰妯″瀷" },
];

const questionTagOptions = ["鍑芥暟涓庡鏁?, "杩炵画", "鍙", "鍩虹姒傚康", "鍏稿瀷棰?, "鍘嬭酱棰?, "鍚屾棰?, "鏂版枃鍖栭", "璇炬湰鍘熼", "寰呰ˉ鐭ヨ瘑鐐?];

const questions = [
  {
    id: "q-1",
    code: "Q-PUB-0001",
    subjectId: "math",
    subject: "鏁板",
    textbook: "楂樻暀鐗?2024",
    chapter: "\u51fd\u6570\u4e0e\u5bfc\u6570",
    type: "鍗曢€夐",
    difficulty: "涓瓑",
    category: "\u5178\u578b\u9898",
    status: "姝ｅ父",
    title: "\u4e0b\u5217\u51fd\u6570\u4e2d\uff0c\u5728 x=0 \u5904\u8fde\u7eed\u4f46\u4e0d\u53ef\u5bfc\u7684\u662f\uff08 \uff09",
    stem: "棰樺共瀹屾暣銆佺瓟妗堣В鏋愬畬鏁达紝宸茶繘鍏ュ叕鍏遍搴撲娇鐢ㄩ摼璺€?,
    tags: ["\u51fd\u6570\u4e0e\u5bfc\u6570", "\u8fde\u7eed", "\u53ef\u5bfc"],
    updatedAt: "2026-03-24",
  },
  {
    id: "q-2",
    code: "Q-PUB-0002",
    subjectId: "net-basic",
    subject: "璁＄畻鏈虹綉缁滃熀纭€",
    textbook: "缃戠粶鍩虹瀹炶",
    chapter: "缃戠粶鍒嗗眰妯″瀷",
    type: "澶氶€夐",
    difficulty: "\u7b80\u5355",
    category: "\u540c\u6b65\u9898",
    status: "\u5f85\u5b8c\u5584",
    title: "\u65c5\u6e38\u4e1a\u7684\u516d\u8981\u7d20\u662f\uff08 \uff09",
    stem: "鍩虹棰樺凡褰曞叆锛屼絾鐭ヨ瘑鐐规爣绛捐繕鏈渶缁堣ˉ榻愩€?,
    tags: ["\u5f85\u8865\u77e5\u8bc6\u70b9", "\u57fa\u7840\u6982\u5ff5"],
    updatedAt: "2026-03-23",
  },
  {
    id: "q-3",
    code: "Q-PUB-0003",
    subjectId: "machine-drawing",
    subject: "鏈烘鍒跺浘",
    textbook: "涓亴鏈烘鍒跺浘",
    chapter: "涓夎鍥惧熀纭€",
    type: "\u5224\u65ad\u9898",
    difficulty: "\u7b80\u5355",
    category: "璇炬湰鍘熼",
    status: "姝ｅ父",
    title: "\u4e09\u89c6\u56fe\u4e2d\u4e3b\u89c6\u56fe\u4e0e\u4fef\u89c6\u56fe\u5fc5\u987b\u4fdd\u6301\u957f\u5bf9\u6b63\u3002",
    stem: "鐢ㄤ簬涓亴鏈烘绫诲叆闂ㄨ瘑鍥捐缁冦€?,
    tags: ["\u57fa\u7840\u6982\u5ff5", "\u540c\u6b65\u9898"],
    updatedAt: "2026-03-21",
  },
];

const paperLibrary = [
  {
    id: "paper-1",
    name: "楂樹竴鏁板鏈堣€冭瘯鍗凤紙涓婏級.pdf",
    subject: "鏁板",
    fileType: "PDF",
    uploader: "zhangmin",
    uploadedAt: "2026-03-24 14:20",
    tags: ["鏈堣€?, "楂樻暀鐗?2024", "鍑芥暟涓庡鏁?, "涓瓑"],
    remark: "骞冲彴缁熶竴鍚屾鐨勬湀鑰冭瘯鍗枫€?,
    status: "宸插叆搴?,
  },
  {
    id: "paper-2",
    name: "鏈烘鍒跺浘闃舵娴嬭瘯鍗?docx",
    subject: "鏈烘鍒跺浘",
    fileType: "DOCX",
    uploader: "chenlei",
    uploadedAt: "2026-03-22 09:10",
    tags: ["闃舵娴?, "涓夎鍥惧熀纭€", "璇炬湰鍘熼"],
    remark: "閫傜敤浜庤澶囧埗閫犲ぇ绫婚樁娈垫祴銆?,
    status: "宸插叆搴?,
  },
];

const syncTasks = [
  { name: "鏄ュ瀛︽湡缁熶竴鍚屾", range: "鏁欐潗 + 绔犺妭 + 鐭ヨ瘑鐐?+ 鏍囩", strategy: "浠呮柊澧烇紝涓嶈鐩栧鏍″凡缂栬緫鍐呭", status: "鏈€杩戞垚鍔?, operator: "骞冲彴杩愯惀绠＄悊鍛?, time: "2026-03-18 21:30" },
  { name: "鎶ょ悊涓撲笟琛ュ綍", range: "涓撲笟璇炬暀鏉?+ 鏍囩鍒嗙被", strategy: "鏇存柊鏈瀛︽牎缂栬緫鐨勫唴瀹?, status: "寰呮墽琛?, operator: "鍐呭娌荤悊涓撳憳", time: "2026-03-25 09:00" },
];

const classes = [
  {
    id: "class-1",
    code: "G1-001",
    name: "楂樹竴锛?锛夌彮",
    grade: "楂樹竴",
    stage: "楂樹腑",
    headTeacher: "鏉庤€佸笀",
    status: "鍚敤",
    remark: "\u91cd\u70b9\u63a8\u8fdb\u6570\u5b66\u4e0e\u7269\u7406\u57f9\u4f18\u3002",
    subjects: [
      { id: "cls-sub-1", subject: "鏁板", teacher: "寮犺€佸笀" },
      { id: "cls-sub-2", subject: "璇枃", teacher: "鍒樿€佸笀" },
      { id: "cls-sub-3", subject: "鑻辫", teacher: "璧佃€佸笀" },
      { id: "cls-sub-4", subject: "鐗╃悊", teacher: "鍛ㄨ€佸笀" },
    ],
  },
  {
    id: "class-2",
    code: "NET-2302",
    name: "\u7f51\u7edc\u6280\u672f 2302 \u73ed",
    grade: "\u4e2d\u804c\u4e8c\u5e74\u7ea7",
    stage: "涓亴",
    headTeacher: "闄堣€佸笀",
    status: "鍚敤",
    remark: "\u5b9e\u8bad\u8bfe\u8f83\u591a\uff0c\u4efb\u8bfe\u6559\u5e08\u8de8\u73ed\u5171\u4eab\u3002",
    subjects: [
      { id: "cls-sub-5", subject: "璁＄畻鏈虹綉缁滃熀纭€", teacher: "鍚磋€佸笀" },
      { id: "cls-sub-6", subject: "\u8def\u7531\u4e0e\u4ea4\u6362", teacher: "\u9ad8\u8001\u5e08" },
      { id: "cls-sub-7", subject: "璇枃", teacher: "瀛欒€佸笀" },
    ],
  },
];

const students = [
  { id: "stu-1", name: "\u738b\u6668\u66e6", studentNo: "20260001", grade: "\u9ad8\u4e00", classId: "class-1", className: "\u9ad8\u4e00\uff081\uff09\u73ed", phone: "138****1288", account: "20260001@SCH001", accountStatus: "\u542f\u7528" },
  { id: "stu-2", name: "\u674e\u76ca\u51e1", studentNo: "20262302", grade: "\u4e2d\u804c\u4e8c\u5e74\u7ea7", classId: "class-2", className: "\u7f51\u7edc\u6280\u672f 2302 \u73ed", phone: "139****2566", account: "20262302@SCH001", accountStatus: "\u542f\u7528" },
  { id: "stu-3", name: "\u5f20\u53ef\u6b23", studentNo: "20262303", grade: "\u4e2d\u804c\u4e8c\u5e74\u7ea7", classId: "class-2", className: "\u7f51\u7edc\u6280\u672f 2302 \u73ed", phone: "-", account: "20262303@SCH001", accountStatus: "\u6bd5\u4e1a\u79bb\u6821" },
];

const menus = {
  system: [
    { id: "subjects", label: "\u79d1\u76ee\u7ba1\u7406", desc: "\u516c\u5171\u8bfe\u4e0e\u4e13\u4e1a\u8bfe\u7ef4\u62a4" },
    { id: "textbooks", label: "\u6559\u6750\u7ba1\u7406", desc: "\u6559\u6750\u5e93\u4e0e\u7ae0\u8282\u5b50\u9875" },
    { id: "knowledge", label: "\u77e5\u8bc6\u70b9\u7ba1\u7406", desc: "\u6811\u5f62\u4e0e\u56fe\u8c31\u53cc\u89c6\u56fe" },
    { id: "tags", label: "\u6807\u7b7e\u7ba1\u7406", desc: "\u6807\u7b7e\u5206\u7c7b\u4e0e\u6807\u7b7e\u9879\u7ef4\u62a4" },
    { id: "question-bank", label: "\u9898\u5e93\u7ba1\u7406", desc: "\u516c\u5171\u8bd5\u9898\u8d44\u6e90\u4e0e\u6807\u7b7e\u8fd0\u8425" },
    { id: "paper-bank", label: "\u8bd5\u5377\u5e93\u7ba1\u7406", desc: "\u8bd5\u5377\u6587\u4ef6\u4e0a\u4f20\u4e0e\u6807\u7b7e\u7ba1\u7406" },
  ],
  school: [
    { id: "school-textbooks", label: "\u6559\u6750\u7ba1\u7406", desc: "\u9875\u9762\u540c\u7cfb\u7edf\u7aef\u7684\u672c\u6a21\u5757" },
    { id: "school-knowledge", label: "\u77e5\u8bc6\u70b9\u7ba1\u7406", desc: "\u9875\u9762\u540c\u7cfb\u7edf\u7aef\u7684\u672c\u6a21\u5757" },
    { id: "school-tags", label: "\u6807\u7b7e\u7ba1\u7406", desc: "\u9875\u9762\u540c\u7cfb\u7edf\u7aef\u7684\u672c\u6a21\u5757" },
    { id: "school-question-bank", label: "\u9898\u5e93\u7ba1\u7406", desc: "\u9875\u9762\u540c\u7cfb\u7edf\u7aef\u7684\u672c\u6a21\u5757" },
    { id: "school-paper-bank", label: "\u8bd5\u5377\u7ba1\u7406", desc: "\u9875\u9762\u540c\u7cfb\u7edf\u7aef\u7684\u672c\u6a21\u5757" },
    { id: "classes", label: "\u73ed\u7ea7\u5b66\u751f\u7ba1\u7406", desc: "\u73ed\u7ea7\u5c5e\u6027\u4e0e\u4efb\u8bfe\u6559\u5e08\u914d\u7f6e" },
  ],
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function getImportTemplateConfig(title = "") {
  const currentPage = state?.page || "";

  if (title.includes("\u79d1\u76ee")) {
    return {
      filename: "\u79d1\u76ee\u5bfc\u5165\u6a21\u677f.xml",
      resultMessage: "\u5bfc\u5165\u6210\u529f 12 \u6761\uff0c\u5931\u8d25 1 \u6761\u3002\u5931\u8d25\u539f\u56e0\uff1a\u4e13\u4e1a\u8bfe\u7b2c 4 \u884c\u7f3a\u5c11\u4e13\u4e1a\u540d\u79f0\u3002",
      accept: ".xlsx,.xls,.xml,.csv",
      sheets: [
        {
          name: "\u516c\u5171\u8bfe",
          rows: [
            ["瀵煎叆璇存槑"],
            ["1. \u8bf7\u4fdd\u7559\u5f53\u524d\u8868\u5934\u683c\u5f0f\uff0c\u4e0d\u8981\u8c03\u6574\u5217\u987a\u5e8f\u3002"],
            ["2. \u4ece\u7b2c 5 \u884c\u5f00\u59cb\u4e3a\u6b63\u5f0f\u5bfc\u5165\u6570\u636e\u3002"],
            ["3. \u516c\u5171\u8bfe\u4ec5\u586b\u5199\u8bfe\u7a0b\u540d\u79f0\uff0c\u7cfb\u7edf\u9ed8\u8ba4\u5f52\u5165\u516c\u5171\u8bfe\u3002"],
            ["璇剧▼鍚嶇О"],
            ["璇枃"],
            ["鏁板"],
            ["鑻辫"],
            ["鎬濇兂鏀挎不"],
          ],
        },
        {
          name: "\u4e13\u4e1a\u8bfe",
          rows: [
            ["瀵煎叆璇存槑"],
            ["1. \u8bf7\u6309 \u6280\u8003\u5927\u7c7b / \u4e13\u4e1a / \u79d1\u76ee\u540d\u79f0 \u4e09\u5217\u586b\u5199\u3002"],
            ["2. \u4ece\u7b2c 5 \u884c\u5f00\u59cb\u4e3a\u6b63\u5f0f\u5bfc\u5165\u6570\u636e\u3002"],
            ["3. \u82e5\u6280\u8003\u5927\u7c7b\u6216\u4e13\u4e1a\u4e0d\u5b58\u5728\uff0c\u7cfb\u7edf\u4f1a\u63d0\u793a\u5931\u8d25\u539f\u56e0\u3002"],
            ["\u6280\u8003\u5927\u7c7b", "\u4e13\u4e1a", "\u79d1\u76ee\u540d\u79f0"],
            ["\u88c5\u5907\u5236\u9020\u5927\u7c7b", "\u673a\u68b0\u7c7b", "\u673a\u68b0\u5236\u56fe"],
            ["\u88c5\u5907\u5236\u9020\u5927\u7c7b", "\u673a\u68b0\u7c7b", "\u673a\u68b0\u57fa\u7840"],
            ["\u88c5\u5907\u5236\u9020\u5927\u7c7b", "\u6570\u63a7\u6280\u672f\u5e94\u7528", "\u6570\u63a7\u94e3\u5e8a\u7f16\u7a0b\u4e0e\u64cd\u4f5c"],
          ],
        },
      ],
    };
  }

  if (title.includes("鏁欐潗")) {
    return {
      filename: "鏁欐潗瀵煎叆妯℃澘.xml",
      resultMessage: "\u5bfc\u5165\u6210\u529f 8 \u6761\uff0c\u5931\u8d25 1 \u6761\u3002\u5931\u8d25\u539f\u56e0\uff1a\u7b2c 6 \u884c\u6559\u6750\u540d\u79f0\u4e3a\u7a7a\u3002",
      accept: ".xlsx,.xls,.xml,.csv",
      sheets: [
        {
          name: "鏁欐潗瀵煎叆",
          rows: [
            ["瀵煎叆璇存槑"],
            ["1. 浠庣 5 琛屽紑濮嬪～鍐欐暀鏉愭暟鎹€?],
            ["2. 鎵€灞炵鐩敮鎸佸～鍐欏叕鍏辫鍚嶇О锛屾垨涓撲笟璇惧搴旂殑瀹屾暣绉戠洰鍚嶇О銆?],
            ["3. 鏁欐潗鍚嶇О涓哄繀濉€?],
            ["\u79d1\u76ee\u7c7b\u578b", "\u6280\u8003\u5927\u7c7b", "\u4e13\u4e1a", "\u6240\u5c5e\u79d1\u76ee", "\u6559\u6750\u540d\u79f0", "\u7248\u672c\u4fe1\u606f", "\u72b6\u6001", "\u5907\u6ce8"],
            ["\u516c\u5171\u8bfe", "", "", "\u6570\u5b66", "\u4eba\u6559\u7248", "\u5fc5\u4fee\u4e00", "\u542f\u7528", "\u9ad8\u4e2d\u8d77\u59cb\u9636\u6bb5\u4f7f\u7528"],
            ["\u516c\u5171\u8bfe", "", "", "\u6570\u5b66", "\u82cf\u6559\u7248", "\u5fc5\u4fee\u4e00", "\u542f\u7528", "\u7528\u4e8e\u5207\u6362\u6f14\u793a"],
            ["\u4e13\u4e1a\u8bfe", "\u88c5\u5907\u5236\u9020\u5927\u7c7b", "\u673a\u68b0\u7c7b", "\u673a\u68b0\u5236\u56fe", "\u673a\u68b0\u5236\u56fe\u57fa\u7840\u6559\u6750", "2026\u7248", "\u542f\u7528", "\u6280\u80fd\u8003\u6838\u914d\u5957"],
          ],
        },
      ],
    };
  }

  if (title.includes("绔犺妭")) {
    return {
      filename: "绔犺妭瀵煎叆妯℃澘.xml",
      resultMessage: "\u5bfc\u5165\u6210\u529f 16 \u6761\uff0c\u5931\u8d25 0 \u6761\u3002",
      accept: ".xlsx,.xls,.xml,.csv",
      sheets: [
        {
          name: "绔犺妭瀵煎叆",
          rows: [
            ["瀵煎叆璇存槑"],
            ["1. \u4ece\u7b2c 5 \u884c\u5f00\u59cb\u586b\u5199\u3002"],
            ["2. \u53ef\u901a\u8fc7\u4e0a\u7ea7\u7ae0\u8282\u5217\u5efa\u7acb\u5c42\u7ea7\u7ed3\u6784\uff0c\u9876\u7ea7\u7ae0\u8282\u4e0a\u7ea7\u7ae0\u8282\u7559\u7a7a\u3002"],
            ["3. \u540c\u4e00\u6559\u6750\u4e0b\u7ae0\u8282\u540d\u79f0\u5efa\u8bae\u552f\u4e00\u3002"],
            ["\u6559\u6750\u540d\u79f0", "\u4e0a\u7ea7\u7ae0\u8282", "\u7ae0\u8282\u540d\u79f0", "\u6392\u5e8f\u53f7", "\u5907\u6ce8"],
            ["浜烘暀鐗?, "", "绗竴绔?闆嗗悎", "10", ""],
            ["浜烘暀鐗?, "绗竴绔?闆嗗悎", "1.1 闆嗗悎鐨勬蹇?, "20", ""],
            ["浜烘暀鐗?, "1.1 闆嗗悎鐨勬蹇?, "1.1.1 闆嗗悎鐨勮〃绀烘柟娉?, "30", ""],
          ],
        },
      ],
    };
  }

  if (title.includes("\u77e5\u8bc6\u70b9")) {
    return {
      filename: "\u77e5\u8bc6\u70b9\u5bfc\u5165\u6a21\u677f.xml",
      resultMessage: "\u5bfc\u5165\u6210\u529f 24 \u6761\uff0c\u5931\u8d25 2 \u6761\u3002\u5931\u8d25\u539f\u56e0\uff1a\u7b2c 8 \u884c\u77e5\u8bc6\u70b9\u540d\u79f0\u91cd\u590d\uff1b\u7b2c 13 \u884c\u79d1\u76ee\u4e0d\u5b58\u5728\u3002",
      accept: ".xlsx,.xls,.xml,.csv",
      sheets: [
        {
          name: "\u77e5\u8bc6\u70b9\u5bfc\u5165",
          rows: [
            ["瀵煎叆璇存槑"],
            ["1. \u4ece\u7b2c 5 \u884c\u5f00\u59cb\u586b\u5199\u3002"],
            ["2. \u77e5\u8bc6\u70b9\u53ea\u548c\u79d1\u76ee\u5173\u8054\uff0c\u4e0d\u4e0e\u6559\u6750\u7ae0\u8282\u5f3a\u7ed1\u5b9a\u3002"],
            ["3. \u4e0a\u7ea7\u77e5\u8bc6\u70b9\u7559\u7a7a\u5219\u89c6\u4e3a\u6839\u8282\u70b9\u3002"],
            ["\u6240\u5c5e\u79d1\u76ee", "\u4e0a\u7ea7\u77e5\u8bc6\u70b9", "\u77e5\u8bc6\u70b9\u540d\u79f0", "\u63cf\u8ff0"],
            ["\u6570\u5b66", "", "\u96c6\u5408", "\u96c6\u5408\u7684\u57fa\u672c\u6982\u5ff5"],
            ["\u6570\u5b66", "\u96c6\u5408", "\u96c6\u5408\u7684\u8868\u793a\u65b9\u6cd5", "\u5217\u4e3e\u6cd5\u4e0e\u63cf\u8ff0\u6cd5"],
            ["鏁板", "闆嗗悎", "闆嗗悎闂寸殑鍩烘湰鍏崇郴", "鍖呭惈涓庣浉绛?],
          ],
        },
      ],
    };
  }

  if (title.includes("鏍囩")) {
    return {
      filename: "鏍囩瀵煎叆妯℃澘.xml",
      resultMessage: "\u5bfc\u5165\u6210\u529f 10 \u6761\uff0c\u5931\u8d25 0 \u6761\u3002",
      accept: ".xlsx,.xls,.xml,.csv",
      sheets: [
        {
          name: "鏍囩瀵煎叆",
          rows: [
            ["瀵煎叆璇存槑"],
            ["1. 浠庣 5 琛屽紑濮嬪～鍐欍€?],
            ["2. 鍚屼竴鍒嗙被涓嬪彲褰曞叆澶氫釜鏍囩椤广€?],
            ["3. 閫傜敤瀵硅薄鍙～鍐?鏁欐潗 / 绔犺妭 / 鐭ヨ瘑鐐癸紝澶氫釜鐢ㄩ】鍙峰垎闅斻€?],
            ["鍒嗙被鍚嶇О", "閫夋嫨绫诲瀷", "閫傜敤瀵硅薄", "鏍囩鍚嶇О", "鎺掑簭", "澶囨敞"],
            ["棰樼洰闅惧害", "鍗曢€?, "鐭ヨ瘑鐐?, "鍩虹", "10", ""],
            ["棰樼洰闅惧害", "鍗曢€?, "鐭ヨ瘑鐐?, "鎻愬崌", "20", ""],
            ["棰樼洰鍒嗙被", "澶氶€?, "鏁欐潗銆佺珷鑺傘€佺煡璇嗙偣", "鍏稿瀷棰?, "10", ""],
          ],
        },
      ],
    };
  }

  if (title.includes("璇曢")) {
    return {
      filename: "璇曢瀵煎叆妯℃澘.xml",
      resultMessage: "\u5bfc\u5165\u6210\u529f 20 \u6761\uff0c\u5931\u8d25 1 \u6761\u3002\u5931\u8d25\u539f\u56e0\uff1a\u7b2c 9 \u884c\u9898\u578b\u4e0d\u5408\u6cd5\u3002",
      accept: ".xlsx,.xls,.xml,.csv",
      sheets: [
        {
          name: "璇曢瀵煎叆",
          rows: [
            ["瀵煎叆璇存槑"],
            ["1. 浠庣 5 琛屽紑濮嬪～鍐欍€?],
            ["2. 棰樺瀷鏀寔锛氬崟閫夐銆佸閫夐銆佸～绌洪銆佸垽鏂銆佽В绛旈銆?],
            ["3. 澶氫釜鐭ヨ瘑鐐规垨鏍囩鍙敤椤垮彿鍒嗛殧銆?],
            ["鎵€灞炵鐩?, "棰樺瀷", "棰樺共", "绛旀", "瑙ｆ瀽", "闅惧害", "鐭ヨ瘑鐐?, "鏍囩"],
            ["鏁板", "鍗曢€夐", "宸茬煡闆嗗悎 A={1,2,3}锛屼笅鍒楄娉曟纭殑鏄紵", "A", "鏍规嵁闆嗗悎鍏冪礌鍒ゆ柇銆?, "鍩虹", "闆嗗悎", "鍏稿瀷棰?],
            ["鏁板", "濉┖棰?, "鍑芥暟 f(x)=x^2-2x+1 鐨勫鏁颁负____銆?, "2x-2", "鍒╃敤姹傚鍏紡銆?, "鎻愬崌", "瀵兼暟", "璇惧爞缁冧範"],
          ],
        },
      ],
    };
  }

  if (title.includes("瀛︾敓")) {
    return {
      filename: "瀛︾敓瀵煎叆妯℃澘.xml",
      resultMessage: "\u5bfc\u5165\u6210\u529f 36 \u6761\uff0c\u5931\u8d25 2 \u6761\u3002\u5931\u8d25\u539f\u56e0\uff1a\u7b2c 3 \u884c\u5b66\u53f7\u91cd\u590d\uff1b\u7b2c 11 \u884c\u73ed\u7ea7\u4e0d\u5b58\u5728\u3002",
      accept: ".xlsx,.xls,.xml,.csv",
      sheets: [
        {
          name: "瀛︾敓瀵煎叆",
          rows: [
            ["瀵煎叆璇存槑"],
            ["1. 浠庣 5 琛屽紑濮嬪～鍐欍€?],
            ["2. 瀛﹀彿寤鸿蹇呭～锛屽苟浣滀负鍞竴閿牎楠屻€?],
            ["3. 瀵煎叆鍚庣郴缁熶細鑷姩鍒涘缓骞剁粦瀹氬鐢熻处鍙枫€?],
            ["瀛︾敓濮撳悕", "瀛﹀彿", "骞寸骇", "鐝骇", "鎵嬫満鍙?],
            ["寮犱笁", "20263001", "涓亴涓€骞寸骇", "鏈烘鍒堕€?2301 鐝?, "13800000001"],
            ["鏉庡洓", "20263002", "涓亴涓€骞寸骇", "鏈烘鍒堕€?2301 鐝?, "13800000002"],
          ],
        },
      ],
    };
  }

  if (title.includes("鐝骇浠昏鏁欏笀")) {
    return {
      filename: "鐝骇浠昏鏁欏笀鍏崇郴瀵煎叆妯℃澘.xml",
      resultMessage: "\u5bfc\u5165\u6210\u529f 18 \u6761\uff0c\u5931\u8d25 1 \u6761\u3002\u5931\u8d25\u539f\u56e0\uff1a\u7b2c 7 \u884c\u73ed\u7ea7\u7f16\u53f7\u4e0d\u5b58\u5728\u3002",
      accept: ".xlsx,.xls,.xml,.csv",
      sheets: [
        {
          name: "鐝骇浠昏鏁欏笀鍏崇郴",
          rows: [
            ["瀵煎叆璇存槑"],
            ["1. 浠庣 5 琛屽紑濮嬪～鍐欍€?],
            ["2. 鐝骇缂栧彿闇€涓庣彮绾ф暟鎹竴鑷淬€?],
            ["3. 鍚屼竴鐝骇鍙綍鍏ュ闂ㄨ绋嬩笌浠昏鏁欏笀鍏崇郴銆?],
            ["鐝骇缂栧彿", "鐝骇鍚嶇О", "绉戠洰鍚嶇О", "浠昏鏁欏笀"],
            ["G1-001", "楂樹竴锛?锛夌彮", "鏁板", "寮犺€佸笀"],
            ["G1-001", "楂樹竴锛?锛夌彮", "璇枃", "鍒樿€佸笀"],
            ["NET-2302", "缃戠粶鎶€鏈?2302 鐝?, "璁＄畻鏈虹綉缁滃熀纭€", "鍚磋€佸笀"],
          ],
        },
      ],
    };
  }

  if (title.includes("鐝骇")) {
    return {
      filename: "鐝骇瀵煎叆妯℃澘.xml",
      resultMessage: "\u5bfc\u5165\u6210\u529f 6 \u6761\uff0c\u5931\u8d25 1 \u6761\u3002\u5931\u8d25\u539f\u56e0\uff1a\u7b2c 5 \u884c\u73ed\u7ea7\u7f16\u53f7\u91cd\u590d\u3002",
      accept: ".xlsx,.xls,.xml,.csv",
      sheets: [
        {
          name: "鐝骇瀵煎叆",
          rows: [
            ["瀵煎叆璇存槑"],
            ["1. 浠庣 5 琛屽紑濮嬪～鍐欍€?],
            ["2. 鐝骇缂栧彿寤鸿鍞竴銆?],
            ["3. 鐘舵€佹敮鎸佸～鍐?鍚敤 / 鍋滅敤銆?],
            ["鐝骇鍚嶇О", "鐝骇缂栧彿", "鐘舵€?, "澶囨敞"],
            ["楂樹竴锛?锛夌彮", "G1-001", "鍚敤", "閲嶇偣鎺ㄨ繘鏁板涓庣墿鐞嗗煿浼?],
            ["缃戠粶鎶€鏈?2302 鐝?, "NET-2302", "鍚敤", "瀹炶璇捐緝澶?],
          ],
        },
      ],
    };
  }

  if (title.includes("鎵归噺瀵煎叆") && (currentPage === "question-bank" || currentPage === "question-entry")) {
    return getImportTemplateConfig("瀵煎叆璇曢");
  }

  if (title.includes("鎵归噺瀵煎叆") && (currentPage === "textbooks" || currentPage === "school-textbooks")) {
    return getImportTemplateConfig("鏁欐潗瀵煎叆");
  }

  return {
    filename: "瀵煎叆妯℃澘.xml",
    resultMessage: "\u5bfc\u5165\u6210\u529f 10 \u6761\uff0c\u5931\u8d25 0 \u6761\u3002",
    accept: ".xlsx,.xls,.xml,.csv",
    sheets: [
      {
        name: "瀵煎叆妯℃澘",
        rows: [
          ["瀵煎叆璇存槑"],
          ["1. 浠庣 5 琛屽紑濮嬪～鍐欐寮忔暟鎹€?],
          ["2. 璇蜂繚鎸佽〃澶存牸寮忎笉鍙樸€?],
          ["3. 鑻ユ湁蹇呭～缂哄け锛岀郴缁熶細缁欏嚭澶辫触鍘熷洜銆?],
          ["瀛楁1", "瀛楁2", "瀛楁3"],
          ["绀轰緥1", "绀轰緥2", "绀轰緥3"],
        ],
      },
    ],
  };
}

function buildSpreadsheetXml(config) {
  const rowsXml = (rows) =>
    rows
      .map(
        (row) =>
          `<Row>${row
            .map((cell) => `<Cell><Data ss:Type="String">${escapeXml(cell)}</Data></Cell>`)
            .join("")}</Row>`
      )
      .join("");

  return `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
  <Styles>
    <Style ss:ID="Default" ss:Name="Normal">
      <Alignment ss:Vertical="Center"/>
      <Borders/>
      <Font ss:FontName="Microsoft YaHei" ss:Size="10"/>
      <Interior/>
      <NumberFormat/>
      <Protection/>
    </Style>
  </Styles>
  ${config.sheets
    .map(
      (sheet) => `<Worksheet ss:Name="${escapeXml(sheet.name)}"><Table>${rowsXml(sheet.rows)}</Table></Worksheet>`
    )
    .join("")}
</Workbook>`;
}

function downloadTextFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadImportTemplate(title) {
  const config = getImportTemplateConfig(title);
  const xml = buildSpreadsheetXml(config);
  const previewWindow = window.open("", "_blank");
  if (!previewWindow) {
    downloadTextFile(config.filename, xml, "application/vnd.ms-excel");
    addToast("\u6a21\u677f\u5df2\u4e0b\u8f7d", `${title || "\u5bfc\u5165\u6a21\u677f"} \u5df2\u76f4\u63a5\u4e0b\u8f7d\u4e3a Excel \u6587\u4ef6`);
    return;
  }
  const sheetCards = config.sheets
    .map(
      (sheet) => `
        <section class="sheet-card">
          <div class="sheet-head">
            <h2>${escapeHtml(sheet.name)}</h2>
          </div>
          <div class="sheet-table-wrap">
            <table>
              <tbody>
                ${sheet.rows
                  .map(
                    (row, rowIndex) => `
                      <tr class="${rowIndex < 4 ? "note-row" : rowIndex === 4 ? "header-row" : ""}">
                        ${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}
                      </tr>
                    `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
      `
    )
    .join("");
  previewWindow.document.write(`
    <!doctype html>
    <html lang="zh-CN">
      <head>
        <meta charset="utf-8" />
        <title>${escapeHtml(title || "\u5bfc\u5165\u6a21\u677f")}</title>
        <style>
          body { margin: 0; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; background: #f5f8ff; color: #1b2a41; }
          .page { max-width: 1180px; margin: 0 auto; padding: 28px; }
          .hero { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; }
          .hero h1 { margin: 0 0 8px; font-size: 30px; }
          .hero p { margin: 0; color: #667a95; }
          .hero-actions { display: flex; gap: 12px; }
          .btn { border: 1px solid #cfe0ff; background: #fff; color: #3056d3; border-radius: 12px; padding: 12px 18px; font-weight: 600; cursor: pointer; }
          .btn.primary { background: linear-gradient(135deg, #3c87ff, #1764ff); color: #fff; border-color: transparent; }
          .sheet-card { background: rgba(255,255,255,0.96); border: 1px solid rgba(23,100,255,0.12); border-radius: 20px; box-shadow: 0 12px 28px rgba(22,100,255,0.08); margin-bottom: 18px; overflow: hidden; }
          .sheet-head { padding: 18px 20px; border-bottom: 1px solid rgba(23,100,255,0.12); }
          .sheet-head h2 { margin: 0; font-size: 20px; }
          .sheet-table-wrap { overflow: auto; }
          table { width: 100%; border-collapse: collapse; background: #fff; }
          td { border-bottom: 1px solid rgba(23,100,255,0.08); padding: 12px 14px; white-space: nowrap; }
          .note-row td { color: #5f7391; background: #f8fbff; }
          .header-row td { font-weight: 700; color: #1f3b66; background: #eef4ff; }
        </style>
      </head>
      <body>
        <div class="page">
          <div class="hero">
            <div>
              <h1>${escapeHtml(title || "\u5bfc\u5165\u6a21\u677f")}</h1>
              <p>\u5f53\u524d\u9884\u89c8\u4e3a Excel \u5bfc\u5165\u6a21\u677f\u5185\u5bb9\uff0c\u5305\u542b\u5b57\u6bb5\u8bf4\u660e\u3001\u793a\u4f8b\u6570\u636e\u548c\u5bfc\u5165\u7ea6\u675f\u3002</p>
            </div>
            <div class="hero-actions">
              <button class="btn" onclick="window.print()">\u6253\u5370</button>
              <button class="btn primary" id="downloadBtn">\u4e0b\u8f7d Excel \u6a21\u677f</button>
            </div>
          </div>
          ${sheetCards}
        </div>
        <script>
          const xml = ${JSON.stringify(xml)};
          const filename = ${JSON.stringify(config.filename)};
          document.getElementById("downloadBtn").addEventListener("click", () => {
            const blob = new Blob([xml], { type: "application/vnd.ms-excel" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
          });
        </script>
      </body>
    </html>
  `);
  previewWindow.document.close();
  addToast("\u6a21\u677f\u5df2\u6253\u5f00", `${title || "\u5bfc\u5165\u6a21\u677f"} \u5df2\u5728\u65b0\u6807\u7b7e\u9875\u6253\u5f00`);
}

function addToast(title, message) {
  state.toasts.push({ id: Date.now() + Math.random(), title, message });
  if (state.toasts.length > 4) state.toasts.shift();
  render();
  setTimeout(() => {
    state.toasts = state.toasts.slice(1);
    render();
  }, 2600);
}

function confirmDelete(message) {
  return window.confirm(message || "纭鍒犻櫎褰撳墠鍐呭鍚楋紵");
}

function getCurrentMenu() {
  return menus[state.portal];
}

function findTextbookById(id) {
  const list = [...systemTextbooks, ...schoolTextbooks];
  return list.find((item) => item.id === id);
}

function getCurrentChapterTextbookId() {
  return state.page === "school-chapters" ? state.selectedSchoolTextbookId : state.selectedTextbookId;
}

function flattenChapterOptions(nodes, depth = 0, list = []) {
  nodes.forEach((node) => {
    list.push({
      id: node.id,
      title: node.title,
      depth,
      label: `${"\u3000".repeat(depth)}${node.title}`,
    });
    if (node.children?.length) flattenChapterOptions(node.children, depth + 1, list);
  });
  return list;
}

function flattenKnowledgeOptions(nodes, list = []) {
  nodes.forEach((node) => {
    list.push(node.name);
    if (node.children?.length) flattenKnowledgeOptions(node.children, list);
  });
  return list;
}

function getPaperChapterOptions(subjectName) {
  const textbooks = systemTextbooks.filter((item) => item.subjectPath.includes(subjectName));
  if (!textbooks.length) return [];
  return textbooks.flatMap((book) =>
    flattenChapterOptions(chapterMap[book.id] || []).map((item) => ({
      ...item,
      textbookName: book.name,
      label: `${book.name} / ${item.label}`,
    }))
  );
}

function getPaperKnowledgeOptions(subjectName) {
  const entry = Object.values(knowledgeMap).find((item) => item.subject === subjectName);
  return entry ? flattenKnowledgeOptions(entry.tree || []) : [];
}

function findChapterNode(nodes, id, parent = null) {
  for (const node of nodes) {
    if (node.id === id) return { node, parent };
    if (node.children) {
      const found = findChapterNode(node.children, id, node);
      if (found) return found;
    }
  }
  return null;
}

function removeChapterNode(nodes, id) {
  for (let i = 0; i < nodes.length; i += 1) {
    if (nodes[i].id === id) return nodes.splice(i, 1)[0];
    if (nodes[i].children) {
      const removed = removeChapterNode(nodes[i].children, id);
      if (removed) return removed;
    }
  }
  return null;
}

function moveChapterNode(nodes, id, direction) {
  for (let i = 0; i < nodes.length; i += 1) {
    if (nodes[i].id === id) {
      const targetIndex = direction === "up" ? i - 1 : i + 1;
      if (targetIndex < 0 || targetIndex >= nodes.length) {
        return { moved: false, node: nodes[i] };
      }
      const [current] = nodes.splice(i, 1);
      nodes.splice(targetIndex, 0, current);
      return { moved: true, node: current };
    }
    if (nodes[i].children?.length) {
      const result = moveChapterNode(nodes[i].children, id, direction);
      if (result) return result;
    }
  }
  return null;
}

function findFirstChapterMatchPath(nodes, term, ancestors = []) {
  const keyword = String(term || "").trim().toLowerCase();
  if (!keyword) return null;
  for (const node of nodes) {
    const path = [...ancestors, node.id];
    if (String(node.title || "").toLowerCase().includes(keyword)) {
      return { node, path };
    }
    if (node.children?.length) {
      const found = findFirstChapterMatchPath(node.children, keyword, path);
      if (found) return found;
    }
  }
  return null;
}

function findAllChapterMatchPaths(nodes, term, ancestors = [], matches = []) {
  const keyword = String(term || "").trim().toLowerCase();
  if (!keyword) return matches;
  nodes.forEach((node) => {
    const path = [...ancestors, node.id];
    if (String(node.title || "").toLowerCase().includes(keyword)) {
      matches.push({ id: node.id, title: node.title, path });
    }
    if (node.children?.length) {
      findAllChapterMatchPaths(node.children, keyword, path, matches);
    }
  });
  return matches;
}

function getSiblingTextbooks(textbook) {
  if (!textbook) return [];
  return systemTextbooks.filter((item) => item.subjectPath === textbook.subjectPath);
}

function subjectOptions() {
  const items = [];
  const walk = (nodes, parent = []) => {
    nodes.forEach((node) => {
      const path = [...parent, node.name];
      if (node.type === "subject") items.push({ id: node.id, label: path.join(" / ") });
      if (node.children) walk(node.children, path);
    });
  };
  walk(subjectTree);
  return items;
}

function getPublicSubjects() {
  const publicNode = subjectTree.find((item) => item.id === "public");
  return publicNode ? publicNode.children || [] : [];
}

function getMajorSubjects() {
  const majorNode = subjectTree.find((item) => item.id === "major");
  const rows = [];
  const walk = (nodes, path = { category: "", major: "" }) => {
    nodes.forEach((node) => {
      if (node.type === "category") {
        walk(node.children || [], { category: node.name.replace("鎶€鑰冨ぇ绫伙細", ""), major: "" });
        return;
      }
      if (node.type === "major") {
        walk(node.children || [], { ...path, major: node.name.replace("涓撲笟锛?, "") });
        return;
      }
      if (node.type === "subject") {
        rows.push({
          id: node.id,
          category: path.category,
          major: path.major,
          name: node.name,
          status: node.status,
          textbooks: node.textbooks,
          knowledge: node.knowledge,
        });
      }
    });
  };
  if (majorNode) walk(majorNode.children || []);
  return rows;
}

function getMajorStructure() {
  const majorNode = subjectTree.find((item) => item.id === "major");
  if (!majorNode) return [];
  return (majorNode.children || []).map((categoryNode) => ({
    id: categoryNode.id,
    category: categoryNode.name.replace("鎶€鑰冨ぇ绫伙細", ""),
    status: categoryNode.status || "鍚敤",
    majors: (categoryNode.children || []).map((majorNodeItem) => ({
      id: majorNodeItem.id,
      name: majorNodeItem.name.replace("涓撲笟锛?, ""),
      status: majorNodeItem.status || "鍚敤",
      courses: (majorNodeItem.children || []).map((course) => ({
        id: course.id,
        category: categoryNode.name.replace("鎶€鑰冨ぇ绫伙細", ""),
        major: majorNodeItem.name.replace("涓撲笟锛?, ""),
        name: course.name,
        status: course.status,
        textbooks: course.textbooks,
        knowledge: course.knowledge,
      })),
    })),
  }));
}

function findSubjectNodeById(nodes, id, parent = null) {
  for (const node of nodes) {
    if (node.id === id) return { node, parent };
    if (node.children) {
      const found = findSubjectNodeById(node.children, id, node);
      if (found) return found;
    }
  }
  return null;
}

function findSubjectNodeByIdFromTree(id) {
  return findSubjectNodeById(subjectTree, id, null);
}

function removeSubjectNodeById(id) {
  const found = findSubjectNodeByIdFromTree(id);
  if (!found || !found.parent || !found.parent.children) return null;
  const index = found.parent.children.findIndex((item) => item.id === id);
  if (index === -1) return null;
  return found.parent.children.splice(index, 1)[0];
}

function slugifyId(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-")
    .replace(/^-+|-+$/g, "") || `node-${Date.now()}`;
}

function findKnowledgeNode(nodes, id) {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findKnowledgeNode(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

function findKnowledgeNodeWithParent(nodes, id, parent = null) {
  for (const node of nodes) {
    if (node.id === id) return { node, parent };
    if (node.children) {
      const found = findKnowledgeNodeWithParent(node.children, id, node);
      if (found) return found;
    }
  }
  return null;
}

function removeKnowledgeNode(nodes, id) {
  for (let i = 0; i < nodes.length; i += 1) {
    if (nodes[i].id === id) return nodes.splice(i, 1)[0];
    if (nodes[i].children) {
      const removed = removeKnowledgeNode(nodes[i].children, id);
      if (removed) return removed;
    }
  }
  return null;
}

function moveKnowledgeNode(nodes, id, direction) {
  for (let i = 0; i < nodes.length; i += 1) {
    if (nodes[i].id === id) {
      const targetIndex = direction === "up" ? i - 1 : i + 1;
      if (targetIndex < 0 || targetIndex >= nodes.length) {
        return { moved: false, node: nodes[i] };
      }
      const [current] = nodes.splice(i, 1);
      nodes.splice(targetIndex, 0, current);
      return { moved: true, node: current };
    }
    if (nodes[i].children?.length) {
      const result = moveKnowledgeNode(nodes[i].children, id, direction);
      if (result) return result;
    }
  }
  return null;
}

function findAllKnowledgeMatchPaths(nodes, term, ancestors = [], matches = []) {
  const keyword = String(term || "").trim().toLowerCase();
  if (!keyword) return matches;
  nodes.forEach((node) => {
    const path = [...ancestors, node.id];
    if (`${node.name || ""} ${node.description || ""}`.toLowerCase().includes(keyword)) {
      matches.push({ id: node.id, name: node.name, path });
    }
    if (node.children?.length) {
      findAllKnowledgeMatchPaths(node.children, keyword, path, matches);
    }
  });
  return matches;
}

function filterKnowledgeTree(nodes, term) {
  const keyword = String(term || "").trim().toLowerCase();
  if (!keyword) return nodes;
  return nodes
    .map((node) => {
      const children = filterKnowledgeTree(node.children || [], keyword);
      const selfMatch = `${node.name} ${node.description || ""} ${node.tag || ""}`.toLowerCase().includes(keyword);
      if (selfMatch || children.length) {
        return {
          ...node,
          children,
        };
      }
      return null;
    })
    .filter(Boolean);
}

function getKnowledgeSubjectStatus(subjectId, subjectName) {
  const byId = findSubjectNodeByIdFromTree(subjectId)?.node;
  if (byId?.status) return byId.status;
  const foundByName = getPublicSubjects()
    .concat(getMajorSubjects())
    .find((item) => item.id === subjectId || item.name === subjectName);
  return foundByName?.status || "鍚敤";
}

function getClassById(id) {
  return classes.find((item) => item.id === id) || null;
}

function getStudentsByClassId(classId) {
  return students.filter((item) => item.classId === classId);
}

function buildStudentAccount(studentNo) {
  return `${studentNo}@SCH001`;
}

function getQuestionSubjectById(id) {
  return questionSubjects.find((item) => item.id === id) || questionSubjects[0];
}

function getAllSelectableTags() {
  const groupTags = Object.values(tagItems).flat().map((item) => item.name);
  return Array.from(new Set([...questionTagOptions, ...groupTags]));
}

function inferFileType(fileName) {
  const lower = String(fileName || "").toLowerCase();
  if (lower.endsWith(".pdf")) return "PDF";
  if (lower.endsWith(".doc") || lower.endsWith(".docx")) return "DOCX";
  if (lower.endsWith(".png") || lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "鍥剧墖";
  return "鑷姩璇嗗埆";
}

function pageHeader(title, desc, actions = "") {
  return `
    <div class="page-header">
      <div class="breadcrumbs">${state.portal === "system" ? "绯荤粺绔?/ 瓒呯骇绠＄悊鍛? : "瀛︽牎绔?/ 瀛︽牎绠＄悊鍛?}</div>
      <div class="panel-title">
        <div>
          <h2>${title}</h2>
          ${desc ? `<p>${desc}</p>` : ""}
        </div>
        <div class="hero-actions">${actions}</div>
      </div>
    </div>
  `;
}

function renderSubjectNode(node, depth = 0) {
  const info = node.type === "subject"
    ? `<div class="tree-meta">鐘舵€侊細${node.status} 路 鏁欐潗 ${node.textbooks} 鏈?路 鐭ヨ瘑鐐?${node.knowledge} 涓?/div>`
    : `<div class="tree-meta">${node.description || "缁х画涓嬮捇缁存姢涓嬬骇鐩綍銆?}</div>`;
  const actions = node.type === "subject"
    ? `<div class="table-actions"><button class="table-action primary" data-action="open-modal" data-modal="subject">鏂板涓嬬骇</button><button class="table-action" data-action="open-modal" data-modal="subject">缂栬緫</button><button class="table-action danger" data-action="toast" data-title="鍋滅敤鎻愰啋" data-message="寤鸿鍋滅敤 ${escapeHtml(node.name)}锛屽苟淇濈暀鍘嗗彶鏁欐潗涓庣煡璇嗙偣鍏崇郴銆?>鍋滅敤</button></div>`
    : `<div class="table-actions"><button class="table-action primary" data-action="open-modal" data-modal="subject">鏂板涓嬬骇</button><button class="table-action" data-action="toast" data-title="缁撴瀯缁存姢" data-message="褰撳墠姝ｅ湪缁存姢 ${escapeHtml(node.name)} 鐨勫眰绾х粨鏋勩€?>璋冩暣灞傜骇</button></div>`;
  return `
    <div class="tree-node" style="margin-left:${depth * 12}px">
      <div class="tree-node-head">
        <div>
          <h4>${escapeHtml(node.name)}</h4>
          ${info}
        </div>
        ${actions}
      </div>
      ${node.children ? `<div class="tree-children">${node.children.map((child) => renderSubjectNode(child, 0)).join("")}</div>` : ""}
    </div>
  `;
}

function renderChapterTree(nodes, editable = true) {
  return nodes
    .map(
      (node, index) => {
        const expanded = state.expandedChapterNodes[node.id] !== false;
        const hasChildren = !!(node.children && node.children.length);
        const disableUp = index === 0;
        const disableDown = index === nodes.length - 1;
        return `
      <div class="tree-node chapter-node">
        <div class="tree-node-head chapter-row-head ${state.highlightedChapterId === node.id ? "chapter-row-highlight" : ""}" data-chapter-id="${node.id}" id="chapter-node-${node.id}">
          <div class="chapter-node-title">
            ${hasChildren ? `<button class="tree-toggle" data-action="toggle-chapter-node" data-id="${node.id}">${expanded ? "鈻? : "鈻?}</button>` : `<span class="tree-toggle-placeholder"></span>`}
            <h4>${escapeHtml(node.title)}</h4>
          </div>
          <div class="chapter-row-actions">
            <button class="chapter-icon-action" type="button" title="鏂板涓嬬骇" data-tip="鏂板涓嬬骇" data-action="open-modal" data-modal="chapter" data-mode="add-child" data-id="${node.id}">+</button>
            <button class="chapter-icon-action" type="button" title="涓婄Щ" data-tip="涓婄Щ" data-action="move-chapter-up" data-id="${node.id}" ${disableUp ? "disabled" : ""}>鈫?/button>
            <button class="chapter-icon-action" type="button" title="涓嬬Щ" data-tip="涓嬬Щ" data-action="move-chapter-down" data-id="${node.id}" ${disableDown ? "disabled" : ""}>鈫?/button>
            <button class="chapter-icon-action" type="button" title="缂栬緫" data-tip="缂栬緫" data-action="open-modal" data-modal="chapter" data-mode="edit" data-id="${node.id}">鉁?/button>
            <button class="chapter-icon-action danger" type="button" title="鍒犻櫎" data-tip="鍒犻櫎" data-action="delete-chapter" data-id="${node.id}">脳</button>
          </div>
        </div>
        ${hasChildren && expanded ? `<div class="tree-children">${renderChapterTree(node.children, editable)}</div>` : ""}
      </div>
    `;
      }
    )
    .join("");
}

function renderKnowledgeTree(nodes) {
  return nodes
    .map(
      (node, index) => {
        const expanded = !!state.expandedKnowledgeNodes[node.id];
        const hasChildren = !!(node.children && node.children.length);
        const disableUp = index === 0;
        const disableDown = index === nodes.length - 1;
        return `
      <div class="tree-node knowledge-tree-node">
        <div class="tree-node-head knowledge-row ${state.highlightedKnowledgeId === node.id ? "knowledge-row-highlight" : ""}" id="knowledge-node-${node.id}">
          <div class="knowledge-row-left">
            ${
              hasChildren
                ? `<button class="tree-toggle" data-action="toggle-knowledge-node" data-id="${node.id}">${expanded ? "鈻? : "鈻?}</button>`
                : `<span class="tree-toggle-placeholder"></span>`
            }
            <h4>${escapeHtml(node.name)}</h4>
          </div>
          <div class="knowledge-row-actions">
            <button class="chapter-icon-action" type="button" title="鏂板涓嬬骇" data-tip="鏂板涓嬬骇" data-action="open-modal" data-modal="knowledge" data-mode="add-child" data-id="${node.id}" data-subject-id="${state.page === "school-knowledge" ? state.selectedSchoolKnowledgeSubjectId : state.selectedKnowledgeSubjectId}">+</button>
            <button class="chapter-icon-action" type="button" title="涓婄Щ" data-tip="涓婄Щ" data-action="move-knowledge-up" data-id="${node.id}" ${disableUp ? "disabled" : ""}>鈫?/button>
            <button class="chapter-icon-action" type="button" title="涓嬬Щ" data-tip="涓嬬Щ" data-action="move-knowledge-down" data-id="${node.id}" ${disableDown ? "disabled" : ""}>鈫?/button>
            <button class="chapter-icon-action" type="button" title="缂栬緫" data-tip="缂栬緫" data-action="open-modal" data-modal="knowledge" data-mode="edit" data-id="${node.id}" data-subject-id="${state.page === "school-knowledge" ? state.selectedSchoolKnowledgeSubjectId : state.selectedKnowledgeSubjectId}">鉁?/button>
            <button class="chapter-icon-action danger" type="button" title="鍒犻櫎" data-tip="鍒犻櫎" data-action="delete-knowledge" data-id="${node.id}" data-scope="${state.page === "school-knowledge" ? "school" : "system"}">脳</button>
          </div>
        </div>
        ${
          hasChildren && expanded
            ? `<div class="tree-children">${renderKnowledgeTree(node.children)}</div>`
            : ""
        }
      </div>
    `;
      }
    )
    .join("");
}

function renderKnowledgeGraph(graph, title = "鐭ヨ瘑鍥捐氨", actions = "") {
  return `
    <div class="graph-layout">
      <div class="card knowledge-graph-card">
        <div class="chapter-main-head">
          <div>
            <h3>${escapeHtml(title)}</h3>
          </div>
          <div class="inline-actions">
            ${actions}
            <button class="ghost-btn" data-action="open-graph-editor">鐢诲竷鎿嶄綔</button>
          </div>
        </div>
        <div class="graph-board craft-board">
          <div class="graph-tools">
            <button class="icon-btn">鈯?/button>
            <button class="icon-btn">鈯?/button>
            <button class="icon-btn">鈫?/button>
            <button class="zoom-chip">100%</button>
          </div>
          <svg class="graph-lines" viewBox="0 0 1000 700" preserveAspectRatio="none">
            <line x1="500" y1="360" x2="500" y2="185" class="line-main" />
            <line x1="500" y1="360" x2="735" y2="360" class="line-main" />
            <line x1="500" y1="360" x2="500" y2="535" class="line-main" />
            <line x1="500" y1="360" x2="240" y2="360" class="line-main" />

            <line x1="500" y1="185" x2="330" y2="130" class="line-sub dashed" />
            <line x1="500" y1="185" x2="330" y2="230" class="line-sub dashed" />
            <line x1="500" y1="185" x2="620" y2="110" class="line-sub dashed" />
            <line x1="500" y1="185" x2="645" y2="225" class="line-sub" />
            <line x1="500" y1="185" x2="835" y2="220" class="line-sub dashed" />

            <line x1="240" y1="360" x2="145" y2="310" class="line-sub dashed" />
            <line x1="240" y1="360" x2="210" y2="540" class="line-sub" />

            <line x1="500" y1="535" x2="515" y2="625" class="line-sub" />
            <line x1="500" y1="535" x2="395" y2="665" class="line-sub dashed" />
            <line x1="500" y1="535" x2="675" y2="650" class="line-sub" />
            <line x1="500" y1="535" x2="760" y2="515" class="line-sub dashed" />
            <line x1="735" y1="360" x2="905" y2="325" class="line-sub" />
            <line x1="735" y1="360" x2="790" y2="505" class="line-sub" />
            <line x1="790" y1="505" x2="872" y2="540" class="line-sub dashed" />
          </svg>

          <div class="graph-node craft-node center-node" style="left:50%;top:50%;">
            <strong>宸ヨ壓绯荤粺</strong>
          </div>

          <div class="graph-node craft-node blue-node level-one" style="left:50%;top:24%;">
            <strong>鍒€鍏锋潗鏂?/strong>
            <span class="node-badge blue">13</span>
          </div>
          <div class="graph-node craft-node orange-node level-one" style="left:73%;top:50%;">
            <strong>鏈哄簥鍒氭€?/strong>
            <span class="node-badge orange">12</span>
          </div>
          <div class="graph-node craft-node pink-node level-one pale-node" style="left:50%;top:74%;">
            <strong>鏈烘鍔犲伐鎶€鏈?/strong>
            <span class="node-badge pink">210</span>
          </div>
          <div class="graph-node craft-node green-node level-one" style="left:22%;top:50%;">
            <strong>澶瑰叿绯荤粺</strong>
            <span class="node-badge green">15</span>
          </div>

          <div class="graph-node craft-node pink-node level-two pale-node" style="left:31%;top:11%;"><strong>鐑鐞?br />宸ヨ壓</strong><span class="node-badge pink">7</span></div>
          <div class="graph-node craft-node pink-node level-two pale-node" style="left:31%;top:21%;"><strong>绮惧姞宸?/strong><span class="node-badge pink">19</span></div>
          <div class="graph-node craft-node pink-node level-two pale-node" style="left:62%;top:11%;"><strong>涓昏酱杞?br />閫?/strong><span class="node-badge pink">14</span></div>
          <div class="graph-node craft-node pink-node level-two pale-node" style="left:66%;top:21%;"><strong>绮楀姞宸?/strong><span class="node-badge pink">22</span></div>
          <div class="graph-node craft-node pink-node level-two pale-node" style="left:86%;top:20%;"><strong>鍗婄簿鍔犲伐</strong><span class="node-badge pink">16</span></div>

          <div class="graph-node craft-node pink-node level-two pale-node" style="left:14%;top:42%;"><strong>鍒囧墛閫熷害</strong><span class="node-badge pink">38</span></div>
          <div class="graph-node craft-node green-node level-two" style="left:21%;top:78%;"><strong>澶圭揣鏂规</strong><span class="node-badge green">9</span></div>

          <div class="graph-node craft-node pink-node level-two pale-node" style="left:51%;top:88%;"><strong>鏈烘鍔犲伐姒?br />蹇?/strong><span class="node-badge pink">12</span></div>
          <div class="graph-node craft-node pink-node level-two pale-node" style="left:39%;top:98%;"><strong>杩涚粰閲?/strong><span class="node-badge pink">8</span></div>
          <div class="graph-node craft-node pink-node level-two pale-node" style="left:67%;top:96%;"><strong>鍩哄噯閫?br />鎷?/strong><span class="node-badge pink">18</span></div>
          <div class="graph-node craft-node blue-node level-two" style="left:79%;top:73%;"><strong>楂橀€熼挗</strong><span class="node-badge blue">9</span></div>
          <div class="graph-node craft-node pink-node level-two pale-node" style="left:91%;top:53%;"><strong>琛ㄩ潰绮?br />绯欏害</strong><span class="node-badge pink">12</span></div>
          <div class="graph-node craft-node pink-node level-two pale-node" style="left:91%;top:79%;"><strong>灏哄鍏?br />宸?/strong><span class="node-badge pink">13</span></div>
        </div>
      </div>
    </div>
  `;
}

function getGraphEditorHtml() {
  return `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>鐭ヨ瘑鍥捐氨鐢诲竷缂栬緫鍣?/title>
    <style>
      :root {
        --bg: #f4f7fb;
        --panel: #ffffff;
        --line: #dce6f5;
        --text: #1f2d3d;
        --muted: #6d7f97;
        --blue: #2f6bff;
        --green: #20bf63;
        --orange: #ffab2d;
        --pink: #ff6aa8;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
        background: var(--bg);
        color: var(--text);
      }
      .editor-layout {
        min-height: 100vh;
      }
      .tool-btn, .action-btn {
        border: 1px solid var(--line);
        background: #fff;
        border-radius: 12px;
        padding: 11px 14px;
        font: inherit;
        cursor: pointer;
      }
      .action-btn.primary {
        background: linear-gradient(135deg, #4d88ff, #2f6bff);
        color: #fff;
        border: none;
      }
      .editor-main {
        padding: 20px;
      }
      .editor-topbar {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        align-items: center;
        margin-bottom: 16px;
      }
      .editor-topbar h2 {
        margin: 0 0 6px;
      }
      .editor-topbar p {
        margin: 0;
        color: var(--muted);
      }
      .canvas-card {
        position: relative;
        height: calc(100vh - 120px);
        min-height: 700px;
        border: 1px solid var(--line);
        border-radius: 24px;
        background:
          linear-gradient(0deg, rgba(47, 107, 255, 0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(47, 107, 255, 0.04) 1px, transparent 1px),
          #fbfdff;
        background-size: 32px 32px;
        overflow: hidden;
      }
      .canvas-lines {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .canvas-lines line {
        stroke: #8db4ff;
        stroke-width: 2.4;
      }
      .node {
        position: absolute;
        transform: translate(-50%, -50%);
        border-radius: 999px;
        min-width: 110px;
        min-height: 110px;
        padding: 14px;
        border: 4px solid rgba(255,255,255,0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        color: #fff;
        font-weight: 700;
        box-shadow: 0 16px 30px rgba(31,45,61,0.16);
        cursor: pointer;
        user-select: none;
      }
      .node.small {
        min-width: 88px;
        min-height: 88px;
        font-size: 14px;
      }
      .node.center {
        min-width: 140px;
        min-height: 140px;
        font-size: 28px;
        background: linear-gradient(180deg, #4f87ff, #2f6bff);
      }
      .node.blue { background: linear-gradient(180deg, #558dff, #2f6bff); }
      .node.green { background: linear-gradient(180deg, #39d470, #19bc58); }
      .node.orange { background: linear-gradient(180deg, #ffbf58, #ff9f1c); }
      .node.pink { background: linear-gradient(180deg, #ffa8ca, #ff71ac); }
      .node.selected {
        outline: 4px solid rgba(47, 107, 255, 0.22);
      }
      .node-action-popover {
        position: absolute;
        z-index: 6;
        min-width: 132px;
        padding: 8px;
        border: 1px solid var(--line);
        border-radius: 14px;
        background: rgba(255,255,255,0.96);
        box-shadow: 0 18px 32px rgba(31,45,61,0.14);
        display: grid;
        gap: 8px;
      }
      .popover-btn {
        border: 1px solid var(--line);
        background: #fff;
        border-radius: 10px;
        padding: 9px 10px;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .popover-btn:hover {
        border-color: #9cbcff;
        background: #f4f8ff;
        color: var(--blue);
      }
      .popover-btn.danger:hover {
        border-color: #ffc2c2;
        background: #fff5f5;
        color: #de4e4e;
      }
      .node-tools {
        position: absolute;
        top: 18px;
        right: 18px;
        display: flex;
        gap: 10px;
      }
      .floating-box {
        position: absolute;
        z-index: 5;
        width: 250px;
        background: #fff;
        border: 1px solid var(--line);
        border-radius: 16px;
        padding: 12px;
        box-shadow: 0 18px 32px rgba(31,45,61,0.12);
      }
      .floating-box input {
        width: 100%;
        border: 1px solid var(--line);
        border-radius: 10px;
        padding: 10px 12px;
        font: inherit;
        margin-bottom: 10px;
      }
      .floating-actions {
        display: flex;
        gap: 8px;
      }
      .node-badge {
        position: absolute;
        top: -4px;
        right: -2px;
        min-width: 28px;
        height: 28px;
        padding: 0 7px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: #fff;
        color: #2f6bff;
        font-size: 12px;
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <div class="editor-layout">
      <main class="editor-main">
        <div class="editor-topbar">
          <div>
            <h2>宸ヨ壓绯荤粺鐭ヨ瘑鍥捐氨</h2>
            <p>鐐瑰嚮鑺傜偣锛屽彲浠ユ柊澧炲瓙鑺傜偣/缂栬緫鑺傜偣/鍒犻櫎鑺傜偣锛涘弻鍑诲彲浠ュ揩閫熺紪杈戣妭鐐?/p>
          </div>
          <div class="node-tools">
            <button class="tool-btn" id="zoomInBtn">鏀惧ぇ</button>
            <button class="tool-btn" id="zoomOutBtn">缂╁皬</button>
            <button class="tool-btn" id="resetBtn">閲嶇疆</button>
          </div>
        </div>
        <div class="canvas-card" id="canvas">
          <svg class="canvas-lines" id="lines"></svg>
        </div>
      </main>
    </div>
    <script>
      const canvas = document.getElementById('canvas');
      const lines = document.getElementById('lines');
      let scale = 1;
      let selectedId = 'center';
      let editorBox = null;
      let actionPopover = null;

      const nodes = [
        { id: 'center', label: '宸ヨ壓绯荤粺', x: 500, y: 360, color: 'center', size: 'center', parent: null, badge: '' },
        { id: 'tool', label: '鍒€鍏锋潗鏂?, x: 500, y: 185, color: 'blue', size: '', parent: 'center', badge: '13' },
        { id: 'rigid', label: '鏈哄簥鍒氭€?, x: 735, y: 360, color: 'orange', size: '', parent: 'center', badge: '12' },
        { id: 'process', label: '鏈烘鍔犲伐鎶€鏈?, x: 500, y: 535, color: 'pink', size: '', parent: 'center', badge: '210' },
        { id: 'fixture', label: '澶瑰叿绯荤粺', x: 240, y: 360, color: 'green', size: '', parent: 'center', badge: '15' },
        { id: 'heat', label: '鐑鐞哱\n宸ヨ壓', x: 330, y: 130, color: 'pink', size: 'small', parent: 'tool', badge: '7' },
        { id: 'fine', label: '绮惧姞宸?, x: 330, y: 230, color: 'pink', size: 'small', parent: 'tool', badge: '19' },
        { id: 'speed', label: '涓昏酱杞琝\n閫?, x: 620, y: 110, color: 'pink', size: 'small', parent: 'tool', badge: '14' },
        { id: 'rough', label: '绮楀姞宸?, x: 645, y: 225, color: 'pink', size: 'small', parent: 'tool', badge: '22' },
        { id: 'semi', label: '鍗婄簿鍔犲伐', x: 835, y: 220, color: 'pink', size: 'small', parent: 'tool', badge: '16' },
        { id: 'cut', label: '鍒囧墛閫熷害', x: 145, y: 310, color: 'pink', size: 'small', parent: 'fixture', badge: '38' },
        { id: 'plan', label: '澶圭揣鏂规', x: 210, y: 540, color: 'green', size: 'small', parent: 'fixture', badge: '9' },
        { id: 'concept', label: '鏈烘鍔犲伐\\n姒傚康', x: 515, y: 625, color: 'pink', size: 'small', parent: 'process', badge: '12' },
        { id: 'feed', label: '杩涚粰閲?, x: 395, y: 665, color: 'pink', size: 'small', parent: 'process', badge: '8' },
        { id: 'datum', label: '鍩哄噯閫塡\n鎷?, x: 675, y: 650, color: 'pink', size: 'small', parent: 'process', badge: '18' },
        { id: 'steel', label: '楂橀€熼挗', x: 790, y: 505, color: 'blue', size: 'small', parent: 'rigid', badge: '9' },
        { id: 'surface', label: '琛ㄩ潰绮梊\n绯欏害', x: 905, y: 325, color: 'pink', size: 'small', parent: 'rigid', badge: '12' },
        { id: 'tolerance', label: '灏哄鍏琝\n宸?, x: 872, y: 540, color: 'pink', size: 'small', parent: 'steel', badge: '13' },
      ];

      function render() {
        canvas.querySelectorAll('.node, .floating-box, .node-action-popover').forEach((el) => el.remove());
        lines.innerHTML = '';

        nodes.forEach((node) => {
          if (node.parent) {
            const parent = nodes.find((item) => item.id === node.parent);
            if (!parent) return;
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', parent.x);
            line.setAttribute('y1', parent.y);
            line.setAttribute('x2', node.x);
            line.setAttribute('y2', node.y);
            lines.appendChild(line);
          }
        });

        nodes.forEach((node) => {
          const el = document.createElement('div');
          el.className = 'node ' + node.color + ' ' + node.size + (selectedId === node.id ? ' selected' : '');
          el.style.left = node.x + 'px';
          el.style.top = node.y + 'px';
          el.innerHTML = '<strong>' + node.label.replace(/\\n/g, '<br>') + '</strong>' + (node.badge ? '<span class="node-badge">' + node.badge + '</span>' : '');
          el.addEventListener('click', () => {
            selectedId = node.id;
            render();
            openActionPopover(node);
          });
          el.addEventListener('dblclick', (event) => {
            event.stopPropagation();
            selectedId = node.id;
            render();
            openEditorBox('rename');
          });
          canvas.appendChild(el);
        });
      }

      function removeActionPopover() {
        if (actionPopover) actionPopover.remove();
        actionPopover = null;
      }

      function openActionPopover(node) {
        removeActionPopover();
        actionPopover = document.createElement('div');
        actionPopover.className = 'node-action-popover';
        actionPopover.style.left = Math.min(node.x + 70, 980) + 'px';
        actionPopover.style.top = Math.max(node.y - 20, 24) + 'px';
        actionPopover.innerHTML =
          '<button class="popover-btn" id="popoverAdd">鏂板瀛愯妭鐐?/button>' +
          '<button class="popover-btn" id="popoverRename">缂栬緫鏂囧瓧</button>' +
          (node.id === 'center' ? '' : '<button class="popover-btn danger" id="popoverDelete">鍒犻櫎鑺傜偣</button>');
        canvas.appendChild(actionPopover);
        document.getElementById('popoverAdd').onclick = () => openEditorBox('add');
        document.getElementById('popoverRename').onclick = () => openEditorBox('rename');
        const deleteBtn = document.getElementById('popoverDelete');
        if (deleteBtn) deleteBtn.onclick = () => deleteSelectedNode();
      }

      function openEditorBox(mode) {
        const current = nodes.find((item) => item.id === selectedId);
        if (!current) return;
        removeActionPopover();
        if (editorBox) editorBox.remove();
        editorBox = document.createElement('div');
        editorBox.className = 'floating-box';
        editorBox.style.left = (current.x + 90) + 'px';
        editorBox.style.top = (current.y - 20) + 'px';
        const placeholder = mode === 'rename' ? '淇敼鑺傜偣鍚嶇О' : '鏂板瀛愯妭鐐瑰悕绉?;
        editorBox.innerHTML = '<input id="editorInput" placeholder="' + placeholder + '" value="' + (mode === 'rename' ? current.label.replace(/\\n/g, '') : '') + '" /><div class="floating-actions"><button class="action-btn primary" id="confirmBtn">纭</button><button class="tool-btn" id="cancelBtn">鍙栨秷</button></div>';
        canvas.appendChild(editorBox);
        document.getElementById('editorInput').focus();
        document.getElementById('confirmBtn').onclick = () => {
          const value = document.getElementById('editorInput').value.trim();
          if (!value) return;
          if (mode === 'rename') {
            current.label = value;
          } else {
            const id = 'node_' + Date.now();
            nodes.push({
              id,
              label: value,
              x: Math.min(current.x + 120, 930),
              y: Math.min(current.y + 90, 650),
              color: current.color === 'center' ? 'blue' : current.color,
              size: 'small',
              parent: current.id,
              badge: ''
            });
            selectedId = id;
          }
          editorBox.remove();
          editorBox = null;
          render();
          const active = nodes.find((item) => item.id === selectedId);
          if (active) openActionPopover(active);
        };
        document.getElementById('cancelBtn').onclick = () => {
          editorBox.remove();
          editorBox = null;
        };
      }

      function deleteSelectedNode() {
        if (selectedId === 'center') return;
        const removeIds = new Set([selectedId]);
        let changed = true;
        while (changed) {
          changed = false;
          nodes.forEach((item) => {
            if (item.parent && removeIds.has(item.parent) && !removeIds.has(item.id)) {
              removeIds.add(item.id);
              changed = true;
            }
          });
        }
        for (let i = nodes.length - 1; i >= 0; i -= 1) {
          if (removeIds.has(nodes[i].id)) nodes.splice(i, 1);
        }
        selectedId = 'center';
        removeActionPopover();
        render();
      }

      document.getElementById('zoomInBtn').onclick = () => {
        scale = Math.min(scale + 0.1, 1.5);
        canvas.style.transform = 'scale(' + scale + ')';
        canvas.style.transformOrigin = 'center top';
      };
      document.getElementById('zoomOutBtn').onclick = () => {
        scale = Math.max(scale - 0.1, 0.8);
        canvas.style.transform = 'scale(' + scale + ')';
        canvas.style.transformOrigin = 'center top';
      };
      document.getElementById('resetBtn').onclick = () => {
        scale = 1;
        canvas.style.transform = 'scale(1)';
      };

      canvas.addEventListener('click', (event) => {
        if (event.target === canvas || event.target === lines) {
          removeActionPopover();
          if (editorBox) {
            editorBox.remove();
            editorBox = null;
          }
        }
      });

      render();
    </script>
  </body>
</html>`;
}

function renderTextbookTable(items, school = false) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>鏁欐潗鍚嶇О</th>
            <th>鎵€灞炵鐩?/th>
            <th>${school ? "鏉ユ簮" : "鐗堟湰淇℃伅"}</th>
            <th>鐘舵€?/th>
            <th>${school ? "鏈€杩戠紪杈? : "鏍囩/澶囨敞"}</th>
            <th>鎿嶄綔</th>
          </tr>
        </thead>
        <tbody>
          ${items
            .map(
              (item) => `
              <tr>
                <td>${escapeHtml(item.name)}</td>
                <td>${escapeHtml(item.subjectPath)}</td>
                <td>${escapeHtml(school ? item.source : item.version)}</td>
                <td><span class="tag ${item.status === "鍚敤" ? "success" : "warning"}">${escapeHtml(item.status)}</span></td>
                <td>${escapeHtml(school ? `${item.editor} / ${item.sync}` : `${(item.tags || []).join("銆?)} / ${item.note}`)}</td>
                <td>
                  <div class="table-actions">
                    <button class="table-action primary" data-action="open-page" data-page="${school ? "school-chapters" : "system-chapters"}" data-id="${item.id}">绔犺妭绠＄悊</button>
                    <button class="table-action" data-action="open-modal" data-modal="textbook" data-mode="edit" data-id="${item.id}">缂栬緫</button>
                    ${
                      school
                        ? ""
                        : `<button class="table-action ${item.status === "鍚敤" ? "danger" : "primary"}" data-action="toggle-textbook-status" data-id="${item.id}">${item.status === "鍚敤" ? "鍋滅敤" : "鍚敤"}</button>
                           <button class="table-action danger" data-action="delete-textbook" data-id="${item.id}">鍒犻櫎</button>`
                    }
                  </div>
                </td>
              </tr>
            `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderSubjectsPage() {
  const publicRows = getPublicSubjects();
  const majorRows = getMajorSubjects();
  const majorStructure = getMajorStructure();
  const isPublic = state.subjectTab === "public";
  const selectedKey = state.selectedMajorKey;
  const selectedCourses = majorRows.filter((item) => `${item.category}|${item.major}` === selectedKey);
  const selectedCourseTitle = selectedCourses.length ? `${selectedCourses[0].category} / ${selectedCourses[0].major}` : "璇烽€夋嫨涓撲笟";
  const selectedCategory = selectedCourses.length ? selectedCourses[0].category : (majorStructure[0]?.category || "");
  const selectedMajor = selectedCourses.length ? selectedCourses[0].major : (majorStructure[0]?.majors[0]?.name || "");
  const selectedMajorNode = findSubjectNodeByIdFromTree(
    majorStructure
      .flatMap((item) => item.majors.map((major) => ({ key: `${item.category}|${major.name}`, nodeId: major.courses[0]?.id })))
      .find((item) => item.key === selectedKey)?.nodeId || ""
  );
  return `
    ${pageHeader("绉戠洰绠＄悊", "绉戠洰椤垫敼鎴愭寜鍏叡璇俱€佷笓涓氳鍒嗘爮鏌ョ湅銆傚叕鍏辫鐩存帴鍒楄〃缁存姢锛屼笓涓氳閫氳繃绛涢€夋煡鐪嬫妧鑰冨ぇ绫汇€佷笓涓氬拰绉戠洰锛岄伩鍏嶆爲缁撴瀯杩囨繁褰卞搷娴忚銆?)}
    <div class="card section">
      <div class="panel-title">
        <div class="subject-tabbar">
          <button class="subject-tab ${isPublic ? "active" : ""}" data-action="switch-subject-tab" data-tab="public">鍏叡璇?/button>
          <button class="subject-tab ${!isPublic ? "active" : ""}" data-action="switch-subject-tab" data-tab="major">涓撲笟璇?/button>
        </div>
        <div class="inline-actions">
          <button class="ghost-btn" data-action="toast" data-title="瀵煎叆绉戠洰" data-message="鏀寔涓婁紶 Excel 鏂囦欢锛岀郴缁熷皢鏍￠獙澶х被銆佷笓涓氥€佺鐩叧绯伙紝骞跺弽棣堝鍏ユ垚鍔熷拰澶辫触鍘熷洜銆?>瀵煎叆绉戠洰</button>
          ${isPublic ? `<button class="primary-btn" data-action="open-modal" data-modal="subject" data-mode="create-public">鏂板绉戠洰</button>` : ""}
        </div>
      </div>
      <div class="toolbar">
        <div class="filters">
          ${
            isPublic
              ? `
            <div class="field"><label>鐘舵€?/label><select><option>鍏ㄩ儴</option><option>鍚敤</option><option>鍋滅敤</option></select></div>
            <div class="field"><label>鍏抽敭璇?/label><input placeholder="鎼滅储鍏叡璇惧悕绉? /></div>
            <div class="field"><label>鎺掑簭鏂瑰紡</label><select><option>榛樿鎺掑簭</option><option>鏁欐潗鏁伴檷搴?/option><option>鐭ヨ瘑鐐规暟闄嶅簭</option></select></div>
            <div class="field"><label>鏌ョ湅鑼冨洿</label><select><option>鍏ㄩ儴</option><option>鍚敤涓?/option><option>宸插仠鐢?/option></select></div>
          `
              : `
            <div class="field"><label>鎶€鑰冨ぇ绫?/label><select><option>鍏ㄩ儴澶х被</option><option>淇℃伅鎶€鏈?/option><option>鍖昏嵂鍗敓</option></select></div>
            <div class="field"><label>涓撲笟</label><select><option>鍏ㄩ儴涓撲笟</option><option>缃戠粶鎶€鏈?/option><option>杞欢鎶€鏈?/option><option>鎶ょ悊</option></select></div>
            <div class="field"><label>鐘舵€?/label><select><option>鍏ㄩ儴</option><option>鍚敤</option><option>鍋滅敤</option></select></div>
            <div class="field"><label>鍏抽敭璇?/label><input placeholder="鎼滅储涓撲笟璇剧鐩? /></div>
          `
          }
        </div>
      </div>
      ${
        isPublic
          ? `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>绉戠洰鍚嶇О</th>
                <th>鐘舵€?/th>
                <th>鏁欐潗鏁?/th>
                <th>鐭ヨ瘑鐐规暟</th>
                <th>鎿嶄綔</th>
              </tr>
            </thead>
            <tbody>
              ${publicRows
                .map(
                  (item) => `
                <tr>
                  <td>${escapeHtml(item.name)}</td>
                  <td><span class="tag ${item.status === "鍚敤" ? "success" : "warning"}">${escapeHtml(item.status)}</span></td>
                  <td>${item.textbooks}</td>
                  <td>${item.knowledge}</td>
                  <td>
                    <div class="table-actions">
                      <button class="table-action" data-action="open-modal" data-modal="subject" data-mode="edit" data-id="${item.id}">缂栬緫</button>
                      <button class="table-action ${item.status === "鍚敤" ? "danger" : "primary"}" data-action="toggle-subject-status" data-id="${item.id}">${item.status === "鍚敤" ? "鍋滅敤" : "鍚敤"}</button>
                      <button class="table-action danger" data-action="delete-subject" data-id="${item.id}">鍒犻櫎</button>
                    </div>
                  </td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `
          : `
        <div class="subject-major-layout">
          <div class="card major-tree-panel">
            <div class="panel-title">
              <div>
                <h3>鎶€鑰冨ぇ绫讳笌涓撲笟</h3>
              </div>
              <button class="primary-btn small-btn" data-action="open-modal" data-modal="major-category">鏂板澶х被</button>
            </div>
            <div class="major-tree-list">
              ${majorStructure
                .map(
                  (category) => `
                <div class="major-category-card">
                  <div class="major-category-head">
                    <div>
                      <h4>${escapeHtml(category.category)}</h4>
                      <div class="tree-meta">涓嬪睘涓撲笟 ${category.majors.length} 涓?/div>
                    </div>
                    <div class="table-actions hover-actions">
                      <button class="table-action" data-action="open-modal" data-modal="major-category" data-mode="edit" data-id="${findSubjectNodeByIdFromTree(subjectTree.find((s)=>s.id==='major').children.find((c)=>c.name===`鎶€鑰冨ぇ绫伙細${category.category}`)?.id || '')?.node?.id || ''}">缂栬緫</button>
                      <button class="table-action primary" data-action="open-modal" data-modal="major-profession" data-category="${escapeHtml(category.category)}">鏂板涓撲笟</button>
                      <button class="table-action danger" data-action="delete-subject" data-id="${subjectTree.find((s)=>s.id==='major').children.find((c)=>c.name===`鎶€鑰冨ぇ绫伙細${category.category}`)?.id || ''}">鍒犻櫎</button>
                    </div>
                  </div>
                  <div class="major-profession-list">
                    ${category.majors
                      .map(
                        (major) => `
                      <button class="major-profession-item ${selectedKey === `${category.category}|${major.name}` ? "active-card" : ""}" data-action="select-major-node" data-key="${category.category}|${major.name}">
                        <div>
                          <strong>${escapeHtml(major.name)}</strong>
                          <div class="tree-meta">璇剧▼ ${major.courses.length} 闂?/div>
                        </div>
                        <div class="table-actions hover-actions">
                          <span class="table-action" data-action="open-modal" data-modal="major-profession" data-mode="edit" data-id="${subjectTree.find((s)=>s.id==='major').children.flatMap((c)=>c.children||[]).find((m)=>m.name===`涓撲笟锛?{major.name}`)?.id || ''}">缂栬緫</span>
                          <span class="table-action danger" data-action="delete-subject" data-id="${subjectTree.find((s)=>s.id==='major').children.flatMap((c)=>c.children||[]).find((m)=>m.name===`涓撲笟锛?{major.name}`)?.id || ''}">鍒犻櫎</span>
                        </div>
                      </button>
                    `
                      )
                      .join("")}
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
          <div class="card major-course-panel">
            <div class="panel-title">
              <div>
                <h3>${escapeHtml(selectedCourseTitle)} 绉戠洰</h3>
                <p>鍙充晶浠呭睍绀哄綋鍓嶉€変腑涓撲笟涓嬬殑绉戠洰锛屾敮鎸佹柊澧炪€佺紪杈戙€佸仠鐢ㄣ€佸垹闄ゃ€?/p>
              </div>
              <button class="primary-btn" data-action="open-modal" data-modal="subject" data-mode="create-major-subject" data-category="${escapeHtml(selectedCategory)}" data-major="${escapeHtml(selectedMajor)}">鏂板绉戠洰</button>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>绉戠洰鍚嶇О</th>
                    <th>鐘舵€?/th>
                    <th>鏁欐潗鏁?/th>
                    <th>鐭ヨ瘑鐐规暟</th>
                    <th>鎿嶄綔</th>
                  </tr>
                </thead>
                <tbody>
                  ${selectedCourses
                    .map(
                      (item) => `
                    <tr>
                      <td>${escapeHtml(item.name)}</td>
                      <td><span class="tag ${item.status === "鍚敤" ? "success" : "warning"}">${escapeHtml(item.status)}</span></td>
                      <td>${item.textbooks}</td>
                      <td>${item.knowledge}</td>
                      <td>
                        <div class="table-actions">
                          <button class="table-action" data-action="open-modal" data-modal="subject" data-mode="edit" data-id="${item.id}">缂栬緫</button>
                          <button class="table-action ${item.status === "鍚敤" ? "danger" : "primary"}" data-action="toggle-subject-status" data-id="${item.id}">${item.status === "鍚敤" ? "鍋滅敤" : "鍚敤"}</button>
                          <button class="table-action danger" data-action="delete-subject" data-id="${item.id}">鍒犻櫎</button>
                        </div>
                      </td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `
      }
    </div>
  `;
}

function renderTextbooksPage() {
  return `
    ${pageHeader("鏁欐潗绠＄悊", "鏁欐潗鎸傛帴鍒版柊鐨勭鐩爲锛岀増鏈俊鎭繚鐣欏彲閫夊瓧娈碉紝绔犺妭缁存姢杩涘叆鐙珛瀛愰〉闈€?, `
      <button class="ghost-btn" data-action="toast" data-title="鏁欐潗瀵煎叆" data-message="鏀寔 Excel 瀵煎叆鏁欐潗鍩虹淇℃伅锛屽苟鏍￠獙鎵€灞炵鐩矾寰勩€?>鎵归噺瀵煎叆</button>
      <button class="primary-btn" data-action="open-modal" data-modal="textbook">鏂板鏁欐潗</button>
    `)}
    <div class="card section">
      <div class="toolbar">
        <div class="filters">
          <div class="field"><label>绉戠洰灞傜骇</label><select><option>鍏ㄩ儴绉戠洰</option><option>鍏叡璇?/option><option>涓撲笟璇?/ 淇℃伅鎶€鏈?/option></select></div>
          <div class="field"><label>鐘舵€?/label><select><option>鍏ㄩ儴</option><option>鍚敤</option><option>鍋滅敤</option></select></div>
          <div class="field"><label>鏉ユ簮绫诲瀷</label><select><option>绯荤粺鏁欐潗</option><option>鍚屾妯℃澘</option></select></div>
          <div class="field"><label>鍏抽敭璇?/label><input placeholder="鎼滅储鏁欐潗鍚嶇О/鐗堟湰淇℃伅" /></div>
        </div>
      </div>
      ${renderTextbookTable(systemTextbooks)}
    </div>
  `;
}

function renderChapterPage(school = false) {
  const textbookId = school ? state.selectedSchoolTextbookId : state.selectedTextbookId;
  const textbook = findTextbookById(textbookId);
  const chapters = chapterMap[textbookId] || [];
  const subjectText = textbook ? textbook.subjectPath.split(" / ").pop() : "";
  const siblingTextbooks = getSiblingTextbooks(textbook);
  const matchCount = state.chapterSearch.matches.length;
  const currentMatch = matchCount > 0 ? state.chapterSearch.activeIndex + 1 : 0;
  const showSearchStatus = !!state.chapterFilters.term.trim();
  return `
    ${pageHeader(`${school ? "瀛︽牎" : "绯荤粺"}绔犺妭绠＄悊`, "", `
      <button class="ghost-btn" data-action="open-page" data-page="${school ? "school-textbooks" : "textbooks"}">杩斿洖鏁欐潗鍒楄〃</button>
      <button class="ghost-btn" data-action="toast" data-title="绔犺妭瀵煎叆" data-message="鏀寔涓婁紶 Excel 鏂囦欢锛屽厛鏍￠獙骞堕瑙堢珷鑺傜粨鏋勶紝鍐嶇‘璁ゅ鍏ャ€?>瀵煎叆绔犺妭</button>
      <button class="ghost-btn" data-action="open-modal" data-modal="ai-chapter">AI 璇嗗埆鐩綍</button>
      <button class="primary-btn" data-action="open-modal" data-modal="chapter">鏂板绔犺妭</button>
    `)}
    <div class="chapter-workbench section">
      <div class="card chapter-side">
        <div class="panel-title">
          <div>
            <h3>褰撳墠璇剧▼</h3>
          </div>
        </div>
        <div class="chapter-current-subject">${escapeHtml(subjectText)}</div>
        <div class="chapter-current-book">
          <div class="muted">褰撳墠鏁欐潗</div>
          <strong>${escapeHtml(textbook ? textbook.name : "")}</strong>
        </div>
        <div class="chapter-chip-list">
          ${siblingTextbooks.map((item) => `<button class="chip version-chip ${item.id === textbookId ? "active" : ""}" data-action="select-chapter-textbook" data-id="${item.id}" data-scope="${school ? "school" : "system"}">${escapeHtml(item.name)}</button>`).join("")}
        </div>
      </div>
      <div class="card chapter-main">
        <div class="chapter-main-head">
          <div>
            <h3>绔犺妭鏍?/h3>
          </div>
          <div class="inline-actions">
            <div class="chapter-search">
              <input data-action="set-chapter-filter" data-key="term" value="${escapeHtml(state.chapterFilters.term)}" placeholder="鎼滅储绔犺妭鍚嶇О" />
              <button class="ghost-btn" data-action="search-chapter">鎼滅储</button>
              ${showSearchStatus ? `
                <div class="chapter-search-status ${matchCount ? "has-result" : ""}">
                  <span>${matchCount ? `${currentMatch} / ${matchCount}` : "0 / 0"}</span>
                  <div class="chapter-search-nav">
                    <button class="chapter-nav-btn" data-action="chapter-search-prev" ${matchCount > 1 ? "" : "disabled"}>鈫?/button>
                    <button class="chapter-nav-btn" data-action="chapter-search-next" ${matchCount > 1 ? "" : "disabled"}>鈫?/button>
                  </div>
                </div>
              ` : ""}
            </div>
            <button class="primary-btn" data-action="open-modal" data-modal="chapter">鏂板绔犺妭</button>
          </div>
        </div>
        <div class="chapter-canvas">
          <div class="tree-list chapter-tree">${renderChapterTree(chapters, true)}</div>
        </div>
      </div>
    </div>
  `;
}

function renderKnowledgePage(school = false) {
  const dataset = school ? schoolKnowledgeMap : knowledgeMap;
  const view = school ? state.selectedSchoolKnowledgeView : state.selectedKnowledgeView;
  const selectedId = school ? state.selectedSchoolKnowledgeSubjectId : state.selectedKnowledgeSubjectId;
  const currentId = dataset[selectedId] ? selectedId : Object.keys(dataset)[0];
  const current = dataset[currentId];
  const countKnowledgeNodes = (items) =>
    items.reduce((total, item) => total + 1 + (item.children ? countKnowledgeNodes(item.children) : 0), 0);
  const subjectEntries = Object.entries(dataset)
    .map(([id, value]) => ({
      id,
      name: value.subject,
      count: countKnowledgeNodes(value.tree || []),
      status: getKnowledgeSubjectStatus(id, value.subject),
    }))
    .filter((item) => !state.knowledgeFilters.subjectTerm || item.name.toLowerCase().includes(state.knowledgeFilters.subjectTerm.toLowerCase()));
  const matchCount = state.knowledgeSearch.matches.length;
  const currentMatch = matchCount > 0 ? state.knowledgeSearch.activeIndex + 1 : 0;
  const showKnowledgeSearchStatus = !!state.knowledgeFilters.term.trim();
  const viewSwitch = `
    <div class="knowledge-switch">
      <button class="subject-tab ${view === "graph" ? "active" : ""}" data-action="switch-knowledge-view" data-view="graph" data-scope="${school ? "school" : "system"}">鍥捐氨瑙嗗浘</button>
      <button class="subject-tab ${view === "tree" ? "active" : ""}" data-action="switch-knowledge-view" data-view="tree" data-scope="${school ? "school" : "system"}">鏍戝舰瑙嗗浘</button>
    </div>
  `;
  const treeSearch = `
    <div class="chapter-search knowledge-tree-search">
      <input data-action="set-knowledge-filter" data-key="term" value="${escapeHtml(state.knowledgeFilters.term)}" placeholder="鎼滅储鐭ヨ瘑鐐瑰悕绉? />
      <button class="ghost-btn" data-action="search-knowledge">鎼滅储</button>
      ${showKnowledgeSearchStatus ? `
        <div class="chapter-search-status ${matchCount ? "has-result" : ""}">
          <span>${matchCount ? `${currentMatch} / ${matchCount}` : "0 / 0"}</span>
          <div class="chapter-search-nav">
            <button class="chapter-nav-btn" data-action="knowledge-search-prev" ${matchCount > 1 ? "" : "disabled"}>鈫?/button>
            <button class="chapter-nav-btn" data-action="knowledge-search-next" ${matchCount > 1 ? "" : "disabled"}>鈫?/button>
          </div>
        </div>
      ` : ""}
    </div>
  `;
  return `
    ${pageHeader(`${school ? "瀛︽牎" : ""}鐭ヨ瘑鐐圭鐞哷, "", `
      <button class="ghost-btn" data-action="toast" data-title="鐭ヨ瘑鐐瑰鍏? data-message="鏀寔涓婁紶 Excel 鏂囦欢锛屾牎楠屽悗棰勮鐭ヨ瘑鐐规爲缁撴瀯骞剁‘璁ゅ鍏ャ€?>瀵煎叆</button>
    `)}
    <div class="card section knowledge-shell">
      <div class="knowledge-workbench">
        <div class="card knowledge-side">
          <div class="panel-title">
            <div>
              <h3>绉戠洰鍒楄〃</h3>
            </div>
          </div>
          <div class="knowledge-subject-search">
            <input data-action="set-knowledge-filter" data-key="subjectTerm" value="${escapeHtml(state.knowledgeFilters.subjectTerm)}" placeholder="鎼滅储绉戠洰..." />
          </div>
          <div class="list-cards">
            ${subjectEntries
              .map(
                (item) => `
              <div class="item-card selectable-card ${item.id === currentId ? "active-card" : ""}" data-action="select-knowledge-subject" data-id="${item.id}" data-scope="${school ? "school" : "system"}" role="button" tabindex="0">
                <div class="item-card-head">
                  <div>
                    <h4>${escapeHtml(item.name)}</h4>
                    ${item.status === "鍋滅敤" ? `<div class="item-card-status"><span class="tag warning">宸插仠鐢?/span></div>` : ""}
                    <div class="tree-meta">鍏宠仈鐭ヨ瘑鐐癸細${item.count} 涓?/div>
                  </div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
        <div class="knowledge-center">
          ${
            view === "tree"
              ? `
            <div class="card knowledge-tree-card">
              <div class="chapter-main-head">
                <div>
                  <h3>${escapeHtml(current.subject)} 鐭ヨ瘑鐐?/h3>
                </div>
                <div class="inline-actions">
                  ${viewSwitch}
                  ${treeSearch}
                  <button class="primary-btn" data-action="open-modal" data-modal="knowledge" data-mode="add-root" data-subject-id="${currentId}">鏂板鐭ヨ瘑鐐?/button>
                </div>
              </div>
              <div class="tree-list">${(current.tree || []).length ? renderKnowledgeTree(current.tree || []) : `<div class="empty"><p>鏆傛棤鐭ヨ瘑鐐?/p></div>`}</div>
            </div>
          `
              : renderKnowledgeGraph(current.graph, `${current.subject} 鐭ヨ瘑鐐筦, viewSwitch)
          }
        </div>
      </div>
    </div>
  `;
}

function renderTagsPage(school = false) {
  const filteredGroups = tagGroups.filter((item) => item.name.toLowerCase().includes(state.tagFilters.groupKeyword.toLowerCase()));
  const currentGroup = filteredGroups.find((item) => item.id === state.selectedTagGroupId) || filteredGroups[0] || tagGroups[0];
  const items = (tagItems[currentGroup?.id] || []).filter((item) => item.name.toLowerCase().includes(state.tagFilters.itemKeyword.toLowerCase()));
  return `
    ${pageHeader(`${school ? "瀛︽牎" : ""}鏍囩绠＄悊`, "", `
      <button class="ghost-btn" data-action="toast" data-title="瀵煎叆鏍囩" data-message="${school ? "瀛︽牎绔敮鎸佸鍏ュ鏍¤嚜瀹氫箟鏍囩涓庢爣绛鹃」銆?: "绯荤粺绔敮鎸佹壒閲忓鍏ユ爣绛惧垎绫讳笌鏍囩椤广€?}">瀵煎叆鏍囩</button>
    `)}
    <div class="split-layout section">
      <div class="card tree-card">
        <div class="panel-title">
          <div>
            <h3>鏍囩鍒嗙被</h3>
          </div>
          <button class="primary-btn small-btn" data-action="open-modal" data-modal="tag-group">鏂板鏍囩鍒嗙被</button>
        </div>
        <div class="major-tree-filters">
          <input data-action="set-tag-filter" data-key="groupKeyword" value="${escapeHtml(state.tagFilters.groupKeyword)}" placeholder="鎼滅储鏍囩鍒嗙被" />
        </div>
        <div class="list-cards">
          ${filteredGroups
            .map(
              (group) => `
              <div class="item-card selectable-card ${group.id === currentGroup.id ? "active-card" : ""}" data-action="select-tag-group" data-id="${group.id}" role="button" tabindex="0">
                <div class="item-card-head">
                  <div>
                    <h4>${escapeHtml(group.name)}</h4>
                  </div>
                  <button type="button" class="icon-btn hover-icon-btn" data-action="toast" data-title="缂栬緫鍒嗙被" data-message="褰撳墠鍒嗙被鐨勯€夋嫨绫诲瀷銆侀€傜敤瀵硅薄銆佺姸鎬佸潎鍙淮鎶ゃ€?>鉁?/button>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
      <div class="card detail-card">
        <div class="panel-title">
          <div>
            <h3>${escapeHtml(currentGroup.name)}</h3>
          </div>
          <div class="tag-list-toolbar compact-tag-toolbar">
            <input data-action="set-tag-filter" data-key="itemKeyword" value="${escapeHtml(state.tagFilters.itemKeyword)}" placeholder="鎼滅储鏍囩鍚嶇О" />
            <button class="primary-btn small-btn" data-action="open-modal" data-modal="tag-item" data-group-id="${currentGroup.id}">鏂板鏍囩</button>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>鏍囩鍚嶇О</th>
                <th>鎵€灞炲垎绫?/th>
                <th>鎺掑簭</th>
                <th>澶囨敞</th>
                <th>鎿嶄綔</th>
              </tr>
            </thead>
            <tbody>
              ${items
                .map(
                  (item, index) => `
                  <tr>
                    <td>${escapeHtml(item.name)}</td>
                    <td>${escapeHtml(currentGroup.name)}</td>
                    <td>${item.sort}</td>
                    <td>${escapeHtml(item.remark)}</td>
                    <td>
                      <div class="table-actions">
                        <button class="table-action" data-action="open-modal" data-modal="tag-item" data-mode="edit" data-group-id="${currentGroup.id}" data-index="${index}">淇敼</button>
                        <button class="table-action danger" data-action="delete-tag-item" data-group-id="${currentGroup.id}" data-index="${index}">鍒犻櫎</button>
                      </div>
                    </td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderQuestionBankPage() {
  const currentSubject = getQuestionSubjectById(state.selectedQuestionSubjectId);
  const filtered = questions.filter((item) => {
    if (state.selectedQuestionSubjectId && item.subjectId !== state.selectedQuestionSubjectId) return false;
    if (state.selectedQuestionTextbook && item.textbook !== state.selectedQuestionTextbook) return false;
    if (state.questionFilters.status !== "鍏ㄩ儴" && item.status !== state.questionFilters.status) return false;
    if (state.questionFilters.type !== "鍏ㄩ儴" && item.type !== state.questionFilters.type) return false;
    if (state.questionFilters.difficulty !== "鍏ㄩ儴" && item.difficulty !== state.questionFilters.difficulty) return false;
    if (state.questionFilters.category !== "鍏ㄩ儴" && item.category !== state.questionFilters.category) return false;
    return true;
  });
  const textbookOptions = currentSubject?.textbooks || [];
  const chapterTree = [
    {
      title: currentSubject.chapter || "鍑芥暟涓庡鏁?,
      children: ["鍑芥暟姒傚康涓庢€ц川", "瀵兼暟鐨勫畾涔?, "瀵兼暟搴旂敤"],
    },
    { title: "涓夎鍑芥暟", children: [] },
    { title: "鏁板垪涓庝笉绛夊紡", children: [] },
    { title: "瑙ｆ瀽鍑犱綍", children: [] },
    { title: "姒傜巼涓庣粺璁?, children: [] },
  ];
  return `
    ${pageHeader("棰樺簱绠＄悊", "鍏叡璇曢璧勬簮鍒楄〃锛屾敮鎸佽瘯棰樻柊澧炪€佸鍏ャ€佺紪杈戙€佸垹闄ゅ拰鏍囩鎸傝浇銆?, `
      <button class="ghost-btn" data-action="toast" data-title="瀵煎叆璇曢" data-message="鏀寔 Word / Excel 妯℃澘瀵煎叆璇曢涓庤В鏋愬唴瀹广€?>瀵煎叆璇曢</button>
      <button class="primary-btn" data-action="open-page" data-page="question-entry">鏂板璇曢</button>
    `)}
    <div class="question-overview section">
      <div class="card question-context-card">
        <div class="question-context-head">
          <div class="side-label">褰撳墠绉戠洰</div>
          <select class="subject-select-compact" data-action="change-question-subject">
            ${questionSubjects.map((item) => `<option value="${item.id}" ${item.id === state.selectedQuestionSubjectId ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}
          </select>
        </div>
        <div class="question-context-book">
          <div class="side-book-title">褰撳墠鏁欐潗</div>
          <div class="chip active version-chip">${escapeHtml(state.selectedQuestionTextbook)}</div>
        </div>
        <div class="question-segment-tabs compact-segment-tabs question-context-tabs">
          <button class="subject-tab active">绔犺妭鐩綍</button>
          <button class="subject-tab">鐭ヨ瘑鍥捐氨</button>
        </div>
        <p class="muted side-tree-hint">鎸夋暀鏉愮珷鑺傛煡鐪嬮鐩垎甯冿紝鍙垏鎹㈡暀鏉愪笌绔犺妭鍚庣户缁瓫棰樸€?/p>
      </div>
      <div class="question-stats-grid">
        ${questionStats.map((item) => `<div class="card stat-card stat-${item.tone}"><span>${item.label}</span><strong>${item.value}</strong></div>`).join("")}
      </div>
    </div>
    <div class="question-workbench section">
      <div class="card question-side question-side-card">
        <div class="question-tree-pane plain-tree-pane">
          ${chapterTree
            .map(
              (node, index) => `
            <div class="plain-tree-group ${index === 2 ? "soft-active" : ""}">
              <div class="plain-tree-row">
                <div class="inline-list tree-title-wrap">
                  <span class="tree-arrow">${index === 0 ? "鈱? : "鈥?}</span>
                  <span class="tree-folder">鈻?/span>
                  <span class="tree-row-text">${escapeHtml(node.title)}</span>
                </div>
                <input type="checkbox" />
              </div>
              ${
                index === 0 && node.children.length
                  ? `<div class="plain-tree-children">${node.children
                      .map(
                        (child) => `
                      <div class="plain-tree-child">
                        <div class="inline-list tree-title-wrap">
                          <span class="tree-child-indent"></span>
                          <span class="tree-file">鈻?/span>
                          <span class="tree-row-text">${escapeHtml(child)}</span>
                        </div>
                        <input type="checkbox" />
                      </div>
                    `
                      )
                      .join("")}</div>`
                  : ""
              }
            </div>
          `
            )
            .join("")}
        </div>
      </div>
      <div class="card question-main">
        <div class="question-search-toolbar">
          <input class="question-search-input" placeholder="鎼滅储棰樺共涓嬨€佽瘯棰樼紪鍙枫€佽绋嬨€佺煡璇嗙偣..." />
          <div class="question-batch-actions">
            <button class="ghost-btn" data-action="open-modal" data-modal="tag-picker" data-target="question-batch">鎵归噺鎵撴爣绛?/button>
            <button class="ghost-btn" data-action="toast" data-title="鎵归噺鍋滅敤" data-message="宸叉寜褰撳墠鍕鹃€夎寖鍥存壒閲忓仠鐢ㄨ瘯棰樸€?>鎵归噺鍋滅敤</button>
            <button class="ghost-btn" data-action="toast" data-title="鎵归噺瀵煎叆" data-message="鏀寔瀵煎叆鏇村璇曢骞惰嚜鍔ㄨ繘鍏ヨВ鏋愮‘璁ゃ€?>鎵归噺瀵煎叆</button>
            <button class="ghost-btn" data-action="reset-question-filters">閲嶇疆</button>
          </div>
        </div>
        <div class="selection-tip selection-tip-bar">
          <div>褰撳墠宸查€?<strong>${state.selectedQuestionIds.length}</strong> 閬撹瘯棰橈紝鍙墽琛屾壒閲忔墦鏍囩銆佹壒閲忓仠鐢ㄣ€佸鍏ヨˉ褰曠瓑鎿嶄綔銆?/div>
          <div class="muted">寤鸿鍏堟寜绉戠洰銆佺珷鑺傘€侀鍨嬬瓫閫夊悗鍐嶆壒閲忓鐞嗐€?/div>
        </div>
        <div class="question-filter-groups question-filter-panel">
          <div class="filter-row"><span>鐘舵€?</span>${["鍏ㄩ儴", "姝ｅ父", "寰呭畬鍠?, "宸插仠鐢?].map((item) => `<button class="chip ${state.questionFilters.status === item ? "active" : ""}" data-action="set-question-filter" data-key="status" data-value="${item}">${item}</button>`).join("")}</div>
          <div class="filter-row"><span>棰樺瀷:</span>${["鍏ㄩ儴", "鍗曢€夐", "澶氶€夐", "濉┖棰?, "瑙ｇ瓟棰?, "鍒ゆ柇棰?].map((item) => `<button class="chip ${state.questionFilters.type === item ? "active" : ""}" data-action="set-question-filter" data-key="type" data-value="${item}">${item}</button>`).join("")}</div>
          <div class="filter-row"><span>闅惧害:</span>${["鍏ㄩ儴", "绠€鍗?, "涓瓑", "鍥伴毦"].map((item) => `<button class="chip ${state.questionFilters.difficulty === item ? "active" : ""}" data-action="set-question-filter" data-key="difficulty" data-value="${item}">${item}</button>`).join("")}</div>
          <div class="filter-row"><span>鍒嗙被:</span>${["鍏ㄩ儴", "鍏稿瀷棰?, "鍘嬭酱棰?, "鍚屾棰?, "鏂版枃鍖栭", "璇炬湰鍘熼"].map((item) => `<button class="chip ${state.questionFilters.category === item ? "active" : ""}" data-action="set-question-filter" data-key="category" data-value="${item}">${item}</button>`).join("")}</div>
        </div>
        <div class="chips current-filter-chips">
          <span class="muted">褰撳墠绛涢€?</span>
          <span class="chip active">绉戠洰: ${escapeHtml(currentSubject.name)}</span>
          <span class="chip active">鏁欐潗: ${escapeHtml(state.selectedQuestionTextbook)}</span>
          <span class="chip active">闅惧害: ${escapeHtml(state.questionFilters.difficulty)}</span>
          <span class="chip active">绔犺妭: ${escapeHtml(currentSubject.chapter)}</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th><input type="checkbox" data-action="toggle-all-questions" ${filtered.length && state.selectedQuestionIds.length === filtered.length ? "checked" : ""} /></th>
                <th>璇曢淇℃伅</th>
                <th>璇曢缂栧彿</th>
                <th>璇剧▼ / 绔犺妭</th>
                <th>鐭ヨ瘑鐐?/ 鏍囩</th>
                <th>棰樺瀷</th>
                <th>闅惧害</th>
                <th>鐘舵€?/th>
                <th>鏇存柊鏃堕棿</th>
                <th>鎿嶄綔</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map((item) => `
                <tr>
                  <td><input type="checkbox" data-action="toggle-question-select" data-id="${item.id}" ${state.selectedQuestionIds.includes(item.id) ? "checked" : ""} /></td>
                  <td>
                    <div class="question-table-title">${escapeHtml(item.title)}</div>
                    <div class="muted">${escapeHtml(item.stem)}</div>
                  </td>
                  <td><span class="question-code">${escapeHtml(item.code)}</span></td>
                  <td>${escapeHtml(item.subject)}<br /><span class="muted">${escapeHtml(item.chapter)}</span></td>
                  <td><div class="inline-list">${item.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}</div></td>
                  <td>${escapeHtml(item.type)}</td>
                  <td>${escapeHtml(item.difficulty)}</td>
                  <td><span class="tag ${item.status === "姝ｅ父" ? "success" : item.status === "寰呭畬鍠? ? "warning" : "danger"}">${escapeHtml(item.status)}</span></td>
                  <td>${escapeHtml(item.updatedAt)}</td>
                  <td>
                    <div class="table-actions">
                      <button class="table-action primary" data-action="open-modal" data-modal="question-detail" data-id="${item.id}">璇︽儏</button>
                      <button class="table-action" data-action="open-modal" data-modal="question" data-mode="edit" data-id="${item.id}">缂栬緫</button>
                      <button class="table-action danger" data-action="delete-question" data-id="${item.id}">鍒犻櫎</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderPaperBankPage() {
  const selectedCount = state.selectedPaperIds.length;
  const keyword = (state.paperFilters.keyword || "").trim().toLowerCase();
  const filteredPapers = paperLibrary.filter((item) => {
    if (!keyword) return true;
    const relationText = `${(item.chapters || []).join(" ")} ${(item.knowledgePoints || []).join(" ")}`;
    const haystack = `${item.name} ${item.subject} ${relationText} ${item.remark || ""}`.toLowerCase();
    return haystack.includes(keyword);
  });
  return `
    ${pageHeader("璇曞嵎搴撶鐞?, "", `
      <button class="ghost-btn" data-action="toast" data-title="鎵归噺瀵煎叆璇曞嵎" data-message="鏀寔涓€娆′笂浼犲涓枃浠讹紝骞剁粺涓€璁剧疆鍩虹鏍囩銆?>鎵归噺涓婁紶</button>
      <button class="primary-btn" data-action="open-modal" data-modal="paper">涓婁紶璇曞嵎</button>
    `)}
    <div class="card section">
      <div class="toolbar">
        <div class="filters">
          <div class="field paper-search-field"><label>鎼滅储</label><input data-action="set-paper-filter" data-key="keyword" value="${escapeHtml(state.paperFilters.keyword)}" placeholder="鎼滅储璇曞嵎鍚嶇О銆佺鐩悕绉般€佸叧鑱旂珷鑺傘€佺煡璇嗙偣鎴栧娉? /></div>
        </div>
      </div>
      <div class="selection-tip selection-tip-bar">
        <div>褰撳墠宸查€?<strong>${selectedCount}</strong> 浠借瘯鍗凤紝鍙壒閲忓垹闄ゆ垨鎵归噺璁剧疆鏍囩銆?/div>
        <div class="inline-actions">
          <button class="ghost-btn" data-action="open-modal" data-modal="tag-picker" data-target="paper-batch">璁剧疆鏍囩</button>
          <button class="ghost-btn" data-action="delete-selected-papers">鎵归噺鍒犻櫎</button>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
              <tr>
                <th><input type="checkbox" data-action="toggle-all-papers" ${filteredPapers.length && state.selectedPaperIds.length === filteredPapers.length ? "checked" : ""} /></th>
                <th>璇曞嵎鍚嶇О</th>
                <th>绉戠洰</th>
                <th>鏂囦欢绫诲瀷</th>
                <th>鏍囩</th>
                <th>鍏宠仈绔犺妭 / 鐭ヨ瘑鐐?/th>
                <th>澶囨敞</th>
                <th>涓婁紶鏃堕棿</th>
                <th>鎿嶄綔</th>
              </tr>
          </thead>
          <tbody>
            ${filteredPapers
              .map(
                (item) => `
              <tr>
                <td><input type="checkbox" data-action="toggle-paper-select" data-id="${item.id}" ${state.selectedPaperIds.includes(item.id) ? "checked" : ""} /></td>
                <td>${escapeHtml(item.name)}</td>
                <td>${escapeHtml(item.subject)}</td>
                  <td>${escapeHtml(item.fileType)}</td>
                  <td><div class="inline-list">${item.tags.slice(0, 3).map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}${item.tags.length > 3 ? `<span class="chip">+${item.tags.length - 3}</span>` : ""}</div></td>
                  <td>${escapeHtml((item.chapters || []).join("銆?) || "-")}<br /><span class="muted">${escapeHtml((item.knowledgePoints || []).join("銆?) || "-")}</span></td>
                  <td>${escapeHtml(item.remark || "-")}</td>
                  <td>${escapeHtml(item.uploadedAt)}</td>
                  <td>
                    <div class="table-actions">
                      <button class="table-action" data-action="open-modal" data-modal="paper" data-mode="edit" data-id="${item.id}">缂栬緫</button>
                      <button class="table-action" data-action="preview-paper" data-id="${item.id}">棰勮</button>
                      <button class="table-action danger" data-action="delete-paper" data-id="${item.id}">鍒犻櫎</button>
                    </div>
                  </td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderQuestionEntryPage() {
  const currentSubject = getQuestionSubjectById(state.selectedQuestionSubjectId);
  return `
    <div class="entry-shell">
      <div class="entry-steps">
        <div class="entry-brand">
          <div class="entry-brand-icon">馃摌</div>
          <div>
            <strong>鏅烘収鏁欏骞冲彴</strong>
            <span>Smart Learning Platform</span>
          </div>
        </div>
        <div class="entry-step active">
          <span>1</span>
          <div>
            <strong>閫夋嫨褰曞叆鏂瑰紡</strong>
            <p>鎵嬪姩褰曢 / 鏂囦欢瀵煎叆 / AI鍑洪</p>
          </div>
        </div>
        <div class="entry-step">
          <span>2</span>
          <div>
            <strong>棰樼洰缂栬緫</strong>
            <p>棰樺共 / 閫夐」 / 瑙ｆ瀽 / 鍏冧俊鎭?/p>
          </div>
        </div>
        <div class="entry-step">
          <span>3</span>
          <div>
            <strong>瀹屾垚褰曞叆</strong>
            <p>淇濆瓨鍒扮洰鏍囬搴?/p>
          </div>
        </div>
      </div>
      <div class="entry-main">
        <div class="entry-card">
          <div class="entry-card-head">
            <div>
              <h2>閫夋嫨褰曞叆鏂瑰紡</h2>
              <p>褰撳墠绉戠洰宸查璁撅紝鍙寜闇€鍒囨崲銆傛敮鎸佹墜鍔ㄥ綍棰樸€佹枃浠跺鍏ュ拰 AI 鍑洪涓夌鏂瑰紡銆?/p>
            </div>
            <button class="ghost-btn" data-action="back-question-bank">杩斿洖棰樺簱鍒楄〃</button>
          </div>
          <div class="entry-subject-row">
            <label>褰撳墠绉戠洰</label>
            <select data-action="change-question-subject">
              ${questionSubjects.map((item) => `<option value="${item.id}" ${item.id === state.selectedQuestionSubjectId ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}
            </select>
          </div>
          <div class="entry-method-grid">
            <button class="entry-method-card" data-action="open-modal" data-modal="question">
              <div class="entry-method-icon">鉁?/div>
              <h3>鎵嬪姩褰曢</h3>
              <p>閫愰褰曞叆锛屾敮鎸佺矘璐撮鐩唴瀹规垨娣诲姞鍥剧墖璇嗗埆銆?/p>
              <ul>
                <li>鏀寔鍗曢€夈€佸閫夈€佸垽鏂€佸～绌哄拰绠€绛旈</li>
                <li>鍙矘璐撮鐩枃鏈綔涓哄垵濮嬪唴瀹?/li>
                <li>鍙坊鍔犲浘鐗囪繘琛?OCR 璇嗗埆</li>
              </ul>
            </button>
            <button class="entry-method-card" data-action="toast" data-title="鏂囦欢瀵煎叆" data-message="${escapeHtml(currentSubject.name)} 褰撳墠鍙€氳繃 Word 妯℃澘瀵煎叆璇曢銆?>
              <div class="entry-method-icon">鈬?/div>
              <h3>鏂囦欢瀵煎叆</h3>
              <p>涓婁紶 Word 鏂囦欢锛岀郴缁熷厛鍋氳В鏋愶紝鍐嶈繘鍏ラ瑙堢‘璁ゃ€?/p>
              <ul>
                <li>閫傚悎鎵归噺瀵煎叆宸叉湁璇曞嵎鍜岃涔?/li>
                <li>鏀寔 Word 妯℃澘瀵煎叆</li>
                <li>瑙ｆ瀽瀹屾垚鍚庤繘鍏ラ瑙堢‘璁ら潰鏉?/li>
              </ul>
            </button>
            <button class="entry-method-card" data-action="toast" data-title="AI鍑洪" data-message="鍩轰簬褰撳墠绉戠洰涓庢暀瀛︾洰鏍囷紝AI 鍙緟鍔╃敓鎴愰鐩苟杩涘叆鍚庣画浣跨敤娴佺▼銆?>
              <div class="entry-method-icon">鉁?/div>
              <h3>AI鍑洪</h3>
              <p>鍩轰簬褰撳墠绉戠洰鍜屾暀瀛︾洰鏍囷紝鐢?AI 杈呭姪鐢熸垚棰樼洰骞惰繘鍏ュ悗缁娇鐢ㄦ祦绋嬨€?/p>
              <ul>
                <li>鏀寔鎸夌煡璇嗙偣涓庨毦搴︾敓鎴愰鐩?/li>
                <li>閫傚悎澶囪銆佺粍鍗峰墠鐨勫揩閫熷嚭棰?/li>
                <li>杩涘叆 AI 鏁欏涓績缁х画鎿嶄綔</li>
              </ul>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function getPaperPreviewHtml(paper) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(paper.name)} - 璇曞嵎棰勮</title>
    <style>
      body { margin: 0; font-family: "PingFang SC","Microsoft YaHei",sans-serif; background:#f3f6fb; color:#1f2d3d; }
      .wrap { max-width: 980px; margin: 32px auto; padding: 0 20px; }
      .card { background:#fff; border:1px solid #dce3ee; border-radius: 18px; padding: 24px; box-shadow: 0 10px 24px rgba(31,45,61,.06); }
      .meta { display:flex; gap:10px; flex-wrap:wrap; margin: 14px 0 18px; }
      .tag { display:inline-flex; align-items:center; border-radius:999px; padding:6px 10px; background:#edf3ff; color:#2f6bff; font-size:12px; font-weight:600; }
      .viewer { min-height: 620px; border:1px dashed #bfd2f7; border-radius:16px; background:linear-gradient(180deg,#fbfdff,#f7faff); display:flex; align-items:center; justify-content:center; color:#7f8ea3; text-align:center; line-height:1.8; }
      h1 { margin: 0; font-size: 26px; }
      p { margin: 0; }
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="card">
        <h1>${escapeHtml(paper.name)}</h1>
        <div class="meta">
          <span class="tag">${escapeHtml(paper.subject)}</span>
          <span class="tag">${escapeHtml(paper.fileType)}</span>
          <span class="tag">${escapeHtml(paper.uploader)}</span>
        </div>
        <p>${escapeHtml(paper.remark || "鏆傛棤澶囨敞")}</p>
        <div class="viewer">杩欓噷鏄柊鏍囩椤典腑鐨勮瘯鍗锋枃浠堕瑙堝尯鍩熴€?br />褰撳墠鍘熷瀷灞曠ず鏂囦欢淇℃伅銆佹爣绛句笌棰勮鍗犱綅锛屽悗缁彲鎺?PDF / Word 鍦ㄧ嚎棰勮鑳藉姏銆?/div>
      </div>
    </div>
  </body>
</html>`;
}

function renderQuestionBankPageV3() {
  const currentSubject = getQuestionSubjectById(state.selectedQuestionSubjectId);
  const currentView = state.questionSideView || "chapter";
  const textbookOptions = currentSubject?.textbooks || [];
  const filtered = questions.filter((item) => {
    if (state.selectedQuestionSubjectId && item.subjectId !== state.selectedQuestionSubjectId) return false;
    if (state.selectedQuestionTextbook && item.textbook !== state.selectedQuestionTextbook) return false;
    if (state.questionFilters.type !== "鍏ㄩ儴" && item.type !== state.questionFilters.type) return false;
    return true;
  });
  const chapterTree = [
    {
      title: currentSubject.chapter || "鍑芥暟涓庡鏁?,
      children: ["鍑芥暟姒傚康涓庢€ц川", "瀵兼暟鐨勫畾涔?, "瀵兼暟搴旂敤"],
    },
    { title: "涓夎鍑芥暟", children: [] },
    { title: "鏁板垪涓庝笉绛夊紡", children: [] },
    { title: "瑙ｆ瀽鍑犱綍", children: [] },
    { title: "姒傜巼涓庣粺璁?, children: [] },
  ];
  const sideContent =
    currentView === "graph"
      ? `
        <div class="question-side-graph">
          <svg class="question-side-graph-lines" viewBox="0 0 280 360" preserveAspectRatio="none">
            <line x1="140" y1="62" x2="72" y2="146" class="line-main"></line>
            <line x1="140" y1="62" x2="210" y2="146" class="line-main"></line>
            <line x1="140" y1="62" x2="140" y2="244" class="line-main"></line>
            <line x1="72" y1="146" x2="42" y2="248" class="line-sub"></line>
            <line x1="210" y1="146" x2="240" y2="248" class="line-sub"></line>
          </svg>
          <div class="graph-node graph-node-center" style="top:34px;left:94px;">鍑芥暟涓庡鏁?/div>
          <div class="graph-node graph-node-blue" style="top:126px;left:18px;">鍑芥暟姒傚康</div>
          <div class="graph-node graph-node-orange" style="top:126px;left:176px;">瀵兼暟瀹氫箟</div>
          <div class="graph-node graph-node-green" style="top:226px;left:96px;">瀵兼暟搴旂敤</div>
          <div class="graph-node graph-node-blue soft" style="top:230px;left:2px;">鍗曡皟鎬?/div>
          <div class="graph-node graph-node-orange soft" style="top:230px;left:208px;">鍒囩嚎鏂圭▼</div>
        </div>
      `
      : chapterTree
          .map(
            (node, index) => `
          <div class="plain-tree-group ${index === 2 ? "soft-active" : ""}">
            <div class="plain-tree-row">
              <div class="inline-list tree-title-wrap">
                <span class="tree-arrow">${index === 0 ? "鈱? : "鈥?}</span>
                <span class="tree-folder">鈻?/span>
                <span class="tree-row-text">${escapeHtml(node.title)}</span>
              </div>
              <input type="checkbox" />
            </div>
            ${
              index === 0 && node.children.length
                ? `<div class="plain-tree-children">${node.children
                    .map(
                      (child) => `
                    <div class="plain-tree-child">
                      <div class="inline-list tree-title-wrap">
                        <span class="tree-child-indent"></span>
                        <span class="tree-file">鈻?/span>
                        <span class="tree-row-text">${escapeHtml(child)}</span>
                      </div>
                      <input type="checkbox" />
                    </div>
                  `
                    )
                    .join("")}</div>`
                : ""
            }
          </div>
        `
          )
          .join("");

  const outlineContent = `
    <div class="knowledge-outline-tree">
      <div class="knowledge-outline-node">
        <button class="outline-toggle" data-action="toggle-question-knowledge-node" data-id="qk-1">${state.expandedQuestionKnowledgeNodes["qk-1"] ? "鈭? : "+"}</button>
        <span class="outline-title">鐭ヨ瘑鐐?/span>
      </div>
      <div class="knowledge-outline-children ${state.expandedQuestionKnowledgeNodes["qk-1"] ? "" : "hidden"}">
        <div class="knowledge-outline-node">
          <button class="outline-toggle" data-action="toggle-question-knowledge-node" data-id="qk-1-1">${state.expandedQuestionKnowledgeNodes["qk-1-1"] ? "鈭? : "+"}</button>
          <span class="outline-title">璇█鏂囧瓧搴旂敤</span>
        </div>
        <div class="knowledge-outline-children ${state.expandedQuestionKnowledgeNodes["qk-1-1"] ? "" : "hidden"}">
          <div class="knowledge-outline-leaf">浣滃浣滃搧</div>
        </div>
        <div class="knowledge-outline-node">
          <button class="outline-toggle" data-action="toggle-question-knowledge-node" data-id="qk-2">${state.expandedQuestionKnowledgeNodes["qk-2"] ? "鈭? : "+"}</button>
          <span class="outline-title">闃呰涓庨壌璧?/span>
        </div>
        <div class="knowledge-outline-children ${state.expandedQuestionKnowledgeNodes["qk-2"] ? "" : "hidden"}">
          <div class="knowledge-outline-leaf">鍚嶇瘒鍚嶅彞榛樺啓</div>
        </div>
        <div class="knowledge-outline-node">
          <button class="outline-toggle" data-action="toggle-question-knowledge-node" data-id="qk-3">${state.expandedQuestionKnowledgeNodes["qk-3"] ? "鈭? : "+"}</button>
          <span class="outline-title">鍐欎綔</span>
        </div>
      </div>
    </div>
  `;
  const finalSideContent = currentView === "graph" ? outlineContent : sideContent;

  return `
    ${pageHeader("棰樺簱绠＄悊", "", `
      <button class="ghost-btn" data-action="toast" data-title="瀵煎叆璇曢" data-message="鏀寔 Excel 瀵煎叆璇曢銆佹牎楠岄鍨嬩笌棰樺共瀛楁锛屽苟鍙嶉瀵煎叆缁撴灉銆?>瀵煎叆璇曢</button>
      <button class="primary-btn" data-action="open-page" data-page="question-entry">鏂板璇曢</button>
    `)}
    <div class="question-workbench section question-workbench-tight">
      <div class="card question-side question-side-card">
        <div class="question-context-head">
          <div class="side-label">褰撳墠绉戠洰</div>
          <select class="subject-select-compact" data-action="change-question-subject">
            ${questionSubjects.map((item) => `<option value="${item.id}" ${item.id === state.selectedQuestionSubjectId ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}
          </select>
        </div>
        <div class="question-context-book">
          <div class="side-book-title">褰撳墠鏁欐潗</div>
          <div class="question-textbook-picker ${state.questionTextbookDropdownOpen ? "open" : ""}">
            <button class="question-textbook-trigger" data-action="toggle-question-textbook-dropdown">
              <span>${escapeHtml(state.selectedQuestionTextbook)}</span>
              <span class="question-textbook-arrow">${state.questionTextbookDropdownOpen ? "鈱? : "鈱?}</span>
            </button>
            ${
              state.questionTextbookDropdownOpen
                ? `<div class="question-textbook-menu">
                    ${textbookOptions
                      .map(
                        (item) => `
                      <button class="question-textbook-option ${item === state.selectedQuestionTextbook ? "active" : ""}" data-action="select-question-textbook" data-value="${escapeHtml(item)}">
                        <span class="question-textbook-dot">${item === state.selectedQuestionTextbook ? "鈼? : ""}</span>
                        <span>${escapeHtml(item)}</span>
                      </button>
                    `
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </div>
        </div>
        <div class="question-segment-tabs compact-segment-tabs question-context-tabs">
          <button class="subject-tab ${currentView === "chapter" ? "active" : ""}" data-action="set-question-side-view" data-view="chapter">绔犺妭鐩綍</button>
          <button class="subject-tab ${currentView === "graph" ? "active" : ""}" data-action="set-question-side-view" data-view="graph">鐭ヨ瘑鍥捐氨</button>
        </div>
        <p class="muted side-tree-hint">${currentView === "graph" ? "鎸夌煡璇嗗浘璋辨煡鐪嬮鐩叧鑱旓紝渚夸簬浠庣煡璇嗙粨鏋勫弽鏌ラ鐩€? : "鎸夋暀鏉愮珷鑺傛煡鐪嬮鐩垎甯冿紝鍙垏鎹㈡暀鏉愪笌绔犺妭鍚庣户缁瓫棰樸€?}</p>
        <div class="question-tree-pane plain-tree-pane">${finalSideContent}</div>
      </div>
      <div class="card question-main">
        <div class="question-stats-grid question-stats-grid-large">
          ${questionStats.map((item) => `<div class="card stat-card stat-${item.tone}"><span>${item.label}</span><strong>${item.value}</strong></div>`).join("")}
        </div>
        <div class="question-search-toolbar">
          <input class="question-search-input" placeholder="鎼滅储棰樺共銆佽瘯棰樼紪鍙枫€佽绋嬨€佺煡璇嗙偣..." />
          <div class="question-batch-actions">
            <button class="ghost-btn" data-action="open-modal" data-modal="tag-picker" data-target="question-batch">鎵归噺鎵撴爣绛?/button>
            <button class="ghost-btn" data-action="toast" data-title="鎵归噺鍋滅敤" data-message="宸叉寜褰撳墠鍕鹃€夎寖鍥存壒閲忓仠鐢ㄨ瘯棰樸€?>鎵归噺鍋滅敤</button>
            <button class="ghost-btn" data-action="toast" data-title="鎵归噺瀵煎叆" data-message="鏀寔瀵煎叆鏇村璇曢骞惰嚜鍔ㄨ繘鍏ヨВ鏋愮‘璁ゃ€?>鎵归噺瀵煎叆</button>
            <button class="ghost-btn" data-action="reset-question-filters">閲嶇疆</button>
          </div>
        </div>
        <div class="selection-tip selection-tip-bar">
          <div>褰撳墠宸查€?<strong>${state.selectedQuestionIds.length}</strong> 閬撹瘯棰橈紝鍙墽琛屾壒閲忔墦鏍囩銆佹壒閲忓仠鐢ㄣ€佸鍏ヨˉ褰曠瓑鎿嶄綔銆?/div>
          <div class="muted">寤鸿鍏堟寜绉戠洰銆佺珷鑺傘€侀鍨嬬瓫閫夊悗鍐嶆壒閲忓鐞嗐€?/div>
        </div>
        <div class="question-filter-groups question-filter-panel">
          <div class="filter-row"><span>棰樺瀷:</span>${["鍏ㄩ儴", "鍗曢€夐", "澶氶€夐", "濉┖棰?, "瑙ｇ瓟棰?, "鍒ゆ柇棰?].map((item) => `<button class="chip ${state.questionFilters.type === item ? "active" : ""}" data-action="set-question-filter" data-key="type" data-value="${item}">${item}</button>`).join("")}</div>
        </div>
        <div class="chips current-filter-chips">
          <span class="muted">褰撳墠绛涢€?/span>
          <span class="chip active">绉戠洰: ${escapeHtml(currentSubject.name)}</span>
          <span class="chip active">鏁欐潗: ${escapeHtml(state.selectedQuestionTextbook)}</span>
          <span class="chip active">绔犺妭: ${escapeHtml(currentSubject.chapter)}</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th><input type="checkbox" data-action="toggle-all-questions" ${filtered.length && state.selectedQuestionIds.length === filtered.length ? "checked" : ""} /></th>
                <th>璇曢淇℃伅</th>
                <th>璇曢缂栧彿</th>
                <th>璇剧▼ / 绔犺妭</th>
                <th>鐭ヨ瘑鐐?/ 鏍囩</th>
                <th>棰樺瀷</th>
                <th>闅惧害</th>
                <th>鐘舵€?/th>
                <th>鏇存柊鏃堕棿</th>
                <th>鎿嶄綔</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map((item) => `
                <tr>
                  <td><input type="checkbox" data-action="toggle-question-select" data-id="${item.id}" ${state.selectedQuestionIds.includes(item.id) ? "checked" : ""} /></td>
                  <td>
                    <div class="question-table-title">${escapeHtml(item.title)}</div>
                    <div class="muted">${escapeHtml(item.stem)}</div>
                  </td>
                  <td><span class="question-code">${escapeHtml(item.code)}</span></td>
                  <td>${escapeHtml(item.subject)}<br /><span class="muted">${escapeHtml(item.chapter)}</span></td>
                  <td><div class="inline-list">${item.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}</div></td>
                  <td>${escapeHtml(item.type)}</td>
                  <td>${escapeHtml(item.difficulty)}</td>
                  <td><span class="tag ${item.status === "姝ｅ父" ? "success" : item.status === "寰呭畬鍠? ? "warning" : "danger"}">${escapeHtml(item.status)}</span></td>
                  <td>${escapeHtml(item.updatedAt)}</td>
                  <td>
                    <div class="table-actions">
                      <button class="table-action primary" data-action="open-modal" data-modal="question-detail" data-id="${item.id}">璇︽儏</button>
                      <button class="table-action" data-action="open-modal" data-modal="question" data-mode="edit" data-id="${item.id}">缂栬緫</button>
                      <button class="table-action danger" data-action="delete-question" data-id="${item.id}">鍒犻櫎</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function renderSyncPage() {
  return `
    ${pageHeader("鍚屾绯荤粺鍐呭", "瀛︽牎绔笉鐩存帴缁存姢绯荤粺鍐呭涓绘暟鎹紝鑰屾槸閫氳繃骞冲彴鍚屾浠诲姟鎺ユ敹鏁欐潗銆佺珷鑺傘€佺煡璇嗙偣涓庢爣绛俱€傞粯璁ゆ帹鑽愪粎鏂板锛屼笉瑕嗙洊瀛︽牎宸茬紪杈戝唴瀹广€?, `
      <button class="ghost-btn" data-action="toast" data-title="鏂板缓鍚屾浠诲姟" data-message="鍙€夋嫨鏁欐潗銆佺珷鑺傘€佺煡璇嗙偣銆佹爣绛惧垎绫讳笌鏍囩椤逛綔涓哄悓姝ヨ寖鍥淬€?>鏂板缓鍚屾浠诲姟</button>
      <button class="primary-btn" data-action="toast" data-title="绔嬪嵆鍚屾" data-message="褰撳墠涓哄師鍨嬫紨绀猴紝宸叉寜榛樿瀹夊叏绛栫暐鐢熸垚涓€娆″悓姝ラ瑙堛€?>绔嬪嵆鍚屾</button>
    `)}
    <div class="card section">
      <div class="panel-title">
        <div>
          <h3>鍚屾绛栫暐寤鸿</h3>
          <p>骞冲彴鍚屾鏂板鏁版嵁鏃讹紝瀛︽牎瀵圭鐩殑鍚仠閫夋嫨淇濈暀锛涘仠鐢ㄧ鐩笅鐨勬暟鎹粛鍚屾鍏ュ簱锛屼絾榛樿涓嶅睍绀恒€?/p>
        </div>
      </div>
      <div class="chips">
        <span class="chip active">榛樿锛氫粎鏂板锛屼笉瑕嗙洊瀛︽牎宸茬紪杈戝唴瀹?/span>
        <span class="chip">鍙€夛細鏇存柊鏈瀛︽牎缂栬緫鐨勫唴瀹?/span>
        <span class="chip">楂樺嵄锛氬己鍒惰鐩?/span>
      </div>
      <div class="timeline" style="margin-top:16px;">
        ${syncTasks
          .map(
            (task) => `
            <div class="timeline-item">
              <h4>${escapeHtml(task.name)}</h4>
              <p>鑼冨洿锛?{escapeHtml(task.range)} 路 绛栫暐锛?{escapeHtml(task.strategy)}</p>
              <p>鐘舵€侊細${escapeHtml(task.status)} 路 鎿嶄綔浜猴細${escapeHtml(task.operator)} 路 鏃堕棿锛?{escapeHtml(task.time)}</p>
            </div>
          `
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderSubjectConfigPage() {
  return `
    ${pageHeader("绉戠洰鍚敤閰嶇疆", "瀛︽牎绠＄悊鍛樺彧鑳芥寜绯荤粺绉戠洰鏍戝仛鍚敤/鍋滅敤閰嶇疆锛屼笉鑳界紪杈戠鐩唴瀹广€傚仠鐢ㄦ椂闇€鎻愮ず鍙楀奖鍝嶆暀鏉愩€佺煡璇嗙偣涓庝换璇炬暀甯堥厤缃€?, `
      <button class="ghost-btn" data-action="toast" data-title="鎵归噺鍚敤" data-message="鍙寜鍏叡璇俱€佷笓涓氳澶х被銆佷笓涓氳繘琛屾壒閲忓惎鐢ㄣ€?>鎵归噺鍚敤</button>
      <button class="primary-btn" data-action="toast" data-title="鏄剧ず宸插仠鐢ㄧ鐩唴瀹? data-message="渚夸簬绠＄悊鍛樺鐞嗗巻鍙叉暟鎹紝閬垮厤鍑虹幇鈥滄暟鎹幓鍝簡鈥濈殑闂銆?>鏄剧ず宸插仠鐢ㄥ唴瀹?/button>
    `)}
    <div class="card section">
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>绉戠洰璺緞</th>
              <th>瀛︽牎鐘舵€?/th>
              <th>闅愯棌鏁欐潗</th>
              <th>闅愯棌鐭ヨ瘑鐐?/th>
              <th>褰卞搷鏁欏笀閰嶇疆</th>
              <th>鎿嶄綔</th>
            </tr>
          </thead>
          <tbody>
            ${schoolSubjectConfig
              .map(
                (item) => `
                <tr>
                  <td>${escapeHtml(item.path)}</td>
                  <td><span class="tag ${item.status === "鍚敤" ? "success" : "warning"}">${escapeHtml(item.status)}</span></td>
                  <td>${item.textbookImpact} 鏈?/td>
                  <td>${item.knowledgeImpact} 涓?/td>
                  <td>${item.teacherImpact} 鏉?/td>
                  <td>
                    <div class="table-actions">
                      <button class="table-action primary" data-action="toast" data-title="鍋滅敤褰卞搷鎻愮ず" data-message="灏嗛殣钘忔暀鏉?${item.textbookImpact} 鏈€佺煡璇嗙偣 ${item.knowledgeImpact} 涓€佸奖鍝嶄换璇炬暀甯堥厤缃?${item.teacherImpact} 鏉°€?>鏌ョ湅褰卞搷</button>
                      <button class="table-action">${item.status === "鍚敤" ? "鍋滅敤" : "鍚敤"}</button>
                    </div>
                  </td>
                </tr>
              `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderSchoolMirrorNotice(title) {
  return `
    ${pageHeader(title, "", ``)}
    <div class="card section">
      <div class="empty" style="padding: 52px 24px;">
        <h4>\u9875\u9762\u540c\u7cfb\u7edf\u7aef\u7684\u672c\u6a21\u5757</h4>
        <p>\u5b66\u6821\u7aef\u6b64\u9875\u9762\u4e0e\u7cfb\u7edf\u7aef\u4fdd\u6301\u4e00\u81f4\uff0c\u8fd9\u91cc\u5148\u4fdd\u7559\u7edf\u4e00\u63d0\u793a\u5165\u53e3\u3002</p>
      </div>
    </div>
  `;
}
function renderClassesPage() {
  const selectedClass = getClassById(state.selectedClassId) || classes[0];
  if (selectedClass && state.selectedClassId !== selectedClass.id) state.selectedClassId = selectedClass.id;
  const classStudents = selectedClass ? getStudentsByClassId(selectedClass.id) : [];
  if (state.classPageMode !== "detail") {
    return `
      ${pageHeader("\u73ed\u7ea7\u5b66\u751f\u7ba1\u7406", "\u5148\u7ef4\u62a4\u73ed\u7ea7\uff0c\u518d\u8fdb\u5165\u73ed\u7ea7\u8be6\u60c5\u914d\u7f6e\u4efb\u8bfe\u6559\u5e08\u548c\u5b66\u751f\u540d\u5355\u3002", `
        <div class="class-page-actions">
          <details class="class-import-dropdown">
            <summary class="ghost-btn">\u5bfc\u5165</summary>
            <div class="class-import-menu">
              <button type="button" class="class-import-item" data-action="toast" data-title="\u5bfc\u5165\u73ed\u7ea7" data-message="\u652f\u6301 Excel \u6279\u91cf\u5bfc\u5165\u73ed\u7ea7\uff0c\u5e76\u81ea\u52a8\u6821\u9a8c\u73ed\u7ea7\u7f16\u53f7\u662f\u5426\u91cd\u590d\u3002">\u5bfc\u5165\u73ed\u7ea7</button>
              <button type="button" class="class-import-item" data-action="toast" data-title="\u5bfc\u5165\u5b66\u751f" data-message="\u652f\u6301 Excel \u6279\u91cf\u5bfc\u5165\u5b66\u751f\uff0c\u6309\u5b66\u53f7\u6821\u9a8c\u5e76\u81ea\u52a8\u5efa\u53f7\u3002">\u5bfc\u5165\u5b66\u751f</button>
              <button type="button" class="class-import-item" data-action="toast" data-title="\u5bfc\u5165\u4efb\u8bfe\u6559\u5e08" data-message="\u652f\u6301 Excel \u6279\u91cf\u7ef4\u62a4\u73ed\u7ea7\u8bfe\u7a0b\u4e0e\u4efb\u8bfe\u6559\u5e08\u5173\u7cfb\u3002">\u5bfc\u5165\u4efb\u8bfe\u6559\u5e08</button>
            </div>
          </details>
          <button class="primary-btn" data-action="open-modal" data-modal="class">\u65b0\u589e\u73ed\u7ea7</button>
        </div>
      `)}
      <div class="card section">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>\u73ed\u7ea7\u540d\u79f0</th>
                <th>\u73ed\u7ea7\u7f16\u53f7</th>
                <th>\u5b66\u751f\u6570</th>
                <th>\u8bfe\u7a0b\u6570</th>
                <th>\u72b6\u6001</th>
                <th>\u64cd\u4f5c</th>
              </tr>
            </thead>
            <tbody>
              ${classes.map((item) => `
                <tr>
                  <td>${escapeHtml(item.name)}</td>
                  <td>${escapeHtml(item.code || "-")}</td>
                  <td>${getStudentsByClassId(item.id).length}</td>
                  <td>${item.subjects.length}</td>
                  <td><span class="tag ${item.status === "\u542f\u7528" ? "success" : "warning"}">${escapeHtml(item.status)}</span></td>
                  <td>
                    <div class="table-actions">
                      <button class="table-action" data-action="open-modal" data-modal="class" data-mode="edit" data-id="${item.id}">\u4fee\u6539</button>
                      <button class="table-action danger" data-action="delete-class" data-id="${item.id}">\u5220\u9664</button>
                      <button class="table-action primary" data-action="open-class-detail" data-id="${item.id}">\u8be6\u60c5</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  return `
    ${pageHeader(selectedClass?.name || "\u73ed\u7ea7\u8be6\u60c5", selectedClass?.remark || "\u67e5\u770b\u5f53\u524d\u73ed\u7ea7\u7684\u8bfe\u7a0b\u5b89\u6392\u3001\u4efb\u8bfe\u6559\u5e08\u548c\u5b66\u751f\u540d\u5355\u3002", `
      <button class="ghost-btn" data-action="back-class-list">\u8fd4\u56de\u5217\u8868</button>
      <button class="table-action" data-action="open-modal" data-modal="class" data-mode="edit" data-id="${selectedClass?.id || ""}">\u4fee\u6539\u73ed\u7ea7</button>
    `)}
    <div class="section detail-stack">
      ${selectedClass ? `
        <div class="class-detail-block">
          <div class="card">
            <div class="panel-title">
              <div>
                <h3>\u8bfe\u7a0b\u4e0e\u4efb\u8bfe\u6559\u5e08</h3>
                <p>\u4f18\u5148\u5c55\u793a\u8fd9\u4e2a\u73ed\u7684\u5f00\u8bfe\u60c5\u51b5\uff0c\u53ef\u4ee5\u76f4\u63a5\u8bbe\u7f6e\u6216\u4fee\u6539\u4efb\u8bfe\u6559\u5e08\u3002</p>
              </div>
              <button class="primary-btn" data-action="open-modal" data-modal="class-subject" data-class-id="${selectedClass.id}">\u65b0\u589e\u8bfe\u7a0b</button>
            </div>
            <div class="class-subject-grid">
              ${selectedClass.subjects.length ? selectedClass.subjects.map((row) => `
                <div class="class-subject-card">
                  <div class="class-subject-card-head">
                    <strong>${escapeHtml(row.subject)}</strong>
                    <div class="table-actions">
                      <button class="table-action" data-action="open-modal" data-modal="class-subject" data-mode="edit" data-id="${row.id}" data-class-id="${selectedClass.id}">\u4fee\u6539\u6559\u5e08</button>
                      <button class="table-action danger" data-action="delete-class-subject" data-id="${row.id}" data-class-id="${selectedClass.id}">\u5220\u9664\u8bfe\u7a0b</button>
                    </div>
                  </div>
                  <div class="class-subject-teacher">${escapeHtml(row.teacher || "\u672a\u8bbe\u7f6e\u4efb\u8bfe\u6559\u5e08")}</div>
                </div>
              `).join("") : `<div class="empty"><p>\u5f53\u524d\u73ed\u7ea7\u8fd8\u6ca1\u6709\u8bfe\u7a0b\uff0c\u8bf7\u5148\u65b0\u589e\u8bfe\u7a0b\u5e76\u8bbe\u7f6e\u4efb\u8bfe\u6559\u5e08\u3002</p></div>`}
            </div>
          </div>
        </div>
        <div class="class-detail-block">
          <div class="card">
            <div class="panel-title">
              <div>
                <h3>\u5b66\u751f\u540d\u5355</h3>
                <p>\u652f\u6301\u65b0\u589e\u3001\u5bfc\u5165\u3001\u4fee\u6539\u548c\u5220\u9664\u5b66\u751f\u4fe1\u606f\u3002</p>
              </div>
              <div class="class-page-actions">
                <button class="ghost-btn" data-action="toast" data-title="\u5bfc\u5165\u5b66\u751f" data-message="\u652f\u6301 Excel \u5bfc\u5165\u5b66\u751f\u540d\u5355\uff0c\u6309\u5b66\u53f7\u6821\u9a8c\u5e76\u81ea\u52a8\u5efa\u53f7\u3002">\u5bfc\u5165\u5b66\u751f</button>
                <button class="primary-btn" data-action="open-modal" data-modal="student" data-class-id="${selectedClass.id}">\u65b0\u589e\u5b66\u751f</button>
              </div>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>\u5b66\u751f\u59d3\u540d</th>
                    <th>\u5b66\u53f7</th>
                    <th>\u5e74\u7ea7</th>
                    <th>\u8054\u7cfb\u65b9\u5f0f</th>
                    <th>\u8d26\u53f7\u72b6\u6001</th>
                    <th>\u64cd\u4f5c</th>
                  </tr>
                </thead>
                <tbody>
                  ${classStudents.length ? classStudents.map((row) => `
                    <tr>
                      <td>${escapeHtml(row.name)}</td>
                      <td>${escapeHtml(row.studentNo)}</td>
                      <td>${escapeHtml(row.grade)}</td>
                      <td>${escapeHtml(row.phone || "-")}</td>
                      <td><span class="tag ${row.accountStatus === "\u542f\u7528" ? "success" : row.accountStatus === "\u6bd5\u4e1a\u79bb\u6821" ? "warning" : "danger"}">${escapeHtml(row.accountStatus)}</span></td>
                      <td>
                        <div class="table-actions">
                          <button class="table-action" data-action="open-modal" data-modal="student" data-mode="edit" data-id="${row.id}" data-class-id="${selectedClass.id}">\u4fee\u6539</button>
                          <button class="table-action danger" data-action="delete-student" data-id="${row.id}">\u5220\u9664</button>
                        </div>
                      </td>
                    </tr>
                  `).join("") : `<tr><td colspan="6" class="muted">\u5f53\u524d\u73ed\u7ea7\u8fd8\u6ca1\u6709\u5b66\u751f\u3002</td></tr>`}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ` : `<div class="empty"><h4>\u6682\u65e0\u73ed\u7ea7</h4><p>\u8bf7\u5148\u65b0\u589e\u73ed\u7ea7\uff0c\u518d\u7ee7\u7eed\u7ef4\u62a4\u8bfe\u7a0b\u548c\u5b66\u751f\u3002</p></div>`}
    </div>
  `;
}

function renderStudentsPage() {
  const selectedClass = getClassById(state.selectedStudentClassId) || classes[0];
  if (selectedClass && state.selectedStudentClassId !== selectedClass.id) state.selectedStudentClassId = selectedClass.id;
  const classStudents = selectedClass ? getStudentsByClassId(selectedClass.id) : [];
  return `
    ${pageHeader("瀛︾敓鍚嶅崟绠＄悊", "瀛︾敓椤垫敼鎴愭寜鐝骇鏌ョ湅鍚嶅崟銆傚鏍＄鐞嗗憳鍙淮鎶ゅ鐢熶俊鎭紝淇濆瓨鍚庣郴缁熻嚜鍔ㄥ缓鍙凤紝涓嶅啀灞曠ず鍒濆鍖栫瓥鐣ャ€?, `
      <button class="ghost-btn" data-action="toast" data-title="瀵煎叆瀛︾敓" data-message="鎸夊鍙峰敮涓€鏍￠獙锛氶噸澶嶅垯鏇存柊锛屾湭閲嶅鍒欐柊澧炲苟鑷姩寤哄彿銆?>鎵归噺瀵煎叆</button>
      <button class="primary-btn" data-action="open-modal" data-modal="student">鏂板瀛︾敓</button>
    `)}
    <div class="split-layout section">
      <div class="card tree-card">
        <div class="panel-title">
          <div>
            <h3>鐝骇鍒楄〃</h3>
            <p>鐐瑰嚮鐝骇鍚庯紝鍙宠竟鍙睍绀鸿繖涓彮绾х殑瀛︾敓銆?/p>
          </div>
        </div>
        <div class="tree-list">
          ${classes
            .map(
              (item) => `
            <button class="selectable-card ${selectedClass?.id === item.id ? "active-card" : ""}" data-action="select-class" data-id="${item.id}" data-scope="student">
              <div class="selectable-card-head">
                <strong>${escapeHtml(item.name)}</strong>
                <span class="tag">${getStudentsByClassId(item.id).length} 浜?/span>
              </div>
              <div class="inline-list">
                <span class="tag primary">${escapeHtml(item.grade)}</span>
                <span class="tag">${escapeHtml(item.stage)}</span>
              </div>
            </button>
          `
            )
            .join("")}
        </div>
      </div>
      <div class="card detail-card">
        ${
          selectedClass
            ? `
          <div class="panel-title">
            <div>
              <h3>${escapeHtml(selectedClass.name)} 瀛︾敓鍚嶅崟</h3>
              <p>璐﹀彿浼氬湪淇濆瓨瀛︾敓鏃惰嚜鍔ㄧ敓鎴愶紝椤甸潰浠呬繚鐣欏鏍＄湡姝ｄ細缁存姢鐨勪俊鎭€?/p>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>瀛︾敓濮撳悕</th>
                  <th>瀛﹀彿</th>
                  <th>骞寸骇</th>
                  <th>鑱旂郴鏂瑰紡</th>
                  <th>鐧诲綍璐﹀彿</th>
                  <th>璐﹀彿鐘舵€?/th>
                  <th>鎿嶄綔</th>
                </tr>
              </thead>
              <tbody>
                ${
                  classStudents.length
                    ? classStudents
                        .map(
                          (item) => `
                    <tr>
                      <td>${escapeHtml(item.name)}</td>
                      <td>${escapeHtml(item.studentNo)}</td>
                      <td>${escapeHtml(item.grade)}</td>
                      <td>${escapeHtml(item.phone || "-")}</td>
                      <td>${escapeHtml(item.account)}</td>
                      <td><span class="tag ${item.accountStatus === "鍚敤" ? "success" : item.accountStatus === "姣曚笟绂绘牎" ? "warning" : "danger"}">${escapeHtml(item.accountStatus)}</span></td>
                      <td>
                        <div class="table-actions">
                          <button class="table-action" data-action="open-modal" data-modal="student" data-mode="edit" data-id="${item.id}">缂栬緫</button>
                          <button class="table-action danger" data-action="delete-student" data-id="${item.id}">鍒犻櫎</button>
                        </div>
                      </td>
                    </tr>
                  `
                        )
                        .join("")
                    : `<tr><td colspan="7" class="muted">褰撳墠鐝骇杩樻病鏈夊鐢燂紝鐐瑰嚮鍙充笂瑙掆€滄柊澧炲鐢熲€濆嵆鍙綍鍏ャ€?/td></tr>`
                }
              </tbody>
            </table>
          </div>
        `
            : `<div class="empty"><h4>鏆傛棤鐝骇</h4><p>璇峰厛鏂板鐝骇锛屽啀缁存姢瀛︾敓鍚嶅崟銆?/p></div>`
        }
      </div>
    </div>
  `;
}

function renderSubjectsPageV2() {
  const publicRows = getPublicSubjects();
  const majorRows = getMajorSubjects();
  const majorStructure = getMajorStructure();
  const isPublic = state.subjectTab === "public";
  const selectedKey = state.selectedMajorKey || `${majorStructure[0]?.category || ""}|${majorStructure[0]?.majors?.[0]?.name || ""}`;
  const publicFiltered = publicRows.filter((item) => {
    if (state.subjectFilters.status !== "鍏ㄩ儴" && item.status !== state.subjectFilters.status) return false;
    if (state.subjectFilters.keyword && !item.name.toLowerCase().includes(state.subjectFilters.keyword.toLowerCase())) return false;
    return true;
  });
  const majorFiltered = majorRows.filter((item) => {
    if (state.subjectFilters.status !== "鍏ㄩ儴" && item.status !== state.subjectFilters.status) return false;
    if (state.subjectFilters.category !== "鍏ㄩ儴" && item.category !== state.subjectFilters.category) return false;
    if (state.subjectFilters.major !== "鍏ㄩ儴" && item.major !== state.subjectFilters.major) return false;
    if (state.subjectFilters.keyword && !`${item.category} ${item.major} ${item.name}`.toLowerCase().includes(state.subjectFilters.keyword.toLowerCase())) return false;
    return true;
  });
  const majorKeyword = state.subjectFilters.categoryKeyword.trim().toLowerCase();
  const filteredMajorStructure = majorStructure
    .map((category) => {
      const categoryMatch = !majorKeyword || category.category.toLowerCase().includes(majorKeyword);
      const majorEntries = category.majors.filter((major) => {
        const statusOk = state.subjectFilters.status === "鍏ㄩ儴" || major.status === state.subjectFilters.status;
        const majorMatch = !majorKeyword || major.name.toLowerCase().includes(majorKeyword);
        return statusOk && (categoryMatch || majorMatch);
      });
      const categoryStatusOk = state.subjectFilters.status === "鍏ㄩ儴" || category.status === state.subjectFilters.status;
      if (!categoryStatusOk && !majorEntries.length) return null;
      if (!categoryMatch && !majorEntries.length) return null;
      return {
        ...category,
        majors: categoryMatch && state.subjectFilters.status === "鍏ㄩ儴"
          ? category.majors.filter((major) => !majorKeyword || major.name.toLowerCase().includes(majorKeyword) || categoryMatch)
          : majorEntries,
      };
    })
    .filter(Boolean)
    .filter((category) => category.majors.length || (!majorKeyword || category.category.toLowerCase().includes(majorKeyword)));
  const activeSelectedKey = filteredMajorStructure.some((category) => category.majors.some((major) => `${category.category}|${major.name}` === selectedKey))
    ? selectedKey
    : `${filteredMajorStructure[0]?.category || ""}|${filteredMajorStructure[0]?.majors?.[0]?.name || ""}`;
  const selectedCourses = majorFiltered.filter((item) => {
    if (`${item.category}|${item.major}` !== activeSelectedKey) return false;
    if (state.subjectFilters.courseKeyword && !item.name.toLowerCase().includes(state.subjectFilters.courseKeyword.toLowerCase())) return false;
    return true;
  });
  const selectedCourseTitle = selectedCourses.length ? `${selectedCourses[0].category} / ${selectedCourses[0].major}` : "璇烽€夋嫨涓撲笟";
  const selectedCategory = selectedCourses.length ? selectedCourses[0].category : (filteredMajorStructure[0]?.category || "");
  const selectedMajor = selectedCourses.length ? selectedCourses[0].major : (filteredMajorStructure[0]?.majors?.[0]?.name || "");
  const majorOptions = Array.from(new Set(majorRows.map((item) => item.major)));

  return `
    ${pageHeader("绉戠洰绠＄悊", "", `<button class="ghost-btn" data-action="toast" data-title="瀵煎叆绉戠洰" data-message="鏀寔涓婁紶 Excel 鏂囦欢锛岀郴缁熷皢鏍￠獙鎶€鑰冨ぇ绫汇€佷笓涓氫笌绉戠洰鍏崇郴锛屽苟鍙嶉瀵煎叆鎴愬姛鍜屽け璐ュ師鍥犮€?>瀵煎叆绉戠洰</button>`)}
    <div class="card section">
      <div class="panel-title">
        <div class="subject-tabbar">
          <button class="subject-tab ${isPublic ? "active" : ""}" data-action="switch-subject-tab" data-tab="public">鍏叡璇?/button>
          <button class="subject-tab ${!isPublic ? "active" : ""}" data-action="switch-subject-tab" data-tab="major">涓撲笟璇?/button>
        </div>
        <div class="inline-actions">
          ${isPublic ? `<button class="primary-btn" data-action="open-modal" data-modal="subject" data-mode="create-public">鏂板绉戠洰</button>` : ""}
        </div>
      </div>
      <div class="toolbar">
        <div class="filters">
          ${
            isPublic
              ? `
                <div class="field"><label>鎼滅储</label><input data-action="set-subject-filter" data-key="keyword" value="${escapeHtml(state.subjectFilters.keyword)}" placeholder="鎼滅储绉戠洰鍚嶇О" /></div>
                <div class="field"><label>鐘舵€?/label><select data-action="set-subject-filter" data-key="status"><option ${state.subjectFilters.status === "鍏ㄩ儴" ? "selected" : ""}>鍏ㄩ儴</option><option ${state.subjectFilters.status === "鍚敤" ? "selected" : ""}>鍚敤</option><option ${state.subjectFilters.status === "鍋滅敤" ? "selected" : ""}>鍋滅敤</option></select></div>
                <div class="field"><label>&nbsp;</label><button class="ghost-btn" data-action="reset-subject-filters">閲嶇疆鏌ヨ</button></div>
              `
              : `
                <div class="field"><label>鎼滅储</label><input data-action="set-subject-filter" data-key="keyword" value="${escapeHtml(state.subjectFilters.keyword)}" placeholder="鎼滅储鎶€鑰冨ぇ绫汇€佷笓涓氭垨绉戠洰" /></div>
                <div class="field"><label>鎶€鑰冨ぇ绫?/label><select data-action="set-subject-filter" data-key="category"><option ${state.subjectFilters.category === "鍏ㄩ儴" ? "selected" : ""}>鍏ㄩ儴</option>${majorStructure.map((item) => `<option ${state.subjectFilters.category === item.category ? "selected" : ""}>${escapeHtml(item.category)}</option>`).join("")}</select></div>
                <div class="field"><label>涓撲笟</label><select data-action="set-subject-filter" data-key="major"><option ${state.subjectFilters.major === "鍏ㄩ儴" ? "selected" : ""}>鍏ㄩ儴</option>${majorOptions.map((item) => `<option ${state.subjectFilters.major === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></div>
                <div class="field"><label>鐘舵€?/label><select data-action="set-subject-filter" data-key="status"><option ${state.subjectFilters.status === "鍏ㄩ儴" ? "selected" : ""}>鍏ㄩ儴</option><option ${state.subjectFilters.status === "鍚敤" ? "selected" : ""}>鍚敤</option><option ${state.subjectFilters.status === "鍋滅敤" ? "selected" : ""}>鍋滅敤</option></select></div>
              `
          }
        </div>
      </div>
      ${
        isPublic
          ? `
            <div class="table-wrap">
              <table>
                <thead><tr><th>绉戠洰鍚嶇О</th><th>鐘舵€?/th><th>鏁欐潗鏁?/th><th>鐭ヨ瘑鐐规暟</th><th>鎿嶄綔</th></tr></thead>
                <tbody>
                  ${publicFiltered.map((item) => `
                    <tr>
                      <td>${escapeHtml(item.name)}</td>
                      <td><span class="tag ${item.status === "鍚敤" ? "success" : "warning"}">${escapeHtml(item.status)}</span></td>
                      <td>${item.textbooks}</td>
                      <td>${item.knowledge}</td>
                      <td>
                        <div class="table-actions">
                          <button class="table-action" data-action="open-modal" data-modal="subject" data-mode="edit" data-id="${item.id}">缂栬緫</button>
                          <button class="table-action ${item.status === "鍚敤" ? "danger" : "primary"}" data-action="toggle-subject-status" data-id="${item.id}">${item.status === "鍚敤" ? "鍋滅敤" : "鍚敤"}</button>
                          <button class="table-action danger" data-action="delete-subject" data-id="${item.id}">鍒犻櫎</button>
                        </div>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          `
          : `
            <div class="subject-major-layout">
              <div class="card major-tree-panel">
                <div class="panel-title">
                  <div><h3>鎶€鑰冨ぇ绫讳笌涓撲笟</h3></div>
                  <button class="primary-btn small-btn" data-action="open-modal" data-modal="major-category">鏂板澶х被</button>
                </div>
                <div class="major-tree-filters">
                  <input data-action="set-subject-filter" data-key="categoryKeyword" value="${escapeHtml(state.subjectFilters.categoryKeyword)}" placeholder="鎼滅储鎶€鑰冨ぇ绫绘垨涓撲笟鍚嶇О" />
                  <select data-action="set-subject-filter" data-key="status">
                    <option ${state.subjectFilters.status === "鍏ㄩ儴" ? "selected" : ""}>鍏ㄩ儴</option>
                    <option ${state.subjectFilters.status === "鍚敤" ? "selected" : ""}>鍚敤</option>
                    <option ${state.subjectFilters.status === "鍋滅敤" ? "selected" : ""}>鍋滅敤</option>
                  </select>
                </div>
                <div class="major-tree-list">
                  ${filteredMajorStructure
                    .filter((category) => state.subjectFilters.category === "鍏ㄩ儴" || category.category === state.subjectFilters.category)
                    .map((category) => `
                      <div class="major-category-card">
                        <div class="major-category-head">
                          <div>
                            <h4>${escapeHtml(category.category)} ${category.status === "鍋滅敤" ? `<span class="soft-stop-mark">鍋滅敤</span>` : ""}</h4>
                            <div class="tree-meta">涓嬪睘涓撲笟 ${category.majors.length} 涓?/div>
                          </div>
                          <div class="table-actions hover-actions">
                            <button class="table-action" data-action="open-modal" data-modal="major-category" data-mode="edit" data-id="${subjectTree.find((s) => s.id === "major").children.find((c) => c.name === `鎶€鑰冨ぇ绫伙細${category.category}`)?.id || ""}">缂栬緫</button>
                            <button class="table-action primary" data-action="open-modal" data-modal="major-profession" data-category="${escapeHtml(category.category)}">鏂板涓撲笟</button>
                            <button class="table-action danger" data-action="delete-subject" data-id="${subjectTree.find((s) => s.id === "major").children.find((c) => c.name === `鎶€鑰冨ぇ绫伙細${category.category}`)?.id || ""}">鍒犻櫎</button>
                          </div>
                        </div>
                        <div class="major-profession-list">
                          ${category.majors
                            .filter((major) => state.subjectFilters.major === "鍏ㄩ儴" || major.name === state.subjectFilters.major)
                            .map((major) => `
                              <button class="major-profession-item ${activeSelectedKey === `${category.category}|${major.name}` ? "active-card" : ""}" data-action="select-major-node" data-key="${category.category}|${major.name}">
                                <div>
                                  <strong>${escapeHtml(major.name)} ${major.status === "鍋滅敤" ? `<span class="soft-stop-mark">鍋滅敤</span>` : ""}</strong>
                                  <div class="tree-meta">绉戠洰 ${major.courses.length} 闂?/div>
                                </div>
                                <div class="table-actions hover-actions">
                                  <span class="table-action" data-action="open-modal" data-modal="major-profession" data-mode="edit" data-id="${subjectTree.find((s) => s.id === "major").children.flatMap((c) => c.children || []).find((m) => m.name === `涓撲笟锛?{major.name}`)?.id || ""}">缂栬緫</span>
                                  <span class="table-action danger" data-action="delete-subject" data-id="${subjectTree.find((s) => s.id === "major").children.flatMap((c) => c.children || []).find((m) => m.name === `涓撲笟锛?{major.name}`)?.id || ""}">鍒犻櫎</span>
                                </div>
                              </button>
                            `).join("")}
                        </div>
                      </div>
                    `).join("")}
                </div>
              </div>
              <div class="card major-course-panel">
                <div class="panel-title">
                  <div><h3>${escapeHtml(selectedCourseTitle)} 绉戠洰</h3></div>
                  <button class="primary-btn" data-action="open-modal" data-modal="subject" data-mode="create-major-subject" data-category="${escapeHtml(selectedCategory)}" data-major="${escapeHtml(selectedMajor)}">鏂板绉戠洰</button>
                </div>
                <div class="major-tree-filters course-filters">
                  <input data-action="set-subject-filter" data-key="courseKeyword" value="${escapeHtml(state.subjectFilters.courseKeyword)}" placeholder="鎼滅储绉戠洰鍚嶇О" />
                  <select data-action="set-subject-filter" data-key="status">
                    <option ${state.subjectFilters.status === "鍏ㄩ儴" ? "selected" : ""}>鍏ㄩ儴</option>
                    <option ${state.subjectFilters.status === "鍚敤" ? "selected" : ""}>鍚敤</option>
                    <option ${state.subjectFilters.status === "鍋滅敤" ? "selected" : ""}>鍋滅敤</option>
                  </select>
                </div>
                <div class="table-wrap">
                  <table>
                    <thead><tr><th>绉戠洰鍚嶇О</th><th>鐘舵€?/th><th>鏁欐潗鏁?/th><th>鐭ヨ瘑鐐规暟</th><th>鎿嶄綔</th></tr></thead>
                    <tbody>
                      ${selectedCourses.map((item) => `
                        <tr>
                          <td>${escapeHtml(item.name)}</td>
                          <td><span class="tag ${item.status === "鍚敤" ? "success" : "warning"}">${escapeHtml(item.status)}</span></td>
                          <td>${item.textbooks}</td>
                          <td>${item.knowledge}</td>
                          <td>
                            <div class="table-actions">
                              <button class="table-action" data-action="open-modal" data-modal="subject" data-mode="edit" data-id="${item.id}">缂栬緫</button>
                              <button class="table-action ${item.status === "鍚敤" ? "danger" : "primary"}" data-action="toggle-subject-status" data-id="${item.id}">${item.status === "鍚敤" ? "鍋滅敤" : "鍚敤"}</button>
                              <button class="table-action danger" data-action="delete-subject" data-id="${item.id}">鍒犻櫎</button>
                            </div>
                          </td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          `
      }
    </div>
  `;
}

function renderTextbooksPageV2() {
  const filtered = systemTextbooks.filter((item) => {
    if (state.textbookFilters.status !== "鍏ㄩ儴" && item.status !== state.textbookFilters.status) return false;
    if (state.textbookFilters.subjectType !== "鍏ㄩ儴") {
      const isPublic = item.subjectPath.startsWith("鍏叡璇?);
      if (state.textbookFilters.subjectType === "鍏叡璇? && !isPublic) return false;
      if (state.textbookFilters.subjectType === "涓撲笟璇? && isPublic) return false;
    }
    if (state.textbookFilters.keyword) {
      const haystack = `${item.name} ${item.subjectPath} ${item.version} ${item.note} ${(item.tags || []).join(" ")}`.toLowerCase();
      if (!haystack.includes(state.textbookFilters.keyword.toLowerCase())) return false;
    }
    return true;
  });

  return `
    ${pageHeader("鏁欐潗绠＄悊", "", `
      <button class="ghost-btn" data-action="toast" data-title="鏁欐潗瀵煎叆" data-message="鏀寔 Excel 瀵煎叆鏁欐潗鍩虹淇℃伅锛屽苟鏍￠獙鎵€灞炵鐩矾寰勩€?>鎵归噺瀵煎叆</button>
      <button class="primary-btn" data-action="open-modal" data-modal="textbook">鏂板鏁欐潗</button>
    `)}
    <div class="card section">
      <div class="toolbar">
        <div class="filters">
          <div class="field"><label>鎼滅储</label><input data-action="set-textbook-filter" data-key="keyword" value="${escapeHtml(state.textbookFilters.keyword)}" placeholder="鎼滅储绉戠洰鍚嶇О銆佹妧鑰冨ぇ绫汇€佷笓涓氥€佺増鏈€佸娉ㄣ€佹爣绛? /></div>
          <div class="field"><label>绉戠洰绫诲瀷</label><select data-action="set-textbook-filter" data-key="subjectType"><option ${state.textbookFilters.subjectType === "鍏ㄩ儴" ? "selected" : ""}>鍏ㄩ儴</option><option ${state.textbookFilters.subjectType === "鍏叡璇? ? "selected" : ""}>鍏叡璇?/option><option ${state.textbookFilters.subjectType === "涓撲笟璇? ? "selected" : ""}>涓撲笟璇?/option></select></div>
          <div class="field"><label>鐘舵€?/label><select data-action="set-textbook-filter" data-key="status"><option ${state.textbookFilters.status === "鍏ㄩ儴" ? "selected" : ""}>鍏ㄩ儴</option><option ${state.textbookFilters.status === "鍚敤" ? "selected" : ""}>鍚敤</option><option ${state.textbookFilters.status === "鍋滅敤" ? "selected" : ""}>鍋滅敤</option></select></div>
          <div class="field"><label>&nbsp;</label><button class="ghost-btn" data-action="reset-textbook-filters">閲嶇疆鏌ヨ</button></div>
        </div>
      </div>
      ${renderTextbookTable(filtered)}
    </div>
  `;
}

function renderQuestionBankPageV2() {
  return renderQuestionBankPageV3();
}

function render() {
  const currentMenu = getCurrentMenu();
  let page = `<div class="empty"><h4>\u9875\u9762\u51c6\u5907\u4e2d</h4><p>\u8bf7\u9009\u62e9\u5de6\u4fa7\u5bfc\u822a\u7ee7\u7eed\u6d4f\u89c8\u3002</p></div>`;

  if (state.portal === "system") {
    if (state.page === "subjects") page = renderSubjectsPageV2();
    if (state.page === "textbooks") page = renderTextbooksPageV2();
    if (state.page === "system-chapters") page = renderChapterPage(false);
    if (state.page === "knowledge") page = renderKnowledgePage(false);
    if (state.page === "tags") page = renderTagsPage(false);
    if (state.page === "question-bank") page = renderQuestionBankPageV2();
    if (state.page === "question-entry") page = renderQuestionEntryPage();
    if (state.page === "paper-bank") page = renderPaperBankPage();
  } else {
    if (state.page === "school-textbooks") page = renderSchoolMirrorNotice("\u6559\u6750\u7ba1\u7406");
    if (state.page === "school-knowledge") page = renderSchoolMirrorNotice("\u77e5\u8bc6\u70b9\u7ba1\u7406");
    if (state.page === "school-tags") page = renderSchoolMirrorNotice("\u6807\u7b7e\u7ba1\u7406");
    if (state.page === "school-question-bank") page = renderSchoolMirrorNotice("\u9898\u5e93\u7ba1\u7406");
    if (state.page === "school-paper-bank") page = renderSchoolMirrorNotice("\u8bd5\u5377\u7ba1\u7406");
    if (state.page === "classes") page = renderClassesPage();
  }

  app.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <div class="topbar-left">
          <div class="portal-switch top-portal-switch">
            <button class="${state.portal === "system" ? "active" : ""}" data-action="switch-portal" data-portal="system">\u7cfb\u7edf\u7aef</button>
            <button class="${state.portal === "school" ? "active" : ""}" data-action="switch-portal" data-portal="school">\u5b66\u6821\u7aef</button>
          </div>
        </div>
        <div class="topbar-right">
          <div class="topbar-school">\u5f53\u524d\u5b66\u6821 \u5317\u4eac\u5e02\u5546\u4e1a\u5b66\u6821</div>
          <div class="topbar-user">
            <strong>139****9902</strong>
            <span>${state.portal === "system" ? "\u5e73\u53f0\u7ba1\u7406\u5458" : "\u5b66\u6821\u7ba1\u7406\u5458"}</span>
          </div>
        </div>
      </header>
      <div class="layout">
        <aside class="sidebar">
          <div class="brand product-brand">
            <div class="brand-logo">\u6559</div>
            <div>
              <h1>\u6559\u5b66\u5e73\u53f0</h1>
              <p>Teaching Platform</p>
            </div>
          </div>
          <div>
            <div class="nav-list simple-nav-list">
              ${currentMenu.map((item) => `
                  <button class="subnav-item product-nav-item ${state.page === item.id ? "active" : ""}" data-action="open-page" data-page="${item.id}">
                    <div class="nav-item-head">
                      <div>
                        <strong>${escapeHtml(item.label)}</strong>
                      </div>
                    </div>
                  </button>
                `).join("")}
            </div>
          </div>
          <div class="sidebar-footer">\u6536\u8d77\u4fa7\u680f</div>
        </aside>
        <main class="content">${page}</main>
      </div>
    </div>
      ${renderModal()}
      ${renderToasts()}
    `;
  }

function renderModal() {
  if (!state.modal) return "";
  const isSchoolKnowledge = state.page === "school-knowledge";
  const knowledgeDataset = isSchoolKnowledge ? schoolKnowledgeMap : knowledgeMap;
  const knowledgeSubjectId = isSchoolKnowledge ? state.selectedSchoolKnowledgeSubjectId : state.selectedKnowledgeSubjectId;
  const editingClass =
    state.modal === "class" && state.modalContext?.id
      ? getClassById(state.modalContext.id)
      : null;
  const modalClassId = state.modalContext?.classId || state.selectedClassId || state.selectedStudentClassId;
  const currentModalClass = getClassById(modalClassId);
  const defaultClassGrade = editingClass?.grade || currentModalClass?.grade || "楂樹竴";
  const defaultClassStage = editingClass?.stage || "楂樹腑";
  const editingClassSubject =
    state.modal === "class-subject" && state.modalContext?.id && currentModalClass
      ? currentModalClass.subjects.find((item) => item.id === state.modalContext.id) || null
      : null;
  const editingStudent =
      state.modal === "student" && state.modalContext?.id
        ? students.find((item) => item.id === state.modalContext.id) || null
        : null;
  const editingQuestion =
      state.modal === "question" && state.modalContext?.id
        ? questions.find((item) => item.id === state.modalContext.id) || null
        : null;
  const editingSubjectNode =
      ["subject", "major-category", "major-profession"].includes(state.modal) && state.modalContext?.id
        ? findSubjectNodeByIdFromTree(state.modalContext.id)?.node || null
        : null;
  const editingPaper =
      state.modal === "paper" && state.modalContext?.id
        ? paperLibrary.find((item) => item.id === state.modalContext.id) || null
        : null;
  const paperTagValue = editingPaper?.tags || state.paperDraftTags || [];
  const paperSubjectValue = state.modalContext?.paperSubject || editingPaper?.subject || questionSubjects[0]?.name || "";
  const paperChapterOptions = getPaperChapterOptions(paperSubjectValue);
  const paperSelectedChapter = state.modalContext?.paperChapter || editingPaper?.chapters?.[0] || "";
  const paperKnowledgeValue = state.modalContext?.paperKnowledgePoints || editingPaper?.knowledgePoints || [];
  const tagPickerTarget =
      state.modal === "tag-picker"
        ? (state.modalContext?.target === "paper"
            ? (state.modalContext.id ? paperLibrary.find((item) => item.id === state.modalContext.id) : { tags: state.paperDraftTags })
            : state.modalContext?.target === "question-batch"
              ? { tags: [] }
              : questions.find((item) => item.id === state.modalContext.id))
        : null;
  const tagPickerValue = state.modalContext?.draftTags || tagPickerTarget?.tags || [];
  const activeTagGroupId = state.modalContext?.groupId || state.selectedTagGroupId || tagGroups[0]?.id;
  const editingTagGroup =
    state.modal === "tag-group" && state.modalContext?.id
      ? tagGroups.find((item) => item.id === state.modalContext.id) || null
      : null;
  const editingTagItem =
    state.modal === "tag-item" && state.modalContext?.mode === "edit"
      ? (tagItems[activeTagGroupId] || [])[Number(state.modalContext?.index ?? -1)] || null
      : null;
  const editingKnowledge =
    state.modal === "knowledge" && state.modalContext?.id
      ? findKnowledgeNode(knowledgeDataset[knowledgeSubjectId]?.tree || [], state.modalContext.id)
      : null;
  const modalKnowledgeSubjectId =
    state.modalContext?.subjectId ||
    knowledgeSubjectId ||
    Object.keys(knowledgeDataset)[0];
  const chapterTextbookId = getCurrentChapterTextbookId();
  const editingChapter =
    state.modal === "chapter" && state.modalContext?.mode === "edit" && state.modalContext?.id
      ? findChapterNode(chapterMap[chapterTextbookId] || [], state.modalContext.id)?.node || null
      : null;
  const editingTextbook = state.modal === "textbook" && state.modalContext?.id ? findTextbookById(state.modalContext.id) : null;

  if (state.modal === "subject") {
    const isMajorSubject =
      state.modalContext?.mode === "create-major-subject" ||
      (editingSubjectNode && findSubjectNodeByIdFromTree(editingSubjectNode.id)?.parent?.type === "major");
    const defaultCategory =
      state.modalContext?.category ||
      findSubjectNodeByIdFromTree(editingSubjectNode?.id || "")?.parent?.parent?.name?.replace("鎶€鑰冨ぇ绫伙細", "") ||
      "";
    const defaultMajor =
      state.modalContext?.major ||
      findSubjectNodeByIdFromTree(editingSubjectNode?.id || "")?.parent?.name?.replace("涓撲笟锛?, "") ||
      "";

    return `
      <div class="modal-overlay">
        <div class="modal-backdrop" data-action="close-modal"></div>
        <div class="modal">
          <div class="modal-header">
            <div><h3>${state.modalContext?.mode === "edit" ? "缂栬緫绉戠洰" : "鏂板绉戠洰"}</h3></div>
            <button type="button" class="ghost-btn" data-action="close-modal">鍏抽棴</button>
          </div>
          <div class="modal-body">
            <form id="modal-form" class="form-grid">
              <div class="field">
                <label>鎵€灞炲眰绾?/label>
                <select name="subject_level">
                  <option ${isMajorSubject ? "" : "selected"}>鍏叡璇?/option>
                  <option ${isMajorSubject ? "selected" : ""}>涓撲笟璇?/option>
                </select>
              </div>
              <div class="field">
                <label>绉戠洰鍚嶇О</label>
                <input name="subject_name" placeholder="璇疯緭鍏ョ鐩悕绉? value="${escapeHtml(editingSubjectNode?.name || "")}" />
              </div>
              <div class="field">
                <label>鎶€鑰冨ぇ绫?/label>
                <input name="subject_category" value="${escapeHtml(defaultCategory)}" readonly placeholder="鍏叡璇炬棤闇€濉啓" />
              </div>
              <div class="field">
                <label>涓撲笟</label>
                <input name="subject_major" value="${escapeHtml(defaultMajor)}" readonly placeholder="鍏叡璇炬棤闇€濉啓" />
              </div>
              <div class="field full">
                <label>鐘舵€?/label>
                <select name="subject_status">${["鍚敤", "鍋滅敤"].map((item) => `<option ${((editingSubjectNode?.status || "鍚敤") === item) ? "selected" : ""}>${item}</option>`).join("")}</select>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="ghost-btn" data-action="close-modal">鍙栨秷</button>
            <button type="button" class="primary-btn" data-action="save-modal">淇濆瓨</button>
          </div>
        </div>
      </div>
    `;
  }

  if (state.modal === "chapter") {
    const parentId = state.modalContext?.mode === "add-child" ? (state.modalContext?.id || "") : "";
    return `
      <div class="modal-overlay">
        <div class="modal-backdrop" data-action="close-modal"></div>
        <div class="modal">
          <div class="modal-header">
            <div><h3>${state.modalContext?.mode === "edit" ? "缂栬緫绔犺妭" : state.modalContext?.mode === "add-child" ? "鏂板涓嬬骇绔犺妭" : "鏂板绔犺妭"}</h3></div>
            <button type="button" class="ghost-btn" data-action="close-modal">鍏抽棴</button>
          </div>
          <div class="modal-body">
            <form id="modal-form" class="form-grid">
              ${parentId ? `<input type="hidden" name="chapter_parent" value="${escapeHtml(parentId)}" />` : ""}
              <div class="field full">
                <label>绔犺妭鍚嶇О</label>
                <input name="chapter_title" placeholder="璇疯緭鍏ョ珷鑺傚悕绉? value="${escapeHtml(editingChapter?.title || "")}" />
              </div>
              <div class="field full">
                <label>绔犺妭璇存槑</label>
                <textarea name="chapter_note" placeholder="鍙ˉ鍏呯珷鑺傚娉?>${escapeHtml(editingChapter?.note || "")}</textarea>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="ghost-btn" data-action="close-modal">鍙栨秷</button>
            <button type="button" class="primary-btn" data-action="save-modal">淇濆瓨</button>
          </div>
        </div>
      </div>
    `;
  }

  if (state.modal === "knowledge") {
    const parentId = state.modalContext?.mode === "add-child" ? (state.modalContext?.id || "") : "";
    return `
      <div class="modal-overlay">
        <div class="modal-backdrop" data-action="close-modal"></div>
        <div class="modal">
          <div class="modal-header">
            <div><h3>${state.modalContext?.mode === "edit" ? "缂栬緫鐭ヨ瘑鐐? : state.modalContext?.mode === "add-child" ? "鏂板涓嬬骇鐭ヨ瘑鐐? : "鏂板鐭ヨ瘑鐐?}</h3></div>
            <button type="button" class="ghost-btn" data-action="close-modal">鍏抽棴</button>
          </div>
          <div class="modal-body">
            <form id="modal-form" class="form-grid">
              ${parentId ? `<input type="hidden" name="knowledge_parent" value="${escapeHtml(parentId)}" />` : ""}
              <div class="field full">
                <label>鐭ヨ瘑鐐瑰悕绉?/label>
                <input name="knowledge_name" placeholder="璇疯緭鍏ョ煡璇嗙偣鍚嶇О" value="${escapeHtml(editingKnowledge?.name || "")}" />
              </div>
              <div class="field full">
                <label>鎻忚堪 / 瀹氫箟</label>
                <textarea name="knowledge_desc" placeholder="鍙～鍐欑煡璇嗙偣瀹氫箟銆佹暀瀛﹁竟鐣屻€佸父瑙佽鍖?>${escapeHtml(editingKnowledge?.description || "")}</textarea>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="ghost-btn" data-action="close-modal">鍙栨秷</button>
            <button type="button" class="primary-btn" data-action="save-modal">淇濆瓨</button>
          </div>
        </div>
      </div>
    `;
  }

  if (state.modal === "textbook") {
    return `
      <div class="modal-overlay">
        <div class="modal-backdrop" data-action="close-modal"></div>
        <div class="modal">
          <div class="modal-header">
            <div><h3>${state.modalContext?.mode === "edit" ? "\u7f16\u8f91\u6559\u6750" : "\u65b0\u589e\u6559\u6750"}</h3></div>
            <button type="button" class="ghost-btn" data-action="close-modal">\u5173\u95ed</button>
          </div>
          <div class="modal-body">
            <form id="modal-form" class="form-grid">
              <div class="field"><label>\u6559\u6750\u540d\u79f0</label><input name="textbook_name" placeholder="\u8bf7\u8f93\u5165\u6559\u6750\u540d\u79f0" value="${escapeHtml(editingTextbook?.name || "")}" /></div>
              <div class="field"><label>\u6240\u5c5e\u79d1\u76ee</label><input name="textbook_subject" list="textbook-subject-options" placeholder="\u8f93\u5165\u79d1\u76ee\u540d\u79f0\u641c\u7d22" value="${escapeHtml(editingTextbook?.subjectPath || "")}" /><datalist id="textbook-subject-options">${subjectOptions().map((item) => `<option value="${escapeHtml(item.label)}"></option>`).join("")}</datalist></div>
              <div class="field"><label>\u7248\u672c\u4fe1\u606f</label><input name="textbook_version" placeholder="\u5982\uff1a\u4eba\u6559\u7248 / \u5fc5\u4fee\u4e00" value="${escapeHtml(editingTextbook?.version || "")}" /></div>
              <div class="field"><label>\u72b6\u6001</label><select name="textbook_status"><option ${(editingTextbook?.status || "\u542f\u7528") === "\u542f\u7528" ? "selected" : ""}>\u542f\u7528</option><option ${(editingTextbook?.status || "") === "\u505c\u7528" ? "selected" : ""}>\u505c\u7528</option></select></div>
              <div class="field full"><label>\u5907\u6ce8</label><textarea name="textbook_note" placeholder="\u53ef\u586b\u5199\u6559\u6750\u5907\u6ce8">${escapeHtml(editingTextbook?.note || "")}</textarea></div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="ghost-btn" data-action="close-modal">\u53d6\u6d88</button>
            <button type="button" class="primary-btn" data-action="save-modal">\u4fdd\u5b58</button>
          </div>
        </div>
      </div>
    `;
  }

  if (state.modal === "paper") {
    return `
      <div class="modal-overlay">
        <div class="modal-backdrop" data-action="close-modal"></div>
        <div class="modal">
          <div class="modal-header">
            <div><h3>${state.modalContext?.mode === "edit" ? "缂栬緫璇曞嵎" : "涓婁紶璇曞嵎"}</h3></div>
            <button type="button" class="ghost-btn" data-action="close-modal">鍏抽棴</button>
          </div>
          <div class="modal-body">
            <form id="modal-form" class="form-grid">
              <div class="field full"><label>涓婁紶鏂囦欢</label><input type="file" name="paper_file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" /></div>
              <div class="field full"><label>鏂囦欢鍚嶇О</label><input name="paper_name" placeholder="璇疯緭鍏ヨ瘯鍗锋枃浠跺悕绉? value="${escapeHtml(editingPaper?.name || "")}" /></div>
              <div class="field"><label>\u79d1\u76ee</label><select name="paper_subject">${questionSubjects.map((item) => `<option ${paperSubjectValue === item.name ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}</select></div>
              <div class="field"><label>\u6587\u4ef6\u7c7b\u578b</label><input name="paper_type_preview" value="${escapeHtml(inferFileType(editingPaper?.name || ""))}" readonly /></div>
              <div class="field"><label>\u5173\u8054\u7ae0\u8282</label><select name="paper_chapter"><option value="">\u8bf7\u9009\u62e9\u7ae0\u8282</option>${paperChapterOptions.map((item) => `<option value="${escapeHtml(item.title)}" ${paperSelectedChapter === item.title ? "selected" : ""}>${escapeHtml(item.label)}</option>`).join("")}</select></div>
              <div class="field"><label>\u5173\u8054\u77e5\u8bc6\u70b9</label><div class="picker-launch-row"><button type="button" class="ghost-btn" data-action="open-modal" data-modal="paper-knowledge-picker" data-id="${editingPaper?.id || ""}" data-paper-subject="${escapeHtml(paperSubjectValue)}">\u9009\u62e9\u77e5\u8bc6\u70b9</button><div class="inline-list">${paperKnowledgeValue.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("") || "<span class=\"muted\">\u6682\u672a\u9009\u62e9\u77e5\u8bc6\u70b9</span>"}</div></div></div>
              <div class="field full"><label>澶囨敞</label><textarea name="paper_remark" placeholder="琛ュ厖璇曞嵎閫傜敤鑼冨洿銆佹潵婧愯鏄庢垨杩愯惀澶囨敞">${escapeHtml(editingPaper?.remark || "")}</textarea></div>
              <div class="field full"><label>鏍囩</label><div class="picker-launch-row"><button type="button" class="ghost-btn" data-action="open-modal" data-modal="tag-picker" data-target="paper" data-id="${editingPaper?.id || ""}">閫夋嫨鏍囩</button><div class="inline-list">${paperTagValue.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("") || '<span class="muted">鏆傛湭閫夋嫨鏍囩</span>'}</div></div></div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="ghost-btn" data-action="close-modal">鍙栨秷</button>
            <button type="button" class="primary-btn" data-action="save-modal">淇濆瓨</button>
          </div>
        </div>
      </div>
    `;
  }
  const modalMap = {
    subject: {
      title: state.modalContext?.mode === "edit" ? "\u7f16\u8f91\u79d1\u76ee" : "\u65b0\u589e\u79d1\u76ee",
      desc: "",
      body: `
        <form id="modal-form" class="form-grid">
          <div class="field"><label>\u6240\u5c5e\u5c42\u7ea7</label><select name="subject_level">
            <option ${(state.modalContext?.mode === "create-major-subject" || editingSubjectNode && findSubjectNodeByIdFromTree(editingSubjectNode.id)?.parent?.type === "major") ? "" : "selected"}>\u516c\u5171\u8bfe</option>
            <option ${(state.modalContext?.mode === "create-major-subject" || editingSubjectNode && findSubjectNodeByIdFromTree(editingSubjectNode.id)?.parent?.type === "major") ? "selected" : ""}>\u4e13\u4e1a\u8bfe</option>
          </select></div>
          <div class="field"><label>\u79d1\u76ee\u540d\u79f0</label><input name="subject_name" placeholder="\u8bf7\u8f93\u5165\u79d1\u76ee\u540d\u79f0" value="${escapeHtml(editingSubjectNode?.name || "")}" /></div>
          <div class="field"><label>\u6280\u8003\u5927\u7c7b</label><input name="subject_category" value="${escapeHtml(state.modalContext?.category || findSubjectNodeByIdFromTree(editingSubjectNode?.id || "")?.parent?.parent?.name?.replace("\u6280\u8003\u5927\u7c7b\uff1a", "") || "")}" ${state.modalContext?.mode === "create-major-subject" || editingSubjectNode ? "readonly" : ""} placeholder="\u516c\u5171\u8bfe\u65e0\u9700\u586b\u5199" /></div>
          <div class="field"><label>\u4e13\u4e1a</label><input name="subject_major" value="${escapeHtml(state.modalContext?.major || findSubjectNodeByIdFromTree(editingSubjectNode?.id || "")?.parent?.name?.replace("\u4e13\u4e1a\uff1a", "") || "")}" ${state.modalContext?.mode === "create-major-subject" || editingSubjectNode ? "readonly" : ""} placeholder="\u516c\u5171\u8bfe\u65e0\u9700\u586b\u5199" /></div>
          <div class="field"><label>\u72b6\u6001</label><select name="subject_status">${["\u542f\u7528", "\u505c\u7528"].map((item) => `<option ${(editingSubjectNode?.status || "\u542f\u7528") === item ? "selected" : ""}>${item}</option>`).join("")}</select></div>
        </form>`, 
    },


    textbook: {
      title: "鏂板鏁欐潗",
      desc: "",
      body: `
        <div class="form-grid">
          <div class="field"><label>鏁欐潗鍚嶇О</label><input placeholder="璇疯緭鍏ユ暀鏉愬悕绉? /></div>
          <div class="field"><label>鎵€灞炵鐩?/label><select>${subjectOptions().map((item) => `<option>${escapeHtml(item.label)}</option>`).join("")}</select></div>
          <div class="field"><label>鐗堟湰淇℃伅</label><input placeholder="濡?浜烘暀鐗?/ 蹇呬慨涓€" /></div>
          <div class="field"><label>鐘舵€?/label><select><option>鍚敤</option><option>鍋滅敤</option></select></div>
          <div class="field full"><label>绠€浠?/ 澶囨敞</label><textarea placeholder="鍙～鍐欓€傜敤骞寸骇銆佹暀鏉愮壒鐐广€佸彂琛岃寖鍥?></textarea></div>
        </div>`,
    },
    chapter: {
      title: state.modalContext?.mode === "edit" ? "缂栬緫绔犺妭" : state.modalContext?.mode === "add-child" ? "鏂板涓嬬骇绔犺妭" : "鏂板绔犺妭",
      body: `
        <form id="modal-form" class="form-grid">
          <div class="field"><label>绔犺妭鍚嶇О</label><input name="chapter_title" placeholder="璇疯緭鍏ョ珷鑺傚悕绉? value="${escapeHtml(editingChapter?.title || "")}" /></div>
          <div class="field"><label>鎵€灞炴暀鏉?/label><input value="${escapeHtml(findTextbookById(chapterTextbookId)?.name || "")}" readonly /></div>
          <div class="field"><label>涓婄骇绔犺妭</label><select name="chapter_parent"><option value="">椤剁骇绔犺妭</option>${(chapterMap[chapterTextbookId] || []).flatMap((node) => [node, ...(node.children || [])]).filter((node) => node.id !== editingChapter?.id).map((node) => `<option value="${node.id}" ${(state.modalContext?.mode === "add-child" && state.modalContext?.id === node.id) || findChapterNode(chapterMap[chapterTextbookId] || [], editingChapter?.id || "")?.parent?.id === node.id ? "selected" : ""}>${escapeHtml(node.title)}</option>`).join("")}</select></div>
          <div class="field"><label>鎺掑簭鍙?/label><input name="chapter_sort" placeholder="渚嬪 30" value="${escapeHtml(editingChapter?.sort ?? "")}" /></div>
          <div class="field"><label>鏍囩</label><select name="chapter_tag"><option ${(editingChapter?.tag || "") === "" ? "selected" : ""}>鏈缃?/option><option ${(editingChapter?.tag || "") === "閲嶇偣" ? "selected" : ""}>閲嶇偣</option><option ${(editingChapter?.tag || "") === "鏄撻敊" ? "selected" : ""}>鏄撻敊</option><option ${(editingChapter?.tag || "") === "鍩虹" ? "selected" : ""}>鍩虹</option></select></div>
          <div class="field full"><label>绔犺妭璇存槑</label><textarea name="chapter_note" placeholder="鍙ˉ鍏呯珷鑺傚娉?>${escapeHtml(editingChapter?.note || "")}</textarea></div>
        </form>`,
    },
    "ai-chapter": {
      title: "AI璇嗗埆鐩綍",
      body: `
        <div class="import-modal-shell">
          ${
            state.modalContext?.step === "preview"
              ? `
            <div class="import-modal-head">
              <div><h4>璇嗗埆缁撴灉纭</h4></div>
            </div>
            <div class="card" style="padding:16px 18px;">
              <div class="tree-list chapter-tree">
                ${renderChapterTree([
                  { id: "ai-1", title: "绗竴绔?闆嗗悎涓庡父鐢ㄩ€昏緫鐢ㄨ", children: [{ id: "ai-1-1", title: "1.1 闆嗗悎鐨勬蹇? }, { id: "ai-1-2", title: "1.2 闆嗗悎闂寸殑鍩烘湰鍏崇郴" }] },
                  { id: "ai-2", title: "绗簩绔?涓€鍏冧簩娆″嚱鏁颁笌鏂圭▼", children: [{ id: "ai-2-1", title: "2.1 鍑芥暟妯″瀷" }, { id: "ai-2-2", title: "2.2 闆剁偣涓庢柟绋? }] },
                ], false)}
              </div>
            </div>
            <div class="muted" style="margin-top:12px;">璇风‘璁よ瘑鍒嚭鐨勭珷銆佽妭缁撴瀯鏄惁姝ｇ‘锛岀‘璁ゅ悗浼氬啓鍏ュ綋鍓嶆暀鏉愩€?/div>
          `
              : `
            <div class="import-modal-head">
              <div><h4>涓婁紶鐩綍鍥剧墖</h4></div>
            </div>
            <div class="import-dropzone">
              <div class="import-drop-icon">鈻?/div>
              <strong>鐐瑰嚮涓婁紶鎴栨嫋鎷芥暀鏉愮洰褰曠収鐗?/strong>
              <p>鏀寔鎷嶇収銆佹埅鍥俱€佹壂鎻忎欢锛岃瘑鍒悗鍏堣繘鍏ョ粨鏋勭‘璁ゃ€?/p>
            </div>
          `
          }
        </div>`,
    },
    knowledge: {
      title: state.modalContext?.mode === "edit" ? "缂栬緫鐭ヨ瘑鐐? : "鏂板鐭ヨ瘑鐐?,
      body: `
        <form id="modal-form" class="form-grid">
          <div class="field"><label>鎵€灞炵鐩?/label><select name="knowledge_subject_id">${Object.entries(knowledgeDataset).map(([id, value]) => `<option value="${id}" ${((state.modalContext?.subjectId || modalKnowledgeSubjectId) === id || (editingKnowledge && knowledgeSubjectId === id)) ? "selected" : ""}>${escapeHtml(value.subject)}</option>`).join("")}</select></div>
          <div class="field"><label>鐘舵€?/label><select name="knowledge_status">${["鍚敤", "鍋滅敤"].map((item) => `<option ${((editingKnowledge?.status || "鍚敤") === item) ? "selected" : ""}>${item}</option>`).join("")}</select></div>
          <div class="field full"><label>鐭ヨ瘑鐐瑰悕绉?/label><input name="knowledge_name" placeholder="璇疯緭鍏ョ煡璇嗙偣鍚嶇О" value="${escapeHtml(editingKnowledge?.name || "")}" /></div>
          <div class="field full"><label>鎻忚堪 / 瀹氫箟</label><textarea name="knowledge_desc" placeholder="鍙～鍐欑煡璇嗙偣瀹氫箟銆佹暀瀛﹁竟鐣屻€佸父瑙佽鍖?>${escapeHtml(editingKnowledge?.description || "")}</textarea></div>
        </form>`,
    },
    "tag-group": {
      title: state.modalContext?.mode === "edit" ? "淇敼鏍囩鍒嗙被" : "鏂板鏍囩鍒嗙被",
      body: `
        <form id="modal-form" class="form-grid">
          <div class="field"><label>鍒嗙被鍚嶇О</label><input name="tag_group_name" placeholder="渚嬪 棰樼洰闅惧害" value="${escapeHtml(editingTagGroup?.name || "")}" /></div>
          <div class="field full"><label>澶囨敞</label><textarea name="tag_group_remark" placeholder="璇存槑璇ュ垎绫荤殑浣跨敤瑙勫垯涓庤繍钀ュ彛寰?>${escapeHtml(editingTagGroup?.remark || "")}</textarea></div>
        </form>`,
    },
    "tag-item": {
      title: state.modalContext?.mode === "edit" ? "淇敼鏍囩" : "鏂板鏍囩",
      body: `
        <form id="modal-form" class="form-grid">
          <div class="field"><label>鏍囩鍚嶇О</label><input name="tag_item_name" placeholder="渚嬪 鍘嬭酱棰? value="${escapeHtml(editingTagItem?.name || "")}" /></div>
          <div class="field"><label>鎺掑簭</label><input name="tag_item_sort" placeholder="渚嬪 30" value="${escapeHtml(editingTagItem?.sort ?? ((tagItems[activeTagGroupId] || []).length + 1) * 10)}" /></div>
          <div class="field full"><label>澶囨敞</label><textarea name="tag_item_remark" placeholder="璇存槑璇ユ爣绛鹃€傚悎鐨勫璞℃垨鍛藉悕瑙勮寖">${escapeHtml(editingTagItem?.remark || "")}</textarea></div>
        </form>`,
    },
    "major-category": {
      title: state.modalContext?.mode === "edit" ? "缂栬緫鎶€鑰冨ぇ绫? : "鏂板鎶€鑰冨ぇ绫?,
      desc: "",
      body: `
        <form id="modal-form" class="form-grid">
          <div class="field"><label>鎶€鑰冨ぇ绫诲悕绉?/label><input name="category_name" placeholder="璇疯緭鍏ユ妧鑰冨ぇ绫诲悕绉? value="${escapeHtml(editingSubjectNode?.name?.replace("鎶€鑰冨ぇ绫伙細", "") || "")}" /></div>
          <div class="field"><label>鐘舵€?/label><select name="category_status"><option ${(editingSubjectNode?.status || "鍚敤") === "鍚敤" ? "selected" : ""}>鍚敤</option><option ${(editingSubjectNode?.status || "") === "鍋滅敤" ? "selected" : ""}>鍋滅敤</option></select></div>
        </form>`,
    },
    "major-profession": {
      title: state.modalContext?.mode === "edit" ? "缂栬緫涓撲笟" : "鏂板涓撲笟",
      desc: "",
      body: `
        <form id="modal-form" class="form-grid">
          <div class="field"><label>褰掑睘鎶€鑰冨ぇ绫?/label><input name="major_parent" value="${escapeHtml(state.modalContext?.category || findSubjectNodeByIdFromTree(editingSubjectNode?.id || "")?.parent?.name?.replace("鎶€鑰冨ぇ绫伙細", "") || "")}" readonly /></div>
          <div class="field"><label>涓撲笟鍚嶇О</label><input name="major_name" placeholder="璇疯緭鍏ヤ笓涓氬悕绉? value="${escapeHtml(editingSubjectNode?.name?.replace("涓撲笟锛?, "") || "")}" /></div>
          <div class="field"><label>鐘舵€?/label><select name="major_status"><option ${(editingSubjectNode?.status || "鍚敤") === "鍚敤" ? "selected" : ""}>鍚敤</option><option ${(editingSubjectNode?.status || "") === "鍋滅敤" ? "selected" : ""}>鍋滅敤</option></select></div>
        </form>`,
    },
    class: {
      title: state.modalContext?.mode === "edit" ? "\u7f16\u8f91\u73ed\u7ea7" : "\u65b0\u589e\u73ed\u7ea7",
      desc: "\u7ef4\u62a4\u73ed\u7ea7\u540d\u79f0\u3001\u73ed\u7ea7\u7f16\u53f7\u3001\u72b6\u6001\u4e0e\u5907\u6ce8\u3002",
      body: `
        <form id="modal-form" class="form-grid">
          <div class="field"><label>\u73ed\u7ea7\u540d\u79f0</label><input name="class_name" placeholder="\u8bf7\u8f93\u5165\u73ed\u7ea7\u540d\u79f0" value="${escapeHtml(editingClass?.name || "")}" /></div>
          <div class="field"><label>\u73ed\u7ea7\u7f16\u53f7</label><input name="class_code" placeholder="\u8bf7\u8f93\u5165\u73ed\u7ea7\u7f16\u53f7" value="${escapeHtml(editingClass?.code || "")}" /></div>
          <div class="field"><label>\u72b6\u6001</label><select name="class_status">
            ${["\u542f\u7528", "\u505c\u7528"].map((item) => `<option ${(editingClass?.status || "\u542f\u7528") === item ? "selected" : ""}>${item}</option>`).join("")}
          </select></div>
          <div class="field full"><label>\u5907\u6ce8</label><textarea name="class_remark" placeholder="\u53ef\u8865\u5145\u73ed\u578b\u3001\u884c\u653f\u5c5e\u6027\u3001\u57f9\u517b\u65b9\u5411">${escapeHtml(editingClass?.remark || "")}</textarea></div>
        </form>`,
    },
    "class-subject": {
      title: state.modalContext?.mode === "edit" ? "淇敼浠昏鏁欏笀" : "鏂板鐝骇璇剧▼",
      desc: "",
      body: `
        <form id="modal-form" class="form-grid">
          <div class="field"><label>鎵€灞炵彮绾?/label><input value="${escapeHtml(currentModalClass?.name || "")}" readonly /></div>
          <div class="field"><label>璇剧▼鍚嶇О</label><input name="class_subject_name" placeholder="璇疯緭鍏ヨ绋嬪悕绉? value="${escapeHtml(editingClassSubject?.subject || "")}" ${state.modalContext?.mode === "edit" ? "readonly" : ""} /></div>
          <div class="field"><label>浠昏鏁欏笀</label><input name="class_subject_teacher" placeholder="璇疯緭鍏ユ暀甯堝鍚? value="${escapeHtml(editingClassSubject?.teacher || "")}" /></div>
        </form>`,
    },
    student: {
      title: state.modalContext?.mode === "edit" ? "缂栬緫瀛︾敓" : "鏂板瀛︾敓",
      desc: "",
      body: `
        <form id="modal-form" class="form-grid">
          <div class="field"><label>瀛︾敓濮撳悕</label><input name="student_name" placeholder="璇疯緭鍏ュ鐢熷鍚? value="${escapeHtml(editingStudent?.name || "")}" /></div>
          <div class="field"><label>瀛﹀彿</label><input name="student_no" placeholder="寤鸿蹇呭～" value="${escapeHtml(editingStudent?.studentNo || "")}" /></div>
          <div class="field"><label>骞寸骇</label><select name="student_grade">
            ${["楂樹竴", "楂樹簩", "楂樹笁", "涓亴涓€骞寸骇", "涓亴浜屽勾绾?, "涓亴涓夊勾绾?]
              .map((item) => `<option ${(editingStudent?.grade || currentModalClass?.grade || "楂樹竴") === item ? "selected" : ""}>${item}</option>`)
              .join("")}
          </select></div>
          <div class="field"><label>鎵€灞炵彮绾?/label><select name="student_class_id">
            ${classes
              .map((item) => `<option value="${item.id}" ${((editingStudent?.classId || state.selectedStudentClassId || state.selectedClassId) === item.id) ? "selected" : ""}>${escapeHtml(item.name)}</option>`)
              .join("")}
          </select></div>
          <div class="field"><label>鑱旂郴鏂瑰紡</label><input name="student_phone" placeholder="鎵嬫満鍙锋垨閭锛岄€夊～" value="${escapeHtml(editingStudent?.phone || "")}" /></div>
          <div class="field"><label>璐﹀彿鐘舵€?/label><select name="student_status">
            ${["鍚敤", "鍋滅敤", "姣曚笟绂绘牎"].map((item) => `<option ${(editingStudent?.accountStatus || "鍚敤") === item ? "selected" : ""}>${item}</option>`).join("")}
          </select></div>
        </form>`,
    },
    question: {
      title: state.modalContext?.mode === "edit" ? "缂栬緫璇曢" : "鏂板璇曢",
      desc: "",
      body: `
        <form id="modal-form" class="form-grid">
          <div class="field"><label>鎵€灞炵鐩?/label><select name="question_subject">${questionSubjects.map((item) => `<option value="${item.id}" ${(editingQuestion?.subjectId || state.selectedQuestionSubjectId) === item.id ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}</select></div>
          <div class="field"><label>棰樺瀷</label><select name="question_type">${["鍗曢€夐", "澶氶€夐", "濉┖棰?, "瑙ｇ瓟棰?, "鍒ゆ柇棰?].map((item) => `<option ${(editingQuestion?.type || "鍗曢€夐") === item ? "selected" : ""}>${item}</option>`).join("")}</select></div>
          <div class="field"><label>闅惧害</label><select name="question_difficulty">${["绠€鍗?, "涓瓑", "鍥伴毦"].map((item) => `<option ${(editingQuestion?.difficulty || "涓瓑") === item ? "selected" : ""}>${item}</option>`).join("")}</select></div>
          <div class="field"><label>鍒嗙被</label><select name="question_category">${["鍏稿瀷棰?, "鍘嬭酱棰?, "鍚屾棰?, "鏂版枃鍖栭", "璇炬湰鍘熼"].map((item) => `<option ${(editingQuestion?.category || "鍏稿瀷棰?) === item ? "selected" : ""}>${item}</option>`).join("")}</select></div>
          <div class="field full"><label>棰樼洰鏍囬</label><input name="question_title" placeholder="璇疯緭鍏ラ鐩爣棰? value="${escapeHtml(editingQuestion?.title || "")}" /></div>
          <div class="field full"><label>棰樼洰鍐呭 / 瑙ｆ瀽姒傝堪</label><textarea name="question_stem" placeholder="鍙～鍐欓骞层€佽В鏋愭杩版垨褰曞叆璇存槑">${escapeHtml(editingQuestion?.stem || "")}</textarea></div>
          <div class="field"><label>鐘舵€?/label><select name="question_status">${["姝ｅ父", "寰呭畬鍠?, "宸插仠鐢?].map((item) => `<option ${(editingQuestion?.status || "姝ｅ父") === item ? "selected" : ""}>${item}</option>`).join("")}</select></div>
          <div class="field"><label>鏍囩</label><button type="button" class="ghost-btn" data-action="open-modal" data-modal="tag-picker" data-target="question" data-id="${editingQuestion?.id || ""}">寮圭獥閫夋嫨鏍囩</button></div>
        </form>`,
    },
    paper: {
      title: "涓婁紶璇曞嵎",
      desc: "",
      body: `
        <form id="modal-form" class="form-grid">
          <div class="field full"><label>鏂囦欢鍚嶇О</label><input name="paper_name" placeholder="璇疯緭鍏ヨ瘯鍗锋枃浠跺悕绉? value="${escapeHtml(editingPaper?.name || "")}" /></div>
          <div class="field"><label>绉戠洰</label><select name="paper_subject">${questionSubjects.map((item) => `<option ${(editingPaper?.subject || questionSubjects[0].name) === item.name ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}</select></div>
          <div class="field"><label>鏂囦欢绫诲瀷</label><input name="paper_type_preview" value="${escapeHtml(inferFileType(editingPaper?.name || ""))}" readonly /></div>
          <div class="field"><label>涓婁紶浜?/label><input name="paper_uploader" placeholder="璇疯緭鍏ョ敤鎴峰悕" value="${escapeHtml(editingPaper?.uploader || "admin01")}" /></div>
          <div class="field full"><label>澶囨敞</label><textarea name="paper_remark" placeholder="琛ュ厖璇曞嵎閫傜敤鑼冨洿銆佹潵婧愯鏄庢垨杩愯惀澶囨敞">${escapeHtml(editingPaper?.remark || "")}</textarea></div>
          <div class="field full"><label>鏍囩</label><div class="picker-launch-row"><button type="button" class="ghost-btn" data-action="open-modal" data-modal="tag-picker" data-target="paper" data-id="${editingPaper?.id || ""}">閫夋嫨鏍囩</button><div class="inline-list">${paperTagValue.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("") || '<span class="muted">鏆傛湭閫夋嫨鏍囩</span>'}</div></div></div>
        </form>`,
    },
    "question-detail": {
      title: "\u8bd5\u9898\u8be6\u60c5",
      desc: "\u67e5\u770b\u8bd5\u9898\u57fa\u7840\u4fe1\u606f\u3001\u9898\u5e72\u3001\u89e3\u6790\u4e0e\u6807\u7b7e\u3002",
      body: `
        <div class="detail-stack">
          <div class="card">
            <div class="panel-title">
              <div>
                <h3>${escapeHtml(editingQuestion?.title || "-")}</h3>
                <p>${escapeHtml(editingQuestion?.code || "-")} / ${escapeHtml(editingQuestion?.subject || "-")}</p>
              </div>
              <div class="inline-list">
                <span class="tag primary">${escapeHtml(editingQuestion?.type || "-")}</span>
                <span class="tag">${escapeHtml(editingQuestion?.difficulty || "-")}</span>
                <span class="tag ${editingQuestion?.status === "\u6b63\u5e38" ? "success" : editingQuestion?.status === "\u5f85\u5b8c\u5584" ? "warning" : "danger"}">${escapeHtml(editingQuestion?.status || "-")}</span>
              </div>
            </div>
            <div class="detail-grid">
              <div class="detail-item"><strong>\u6240\u5c5e\u6559\u6750</strong><span>${escapeHtml(editingQuestion?.textbook || "-")}</span></div>
              <div class="detail-item"><strong>\u6240\u5c5e\u7ae0\u8282</strong><span>${escapeHtml(editingQuestion?.chapter || "-")}</span></div>
              <div class="detail-item"><strong>\u9898\u76ee\u5206\u7c7b</strong><span>${escapeHtml(editingQuestion?.category || "-")}</span></div>
              <div class="detail-item"><strong>\u66f4\u65b0\u65f6\u95f4</strong><span>${escapeHtml(editingQuestion?.updatedAt || "-")}</span></div>
            </div>
          </div>
          <div class="card">
            <div class="panel-title"><div><h3>\u9898\u5e72\u5185\u5bb9</h3></div></div>
            <div class="detail-paragraph">${escapeHtml(editingQuestion?.stem || "-")}</div>
          </div>
          <div class="card">
            <div class="panel-title"><div><h3>\u6807\u7b7e\u4fe1\u606f</h3></div></div>
            <div class="inline-list">${(editingQuestion?.tags || []).map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("") || '<span class="muted">\u6682\u65e0\u6807\u7b7e</span>'}</div>
          </div>
        </div>`,
    },
    "paper-knowledge-picker": {
      title: "\u5173\u8054\u77e5\u8bc6\u70b9",
      desc: "\u652f\u6301\u641c\u7d22\u5e76\u52fe\u9009\u672c\u5f20\u8bd5\u5377\u9700\u8981\u5173\u8054\u7684\u77e5\u8bc6\u70b9\u3002",
      body: `
        <form id="modal-form" class="tag-picker-layout">
          <div class="tag-picker-pane">
            <div class="tag-picker-search-bar">
              <input class="tag-picker-search-input" data-role="paper-knowledge-search" placeholder="\u641c\u7d22\u77e5\u8bc6\u70b9" />
            </div>
            <div class="tag-picker-scroll">
              ${getPaperKnowledgeOptions(state.modalContext?.paperSubject || paperSubjectValue).map((item) => `
                <label class="tag-picker-item ${paperKnowledgeValue.includes(item) ? "selected-picker-item" : ""}" data-paper-knowledge-item data-paper-knowledge-name="${escapeHtml(item)}">
                  <input type="checkbox" name="paper_knowledge_points" value="${escapeHtml(item)}" ${paperKnowledgeValue.includes(item) ? "checked" : ""} />
                  <span>${escapeHtml(item)}</span>
                </label>
              `).join("")}
            </div>
          </div>
          <div class="tag-picker-pane selected-pane">
            <div class="tag-picker-selected-head">
              <h4>\u5df2\u9009\u77e5\u8bc6\u70b9</h4>
              <p>\u5171 ${paperKnowledgeValue.length} \u9879</p>
            </div>
            <div class="tag-picker-selected-list">
              ${paperKnowledgeValue.length ? paperKnowledgeValue.map((item) => `<span class="chip chip-tag-picker">${escapeHtml(item)} <button type="button" class="chip-remove-btn" data-action="remove-paper-knowledge" data-item="${escapeHtml(item)}">\u00d7</button></span>`).join("") : `<span class="muted">\u6682\u672a\u9009\u62e9\u77e5\u8bc6\u70b9</span>`}
            </div>
          </div>
        </form>`,
    },
    "tag-picker": {
      title: "\u6dfb\u52a0\u6807\u7b7e",
      desc: "\u5de6\u4fa7\u641c\u7d22\u5e76\u52fe\u9009\u6807\u7b7e\uff0c\u53f3\u4fa7\u67e5\u770b\u672c\u6b21\u5df2\u9009\u7ed3\u679c\u3002",
      body: `
        <form id="modal-form" class="tag-picker-layout">
          <div class="tag-picker-pane">
            <div class="tag-picker-search-bar">
              <input class="tag-picker-search-input" data-role="tag-picker-search" placeholder="\u641c\u7d22\u6807\u7b7e" />
            </div>
            <div class="tag-picker-scroll">
              ${getAllSelectableTags().map((tag) => `
                <label class="tag-picker-item ${tagPickerValue.includes(tag) ? "selected-picker-item" : ""}" data-tag-item data-tag-name="${escapeHtml(tag)}">
                  <input type="checkbox" name="picker_tags" value="${escapeHtml(tag)}" ${tagPickerValue.includes(tag) ? "checked" : ""} />
                  <span>${escapeHtml(tag)}</span>
                </label>
              `).join("")}
            </div>
          </div>
          <div class="tag-picker-pane selected-pane">
            <div class="tag-picker-selected-head">
              <h4>\u5df2\u52fe\u9009\u6807\u7b7e</h4>
              <p>\u5171 ${tagPickerValue.length} \u9879</p>
            </div>
            <div class="tag-picker-selected-list">
              ${tagPickerValue.length
                ? tagPickerValue.map((tag) => `<span class="chip chip-tag-picker">${escapeHtml(tag)} <button type="button" class="chip-remove-btn" data-action="remove-draft-tag" data-tag="${escapeHtml(tag)}">\u00d7</button></span>`).join("")
                : `<span class="muted">\u6682\u672a\u9009\u62e9\u6807\u7b7e</span>`}
            </div>
          </div>
        </form>`,
    },
    "import-file": {
      title: state.modalContext?.title || "\u6587\u4ef6\u5bfc\u5165",
      desc: "\u652f\u6301\u4e0a\u4f20 Excel \u6587\u4ef6\uff0c\u7cfb\u7edf\u4f1a\u5148\u6821\u9a8c\u5b57\u6bb5\uff0c\u518d\u53cd\u9988\u5bfc\u5165\u6210\u529f\u4e0e\u5931\u8d25\u539f\u56e0\u3002",
      body: `
        <div class="import-modal-shell">
          <div class="import-modal-head">
            <div>
              <h4>Excel \u6587\u4ef6\u5bfc\u5165</h4>
              <p>\u652f\u6301 .xlsx / .xls / .xml / .csv\uff0c\u6a21\u677f\u5185\u5df2\u9644\u5e26\u5bfc\u5165\u8bf4\u660e\u548c\u793a\u4f8b\u6570\u636e\u3002</p>
            </div>
            <button type="button" class="ghost-btn" data-action="download-import-template" data-title="${escapeHtml(state.modalContext?.title || "\u6587\u4ef6\u5bfc\u5165")}">\u4e0b\u8f7d\u6a21\u677f</button>
          </div>
          <div class="import-dropzone">
            <div class="import-drop-icon">鈫?/div>
            <strong>\u70b9\u51fb\u9009\u62e9\u6216\u62d6\u62fd Excel \u6587\u4ef6\u5230\u8fd9\u91cc</strong>
            <p>\u652f\u6301\u5355\u6587\u4ef6\u4e0a\u4f20\uff0c\u6587\u4ef6\u5927\u5c0f\u4e0d\u8d85\u8fc7 50MB\u3002</p>
            <p>${escapeHtml(state.modalContext?.fileName || "\u5f53\u524d\u672a\u9009\u62e9\u6587\u4ef6")}</p>
            <input id="import-file-input" type="file" accept="${escapeHtml(getImportTemplateConfig(state.modalContext?.title).accept)}" style="display:none;" />
            <button type="button" class="primary-btn" data-action="pick-import-file">\u9009\u62e9\u6587\u4ef6</button>
          </div>
          <div class="import-modal-head" style="padding-top:12px;">
            <div>
              <h4>\u5bfc\u5165\u8bf4\u660e</h4>
              <p>\u5efa\u8bae\u5148\u4e0b\u8f7d\u6a21\u677f\uff0c\u6309\u6a21\u677f\u5b57\u6bb5\u586b\u5199\u540e\u518d\u4e0a\u4f20\uff1b\u5bfc\u5165\u5b8c\u6210\u540e\u4f1a\u7ed9\u51fa\u6210\u529f\u6570\u91cf\u548c\u5931\u8d25\u539f\u56e0\u3002</p>
            </div>
          </div>
        </div>`
    }
  };
  const data = modalMap[state.modal];
  if (!data) return "";
  return `
    <div class="modal-overlay">
      <div class="modal-backdrop" data-action="close-modal"></div>
      <div class="modal">
        <div class="modal-header">
          <div>
            <h3>${data.title}</h3>
            <p class="muted">${data.desc}</p>
          </div>
          <button type="button" class="ghost-btn" data-action="close-modal">鍏抽棴</button>
        </div>
        <div class="modal-body">${data.body}</div>
        <div class="modal-footer">
          <button type="button" class="ghost-btn" data-action="close-modal">鍙栨秷</button>
          <button type="button" class="primary-btn" data-action="save-modal">${
            state.modal === "ai-chapter"
              ? state.modalContext?.step === "preview"
                ? "纭娣诲姞鏂扮珷鑺?
                : "涓嬩竴姝?
              : "淇濆瓨"
          }</button>
        </div>
      </div>
    </div>
  `;
}

function renderToasts() {
  return `
    <div class="toast-stack">
      ${state.toasts
        .map(
          (toast) => `
          <div class="toast">
            <strong>${escapeHtml(toast.title)}</strong>
            <div>${escapeHtml(toast.message)}</div>
          </div>
        `
        )
        .join("")}
    </div>
  `;
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  event.preventDefault();
  const action = target.dataset.action;

  if (action === "switch-portal") {
    state.portal = target.dataset.portal;
    state.page = state.portal === "system" ? "subjects" : "school-textbooks";
    render();
    return;
  }

  if (action === "switch-subject-tab") {
    state.subjectTab = target.dataset.tab;
    render();
    return;
  }

  if (action === "reset-subject-filters") {
    state.subjectFilters = { keyword: "", status: "鍏ㄩ儴", category: "鍏ㄩ儴", major: "鍏ㄩ儴", courseKeyword: "", categoryKeyword: "" };
    render();
    return;
  }

  if (action === "reset-textbook-filters") {
    state.textbookFilters = { keyword: "", status: "鍏ㄩ儴", subjectType: "鍏ㄩ儴" };
    render();
    return;
  }

  if (action === "select-chapter-textbook") {
    if (target.dataset.scope === "school") state.selectedSchoolTextbookId = target.dataset.id;
    else state.selectedTextbookId = target.dataset.id;
    state.chapterSearch = { matches: [], activeIndex: -1 };
    state.highlightedChapterId = "";
    render();
    return;
  }

  if (action === "toggle-chapter-node") {
    const id = target.dataset.id;
    state.expandedChapterNodes[id] = !state.expandedChapterNodes[id];
    render();
    return;
  }

  if (action === "search-chapter") {
    const textbookId = getCurrentChapterTextbookId();
    const currentTree = chapterMap[textbookId] || [];
    const keyword = state.chapterFilters.term || "";
    if (!keyword.trim()) {
      state.chapterSearch = { matches: [], activeIndex: -1 };
      state.highlightedChapterId = "";
      render();
      addToast("璇疯緭鍏ュ叧閿瘝", "璇疯緭鍏ョ珷鑺傚悕绉板悗鍐嶆悳绱€?);
      return;
    }
    const matches = findAllChapterMatchPaths(currentTree, keyword);
    if (!matches.length) {
      state.chapterSearch = { matches: [], activeIndex: -1 };
      state.highlightedChapterId = "";
      render();
      addToast("鏈壘鍒板尮閰嶇珷鑺?, `娌℃湁鎼滅储鍒扳€?{keyword}鈥濈浉鍏崇珷鑺傘€俙);
      return;
    }
    const firstMatch = matches[0];
    firstMatch.path.slice(0, -1).forEach((id) => {
      state.expandedChapterNodes[id] = true;
    });
    state.chapterSearch = { matches, activeIndex: 0 };
    state.highlightedChapterId = firstMatch.id;
    render();
    setTimeout(() => {
      document.getElementById(`chapter-node-${firstMatch.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 0);
    addToast("宸插畾浣嶇珷鑺?, `鍏卞尮閰嶅埌 ${matches.length} 涓珷鑺傦紝褰撳墠瀹氫綅鍒?${firstMatch.title}銆俙);
    return;
  }

  if (action === "chapter-search-prev" || action === "chapter-search-next") {
    const matches = state.chapterSearch.matches || [];
    if (!matches.length) return;
    const total = matches.length;
    const currentIndex = state.chapterSearch.activeIndex < 0 ? 0 : state.chapterSearch.activeIndex;
    const nextIndex =
      action === "chapter-search-prev"
        ? (currentIndex - 1 + total) % total
        : (currentIndex + 1) % total;
    const targetMatch = matches[nextIndex];
    targetMatch.path.slice(0, -1).forEach((id) => {
      state.expandedChapterNodes[id] = true;
    });
    state.chapterSearch.activeIndex = nextIndex;
    state.highlightedChapterId = targetMatch.id;
    render();
    setTimeout(() => {
      document.getElementById(`chapter-node-${targetMatch.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 0);
    return;
  }

  if (action === "select-major-node") {
    state.selectedMajorKey = target.dataset.key;
    render();
    return;
  }

  if (action === "open-page") {
    state.page = target.dataset.page;
    if (state.page === "classes") state.classPageMode = "list";
    if (state.page === "question-bank" && !state.selectedQuestionTextbook) {
      state.selectedQuestionTextbook = getQuestionSubjectById(state.selectedQuestionSubjectId)?.textbooks?.[0] || "";
    }
    if (target.dataset.id) {
      if (state.page === "system-chapters") state.selectedTextbookId = target.dataset.id;
      if (state.page === "school-chapters") state.selectedSchoolTextbookId = target.dataset.id;
    }
    render();
    return;
  }

  if (action === "open-modal") {
    if (target.dataset.modal === "paper" && (!target.dataset.id || target.dataset.mode !== "edit")) {
      state.paperDraftTags = [];
    }
    if (target.dataset.modal === "paper-knowledge-picker") {
      const paper = target.dataset.id ? paperLibrary.find((item) => item.id === target.dataset.id) : null;
      state.modal = target.dataset.modal;
      state.modalContext = {
        mode: target.dataset.mode || "create",
        id: target.dataset.id || "",
        paperSubject: target.dataset.paperSubject || paper?.subject || questionSubjects[0]?.name || "",
        paperKnowledgePoints: state.modalContext?.paperKnowledgePoints || paper?.knowledgePoints || [],
        paperChapter: state.modalContext?.paperChapter || paper?.chapters?.[0] || "",
      };
      render();
      return;
    }
    state.modal = target.dataset.modal;
    state.modalContext = {
      mode: target.dataset.mode || "create",
      id: target.dataset.id || "",
      classId: target.dataset.classId || "",
      target: target.dataset.target || "",
      category: target.dataset.category || "",
      major: target.dataset.major || "",
      subjectId: target.dataset.subjectId || "",
      groupId: target.dataset.groupId || "",
      index: target.dataset.index || "",
      paperSubject: target.dataset.paperSubject || "",
      paperKnowledgePoints: [],
      paperChapter: "",
    };
    if (target.dataset.modal === "paper") {
      const paper = target.dataset.id ? paperLibrary.find((item) => item.id === target.dataset.id) : null;
      state.modalContext.paperSubject = paper?.subject || questionSubjects[0]?.name || "";
      state.modalContext.paperKnowledgePoints = paper?.knowledgePoints || [];
      state.modalContext.paperChapter = paper?.chapters?.[0] || "";
    }
    render();
    return;
  }

  if (action === "close-modal") {
    state.modal = null;
    state.modalContext = null;
    render();
    return;
  }

  if (action === "next-ai-chapter-step") {
    state.modal = "ai-chapter";
    state.modalContext = { ...(state.modalContext || {}), step: "preview" };
    render();
    return;
  }

  if (action === "save-modal") {
    if (state.modal === "tag-group") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const name = (formData?.get("tag_group_name") || "").toString().trim();
      const remark = (formData?.get("tag_group_remark") || "").toString().trim();
      if (!name) {
        addToast("璇峰～鍐欏垎绫诲悕绉?, "鏍囩鍒嗙被鍚嶇О涓嶈兘涓虹┖銆?);
        return;
      }
      if (state.modalContext?.mode === "edit" && state.modalContext?.id) {
        const group = tagGroups.find((item) => item.id === state.modalContext.id);
        if (!group) {
          addToast("鍒嗙被涓嶅瓨鍦?, "褰撳墠鏍囩鍒嗙被鏈壘鍒帮紝璇峰埛鏂板悗閲嶈瘯銆?);
          return;
        }
        group.name = name;
        group.remark = remark;
        addToast("鍒嗙被宸叉洿鏂?, `${name} 宸蹭繚瀛樸€俙);
      } else {
        const newGroup = {
          id: `tg-${Date.now()}`,
          name,
          chooseType: "澶氶€?,
          scope: "鏁欐潗, 绔犺妭, 鐭ヨ瘑鐐?,
          status: "鍚敤",
          sort: (tagGroups.length + 1) * 10,
          remark,
        };
        tagGroups.unshift(newGroup);
        tagItems[newGroup.id] = [];
        state.selectedTagGroupId = newGroup.id;
        addToast("鍒嗙被宸叉柊澧?, `${name} 宸插姞鍏ユ爣绛惧垎绫汇€俙);
      }
      state.modal = null;
      state.modalContext = null;
      render();
      return;
    }

    if (state.modal === "tag-item") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const groupId = state.modalContext?.groupId || state.selectedTagGroupId;
      const name = (formData?.get("tag_item_name") || "").toString().trim();
      const remark = (formData?.get("tag_item_remark") || "").toString().trim();
      const sort = Number((formData?.get("tag_item_sort") || "").toString().trim() || 10);
      if (!name) {
        addToast("璇峰～鍐欐爣绛惧悕绉?, "鏍囩鍚嶇О涓嶈兘涓虹┖銆?);
        return;
      }
      if (!tagItems[groupId]) tagItems[groupId] = [];
      if (state.modalContext?.mode === "edit") {
        const index = Number(state.modalContext?.index ?? -1);
        const currentItem = tagItems[groupId][index];
        if (!currentItem) {
          addToast("鏍囩涓嶅瓨鍦?, "褰撳墠鏍囩椤规湭鎵惧埌锛岃鍒锋柊鍚庨噸璇曘€?);
          return;
        }
        currentItem.name = name;
        currentItem.sort = Number.isFinite(sort) ? sort : currentItem.sort;
        currentItem.remark = remark;
        addToast("鏍囩宸叉洿鏂?, `${name} 宸蹭繚瀛樸€俙);
      } else {
        tagItems[groupId].unshift({
          name,
          status: "鍚敤",
          sort: Number.isFinite(sort) ? sort : (tagItems[groupId].length + 1) * 10,
          relation: "鏁欐潗 0 / 绔犺妭 0 / 鐭ヨ瘑鐐?0",
          remark,
        });
        addToast("鏍囩宸叉柊澧?, `${name} 宸插姞鍏ュ綋鍓嶅垎绫汇€俙);
      }
      tagItems[groupId].sort((a, b) => (a.sort || 0) - (b.sort || 0));
      state.modal = null;
      state.modalContext = null;
      render();
      return;
    }

    if (state.modal === "textbook") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const name = (formData?.get("textbook_name") || "").toString().trim();
      const subjectPath = (formData?.get("textbook_subject") || "").toString().trim();
      const version = (formData?.get("textbook_version") || "").toString().trim();
      const status = (formData?.get("textbook_status") || "鍚敤").toString();
      const note = (formData?.get("textbook_note") || "").toString().trim();
      if (!name) {
        addToast("璇峰～鍐欐暀鏉愬悕绉?, "鏁欐潗鍚嶇О涓哄繀濉」銆?);
        return;
      }
      if (!subjectPath) {
        addToast("璇烽€夋嫨鎵€灞炵鐩?, "璇疯緭鍏ユ垨鎼滅储鎵€灞炵鐩悗鍐嶄繚瀛樸€?);
        return;
      }
      if (!subjectOptions().some((item) => item.label === subjectPath)) {
        addToast("鎵€灞炵鐩棤鏁?, "璇蜂粠鍙悳绱㈢殑绉戠洰鍒楄〃涓€夋嫨鏈夋晥绉戠洰銆?);
        return;
      }
      const context = state.modalContext || { mode: "create" };
      if (context.mode === "edit" && context.id) {
        const targetTextbook = systemTextbooks.find((item) => item.id === context.id);
        if (!targetTextbook) {
          addToast("淇濆瓨澶辫触", "褰撳墠鏁欐潗涓嶅瓨鍦ㄣ€?);
          return;
        }
        targetTextbook.name = name;
        targetTextbook.subjectPath = subjectPath;
        targetTextbook.version = version;
        targetTextbook.status = status;
        targetTextbook.note = note;
      } else {
        systemTextbooks.unshift({
          id: `tb-${Date.now()}`,
          name,
          subjectPath,
          version,
          status,
          tags: [],
          note,
        });
      }
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("鏁欐潗宸蹭繚瀛?, `${name} 宸蹭繚瀛樻垚鍔熴€俙);
      return;
    }

    if (state.modal === "chapter") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const title = (formData?.get("chapter_title") || "").toString().trim();
      const parentId = (formData?.get("chapter_parent") || "").toString();
      const note = (formData?.get("chapter_note") || "").toString().trim();
      const textbookId = getCurrentChapterTextbookId();
      const currentTree = chapterMap[textbookId] || (chapterMap[textbookId] = []);
      const existingChapter =
        state.modalContext?.mode === "edit" && state.modalContext?.id
          ? findChapterNode(currentTree, state.modalContext.id)?.node || null
          : null;
      const sort = Number((formData?.get("chapter_sort") || "").toString()) || existingChapter?.sort || 10;
      const tag = (formData?.get("chapter_tag") || "").toString() || existingChapter?.tag || "";
      if (!title) {
        addToast("璇峰～鍐欑珷鑺傚悕绉?, "绔犺妭鍚嶇О涓嶈兘涓虹┖銆?);
        return;
      }
      if (state.modalContext?.mode === "edit" && state.modalContext?.id) {
        if (!existingChapter) {
          addToast("淇濆瓨澶辫触", "褰撳墠绔犺妭涓嶅瓨鍦ㄣ€?);
          return;
        }
        existingChapter.title = title;
        existingChapter.sort = sort;
        existingChapter.tag = tag === "鏈缃? ? "" : tag;
        existingChapter.note = note;
      } else {
        const newNode = {
          id: `chapter-${Date.now()}`,
          title,
          sort,
          tag: tag === "鏈缃? ? "" : tag,
          note,
          children: [],
        };
        if (parentId) {
          const foundParent = findChapterNode(currentTree, parentId);
          if (!foundParent?.node) {
            addToast("淇濆瓨澶辫触", "鏈壘鍒颁笂绾х珷鑺傘€?);
            return;
          }
          foundParent.node.children = foundParent.node.children || [];
          foundParent.node.children.push(newNode);
          state.expandedChapterNodes[parentId] = true;
        } else {
          currentTree.push(newNode);
        }
      }
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("绔犺妭宸蹭繚瀛?, `${title} 宸蹭繚瀛樻垚鍔熴€俙);
      return;
    }

    if (state.modal === "ai-chapter") {
      if (state.modalContext?.step !== "preview") {
        state.modalContext = { ...(state.modalContext || {}), step: "preview" };
        render();
        return;
      }
      const textbookId = getCurrentChapterTextbookId();
      chapterMap[textbookId] = [
        {
          id: `ai-root-${Date.now()}`,
          title: "绗竴绔?闆嗗悎涓庡父鐢ㄩ€昏緫鐢ㄨ",
          children: [
            { id: `ai-child-${Date.now()}-1`, title: "1.1 闆嗗悎鐨勬蹇? },
            { id: `ai-child-${Date.now()}-2`, title: "1.2 闆嗗悎闂寸殑鍩烘湰鍏崇郴" },
          ],
        },
        {
          id: `ai-root-${Date.now()}-2`,
          title: "绗簩绔?涓€鍏冧簩娆″嚱鏁颁笌鏂圭▼",
          children: [
            { id: `ai-child-${Date.now()}-3`, title: "2.1 鍑芥暟妯″瀷" },
            { id: `ai-child-${Date.now()}-4`, title: "2.2 闆剁偣涓庢柟绋? },
          ],
        },
      ];
      state.expandedChapterNodes = { ...state.expandedChapterNodes, [chapterMap[textbookId][0].id]: true, [chapterMap[textbookId][1].id]: true };
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("璇嗗埆缁撴灉宸插鍏?, "AI璇嗗埆鍑虹殑绔犺妭缁撴瀯宸插啓鍏ュ綋鍓嶆暀鏉愶紝鍙户缁紪杈戙€?);
      return;
    }

    if (state.modal === "knowledge") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const subjectId = (formData?.get("knowledge_subject_id") || knowledgeSubjectId || Object.keys(knowledgeDataset)[0]).toString();
      const name = (formData?.get("knowledge_name") || "").toString().trim();
      const desc = (formData?.get("knowledge_desc") || "").toString().trim();
      if (!name) {
        addToast("璇峰～鍐欑煡璇嗙偣鍚嶇О", "鐭ヨ瘑鐐瑰悕绉颁笉鑳戒负绌猴紝淇濆瓨鍓嶈鍏堣緭鍏ャ€?);
        return;
      }

      const isSchool = state.page === "school-knowledge";
      const dataset = isSchool ? schoolKnowledgeMap : knowledgeMap;
      const current = dataset[subjectId];
      if (!current) {
        addToast("淇濆瓨澶辫触", "褰撳墠绉戠洰鏈壘鍒帮紝鏃犳硶淇濆瓨鐭ヨ瘑鐐广€?);
        return;
      }

      const context = state.modalContext || { mode: "create" };
      if (context.mode === "edit" && context.id) {
        const targetNode = findKnowledgeNode(current.tree, context.id);
        if (targetNode) {
          targetNode.name = name;
          targetNode.description = desc;
        }
      } else {
        const newId = `k_${Date.now()}`;
        const newNode = { id: newId, name, description: desc, children: [] };
        if (context.mode === "add-child" && context.id) {
          const parentNode = findKnowledgeNode(current.tree, context.id);
          if (parentNode) {
            parentNode.children = parentNode.children || [];
            parentNode.children.push(newNode);
            state.expandedKnowledgeNodes[parentNode.id] = true;
          } else {
            current.tree.push(newNode);
          }
        } else {
          current.tree.push(newNode);
        }
      }

      if (isSchool) state.selectedSchoolKnowledgeSubjectId = subjectId;
      else state.selectedKnowledgeSubjectId = subjectId;

      state.modal = null;
      state.modalContext = null;
      render();
      addToast("鐭ヨ瘑鐐瑰凡淇濆瓨", `${name} 宸蹭繚瀛樺埌褰撳墠璇剧▼涓嬶紝骞跺凡鍚屾鍒板垪琛ㄥ睍绀恒€俙);
      return;
    }

    if (state.modal === "subject") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const level = (formData?.get("subject_level") || "鍏叡璇?).toString();
      const name = (formData?.get("subject_name") || "").toString().trim();
      const status = (formData?.get("subject_status") || "鍚敤").toString();
      const category = (formData?.get("subject_category") || "").toString().trim();
      const major = (formData?.get("subject_major") || "").toString().trim();
      if (!name) {
        addToast("璇峰～鍐欑鐩悕绉?, "绉戠洰鍚嶇О涓嶈兘涓虹┖銆?);
        return;
      }
      const context = state.modalContext || { mode: "create-public" };
      if (context.mode === "edit" && context.id) {
        const found = findSubjectNodeByIdFromTree(context.id);
        if (!found?.node) {
          addToast("淇濆瓨澶辫触", "褰撳墠绉戠洰涓嶅瓨鍦ㄣ€?);
          return;
        }
        found.node.name = name;
        found.node.status = status;
        state.modal = null;
        state.modalContext = null;
        render();
        addToast("绉戠洰宸蹭繚瀛?, `${name} 宸叉洿鏂般€俙);
        return;
      }
      const newNode = {
        id: `${slugifyId(name)}-${Date.now()}`,
        name,
        type: "subject",
        status,
        textbooks: 0,
        knowledge: 0,
      };
      if (level === "鍏叡璇?) {
        const publicGroup = subjectTree.find((item) => item.id === "public");
        publicGroup.children.push(newNode);
      } else {
        const majorGroup = subjectTree.find((item) => item.id === "major");
        const categoryNode = majorGroup?.children.find((item) => item.name === `鎶€鑰冨ぇ绫伙細${category}`);
        const majorNode = categoryNode?.children?.find((item) => item.name === `涓撲笟锛?{major}`);
        if (!majorNode) {
          addToast("淇濆瓨澶辫触", "鏈壘鍒板搴斾笓涓氾紝璇峰厛閫夋嫨宸︿晶涓撲笟鍚庡啀鏂板绉戠洰銆?);
          return;
        }
        majorNode.children = majorNode.children || [];
        majorNode.children.push(newNode);
      }
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("绉戠洰宸叉柊澧?, `${name} 宸叉柊澧炴垚鍔熴€俙);
      return;
    }

    if (state.modal === "major-category") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const name = (formData?.get("category_name") || "").toString().trim();
      const status = (formData?.get("category_status") || "鍚敤").toString();
      if (!name) {
        addToast("璇峰～鍐欐妧鑰冨ぇ绫诲悕绉?, "鎶€鑰冨ぇ绫诲悕绉颁笉鑳戒负绌恒€?);
        return;
      }
      const context = state.modalContext || { mode: "create" };
      if (context.mode === "edit" && context.id) {
        const found = findSubjectNodeByIdFromTree(context.id);
        if (!found?.node) {
          addToast("淇濆瓨澶辫触", "褰撳墠鎶€鑰冨ぇ绫讳笉瀛樺湪銆?);
          return;
        }
        found.node.name = `鎶€鑰冨ぇ绫伙細${name}`;
        found.node.status = status;
      } else {
        subjectTree.find((item) => item.id === "major").children.push({
          id: `major-${slugifyId(name)}-${Date.now()}`,
          name: `鎶€鑰冨ぇ绫伙細${name}`,
          type: "category",
          status,
          children: [],
        });
      }
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("鎶€鑰冨ぇ绫诲凡淇濆瓨", `${name} 宸蹭繚瀛樻垚鍔熴€俙);
      return;
    }

    if (state.modal === "major-profession") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const parentName = (formData?.get("major_parent") || "").toString().trim();
      const name = (formData?.get("major_name") || "").toString().trim();
      const status = (formData?.get("major_status") || "鍚敤").toString();
      if (!name) {
        addToast("璇峰～鍐欎笓涓氬悕绉?, "涓撲笟鍚嶇О涓嶈兘涓虹┖銆?);
        return;
      }
      const context = state.modalContext || { mode: "create" };
      if (context.mode === "edit" && context.id) {
        const found = findSubjectNodeByIdFromTree(context.id);
        if (!found?.node) {
          addToast("淇濆瓨澶辫触", "褰撳墠涓撲笟涓嶅瓨鍦ㄣ€?);
          return;
        }
        found.node.name = `涓撲笟锛?{name}`;
        found.node.status = status;
      } else {
        const categoryNode = subjectTree.find((item) => item.id === "major")?.children.find((item) => item.name === `鎶€鑰冨ぇ绫伙細${parentName}`);
        if (!categoryNode) {
          addToast("淇濆瓨澶辫触", "鏈壘鍒板搴旀妧鑰冨ぇ绫汇€?);
          return;
        }
        categoryNode.children = categoryNode.children || [];
        categoryNode.children.push({
          id: `major-${slugifyId(name)}-${Date.now()}`,
          name: `涓撲笟锛?{name}`,
          type: "major",
          status,
          children: [],
        });
      }
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("涓撲笟宸蹭繚瀛?, `${name} 宸蹭繚瀛樻垚鍔熴€俙);
      return;
    }

    if (state.modal === "class") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const name = (formData?.get("class_name") || "").toString().trim();
      const code = (formData?.get("class_code") || "").toString().trim();
      const status = (formData?.get("class_status") || "").toString().trim();
      const remark = (formData?.get("class_remark") || "").toString().trim();
      if (!name) {
        addToast("璇峰～鍐欑彮绾у悕绉?, "鐝骇鍚嶇О涓嶈兘涓虹┖銆?);
        return;
      }

      const context = state.modalContext || { mode: "create" };
      if (context.mode === "edit" && context.id) {
        const targetClass = getClassById(context.id);
        if (!targetClass) {
          addToast("淇濆瓨澶辫触", "褰撳墠鐝骇涓嶅瓨鍦紝鏃犳硶鏇存柊銆?);
          return;
        }
        const oldName = targetClass.name;
        targetClass.name = name;
        targetClass.code = code;
        targetClass.status = status;
        targetClass.remark = remark;
        students.forEach((item) => {
          if (item.classId === targetClass.id) {
            item.className = name;
            item.grade = targetClass.grade;
          }
        });
        state.selectedClassId = targetClass.id;
        state.selectedStudentClassId = targetClass.id;
        state.modal = null;
        state.modalContext = null;
        render();
        addToast("鐝骇宸叉洿鏂?, `${oldName} 宸叉洿鏂颁负 ${name}銆俙);
        return;
      }

      const newClass = {
        id: `class-${Date.now()}`,
        code,
        name,
        grade: "",
        stage: "",
        headTeacher: "",
        status: status || "鍚敤",
        remark,
        subjects: [],
      };
      classes.push(newClass);
      state.selectedClassId = newClass.id;
      state.selectedStudentClassId = newClass.id;
      state.classPageMode = "detail";
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("鐝骇宸叉柊澧?, `${name} 宸插垱寤猴紝鍙户缁厤缃绋嬪拰浠昏鏁欏笀銆俙);
      return;
    }

    if (state.modal === "class-subject") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const classId = state.modalContext?.classId || state.selectedClassId;
      const targetClass = getClassById(classId);
      const subject = (formData?.get("class_subject_name") || "").toString().trim();
      const teacher = (formData?.get("class_subject_teacher") || "").toString().trim();
      if (!targetClass) {
        addToast("淇濆瓨澶辫触", "褰撳墠鐝骇涓嶅瓨鍦紝鏃犳硶缁存姢浠昏鏁欏笀銆?);
        return;
      }
      if (!subject || !teacher) {
        addToast("璇峰畬鍠勪俊鎭?, "璇剧▼鍚嶇О鍜屼换璇炬暀甯堥兘闇€瑕佸～鍐欍€?);
        return;
      }
      const context = state.modalContext || { mode: "create" };
      if (context.mode === "edit" && context.id) {
        const targetSubject = targetClass.subjects.find((item) => item.id === context.id);
        if (!targetSubject) {
          addToast("淇濆瓨澶辫触", "褰撳墠璇剧▼涓嶅瓨鍦紝鏃犳硶鏇存柊銆?);
          return;
        }
        targetSubject.teacher = teacher;
      } else {
        targetClass.subjects.push({
          id: `cls-sub-${Date.now()}`,
          subject,
          teacher,
        });
      }
      state.selectedClassId = targetClass.id;
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("浠昏鏁欏笀宸蹭繚瀛?, `${targetClass.name} 鐨勮绋嬮厤缃凡鏇存柊銆俙);
      return;
    }

    if (state.modal === "student") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const name = (formData?.get("student_name") || "").toString().trim();
      const studentNo = (formData?.get("student_no") || "").toString().trim();
      const grade = (formData?.get("student_grade") || "").toString().trim();
      const classId = (formData?.get("student_class_id") || "").toString().trim();
      const phone = (formData?.get("student_phone") || "").toString().trim();
      const accountStatus = (formData?.get("student_status") || "").toString().trim();
      const targetClass = getClassById(classId);
      if (!name || !studentNo || !classId || !targetClass) {
        addToast("璇峰畬鍠勫鐢熶俊鎭?, "瀛︾敓濮撳悕銆佸鍙峰拰鎵€灞炵彮绾т负蹇呭～椤广€?);
        return;
      }

      const duplicated = students.find((item) => item.studentNo === studentNo && item.id !== state.modalContext?.id);
      if (duplicated) {
        addToast("瀛﹀彿閲嶅", "褰撳墠瀛﹀彿宸插瓨鍦紝璇蜂慨鏀瑰悗鍐嶄繚瀛樸€?);
        return;
      }

      const context = state.modalContext || { mode: "create" };
      if (context.mode === "edit" && context.id) {
        const targetStudent = students.find((item) => item.id === context.id);
        if (!targetStudent) {
          addToast("淇濆瓨澶辫触", "褰撳墠瀛︾敓涓嶅瓨鍦紝鏃犳硶鏇存柊銆?);
          return;
        }
        targetStudent.name = name;
        targetStudent.studentNo = studentNo;
        targetStudent.grade = grade;
        targetStudent.classId = classId;
        targetStudent.className = targetClass.name;
        targetStudent.phone = phone || "-";
        targetStudent.account = buildStudentAccount(studentNo);
        targetStudent.accountStatus = accountStatus || "鍚敤";
      } else {
        students.push({
          id: `stu-${Date.now()}`,
          name,
          studentNo,
          grade,
          classId,
          className: targetClass.name,
          phone: phone || "-",
          account: buildStudentAccount(studentNo),
          accountStatus: accountStatus || "鍚敤",
        });
      }
      state.selectedStudentClassId = classId;
      state.selectedClassId = classId;
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("瀛︾敓宸蹭繚瀛?, `${name} 宸蹭繚瀛樺苟鑷姩鐢熸垚鐧诲綍璐﹀彿銆俙);
      return;
    }

    if (state.modal === "question") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const subjectId = (formData?.get("question_subject") || "").toString();
      const subject = getQuestionSubjectById(subjectId);
      const title = (formData?.get("question_title") || "").toString().trim();
      const stem = (formData?.get("question_stem") || "").toString().trim();
      const type = (formData?.get("question_type") || "").toString();
      const difficulty = (formData?.get("question_difficulty") || "").toString();
      const category = (formData?.get("question_category") || "").toString();
      const status = (formData?.get("question_status") || "").toString();
      if (!title) {
        addToast("璇峰～鍐欒瘯棰樻爣棰?, "棰樼洰鏍囬涓嶈兘涓虹┖銆?);
        return;
      }
      const context = state.modalContext || { mode: "create" };
      if (context.mode === "edit" && context.id) {
        const targetQuestion = questions.find((item) => item.id === context.id);
        if (!targetQuestion) {
          addToast("淇濆瓨澶辫触", "褰撳墠璇曢涓嶅瓨鍦ㄣ€?);
          return;
        }
        targetQuestion.subjectId = subjectId;
        targetQuestion.subject = subject.name;
        targetQuestion.chapter = subject.chapter;
        targetQuestion.textbook = subject.textbooks[0];
        targetQuestion.title = title;
        targetQuestion.stem = stem;
        targetQuestion.type = type;
        targetQuestion.difficulty = difficulty;
        targetQuestion.category = category;
        targetQuestion.status = status;
        targetQuestion.updatedAt = "2026-03-24";
      } else {
        questions.unshift({
          id: `q-${Date.now()}`,
          code: `Q-PUB-${String(questions.length + 1).padStart(4, "0")}`,
          subjectId,
          subject: subject.name,
          textbook: subject.textbooks[0],
          chapter: subject.chapter,
          type,
          difficulty,
          category,
          status,
          title,
          stem,
          tags: [],
          updatedAt: "2026-03-24",
        });
      }
      state.selectedQuestionSubjectId = subjectId;
      state.selectedQuestionTextbook = subject.textbooks[0];
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("璇曢宸蹭繚瀛?, `${title} 宸茶繘鍏ュ叕鍏遍搴撱€俙);
      return;
    }

    if (state.modal === "paper") {
      const form = document.getElementById("modal-form");
      const formData = form ? new FormData(form) : null;
      const name = (formData?.get("paper_name") || "").toString().trim();
      const subject = (formData?.get("paper_subject") || "").toString();
      const chapter = (formData?.get("paper_chapter") || "").toString().trim();
      const uploader = (formData?.get("paper_uploader") || "").toString().trim();
      const remark = (formData?.get("paper_remark") || "").toString().trim();
      const knowledgePoints = state.modalContext?.paperKnowledgePoints || [];
      if (!name) {
        addToast("\u5fc5\u586b\u9879\u7f3a\u5931", "\u8bf7\u5148\u8f93\u5165\u8bd5\u5377\u540d\u79f0\u518d\u4fdd\u5b58") ;
        return;
      }
      paperLibrary.unshift({
        id: `paper-${Date.now()}`,
        name,
        subject,
        fileType: inferFileType(name),
        uploader: uploader || "admin01",
        uploadedAt: "2026-03-24 15:10",
        chapters: chapter ? [chapter] : [],
        knowledgePoints,
        tags: [...state.paperDraftTags],
        remark,
        status: "\u5df2\u5165\u5e93",
      });
      state.paperDraftTags = [];
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("\u8bd5\u5377\u5df2\u4fdd\u5b58", `${name} \u5df2\u6dfb\u52a0\u5230\u8bd5\u5377\u5e93`);
      return;
    }

    if (state.modal === "paper-knowledge-picker") {
      state.modal = "paper";
      render();
      addToast("\u5df2\u9009\u62e9\u77e5\u8bc6\u70b9", "\u5f53\u524d\u8bd5\u5377\u7684\u5173\u8054\u77e5\u8bc6\u70b9\u5df2\u66f4\u65b0") ;
      return;
    }

    if (state.modal === "tag-picker") {
        const form = document.getElementById("modal-form");
        const selectedTags = form ? Array.from(form.querySelectorAll('input[name="picker_tags"]:checked')).map((item) => item.value) : [];
        const context = state.modalContext || {};
        if (context.target === "paper" && !context.id) {
          state.paperDraftTags = selectedTags;
          state.modal = "paper";
          state.modalContext = { mode: "create", id: "", classId: "", target: "" };
          render();
          addToast("鏍囩宸插甫鍥炰笂浼犵獥鍙?, "宸蹭负褰撳墠寰呬笂浼犺瘯鍗烽€夋嫨鏍囩銆?);
          return;
        }
        if (context.target === "question-batch") {
          if (!state.selectedQuestionIds.length) {
            addToast("璇峰厛鍕鹃€夎瘯棰?, "鑷冲皯鍕鹃€変竴鏉¤瘯棰樺悗鎵嶈兘鎵归噺鎵撴爣绛俱€?);
            return;
          }
          questions.forEach((item) => {
            if (state.selectedQuestionIds.includes(item.id)) {
              item.tags = Array.from(new Set([...(item.tags || []), ...selectedTags]));
            }
          });
          state.modal = null;
          state.modalContext = null;
          render();
          addToast("鎵归噺鏍囩宸叉洿鏂?, `宸蹭负 ${state.selectedQuestionIds.length} 閬撹瘯棰樻洿鏂版爣绛俱€俙);
          return;
        }
        const targetList = context.target === "paper" ? paperLibrary : questions;
        const targetItem = targetList.find((item) => item.id === context.id);
      if (!targetItem) {
        addToast("璇峰厛淇濆瓨涓讳綋鍐呭", "褰撳墠瀵硅薄杩樻湭鐢熸垚锛屾殏鏃舵棤娉曠粦瀹氭爣绛俱€?);
        return;
      }
      targetItem.tags = selectedTags;
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("鏍囩宸叉洿鏂?, "鎵€閫夋爣绛惧凡缁忎繚瀛樸€?);
      return;
    }

    if (state.modal === "import-file") {
      if (!state.modalContext?.fileName) {
        addToast("\u8bf7\u5148\u9009\u62e9\u6587\u4ef6", "\u5148\u4e0a\u4f20 Excel \u6587\u4ef6\uff0c\u518d\u6267\u884c\u5bfc\u5165\u3002");
        return;
      }
      const resultMessage = getImportTemplateConfig(state.modalContext?.title).resultMessage;
      state.modal = null;
      state.modalContext = null;
      render();
      addToast("\u5bfc\u5165\u7ed3\u679c", resultMessage);
      return;
    }

    state.modal = null;
    state.modalContext = null;
    addToast("宸蹭繚瀛樿〃鍗曡崏绋?, "褰撳墠涓洪潤鎬佸師鍨嬶紝宸叉紨绀轰繚瀛樺弽棣堜笌浜や簰闂幆銆?);
    return;
  }

  if (action === "select-class") {
    const id = target.dataset.id;
    if (target.dataset.scope === "student") state.selectedStudentClassId = id;
    else state.selectedClassId = id;
    render();
    return;
  }

  if (action === "open-class-detail") {
    state.selectedClassId = target.dataset.id;
    state.classPageMode = "detail";
    render();
    return;
  }

  if (action === "back-class-list") {
    state.classPageMode = "list";
    render();
    return;
  }

  if (action === "delete-class") {
    const id = target.dataset.id;
    const index = classes.findIndex((item) => item.id === id);
    if (index === -1) return;
    const removed = classes[index];
    classes.splice(index, 1);
    for (let i = students.length - 1; i >= 0; i -= 1) {
      if (students[i].classId === id) students.splice(i, 1);
    }
    state.selectedClassId = classes[0]?.id || "";
    state.selectedStudentClassId = classes[0]?.id || "";
    state.classPageMode = "list";
    render();
    addToast("鐝骇宸插垹闄?, `${removed.name} 鍙婂叾鐝骇涓嬬殑瀛︾敓璁板綍宸蹭粠鍘熷瀷鏁版嵁涓Щ闄ゃ€俙);
    return;
  }

  if (action === "delete-class-subject") {
    const classId = target.dataset.classId;
    const targetClass = getClassById(classId);
    if (!targetClass) return;
    const index = targetClass.subjects.findIndex((item) => item.id === target.dataset.id);
    if (index === -1) return;
    const removed = targetClass.subjects[index];
    targetClass.subjects.splice(index, 1);
    state.selectedClassId = classId;
    render();
    addToast("璇剧▼宸插垹闄?, `${removed.subject} 宸蹭粠 ${targetClass.name} 鐨勮绋嬮厤缃腑绉婚櫎銆俙);
    return;
  }

  if (action === "delete-student") {
    const index = students.findIndex((item) => item.id === target.dataset.id);
    if (index === -1) return;
    const removed = students[index];
    students.splice(index, 1);
    state.selectedStudentClassId = removed.classId;
    render();
    addToast("瀛︾敓宸插垹闄?, `${removed.name} 宸蹭粠鐝骇鍚嶅崟涓Щ闄ゃ€俙);
    return;
  }

  if (action === "delete-question") {
    const index = questions.findIndex((item) => item.id === target.dataset.id);
    if (index === -1) return;
    const removed = questions[index];
    questions.splice(index, 1);
    state.selectedQuestionIds = state.selectedQuestionIds.filter((id) => id !== removed.id);
    render();
    addToast("璇曢宸插垹闄?, `${removed.title} 宸蹭粠棰樺簱绉婚櫎銆俙);
    return;
  }

  if (action === "toggle-subject-status") {
    const found = findSubjectNodeByIdFromTree(target.dataset.id);
    if (!found?.node) return;
    found.node.status = found.node.status === "鍚敤" ? "鍋滅敤" : "鍚敤";
    render();
    addToast("鐘舵€佸凡鏇存柊", `${found.node.name} 宸?{found.node.status === "鍚敤" ? "鍚敤" : "鍋滅敤"}銆俙);
    return;
  }

  if (action === "delete-subject") {
    const removed = removeSubjectNodeById(target.dataset.id);
    if (!removed) {
      addToast("鍒犻櫎澶辫触", "褰撳墠鑺傜偣涓嶅瓨鍦ㄦ垨涓嶅彲鍒犻櫎銆?);
      return;
    }
    render();
    addToast("鍒犻櫎鎴愬姛", `${removed.name.replace("鎶€鑰冨ぇ绫伙細", "").replace("涓撲笟锛?, "")} 宸插垹闄ゃ€俙);
    return;
  }

  if (action === "toggle-textbook-status") {
    const textbook = systemTextbooks.find((item) => item.id === target.dataset.id);
    if (!textbook) return;
    textbook.status = textbook.status === "鍚敤" ? "鍋滅敤" : "鍚敤";
    render();
    addToast("鏁欐潗鐘舵€佸凡鏇存柊", `${textbook.name} 宸?{textbook.status}銆俙);
    return;
  }

  if (action === "delete-textbook") {
    if (!confirmDelete("纭鍒犻櫎褰撳墠鏁欐潗鍚楋紵")) return;
    const index = systemTextbooks.findIndex((item) => item.id === target.dataset.id);
    if (index === -1) {
      addToast("鍒犻櫎澶辫触", "褰撳墠鏁欐潗涓嶅瓨鍦ㄣ€?);
      return;
    }
    const removed = systemTextbooks[index];
    systemTextbooks.splice(index, 1);
    render();
    addToast("鍒犻櫎鎴愬姛", `${removed.name} 宸插垹闄ゃ€俙);
    return;
  }

  if (action === "delete-chapter") {
    if (!confirmDelete("纭鍒犻櫎褰撳墠绔犺妭鍚楋紵鍏朵笅绾у唴瀹逛篃浼氫竴璧峰垹闄ゃ€?)) return;
    const textbookId = getCurrentChapterTextbookId();
    const currentTree = chapterMap[textbookId] || [];
    const removed = removeChapterNode(currentTree, target.dataset.id);
    if (!removed) {
      addToast("鍒犻櫎澶辫触", "褰撳墠绔犺妭涓嶅瓨鍦ㄣ€?);
      return;
    }
    render();
    addToast("鍒犻櫎鎴愬姛", `${removed.title} 宸插垹闄ゃ€俙);
    return;
  }

  if (action === "move-chapter-up" || action === "move-chapter-down") {
    const textbookId = getCurrentChapterTextbookId();
    const currentTree = chapterMap[textbookId] || [];
    const result = moveChapterNode(currentTree, target.dataset.id, action === "move-chapter-up" ? "up" : "down");
    if (!result) {
      addToast("璋冩暣澶辫触", "褰撳墠绔犺妭涓嶅瓨鍦ㄣ€?);
      return;
    }
    if (!result.moved) {
      addToast("鏃犳硶缁х画璋冩暣", action === "move-chapter-up" ? "褰撳墠绔犺妭宸茬粡鍦ㄦ渶涓婃柟銆? : "褰撳墠绔犺妭宸茬粡鍦ㄦ渶涓嬫柟銆?);
      return;
    }
    render();
    addToast("椤哄簭宸叉洿鏂?, `${result.node.title} 鐨勬樉绀洪『搴忓凡璋冩暣銆俙);
    return;
  }

  if (action === "toggle-question-select") {
    const id = target.dataset.id;
    if (target.checked) {
      if (!state.selectedQuestionIds.includes(id)) state.selectedQuestionIds.push(id);
    } else {
      state.selectedQuestionIds = state.selectedQuestionIds.filter((item) => item !== id);
    }
    render();
    return;
  }

  if (action === "toggle-all-questions") {
    const currentSubject = getQuestionSubjectById(state.selectedQuestionSubjectId);
    const filteredIds = questions
      .filter((item) => {
        if (state.selectedQuestionSubjectId && item.subjectId !== state.selectedQuestionSubjectId) return false;
        if (state.selectedQuestionTextbook && item.textbook !== state.selectedQuestionTextbook) return false;
        if (state.questionFilters.status !== "鍏ㄩ儴" && item.status !== state.questionFilters.status) return false;
        if (state.questionFilters.type !== "鍏ㄩ儴" && item.type !== state.questionFilters.type) return false;
        if (state.questionFilters.difficulty !== "鍏ㄩ儴" && item.difficulty !== state.questionFilters.difficulty) return false;
        if (state.questionFilters.category !== "鍏ㄩ儴" && item.category !== state.questionFilters.category) return false;
        return true;
      })
      .map((item) => item.id);
    state.selectedQuestionIds = target.checked ? filteredIds : [];
    render();
    return;
  }

  if (action === "delete-selected-questions") {
    if (!state.selectedQuestionIds.length) {
      addToast("璇峰厛鍕鹃€夎瘯棰?, "鍏堝嬀閫夎瘯棰樺悗鍐嶆墽琛屾壒閲忓垹闄ゃ€?);
      return;
    }
    for (let i = questions.length - 1; i >= 0; i -= 1) {
      if (state.selectedQuestionIds.includes(questions[i].id)) questions.splice(i, 1);
    }
    const count = state.selectedQuestionIds.length;
    state.selectedQuestionIds = [];
    render();
    addToast("鎵归噺鍒犻櫎瀹屾垚", `宸插垹闄?${count} 閬撹瘯棰樸€俙);
    return;
  }

  if (action === "delete-paper") {
    const index = paperLibrary.findIndex((item) => item.id === target.dataset.id);
    if (index === -1) return;
    const removed = paperLibrary[index];
    paperLibrary.splice(index, 1);
    render();
    addToast("璇曞嵎宸插垹闄?, `${removed.name} 宸蹭粠璇曞嵎搴撶Щ闄ゃ€俙);
    return;
  }

  if (action === "preview-paper") {
    const paper = paperLibrary.find((item) => item.id === target.dataset.id);
    if (!paper) return;
    const win = window.open("", "_blank");
    if (!win) {
      addToast("寮圭獥琚嫤鎴?, "璇峰厑璁告祻瑙堝櫒鎵撳紑鏂版爣绛鹃〉鍚庡啀棰勮鏂囦欢銆?);
      return;
    }
    win.document.open();
    win.document.write(getPaperPreviewHtml(paper));
    win.document.close();
    return;
  }

  if (action === "back-question-bank") {
    state.page = "question-bank";
    render();
    return;
  }

  if (action === "set-question-filter") {
    state.questionFilters[target.dataset.key] = target.dataset.value;
    render();
    return;
  }

  if (action === "reset-question-filters") {
    state.questionFilters = {
      status: "鍏ㄩ儴",
      type: "鍏ㄩ儴",
      difficulty: "鍏ㄩ儴",
      category: "鍏ㄩ儴",
    };
    render();
    return;
  }

  if (action === "set-question-side-view") {
    state.questionSideView = target.dataset.view || "chapter";
    render();
    return;
  }

  if (action === "toggle-question-textbook-dropdown") {
    state.questionTextbookDropdownOpen = !state.questionTextbookDropdownOpen;
    render();
    return;
  }

  if (action === "select-question-textbook") {
    state.selectedQuestionTextbook = target.dataset.value || state.selectedQuestionTextbook;
    state.questionTextbookDropdownOpen = false;
    render();
    return;
  }

  if (action === "toggle-question-knowledge-node") {
    const id = target.dataset.id;
    state.expandedQuestionKnowledgeNodes[id] = !state.expandedQuestionKnowledgeNodes[id];
    render();
    return;
  }

  if (action === "switch-knowledge-view") {
    if (target.dataset.scope === "school") state.selectedSchoolKnowledgeView = target.dataset.view;
    else state.selectedKnowledgeView = target.dataset.view;
    render();
    return;
  }

  if (action === "select-knowledge-subject") {
    if (target.dataset.scope === "school") state.selectedSchoolKnowledgeSubjectId = target.dataset.id;
    else state.selectedKnowledgeSubjectId = target.dataset.id;
    state.knowledgeSearch = { matches: [], activeIndex: -1 };
    state.highlightedKnowledgeId = "";
    render();
    return;
  }

  if (action === "toggle-knowledge-node") {
    const id = target.dataset.id;
    state.expandedKnowledgeNodes[id] = !state.expandedKnowledgeNodes[id];
    render();
    return;
  }

  if (action === "search-knowledge") {
    const isSchool = state.page === "school-knowledge";
    const subjectId = isSchool ? state.selectedSchoolKnowledgeSubjectId : state.selectedKnowledgeSubjectId;
    const dataset = isSchool ? schoolKnowledgeMap : knowledgeMap;
    const currentTree = dataset[subjectId]?.tree || [];
    const keyword = state.knowledgeFilters.term || "";
    if (!keyword.trim()) {
      state.knowledgeSearch = { matches: [], activeIndex: -1 };
      state.highlightedKnowledgeId = "";
      render();
      addToast("璇疯緭鍏ュ叧閿瘝", "璇疯緭鍏ョ煡璇嗙偣鍚嶇О鍚庡啀鎼滅储銆?);
      return;
    }
    const matches = findAllKnowledgeMatchPaths(currentTree, keyword);
    if (!matches.length) {
      state.knowledgeSearch = { matches: [], activeIndex: -1 };
      state.highlightedKnowledgeId = "";
      render();
      addToast("鏈壘鍒板尮閰嶇煡璇嗙偣", `娌℃湁鎼滅储鍒扳€?{keyword}鈥濈浉鍏崇煡璇嗙偣銆俙);
      return;
    }
    const firstMatch = matches[0];
    firstMatch.path.slice(0, -1).forEach((id) => {
      state.expandedKnowledgeNodes[id] = true;
    });
    state.knowledgeSearch = { matches, activeIndex: 0 };
    state.highlightedKnowledgeId = firstMatch.id;
    render();
    setTimeout(() => {
      document.getElementById(`knowledge-node-${firstMatch.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 0);
    addToast("宸插畾浣嶇煡璇嗙偣", `鍏卞尮閰嶅埌 ${matches.length} 涓煡璇嗙偣锛屽綋鍓嶅畾浣嶅埌 ${firstMatch.name}銆俙);
    return;
  }

  if (action === "knowledge-search-prev" || action === "knowledge-search-next") {
    const matches = state.knowledgeSearch.matches || [];
    if (!matches.length) return;
    const total = matches.length;
    const currentIndex = state.knowledgeSearch.activeIndex < 0 ? 0 : state.knowledgeSearch.activeIndex;
    const nextIndex =
      action === "knowledge-search-prev"
        ? (currentIndex - 1 + total) % total
        : (currentIndex + 1) % total;
    const targetMatch = matches[nextIndex];
    targetMatch.path.slice(0, -1).forEach((id) => {
      state.expandedKnowledgeNodes[id] = true;
    });
    state.knowledgeSearch.activeIndex = nextIndex;
    state.highlightedKnowledgeId = targetMatch.id;
    render();
    setTimeout(() => {
      document.getElementById(`knowledge-node-${targetMatch.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 0);
    return;
  }

  if (action === "move-knowledge-up" || action === "move-knowledge-down") {
    const isSchool = target.dataset.scope === "school" || state.page === "school-knowledge";
    const subjectId = isSchool ? state.selectedSchoolKnowledgeSubjectId : state.selectedKnowledgeSubjectId;
    const dataset = isSchool ? schoolKnowledgeMap : knowledgeMap;
    const currentTree = dataset[subjectId]?.tree || [];
    const result = moveKnowledgeNode(currentTree, target.dataset.id, action === "move-knowledge-up" ? "up" : "down");
    if (!result) {
      addToast("璋冩暣澶辫触", "褰撳墠鐭ヨ瘑鐐逛笉瀛樺湪銆?);
      return;
    }
    if (!result.moved) {
      addToast("鏃犳硶缁х画璋冩暣", action === "move-knowledge-up" ? "褰撳墠鐭ヨ瘑鐐瑰凡缁忓湪鏈€涓婃柟銆? : "褰撳墠鐭ヨ瘑鐐瑰凡缁忓湪鏈€涓嬫柟銆?);
      return;
    }
    render();
    addToast("椤哄簭宸叉洿鏂?, `${result.node.name} 鐨勬樉绀洪『搴忓凡璋冩暣銆俙);
    return;
  }

  if (action === "delete-knowledge") {
    if (!confirmDelete("纭鍒犻櫎褰撳墠鐭ヨ瘑鐐瑰悧锛熷叾涓嬬骇鐭ヨ瘑鐐逛篃浼氫竴骞跺垹闄ゃ€?)) return;
    const isSchool = target.dataset.scope === "school";
    const subjectId = isSchool ? state.selectedSchoolKnowledgeSubjectId : state.selectedKnowledgeSubjectId;
    const dataset = isSchool ? schoolKnowledgeMap : knowledgeMap;
    const removed = removeKnowledgeNode(dataset[subjectId]?.tree || [], target.dataset.id);
    if (!removed) {
      addToast("鍒犻櫎澶辫触", "褰撳墠鐭ヨ瘑鐐逛笉瀛樺湪銆?);
      return;
    }
    render();
    addToast("鍒犻櫎鎴愬姛", `${removed.name} 宸插垹闄ゃ€俙);
    return;
  }

  if (action === "open-graph-editor") {
    const win = window.open("", "_blank");
    if (!win) {
      addToast("寮圭獥琚嫤鎴?, "璇峰厑璁告祻瑙堝櫒鎵撳紑鏂版爣绛鹃〉鍚庡啀浣跨敤鐢诲竷鎿嶄綔銆?);
      return;
    }
    win.document.open();
    win.document.write(getGraphEditorHtml());
    win.document.close();
    return;
  }

  if (action === "select-tag-group") {
    state.selectedTagGroupId = target.dataset.id;
    render();
    return;
  }

  if (action === "delete-tag-item") {
    const groupId = target.dataset.groupId || state.selectedTagGroupId;
    const index = Number(target.dataset.index ?? -1);
    const list = tagItems[groupId] || [];
    const item = list[index];
    if (!item) {
      addToast("鏍囩涓嶅瓨鍦?, "褰撳墠鏍囩椤规湭鎵惧埌锛岃鍒锋柊鍚庨噸璇曘€?);
      return;
    }
    if (!confirmDelete(`纭鍒犻櫎鏍囩鈥?{item.name}鈥濆悧锛焋)) return;
    list.splice(index, 1);
    render();
    addToast("鏍囩宸插垹闄?, `${item.name} 宸蹭粠褰撳墠鍒嗙被绉婚櫎銆俙);
    return;
  }

  if (action === "set-tag-filter") {
    state.tagFilters[target.dataset.key] = target.value;
    render();
    return;
  }

  if (action === "set-paper-filter") {
    state.paperFilters[target.dataset.key] = target.value;
    render();
    return;
  }

  if (action === "toggle-sort") {
    document.querySelectorAll(".chapter-sort").forEach((node) => node.classList.toggle("hidden"));
    return;
  }

  if (action === "download-import-template") {
    downloadImportTemplate(target.dataset.title || state.modalContext?.title || "鏂囦欢瀵煎叆");
    return;
  }

  if (action === "pick-import-file") {
    const input = document.getElementById("import-file-input");
    if (input) input.click();
    return;
  }

  if (action === "remove-draft-tag") {
    const current = Array.from(document.querySelectorAll('input[name="picker_tags"]:checked')).map((item) => item.value);
    state.modalContext = {
      ...(state.modalContext || {}),
      draftTags: current.filter((item) => item !== target.dataset.tag),
    };
    render();
    return;
  }

  if (action === "remove-paper-knowledge") {
    const current = state.modalContext?.paperKnowledgePoints || [];
    state.modalContext = {
      ...(state.modalContext || {}),
      paperKnowledgePoints: current.filter((item) => item !== target.dataset.item),
    };
    render();
    return;
  }

  if (action === "toast") {
    const title = target.dataset.title || "鎿嶄綔鍙嶉";
    if (title.includes("瀵煎叆")) {
      state.modal = "import-file";
      state.modalContext = {
        mode: "create",
        id: "",
        classId: "",
        target: "",
        title,
      };
      render();
      return;
    }
    addToast(title, target.dataset.message || "浜や簰宸茶Е鍙戙€?);
  }
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;
  if (target.dataset.role === "tag-picker-search") {
    const keyword = target.value.trim().toLowerCase();
    document.querySelectorAll("[data-tag-item]").forEach((node) => {
      const name = (node.getAttribute("data-tag-name") || "").toLowerCase();
      node.classList.toggle("hidden", !!keyword && !name.includes(keyword));
    });
    return;
  }
  if (target.dataset.role === "paper-knowledge-search") {
    const keyword = target.value.trim().toLowerCase();
    document.querySelectorAll("[data-paper-knowledge-item]").forEach((node) => {
      const name = (node.getAttribute("data-paper-knowledge-name") || "").toLowerCase();
      node.classList.toggle("hidden", !!keyword && !name.includes(keyword));
    });
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLSelectElement || target instanceof HTMLInputElement)) return;

  if (target.id === "import-file-input") {
    const file = target.files?.[0] || null;
    state.modalContext = {
      ...(state.modalContext || {}),
      fileName: file ? file.name : "",
      fileSize: file ? file.size : 0,
    };
    render();
    return;
  }

  if (target.name === "paper_subject") {
    state.modalContext = {
      ...(state.modalContext || {}),
      paperSubject: target.value,
      paperChapter: "",
      paperKnowledgePoints: [],
    };
    render();
    return;
  }

  if (target.name === "picker_tags") {
    const checked = Array.from(document.querySelectorAll('input[name="picker_tags"]:checked')).map((item) => item.value);
    state.modalContext = {
      ...(state.modalContext || {}),
      draftTags: checked,
    };
    render();
    return;
  }

  if (target.name === "paper_knowledge_points") {
    const checked = Array.from(document.querySelectorAll('input[name="paper_knowledge_points"]:checked')).map((item) => item.value);
    state.modalContext = {
      ...(state.modalContext || {}),
      paperKnowledgePoints: checked,
    };
    render();
    return;
  }

  if (target.dataset.action === "change-question-subject") {
    state.selectedQuestionSubjectId = target.value;
    state.selectedQuestionTextbook = getQuestionSubjectById(target.value)?.textbooks?.[0] || "";
    state.questionTextbookDropdownOpen = false;
    render();
    return;
  }

  if (target.dataset.action === "change-question-textbook") {
    state.selectedQuestionTextbook = target.value;
    render();
    return;
  }

  if (target.dataset.action === "set-subject-filter") {
    state.subjectFilters[target.dataset.key] = target.value;
    render();
    return;
  }

  if (target.dataset.action === "set-textbook-filter") {
    state.textbookFilters[target.dataset.key] = target.value;
    render();
    return;
  }

  if (target.dataset.action === "set-tag-filter") {
    state.tagFilters[target.dataset.key] = target.value;
    render();
    return;
  }

  if (target.dataset.action === "set-chapter-filter") {
    state.chapterFilters[target.dataset.key] = target.value;
    state.chapterSearch = { matches: [], activeIndex: -1 };
    state.highlightedChapterId = "";
    return;
  }

  if (target.dataset.action === "set-knowledge-filter") {
    state.knowledgeFilters[target.dataset.key] = target.value;
    if (target.dataset.key === "term") {
      state.knowledgeSearch = { matches: [], activeIndex: -1 };
      state.highlightedKnowledgeId = "";
    }
    render();
  }
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;

  if (target.dataset.action === "set-knowledge-filter") {
    state.knowledgeFilters[target.dataset.key] = target.value;
    if (target.dataset.key === "term") {
      state.knowledgeSearch = { matches: [], activeIndex: -1 };
      state.highlightedKnowledgeId = "";
    }
    render();
    return;
  }

  if (target.dataset.action === "set-subject-filter") {
    state.subjectFilters[target.dataset.key] = target.value;
    render();
    return;
  }

  if (target.dataset.action === "set-tag-filter") {
    state.tagFilters[target.dataset.key] = target.value;
    render();
    return;
  }

  if (target.dataset.action === "set-chapter-filter") {
    state.chapterFilters[target.dataset.key] = target.value;
    state.chapterSearch = { matches: [], activeIndex: -1 };
    state.highlightedChapterId = "";
    return;
  }

  if (target.dataset.action === "set-textbook-filter") {
    state.textbookFilters[target.dataset.key] = target.value;
    render();
  }
});

document.addEventListener("keydown", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;
  if (target.dataset.action === "set-knowledge-filter" && target.dataset.key === "term" && event.key === "Enter") {
    event.preventDefault();
    state.knowledgeFilters[target.dataset.key] = target.value;
    document.querySelector('[data-action="search-knowledge"]')?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    return;
  }
  if (target.dataset.action !== "set-chapter-filter") return;
  if (event.key !== "Enter") return;
  event.preventDefault();
  state.chapterFilters[target.dataset.key] = target.value;
  document.querySelector('[data-action="search-chapter"]')?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
});

render();
