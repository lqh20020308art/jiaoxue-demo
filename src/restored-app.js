const state = {
  portal: "system",
  page: "subjects",
  subjectTab: "public",
  selectedMajorIndex: 0,
  selectedMajorChildIndex: 0,
  selectedTagGroupIndex: 0,
  textbookTab: "public",
  textbookView: "list",
  selectedTextbookSubject: "\u6570\u5b66",
  selectedTextbookName: "\u4eba\u6559\u7248",
  chapterSearchTerm: "",
  chapterSearchResults: [],
  chapterSearchIndex: 0,
  chapterCollapsedIds: [],
  selectedKnowledgeSubject: "\u6570\u5b66",
  knowledgeView: "graph",
  knowledgeCanvasMode: "view",
  selectedGraphNodeId: "kg-root",
  knowledgeSubjectKeyword: "",
  knowledgeSearchTerm: "",
  knowledgeSearchResults: [],
  knowledgeSearchIndex: 0,
  subjectKeyword: "",
  subjectLeftKeyword: "",
  subjectStatus: "\u5168\u90e8",
  subjectCategoryFilter: "\u5168\u90e8",
  subjectMajorFilter: "\u5168\u90e8",
  modal: null,
  classView: "list",
  selectedClassId: "class-1",
  questionTreeMode: "chapter",
};

const systemMenus = [
  { id: "subjects", label: "\u79d1\u76ee\u7ba1\u7406" },
  { id: "textbooks", label: "\u6559\u6750\u7ba1\u7406" },
  { id: "knowledge", label: "\u77e5\u8bc6\u70b9\u7ba1\u7406" },
  { id: "tags", label: "\u6807\u7b7e\u7ba1\u7406" },
  { id: "question-bank", label: "\u9898\u5e93\u7ba1\u7406" },
  { id: "paper-bank", label: "\u8bd5\u5377\u5e93\u7ba1\u7406" },
];

const schoolMenus = [
  { id: "textbooks", label: "\u6559\u6750\u7ba1\u7406" },
  { id: "knowledge", label: "\u77e5\u8bc6\u70b9\u7ba1\u7406" },
  { id: "tags", label: "\u6807\u7b7e\u7ba1\u7406" },
  { id: "question-bank", label: "\u9898\u5e93\u7ba1\u7406" },
  { id: "paper-bank", label: "\u8bd5\u5377\u7ba1\u7406" },
  { id: "classes", label: "\u73ed\u7ea7\u5b66\u751f\u7ba1\u7406" },
];

const subjectStats = [
  { value: "18", label: "\u7cfb\u7edf\u79d1\u76ee\u603b\u6570" },
  { value: "12", label: "\u6280\u8003\u5927\u7c7b" },
  { value: "26", label: "\u4e13\u4e1a\u6570" },
  { value: "58", label: "\u5df2\u53d1\u5e03\u6559\u6750" },
];

const publicSubjects = [
  { name: "\u8bed\u6587", status: "\u542f\u7528", textbooks: 8, knowledge: 128 },
  { name: "\u6570\u5b66", status: "\u542f\u7528", textbooks: 16, knowledge: 312 },
  { name: "\u82f1\u8bed", status: "\u542f\u7528", textbooks: 7, knowledge: 140 },
  { name: "\u653f\u6cbb", status: "\u542f\u7528", textbooks: 5, knowledge: 82 },
  { name: "\u5386\u53f2", status: "\u505c\u7528", textbooks: 4, knowledge: 76 },
  { name: "\u5730\u7406", status: "\u542f\u7528", textbooks: 5, knowledge: 88 },
  { name: "\u7269\u7406", status: "\u542f\u7528", textbooks: 6, knowledge: 124 },
  { name: "\u5316\u5b66", status: "\u542f\u7528", textbooks: 6, knowledge: 118 },
  { name: "\u751f\u7269", status: "\u505c\u7528", textbooks: 4, knowledge: 73 },
];
const majorCategories = [
  {
    name: "\u88c5\u5907\u5236\u9020\u5927\u7c7b",
    majors: [
      {
        name: "\u673a\u68b0\u7c7b",
        status: "\u542f\u7528",
        courses: [
          { name: "\u673a\u68b0\u5236\u56fe", status: "\u542f\u7528", textbooks: 5, knowledge: 96 },
          { name: "\u673a\u68b0\u57fa\u7840", status: "\u542f\u7528", textbooks: 4, knowledge: 84 },
          { name: "\u6781\u9650\u914d\u5408\u4e0e\u6280\u672f\u6d4b\u91cf", status: "\u542f\u7528", textbooks: 3, knowledge: 52 },
          { name: "\u673a\u68b0\u52a0\u5de5\u6280\u672f", status: "\u542f\u7528", textbooks: 4, knowledge: 68 },
        ],
      },
      {
        name: "\u6570\u63a7\u6280\u672f\u5e94\u7528",
        status: "\u542f\u7528",
        courses: [
          { name: "\u6570\u63a7\u94e3\u5e8a\u7f16\u7a0b\u4e0e\u64cd\u4f5c", status: "\u542f\u7528", textbooks: 3, knowledge: 58 },
          { name: "\u6570\u63a7\u8f66\u5e8a\u7f16\u7a0b\u4e0e\u64cd\u4f5c", status: "\u542f\u7528", textbooks: 3, knowledge: 61 },
        ],
      },
      {
        name: "\u673a\u68b0\u5236\u9020\u6280\u672f",
        status: "\u505c\u7528",
        courses: [
          { name: "\u6db2\u538b\u4e0e\u6c14\u538b\u4f20\u52a8", status: "\u505c\u7528", textbooks: 2, knowledge: 35 },
        ],
      },
    ],
  },
  {
    name: "\u7535\u5b50\u4e0e\u4fe1\u606f\u5927\u7c7b",
    majors: [
      {
        name: "\u7535\u6c14\u7535\u5b50\u7c7b",
        status: "\u542f\u7528",
        courses: [
          { name: "\u7535\u5de5\u7535\u5b50\u6280\u672f\u4e0e\u6280\u80fd", status: "\u542f\u7528", textbooks: 3, knowledge: 47 },
          { name: "\u673a\u7535\u6280\u672f\u5e94\u7528", status: "\u542f\u7528", textbooks: 2, knowledge: 30 },
        ],
      },
    ],
  },
  {
    name: "\u4ea4\u901a\u8fd0\u8f93\u5927\u7c7b",
    majors: [
      {
        name: "\u6c7d\u8f66\u7ef4\u4fee\u7c7b",
        status: "\u542f\u7528",
        courses: [
          { name: "\u6c7d\u8f66\u6784\u9020", status: "\u542f\u7528", textbooks: 2, knowledge: 28 },
          { name: "\u6c7d\u8f66\u7535\u5668\u8bbe\u5907", status: "\u542f\u7528", textbooks: 2, knowledge: 21 },
        ],
      },
    ],
  },
  {
    name: "\u8d22\u7ecf\u5546\u8d38\u5927\u7c7b",
    majors: [
      {
        name: "\u7535\u5b50\u5546\u52a1",
        status: "\u542f\u7528",
        courses: [
          { name: "\u5e02\u573a\u8425\u9500", status: "\u542f\u7528", textbooks: 2, knowledge: 22 },
        ],
      },
      {
        name: "\u4f1a\u8ba1\u4e8b\u52a1",
        status: "\u542f\u7528",
        courses: [
          { name: "\u57fa\u7840\u4f1a\u8ba1", status: "\u542f\u7528", textbooks: 2, knowledge: 20 },
        ],
      },
    ],
  },
];
const textbooks = [
  { name: "\u4eba\u6559\u7248", subject: "\u6570\u5b66", version: "\u5fc5\u4fee\u4e00", status: "\u542f\u7528" },
  { name: "\u82cf\u6559\u7248", subject: "\u6570\u5b66", version: "\u5fc5\u4fee\u4e00", status: "\u542f\u7528" },
  { name: "\u673a\u68b0\u5236\u56fe\u57fa\u7840\u6559\u6750", subject: "\u673a\u68b0\u5236\u56fe", version: "2026\u7248", status: "\u542f\u7528" },
];
const textbookDirectory = {
  "\u4eba\u6559\u7248": [
    { id: "c1", title: "\u7b2c\u4e00\u7ae0 \u96c6\u5408", children: [
      { id: "c1-1", title: "1.1 \u96c6\u5408\u7684\u6982\u5ff5", children: [] },
      { id: "c1-2", title: "1.2 \u96c6\u5408\u7684\u57fa\u672c\u5173\u7cfb", children: [] },
    ]},
    { id: "c2", title: "\u7b2c\u4e8c\u7ae0 \u51fd\u6570\u4e0e\u5bfc\u6570", children: [
      { id: "c2-1", title: "2.1 \u51fd\u6570\u6a21\u578b", children: [] },
      { id: "c2-2", title: "2.2 \u96f6\u70b9\u4e0e\u65b9\u7a0b", children: [] },
    ]},
    { id: "c3", title: "\u7b2c\u4e09\u7ae0 \u6570\u5217", children: [] },
  ],
  "\u82cf\u6559\u7248": [
    { id: "s1", title: "\u7b2c\u4e00\u7ae0 \u96c6\u5408\u4e0e\u7b80\u6613\u903b\u8f91", children: [
      { id: "s1-1", title: "1.1 \u96c6\u5408\u7684\u8868\u793a", children: [] },
      { id: "s1-2", title: "1.2 \u96c6\u5408\u95f4\u7684\u5173\u7cfb", children: [] },
    ]},
    { id: "s2", title: "\u7b2c\u4e8c\u7ae0 \u4e00\u5143\u4e8c\u6b21\u51fd\u6570", children: [] },
  ],
  "\u673a\u68b0\u5236\u56fe\u57fa\u7840\u6559\u6750": [
    { id: "m1", title: "\u7b2c\u4e00\u7ae0 \u5236\u56fe\u57fa\u7840", children: [
      { id: "m1-1", title: "1.1 \u56fe\u7eb8\u5e45\u9762", children: [] },
      { id: "m1-2", title: "1.2 \u5b57\u4f53\u4e0e\u56fe\u7ebf", children: [] },
    ]},
    { id: "m2", title: "\u7b2c\u4e8c\u7ae0 \u4e09\u89c6\u56fe", children: [] },
  ],
};
const knowledgeSubjects = [
  { name: "\u6570\u5b66", count: 132, status: "\u542f\u7528" },
  { name: "\u8bed\u6587", count: 84, status: "\u542f\u7528" },
  { name: "\u673a\u68b0\u5236\u56fe", count: 48, status: "\u542f\u7528" },
];
const knowledgeTrees = {
  "\u6570\u5b66": [
    { id: "k1", name: "\u96c6\u5408", children: [
      { id: "k1-1", name: "\u96c6\u5408\u7684\u8868\u793a\u65b9\u6cd5", children: [] },
      { id: "k1-2", name: "\u96c6\u5408\u95f4\u7684\u57fa\u672c\u5173\u7cfb", children: [] },
    ]},
    { id: "k2", name: "\u51fd\u6570\u4e0e\u5bfc\u6570", children: [
      { id: "k2-1", name: "\u5bfc\u6570\u7684\u5b9a\u4e49", children: [] },
      { id: "k2-2", name: "\u5bfc\u6570\u7684\u5e94\u7528", children: [] },
    ]},
  ],
};
const knowledgeGraphs = {
  "\u6570\u5b66": {
    nodes: [
      { id: "kg-root", label: "\u5de5\u827a\u7cfb\u7edf", x: 360, y: 210, color: "#2f73ff", root: true },
      { id: "kg-1", label: "\u5200\u5177\u6750\u6599", x: 230, y: 110, color: "#f06fb6" },
      { id: "kg-2", label: "\u673a\u5e8a\u521a\u6027", x: 510, y: 160, color: "#ff9d4d" },
      { id: "kg-3", label: "\u673a\u68b0\u52a0\u5de5\u6280\u672f", x: 400, y: 330, color: "#f06fb6" },
      { id: "kg-4", label: "\u5939\u5177\u7cfb\u7edf", x: 170, y: 250, color: "#57b86d" },
      { id: "kg-5", label: "\u70ed\u5904\u7406\u5de5\u827a", x: 120, y: 60, color: "#f5b2d4" },
      { id: "kg-6", label: "\u7c97\u52a0\u5de5", x: 180, y: 30, color: "#f5b2d4" },
      { id: "kg-7", label: "\u7cbe\u52a0\u5de5", x: 285, y: 40, color: "#f5b2d4" },
      { id: "kg-8", label: "\u5207\u524a\u901f\u5ea6", x: 80, y: 280, color: "#8ed39b" },
      { id: "kg-9", label: "\u57fa\u51c6\u9009\u62e9", x: 330, y: 390, color: "#f5b2d4" },
    ],
    edges: [
      ["kg-root", "kg-1"], ["kg-root", "kg-2"], ["kg-root", "kg-3"], ["kg-root", "kg-4"],
      ["kg-1", "kg-5"], ["kg-1", "kg-6"], ["kg-1", "kg-7"], ["kg-4", "kg-8"], ["kg-3", "kg-9"],
    ],
  },
};
const tagGroups = [
  { name: "\u9898\u76ee\u96be\u5ea6", type: "\u5355\u9009", scope: "\u77e5\u8bc6\u70b9,\u9898\u76ee", count: 3, items: [
    { name: "\u57fa\u7840", status: "\u542f\u7528", sort: 10, relation: "\u6559\u6750 0 / \u7ae0\u8282 0 / \u77e5\u8bc6\u70b9 43", remark: "\u9002\u5408\u5165\u95e8\u9898\u4e0e\u8bfe\u524d\u9884\u4e60" },
    { name: "\u63d0\u5347", status: "\u542f\u7528", sort: 20, relation: "\u6559\u6750 0 / \u7ae0\u8282 3 / \u77e5\u8bc6\u70b9 31", remark: "\u5e38\u89c4\u63d0\u9ad8\u9898" },
    { name: "\u6311\u6218", status: "\u542f\u7528", sort: 30, relation: "\u6559\u6750 0 / \u7ae0\u8282 2 / \u77e5\u8bc6\u70b9 11", remark: "\u538b\u8f74\u4e0e\u7ade\u8d5b\u503e\u5411" },
  ]},
  { name: "\u9898\u76ee\u5206\u7c7b", type: "\u591a\u9009", scope: "\u77e5\u8bc6\u70b9,\u9898\u76ee,\u7ae0\u8282", count: 4, items: [
    { name: "\u5178\u578b\u9898", status: "\u542f\u7528", sort: 10, relation: "\u6559\u6750 1 / \u7ae0\u8282 12 / \u77e5\u8bc6\u70b9 28", remark: "\u65e5\u5e38\u8bb2\u8bc4\u9ad8\u9891\u4f7f\u7528" },
    { name: "\u6613\u9519\u9898", status: "\u542f\u7528", sort: 20, relation: "\u6559\u6750 0 / \u7ae0\u8282 18 / \u77e5\u8bc6\u70b9 39", remark: "\u9002\u5408\u9519\u9898\u5f52\u56e0" },
    { name: "\u538b\u8f74\u9898", status: "\u542f\u7528", sort: 30, relation: "\u6559\u6750 0 / \u7ae0\u8282 7 / \u77e5\u8bc6\u70b9 16", remark: "\u9ad8\u9636\u80fd\u529b\u8bc4\u4f30" },
  ]},
  { name: "\u6559\u6750\u5c5e\u6027", type: "\u591a\u9009", scope: "\u6559\u6750,\u7ae0\u8282", count: 3, items: [
    { name: "\u540c\u6b65\u6559\u6750", status: "\u542f\u7528", sort: 10, relation: "\u6559\u6750 8 / \u7ae0\u8282 17 / \u77e5\u8bc6\u70b9 0", remark: "\u4f9b\u540c\u6b65\u6559\u5b66\u573a\u666f\u7b5b\u9009" },
    { name: "\u6821\u672c\u6269\u5c55", status: "\u542f\u7528", sort: 20, relation: "\u6559\u6750 8 / \u7ae0\u8282 17 / \u77e5\u8bc6\u70b9 0", remark: "\u5b66\u6821\u81ea\u5efa\u6216\u4e8c\u6b21\u52a0\u5de5" },
  ]},
];
const questionRows = [
  { code: "Q-0001", subject: "\u6570\u5b66", textbook: "\u4eba\u6559\u7248", type: "\u5355\u9009\u9898", chapter: "\u51fd\u6570\u4e0e\u5bfc\u6570", point: "\u5bfc\u6570\u7684\u5e94\u7528", difficulty: "\u4e2d\u7b49", tags: "\u671f\u4e2d,\u57fa\u7840", status: "\u6b63\u5e38" },
  { code: "Q-0002", subject: "\u6570\u5b66", textbook: "\u4eba\u6559\u7248", type: "\u586b\u7a7a\u9898", chapter: "\u96c6\u5408", point: "\u96c6\u5408\u95f4\u7684\u57fa\u672c\u5173\u7cfb", difficulty: "\u57fa\u7840", tags: "\u5178\u578b\u9898", status: "\u6b63\u5e38" },
  { code: "Q-0003", subject: "\u673a\u68b0\u5236\u56fe", textbook: "\u673a\u68b0\u5236\u56fe\u57fa\u7840\u6559\u6750", type: "\u89e3\u7b54\u9898", chapter: "\u4e09\u89c6\u56fe", point: "\u6295\u5f71\u89c4\u5219", difficulty: "\u63d0\u5347", tags: "\u4e13\u4e1a\u8bfe,\u9636\u6bb5\u6d4b", status: "\u5f85\u5b8c\u5584" },
];
const questionSubjects = [
  { name: "\u6570\u5b66", textbooks: ["\u4eba\u6559\u7248", "\u82cf\u6559\u7248"] },
  { name: "\u673a\u68b0\u5236\u56fe", textbooks: ["\u673a\u68b0\u5236\u56fe\u57fa\u7840\u6559\u6750"] },
];
const paperRows = [
  { name: "\u6570\u5b66\u6708\u8003\u8bd5\u5377", subject: "\u6570\u5b66", file: "PDF", chapter: "\u51fd\u6570\u4e0e\u5bfc\u6570", knowledge: "\u5bfc\u6570\u7684\u5e94\u7528", tags: "\u6708\u8003,\u57fa\u7840" },
  { name: "\u9ad8\u4e00\u671f\u4e2d\u8bd5\u5377", subject: "\u8bed\u6587", file: "DOCX", chapter: "\u6587\u8a00\u6587", knowledge: "\u5b9e\u8bcd\u865a\u8bcd", tags: "\u671f\u4e2d,\u7ecf\u5178" },
  { name: "\u673a\u68b0\u5236\u56fe\u9636\u6bb5\u6d4b", subject: "\u673a\u68b0\u5236\u56fe", file: "PDF", chapter: "\u4e09\u89c6\u56fe", knowledge: "\u6295\u5f71\u89c4\u5219", tags: "\u9636\u6bb5\u6d4b,\u4e13\u4e1a\u8bfe" },
];
const classList = [
  { id: "class-1", name: "\u9ad8\u4e00(1)\u73ed", code: "G1-01", status: "\u542f\u7528" },
  { id: "class-2", name: "\u9ad8\u4e00(2)\u73ed", code: "G1-02", status: "\u542f\u7528" },
];
const classSubjects = [
  { subject: "\u6570\u5b66", teacher: "\u5f20\u8001\u5e08" },
  { subject: "\u8bed\u6587", teacher: "\u5218\u8001\u5e08" },
  { subject: "\u82f1\u8bed", teacher: "\u8d75\u8001\u5e08" },
  { subject: "\u7269\u7406", teacher: "\u5468\u8001\u5e08" },
];
const classStudents = [
  { name: "\u738b\u6668\u66e6", no: "20260001", phone: "138****1288", status: "\u542f\u7528" },
  { name: "\u674e\u76ca\u51e1", no: "20260002", phone: "139****2566", status: "\u542f\u7528" },
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalizeKeyword(value) {
  return (value || "").trim();
}

function matchesStatus(value, status) {
  return status === "\u5168\u90e8" || value === status;
}

function getSelectedCategory() {
  return majorCategories[state.selectedMajorIndex] || majorCategories[0];
}

function getSelectedMajor() {
  const category = getSelectedCategory();
  return category?.majors[state.selectedMajorChildIndex] || category?.majors[0] || null;
}

function syncSelectedMajor(categoryIndex, childIndex = 0) {
  const safeCategoryIndex = Math.min(Math.max(categoryIndex, 0), Math.max(majorCategories.length - 1, 0));
  state.selectedMajorIndex = safeCategoryIndex;
  const category = majorCategories[safeCategoryIndex];
  const majors = category?.majors || [];
  state.selectedMajorChildIndex = Math.min(Math.max(childIndex, 0), Math.max(majors.length - 1, 0));
}

function getVisibleSubjectCategories() {
  const keyword = normalizeKeyword(state.subjectKeyword);
  return majorCategories
    .filter((category) => state.subjectCategoryFilter === "\u5168\u90e8" || category.name === state.subjectCategoryFilter)
    .map((category, categoryIndex) => {
      const majors = category.majors
        .map((major, majorIndex) => ({ ...major, __majorIndex: majorIndex }))
        .filter((major) => {
          if (state.subjectMajorFilter !== "\u5168\u90e8" && major.name !== state.subjectMajorFilter) return false;
          if (!matchesStatus(major.status, state.subjectStatus)) return false;
          if (!keyword) return true;
          const courseMatch = major.courses.some((course) => course.name.includes(keyword));
          return category.name.includes(keyword) || major.name.includes(keyword) || courseMatch;
        });
      if (!majors.length) return null;
      return {
        ...category,
        __categoryIndex: categoryIndex,
        majors,
      };
    })
    .filter(Boolean);
}

function ensureVisibleMajorSelection() {
  const visibleCategories = getVisibleSubjectCategories();
  if (!visibleCategories.length) {
    state.selectedMajorIndex = 0;
    state.selectedMajorChildIndex = 0;
    return { category: null, major: null, categories: [] };
  }
  const hitCategory = visibleCategories.find((item) => item.__categoryIndex === state.selectedMajorIndex);
  const activeCategory = hitCategory || visibleCategories[0];
  const visibleMajor = activeCategory.majors.find((item) => item.__majorIndex === state.selectedMajorChildIndex) || activeCategory.majors[0];
  state.selectedMajorIndex = activeCategory.__categoryIndex;
  state.selectedMajorChildIndex = visibleMajor.__majorIndex;
  return {
    category: majorCategories[state.selectedMajorIndex],
    major: majorCategories[state.selectedMajorIndex].majors[state.selectedMajorChildIndex],
    categories: visibleCategories,
  };
}

function getSubjectStatusTag(status) {
  return `<span class="tag ${status === "\u542f\u7528" ? "success" : "warning"}">${escapeHtml(status)}</span>`;
}

function pageHero(title, desc, actions = "") {
  return `
    <div class="breadcrumbs">${state.portal === "system" ? "\u7cfb\u7edf\u7aef" : "\u5b66\u6821\u7aef"} / ${escapeHtml(title)}</div>
    <div class="page-hero">
      <div>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(desc)}</p>
      </div>
      <div class="hero-actions">${actions}</div>
    </div>
  `;
}

function renderStats() {
  return `
    <div class="stats-grid">
      ${subjectStats.map((item) => `
        <div class="stat-card">
          <strong>${escapeHtml(item.value)}</strong>
          <span>${escapeHtml(item.label)}</span>
        </div>
      `).join("")}
    </div>
  `;
}

function cloneTree(list) {
  return JSON.parse(JSON.stringify(list));
}

function getCurrentChapterTree() {
  if (!textbookDirectory[state.selectedTextbookName]) {
    textbookDirectory[state.selectedTextbookName] = [];
  }
  return textbookDirectory[state.selectedTextbookName];
}

function flattenChapterMatches(nodes, keyword, acc = []) {
  nodes.forEach((node) => {
    if (node.title.includes(keyword)) acc.push(node.id);
    if (node.children?.length) flattenChapterMatches(node.children, keyword, acc);
  });
  return acc;
}

function flattenKnowledgeMatches(nodes, keyword, acc = []) {
  nodes.forEach((node) => {
    if (node.name.includes(keyword)) acc.push(node.id);
    if (node.children?.length) flattenKnowledgeMatches(node.children, keyword, acc);
  });
  return acc;
}

function findChapterSiblings(nodes, id) {
  for (let i = 0; i < nodes.length; i += 1) {
    if (nodes[i].id === id) return { siblings: nodes, index: i, node: nodes[i] };
    if (nodes[i].children?.length) {
      const child = findChapterSiblings(nodes[i].children, id);
      if (child) return child;
    }
  }
  return null;
}

function removeChapterNode(nodes, id) {
  const idx = nodes.findIndex((node) => node.id === id);
  if (idx >= 0) return nodes.splice(idx, 1)[0];
  for (const node of nodes) {
    if (node.children?.length) {
      const removed = removeChapterNode(node.children, id);
      if (removed) return removed;
    }
  }
  return null;
}

function findChapterNode(nodes, id) {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children?.length) {
      const child = findChapterNode(node.children, id);
      if (child) return child;
    }
  }
  return null;
}

function isChapterCollapsed(id) {
  return state.chapterCollapsedIds.includes(id);
}

function toggleChapterCollapsed(id) {
  if (state.chapterCollapsedIds.includes(id)) {
    state.chapterCollapsedIds = state.chapterCollapsedIds.filter((item) => item !== id);
  } else {
    state.chapterCollapsedIds = [...state.chapterCollapsedIds, id];
  }
}

function moveTagGroup(index, direction) {
  const swap = index + direction;
  if (swap < 0 || swap >= tagGroups.length) return;
  [tagGroups[index], tagGroups[swap]] = [tagGroups[swap], tagGroups[index]];
  state.selectedTagGroupIndex = swap;
}

function openModal(modal) {
  state.modal = modal;
  render();
}

function closeModal() {
  state.modal = null;
  render();
}

function getAllSubjectOptions() {
  return [
    ...new Set([
      ...publicSubjects.map((item) => item.name),
      ...majorCategories.flatMap((category) => category.majors.flatMap((major) => major.courses.map((course) => course.name))),
    ]),
  ];
}

function removeKnowledgeNode(nodes, id) {
  const idx = nodes.findIndex((node) => node.id === id);
  if (idx >= 0) return nodes.splice(idx, 1)[0];
  for (const node of nodes) {
    if (node.children?.length) {
      const removed = removeKnowledgeNode(node.children, id);
      if (removed) return removed;
    }
  }
  return null;
}

function findKnowledgeNode(nodes, id) {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children?.length) {
      const child = findKnowledgeNode(node.children, id);
      if (child) return child;
    }
  }
  return null;
}

function renderChapterTree(nodes, depth = 0) {
  const selectedId = state.chapterSearchResults[state.chapterSearchIndex] || "";
  return nodes.map((node) => `
    <div class="chapter-node ${selectedId === node.id ? "chapter-node-highlight" : ""}" style="margin-left:${depth * 18}px;">
      <div class="chapter-node-main">
        <div class="chapter-title-wrap ${node.children?.length ? "chapter-title-toggle" : ""}" ${node.children?.length ? `data-action="chapter-toggle" data-id="${node.id}"` : ""}>
          ${node.children?.length ? `<button class="chapter-fold-btn" data-action="chapter-toggle" data-id="${node.id}" title="${isChapterCollapsed(node.id) && !state.chapterSearchTerm ? "\u5c55\u5f00" : "\u6536\u8d77"}">${isChapterCollapsed(node.id) && !state.chapterSearchTerm ? ">" : "v"}</button>` : `<span class="chapter-fold-spacer"></span>`}
          <strong class="chapter-title">${escapeHtml(node.title)}</strong>
        </div>
        <div class="chapter-actions">
          <button class="icon-btn chapter-icon-btn" data-action="chapter-up" data-id="${node.id}" title="\u4e0a\u79fb">&#8593;</button>
          <button class="icon-btn chapter-icon-btn" data-action="chapter-down" data-id="${node.id}" title="\u4e0b\u79fb">&#8595;</button>
          <button class="icon-btn chapter-icon-btn" data-action="chapter-add-child" data-id="${node.id}" title="\u65b0\u589e\u4e0b\u7ea7">+</button>
          <button class="icon-btn chapter-icon-btn" data-action="chapter-edit" data-id="${node.id}" title="\u7f16\u8f91">&#9998;</button>
          <button class="icon-btn chapter-icon-btn danger" data-action="chapter-delete" data-id="${node.id}" title="\u5220\u9664">&#128465;</button>
        </div>
      </div>
      ${(node.children?.length && (!isChapterCollapsed(node.id) || !!state.chapterSearchTerm)) ? `<div class="chapter-children">${renderChapterTree(node.children, depth + 1)}</div>` : ""}
    </div>
  `).join("");
}

function getCurrentKnowledgeTree() {
  return knowledgeTrees[state.selectedKnowledgeSubject] || [];
}

function renderKnowledgeTree(nodes, depth = 0) {
  const selectedId = state.knowledgeSearchResults[state.knowledgeSearchIndex] || "";
  return nodes.map((node) => `
    <div class="chapter-node ${selectedId === node.id ? "chapter-node-highlight" : ""}" style="margin-left:${depth * 18}px;">
      <div class="chapter-node-main">
        <strong class="chapter-title">${escapeHtml(node.name)}</strong>
        <div class="chapter-actions">
          <button class="icon-btn chapter-icon-btn" data-action="knowledge-add-child" data-id="${node.id}" title="\u65b0\u589e\u4e0b\u7ea7">+</button>
          <button class="icon-btn chapter-icon-btn" data-action="knowledge-edit" data-id="${node.id}" title="\u7f16\u8f91">&#9998;</button>
          <button class="icon-btn chapter-icon-btn danger" data-action="knowledge-delete" data-id="${node.id}" title="\u5220\u9664">&#128465;</button>
        </div>
      </div>
      ${node.children?.length ? `<div class="chapter-children">${renderKnowledgeTree(node.children, depth + 1)}</div>` : ""}
    </div>
  `).join("");
}

function renderKnowledgeGraph() {
  const graph = knowledgeGraphs[state.selectedKnowledgeSubject];
  if (!graph) return `<div class="empty">\u5f53\u524d\u79d1\u76ee\u6682\u65e0\u56fe\u8c31\u6570\u636e</div>`;
  const nodeMap = Object.fromEntries(graph.nodes.map((node) => [node.id, node]));
  const currentNode = graph.nodes.find((node) => node.id === state.selectedGraphNodeId) || graph.nodes[0];
  return `
    <svg class="graph-canvas" viewBox="0 0 760 460">
      ${graph.edges.map(([from, to]) => {
        const a = nodeMap[from];
        const b = nodeMap[to];
        return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#b7d0ff" stroke-width="2" />`;
      }).join("")}
      ${graph.nodes.map((node) => `
        <g class="graph-node ${state.selectedGraphNodeId === node.id ? "graph-node-selected" : ""}" data-action="graph-select" data-id="${node.id}" transform="translate(${node.x},${node.y})">
          <circle r="${node.root ? 40 : 28}" fill="${node.color}" />
          <text text-anchor="middle" dy="5" fill="#fff" font-size="${node.root ? 16 : 12}" font-weight="700">${escapeHtml(node.label)}</text>
        </g>
      `).join("")}
    </svg>
    <div class="graph-actions">
      <span class="tag primary">\u5f53\u524d\u8282\u70b9\uff1a${escapeHtml(currentNode?.label || "")}</span>
    </div>
  `;
}

function renderSubjectsPage() {
  const keyword = normalizeKeyword(state.subjectKeyword);
  const leftKeyword = normalizeKeyword(state.subjectLeftKeyword);
  const { category: currentCategory, major: currentMajor, categories: visibleCategories } = ensureVisibleMajorSelection();
  const currentCourses = (currentMajor?.courses || []).filter((item) => {
    if (!matchesStatus(item.status, state.subjectStatus)) return false;
    if (keyword && !item.name.includes(keyword)) return false;
    return true;
  });
  const publicRows = publicSubjects.filter((item) => {
    if (!matchesStatus(item.status, state.subjectStatus)) return false;
    if (keyword && !item.name.includes(keyword)) return false;
    return true;
  });
  return `
    ${pageHero("\u79d1\u76ee\u7ba1\u7406", "", `
      <button class="ghost-btn" data-action="subject-import">\u5bfc\u5165\u79d1\u76ee</button>
    `)}
    <div class="layout-grid">
      <section class="card section">
        <div class="subject-tab-row">
          <div class="inline-list">
            <button class="${state.subjectTab === "public" ? "primary-btn" : "ghost-btn"}" data-action="subject-tab" data-tab="public">\u516c\u5171\u8bfe</button>
            <button class="${state.subjectTab === "major" ? "primary-btn" : "ghost-btn"}" data-action="subject-tab" data-tab="major">\u4e13\u4e1a\u8bfe</button>
          </div>
          ${state.subjectTab === "public" ? `<button class="primary-btn" data-action="subject-create-public">\u65b0\u589e\u79d1\u76ee</button>` : ``}
        </div>
        ${
          state.subjectTab === "public"
            ? `
              <div class="subject-filter-bar">
                <input class="chapter-search-input" value="${escapeHtml(state.subjectKeyword)}" placeholder="\u641c\u7d22\u79d1\u76ee\u540d\u79f0" data-action="subject-keyword-input" />
                <select class="subject-select" data-action="subject-status-change">
                  ${["\u5168\u90e8", "\u542f\u7528", "\u505c\u7528"].map((item) => `<option value="${item}" ${state.subjectStatus === item ? "selected" : ""}>${item}</option>`).join("")}
                </select>
              </div>
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>\u79d1\u76ee\u540d\u79f0</th>
                      <th>\u72b6\u6001</th>
                      <th>\u6559\u6750\u6570</th>
                      <th>\u77e5\u8bc6\u70b9\u6570</th>
                      <th>\u64cd\u4f5c</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${publicRows
                      .map((item) => `
                        <tr>
                          <td>${escapeHtml(item.name)}</td>
                          <td>${getSubjectStatusTag(item.status)}</td>
                          <td>${item.textbooks}</td>
                          <td>${item.knowledge}</td>
                          <td>
                            <div class="table-actions">
                              <button class="mini-btn" data-action="subject-edit-public" data-name="${escapeHtml(item.name)}">\u7f16\u8f91</button>
                              <button class="mini-btn" data-action="subject-toggle-public" data-name="${escapeHtml(item.name)}">${item.status === "\u542f\u7528" ? "\u505c\u7528" : "\u542f\u7528"}</button>
                              <button class="mini-btn danger-mini" data-action="subject-delete-public" data-name="${escapeHtml(item.name)}">\u5220\u9664</button>
                            </div>
                          </td>
                        </tr>
                      `).join("")}
                  </tbody>
                </table>
              </div>
            `
            : `
              <div class="subject-page-grid">
                <div class="subject-left-pane">
                  <div class="subject-pane-head">
                    <div>
                      <h2>\u6280\u8003\u5927\u7c7b\u4e0e\u4e13\u4e1a</h2>
                    </div>
                    <button class="primary-btn" data-action="subject-add-category">\u65b0\u589e\u5927\u7c7b</button>
                  </div>
                  <div class="subject-left-search">
                    <input class="chapter-search-input" value="${escapeHtml(state.subjectLeftKeyword)}" placeholder="\u641c\u7d22\u6280\u8003\u5927\u7c7b\u6216\u4e13\u4e1a" data-action="subject-left-keyword-input" />
                  </div>
                  <div class="list-stack">
                    ${visibleCategories
                      .filter((item) => {
                        if (!leftKeyword) return true;
                        return item.name.includes(leftKeyword) || item.majors.some((major) => major.name.includes(leftKeyword));
                      })
                      .map((item) => {
                        const leftMajors = item.majors.filter((major) => {
                          if (state.subjectMajorFilter !== "\u5168\u90e8" && major.name !== state.subjectMajorFilter) return false;
                          if (!matchesStatus(major.status, state.subjectStatus)) return false;
                          if (!leftKeyword) return true;
                          return item.name.includes(leftKeyword) || major.name.includes(leftKeyword);
                        });
                        return `
                          <div class="subject-category-card ${state.selectedMajorIndex === item.__categoryIndex ? "active" : ""}">
                            <div class="subject-category-head" data-action="select-major" data-index="${item.__categoryIndex}">
                              <div class="subject-level-main">
                                <strong>${escapeHtml(item.name)}</strong>
                                <span class="muted">\u4e0b\u5c5e\u4e13\u4e1a ${leftMajors.length}\u4e2a</span>
                              </div>
                              <div class="subject-inline-actions subject-category-actions">
                                <button class="icon-btn" data-action="subject-add-major" data-category-index="${item.__categoryIndex}" title="\u65b0\u589e\u4e13\u4e1a">+</button>
                                <button class="icon-btn" data-action="subject-edit-category" data-index="${item.__categoryIndex}" title="\u7f16\u8f91">&#9998;</button>
                                <button class="icon-btn danger" data-action="subject-delete-category" data-index="${item.__categoryIndex}" title="\u5220\u9664">&#128465;</button>
                              </div>
                            </div>
                            <div class="subject-major-stack">
                              ${leftMajors.length ? leftMajors.map((major) => `
                                <div class="subject-major-card ${(state.selectedMajorIndex === item.__categoryIndex && state.selectedMajorChildIndex === major.__majorIndex) ? "active" : ""}" data-action="select-major-child" data-category-index="${item.__categoryIndex}" data-child-index="${major.__majorIndex}">
                                  <div class="subject-major-accent"></div>
                                <div class="subject-level-main">
                                  <strong>${escapeHtml(major.name)}</strong>
                                  <div class="muted" style="margin-top:6px;">\u79d1\u76ee ${major.courses.length} \u95e8</div>
                                </div>
                                <div class="subject-inline-actions">
                                  <button class="icon-btn" data-action="subject-edit-major" data-category-index="${item.__categoryIndex}" data-child-index="${major.__majorIndex}" title="\u7f16\u8f91">&#9998;</button>
                                  <button class="icon-btn danger" data-action="subject-delete-major" data-category-index="${item.__categoryIndex}" data-child-index="${major.__majorIndex}" title="\u5220\u9664">&#128465;</button>
                                </div>
                                </div>
                              `).join("") : `<div class="empty">\u5f53\u524d\u5927\u7c7b\u6682\u65e0\u4e13\u4e1a</div>`}
                            </div>
                          </div>
                        `;
                      }).join("") || `<div class="empty">\u6682\u65e0\u5339\u914d\u7684\u5927\u7c7b\u6216\u4e13\u4e1a</div>`}
                  </div>
                </div>
                <div class="subject-right-pane card">
                  <div class="section-head" style="margin-bottom:14px;padding:18px 18px 0;">
                    <div>
                      <h2 style="font-size:22px;margin:0;">${currentCategory && currentMajor ? `${escapeHtml(currentCategory.name)} / ${escapeHtml(currentMajor.name)} \u79d1\u76ee` : "\u79d1\u76ee\u5217\u8868"}</h2>
                    </div>
                    ${currentCategory && currentMajor ? `<button class="primary-btn" data-action="subject-create-major">\u65b0\u589e\u79d1\u76ee</button>` : ``}
                  </div>
                  <div style="padding:0 18px 18px;">
                    <div class="subject-right-filter">
                      <input class="chapter-search-input" value="${escapeHtml(state.subjectKeyword)}" placeholder="\u641c\u7d22\u79d1\u76ee\u540d\u79f0" data-action="subject-keyword-input" />
                      <select class="subject-select" data-action="subject-status-change">
                        ${["\u5168\u90e8", "\u542f\u7528", "\u505c\u7528"].map((item) => `<option value="${item}" ${state.subjectStatus === item ? "selected" : ""}>${item}</option>`).join("")}
                      </select>
                    </div>
                    <div class="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>\u79d1\u76ee\u540d\u79f0</th>
                            <th>\u72b6\u6001</th>
                            <th>\u6559\u6750\u6570</th>
                            <th>\u77e5\u8bc6\u70b9\u6570</th>
                            <th>\u64cd\u4f5c</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${currentCourses.length ? currentCourses.map((item) => `
                            <tr>
                              <td>${escapeHtml(item.name)}</td>
                              <td>${getSubjectStatusTag(item.status)}</td>
                              <td>${item.textbooks}</td>
                              <td>${item.knowledge}</td>
                              <td>
                                <div class="table-actions">
                                  <button class="mini-btn" data-action="subject-edit-major-course" data-name="${escapeHtml(item.name)}">\u7f16\u8f91</button>
                                  <button class="mini-btn" data-action="subject-toggle-major-course" data-name="${escapeHtml(item.name)}">${item.status === "\u542f\u7528" ? "\u505c\u7528" : "\u542f\u7528"}</button>
                                  <button class="mini-btn danger-mini" data-action="subject-delete-major-course" data-name="${escapeHtml(item.name)}">\u5220\u9664</button>
                                </div>
                              </td>
                            </tr>
                          `).join("") : `<tr><td colspan="5" class="empty">\u6682\u65e0\u5339\u914d\u79d1\u76ee</td></tr>`}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            `
        }
      </section>
    </div>
  `;
}

function findPublicSubject(name) {
  return publicSubjects.find((item) => item.name === name);
}

function findCurrentCourse(name) {
  const major = getSelectedMajor();
  return major?.courses.find((item) => item.name === name) || null;
}

function promptRequired(message, defaultValue = "") {
  const next = window.prompt(message, defaultValue);
  if (next === null) return null;
  const trimmed = next.trim();
  if (!trimmed) {
    window.alert("\u8bf7\u8f93\u5165\u5185\u5bb9\u540e\u518d\u4fdd\u5b58\u3002");
    return null;
  }
  return trimmed;
}

function createPublicSubject() {
  const name = promptRequired("\u8bf7\u8f93\u5165\u79d1\u76ee\u540d\u79f0");
  if (!name) return;
  publicSubjects.unshift({ name, status: "\u542f\u7528", textbooks: 0, knowledge: 0 });
  state.subjectKeyword = "";
  render();
}

function editPublicSubject(name) {
  const subject = findPublicSubject(name);
  if (!subject) return;
  const next = promptRequired("\u7f16\u8f91\u79d1\u76ee\u540d\u79f0", subject.name);
  if (!next) return;
  subject.name = next;
  render();
}

function togglePublicSubject(name) {
  const subject = findPublicSubject(name);
  if (!subject) return;
  subject.status = subject.status === "\u542f\u7528" ? "\u505c\u7528" : "\u542f\u7528";
  render();
}

function deletePublicSubject(name) {
  const index = publicSubjects.findIndex((item) => item.name === name);
  if (index < 0) return;
  if (!window.confirm(`\u786e\u8ba4\u5220\u9664\u79d1\u76ee\u300c${name}\u300d\u5417\uff1f`)) return;
  publicSubjects.splice(index, 1);
  render();
}

function addMajorCategory() {
  const name = promptRequired("\u65b0\u589e\u6280\u8003\u5927\u7c7b");
  if (!name) return;
  majorCategories.push({ name, majors: [] });
  syncSelectedMajor(majorCategories.length - 1, 0);
  render();
}

function editMajorCategory(categoryIndex) {
  const category = majorCategories[categoryIndex];
  if (!category) return;
  const next = promptRequired("\u7f16\u8f91\u6280\u8003\u5927\u7c7b", category.name);
  if (!next) return;
  category.name = next;
  render();
}

function deleteMajorCategory(categoryIndex) {
  const category = majorCategories[categoryIndex];
  if (!category) return;
  if (!window.confirm(`\u786e\u8ba4\u5220\u9664\u5927\u7c7b\u300c${category.name}\u300d\u5417\uff1f`)) return;
  majorCategories.splice(categoryIndex, 1);
  syncSelectedMajor(Math.max(0, categoryIndex - 1), 0);
  render();
}

function addMajor(categoryIndex) {
  const category = majorCategories[categoryIndex];
  if (!category) return;
  const name = promptRequired(`\u5728\u300c${category.name}\u300d\u4e0b\u65b0\u589e\u4e13\u4e1a`);
  if (!name) return;
  category.majors.push({ name, status: "\u542f\u7528", courses: [] });
  syncSelectedMajor(categoryIndex, category.majors.length - 1);
  render();
}

function editMajor(categoryIndex, childIndex) {
  const major = majorCategories[categoryIndex]?.majors[childIndex];
  if (!major) return;
  const next = promptRequired("\u7f16\u8f91\u4e13\u4e1a\u540d\u79f0", major.name);
  if (!next) return;
  major.name = next;
  render();
}

function deleteMajor(categoryIndex, childIndex) {
  const category = majorCategories[categoryIndex];
  const major = category?.majors[childIndex];
  if (!category || !major) return;
  if (!window.confirm(`\u786e\u8ba4\u5220\u9664\u4e13\u4e1a\u300c${major.name}\u300d\u5417\uff1f`)) return;
  category.majors.splice(childIndex, 1);
  syncSelectedMajor(categoryIndex, Math.max(0, childIndex - 1));
  render();
}

function createMajorCourse() {
  const major = getSelectedMajor();
  if (!major) return;
  const name = promptRequired(`\u5728\u300c${major.name}\u300d\u4e0b\u65b0\u589e\u79d1\u76ee`);
  if (!name) return;
  major.courses.unshift({ name, status: "\u542f\u7528", textbooks: 0, knowledge: 0 });
  render();
}

function editMajorCourse(name) {
  const course = findCurrentCourse(name);
  if (!course) return;
  const next = promptRequired("\u7f16\u8f91\u79d1\u76ee\u540d\u79f0", course.name);
  if (!next) return;
  course.name = next;
  render();
}

function toggleMajorCourse(name) {
  const course = findCurrentCourse(name);
  if (!course) return;
  course.status = course.status === "\u542f\u7528" ? "\u505c\u7528" : "\u542f\u7528";
  render();
}

function deleteMajorCourse(name) {
  const major = getSelectedMajor();
  if (!major) return;
  const index = major.courses.findIndex((item) => item.name === name);
  if (index < 0) return;
  if (!window.confirm(`\u786e\u8ba4\u5220\u9664\u79d1\u76ee\u300c${name}\u300d\u5417\uff1f`)) return;
  major.courses.splice(index, 1);
  render();
}

function deleteTextbook(name) {
  const index = textbooks.findIndex((item) => item.name === name);
  if (index < 0) return;
  if (!window.confirm(`\u786e\u8ba4\u5220\u9664\u6559\u6750\u300c${name}\u300d\u5417\uff1f`)) return;
  textbooks.splice(index, 1);
  if (state.selectedTextbookName === name) {
    state.selectedTextbookName = textbooks[0]?.name || "";
  }
  render();
}

function serializeGraphForEditor(subject) {
  const graph = knowledgeGraphs[subject];
  return JSON.stringify({ subject, graph }).replace(/<\/script/gi, "<\\/script");
}

function openGraphEditorWindow() {
  const payload = serializeGraphForEditor(state.selectedKnowledgeSubject);
  const popup = window.open("", "_blank");
  if (!popup) {
    window.alert("\u6d4f\u89c8\u5668\u62e6\u622a\u4e86\u65b0\u6807\u7b7e\u9875\uff0c\u8bf7\u5141\u8bb8\u5f39\u51fa\u540e\u518d\u8bd5\u3002");
    return;
  }
  popup.document.write(`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>知识图谱画布操作</title>
  <style>
    :root {
      --bg:#eef5ff; --panel:#ffffff; --line:#d7e5ff; --text:#1f3150; --muted:#7083a5; --primary:#1764ff; --danger:#ef6b6b;
    }
    * { box-sizing:border-box; }
    body { margin:0; font-family:"PingFang SC","Noto Sans SC",-apple-system,BlinkMacSystemFont,sans-serif; color:var(--text);
      background:linear-gradient(180deg,#f9fbff 0%,#edf4ff 100%); }
    .editor-shell { display:grid; grid-template-rows:auto 1fr; min-height:100vh; }
    .editor-topbar { display:flex; justify-content:space-between; align-items:center; gap:16px; padding:18px 24px;
      background:rgba(255,255,255,.85); border-bottom:1px solid rgba(23,100,255,.1); backdrop-filter: blur(18px); }
    .editor-topbar h1 { margin:0; font-size:24px; }
    .editor-topbar p { margin:6px 0 0; color:var(--muted); }
    .editor-actions { display:flex; gap:10px; align-items:center; }
    button { font:inherit; cursor:pointer; border:1px solid var(--line); background:#fff; color:var(--text); border-radius:14px; height:40px; padding:0 16px; }
    .primary { color:#fff; background:linear-gradient(135deg,#458dff,#1764ff); border-color:transparent; }
    .danger { color:var(--danger); }
    .editor-main { padding:22px; }
    .canvas-wrap { background:rgba(255,255,255,.92); border:1px solid rgba(23,100,255,.1); border-radius:24px; box-shadow:0 12px 28px rgba(22,100,255,.10); padding:18px; }
    .graph-note { display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:14px; color:var(--muted); }
    .graph-note strong { color:var(--primary); }
    svg { width:100%; min-height:760px; border-radius:20px; background:
      radial-gradient(circle at top left, rgba(47,115,255,0.08), transparent 24%),
      linear-gradient(180deg, rgba(248,251,255,0.98), rgba(240,246,255,0.96)); border:1px solid var(--line); }
    .node { cursor:pointer; }
    .node.selected circle { stroke:#133ea8; stroke-width:4; }
    .floating-bar { position:fixed; right:24px; bottom:24px; display:flex; gap:10px; padding:14px; border-radius:18px;
      background:rgba(255,255,255,.96); border:1px solid rgba(23,100,255,.12); box-shadow:0 16px 34px rgba(22,100,255,.14);}
    .toast { position:fixed; top:20px; right:20px; padding:12px 16px; border-radius:14px; background:#1f3150; color:#fff; opacity:0; transform:translateY(-6px); transition:all .2s ease; }
    .toast.show { opacity:1; transform:translateY(0); }
  </style>
</head>
<body>
  <div class="editor-shell">
    <header class="editor-topbar">
      <div>
        <h1>知识图谱画布操作</h1>
        <p>点击节点可新增子节点 / 编辑节点 / 删除节点；双击节点可快速编辑节点名称。</p>
      </div>
      <div class="editor-actions">
        <button onclick="window.close()">关闭页面</button>
      </div>
    </header>
    <main class="editor-main">
      <div class="canvas-wrap">
        <div class="graph-note">
          <span>当前科目：<strong id="subjectName"></strong></span>
          <span id="selectedName">当前节点：-</span>
        </div>
        <svg id="graphCanvas" viewBox="0 0 980 760"></svg>
      </div>
    </main>
  </div>
  <div class="floating-bar">
    <button class="primary" id="addChildBtn">新增子节点</button>
    <button id="editBtn">修改名称</button>
    <button class="danger" id="deleteBtn">删除节点</button>
  </div>
  <div class="toast" id="toast"></div>
  <script>
    const payload = ${payload};
    const subject = payload.subject;
    const graph = payload.graph;
    let selectedNodeId = graph.nodes[0]?.id || "";
    const svg = document.getElementById("graphCanvas");
    const subjectNameEl = document.getElementById("subjectName");
    const selectedNameEl = document.getElementById("selectedName");
    const toastEl = document.getElementById("toast");
    subjectNameEl.textContent = subject;

    function showToast(text) {
      toastEl.textContent = text;
      toastEl.classList.add("show");
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1500);
    }

    function getNode(id) { return graph.nodes.find((item) => item.id === id); }
    function getNodeMap() { return Object.fromEntries(graph.nodes.map((item) => [item.id, item])); }

    function render() {
      const map = getNodeMap();
      selectedNameEl.textContent = "当前节点：" + (getNode(selectedNodeId)?.label || "-");
      svg.innerHTML = graph.edges.map(([from, to]) => {
        const a = map[from]; const b = map[to];
        if (!a || !b) return "";
        return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="#b7d0ff" stroke-width="2"></line>';
      }).join("") + graph.nodes.map((node) => {
        const selected = selectedNodeId === node.id ? "selected" : "";
        const r = node.root ? 42 : 30;
        const fz = node.root ? 18 : 13;
        return '<g class="node ' + selected + '" data-id="' + node.id + '" transform="translate(' + node.x + ',' + node.y + ')">' +
          '<circle r="' + r + '" fill="' + node.color + '"></circle>' +
          '<text text-anchor="middle" dy="5" fill="#fff" font-size="' + fz + '" font-weight="700">' + escapeHtml(node.label) + '</text>' +
        '</g>';
      }).join("");
      svg.querySelectorAll(".node").forEach((el) => {
        el.addEventListener("click", () => { selectedNodeId = el.dataset.id; render(); });
        el.addEventListener("dblclick", () => editNode(true));
      });
    }

    function escapeHtml(value) {
      return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    function addChild() {
      const parent = getNode(selectedNodeId);
      if (!parent) return;
      const next = window.prompt("新增子节点", "");
      if (!next || !next.trim()) return;
      const id = "kg-" + Date.now();
      graph.nodes.push({
        id,
        label: next.trim(),
        x: parent.x + 96,
        y: parent.y + 72,
        color: parent.color === "#2f73ff" ? "#7e9bff" : parent.color,
      });
      graph.edges.push([parent.id, id]);
      selectedNodeId = id;
      render();
      showToast("已新增子节点");
    }

    function editNode(fromDblClick = false) {
      const node = getNode(selectedNodeId);
      if (!node) return;
      const next = window.prompt(fromDblClick ? "快速编辑节点名称" : "修改节点名称", node.label);
      if (!next || !next.trim()) return;
      node.label = next.trim();
      render();
      showToast("已更新节点名称");
    }

    function deleteNode() {
      if (!selectedNodeId || selectedNodeId === "kg-root") {
        window.alert("中心节点不支持删除。");
        return;
      }
      const node = getNode(selectedNodeId);
      if (!node) return;
      if (!window.confirm('确认删除节点“' + node.label + '”吗？')) return;
      graph.nodes = graph.nodes.filter((item) => item.id !== selectedNodeId);
      graph.edges = graph.edges.filter(([from, to]) => from !== selectedNodeId && to !== selectedNodeId);
      selectedNodeId = "kg-root";
      render();
      showToast("已删除节点");
    }

    document.getElementById("addChildBtn").addEventListener("click", addChild);
    document.getElementById("editBtn").addEventListener("click", () => editNode(false));
    document.getElementById("deleteBtn").addEventListener("click", deleteNode);
    render();
  <\/script>
</body>
</html>`);
  popup.document.close();
}

function renderTextbooksPage() {
  const currentTextbooks = textbooks;
  const subjectTextbooks = currentTextbooks.filter((item) => item.subject === state.selectedTextbookSubject);
  const chapterMatches = state.chapterSearchResults;
  const chapterCounter = state.chapterSearchTerm
    ? `共 ${chapterMatches.length} 个，当前 ${chapterMatches.length ? state.chapterSearchIndex + 1 : 0}/${chapterMatches.length}`
    : "";
  return `
    ${pageHero("\u6559\u6750\u7ba1\u7406", "", state.textbookView === "list" ? `
      <button class="ghost-btn">\u5bfc\u5165\u6559\u6750</button>
      <button class="primary-btn" data-action="open-textbook-create">\u65b0\u589e\u6559\u6750</button>
    ` : ``)}
    ${
      state.textbookView === "list"
        ? `
          <section class="card section">
            <div class="section-head">
              <div>
                <h2>\u6559\u6750\u5217\u8868</h2>
              </div>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>\u6559\u6750\u540d\u79f0</th>
                    <th>\u6240\u5c5e\u8bfe\u7a0b</th>
                    <th>\u7248\u672c\u4fe1\u606f</th>
                    <th>\u72b6\u6001</th>
                    <th>\u64cd\u4f5c</th>
                  </tr>
                </thead>
                <tbody>
                  ${currentTextbooks.map((item) => `
                    <tr>
                      <td>${escapeHtml(item.name)}</td>
                      <td>${escapeHtml(item.subject)}</td>
                      <td>${escapeHtml(item.version)}</td>
                      <td>${getSubjectStatusTag(item.status)}</td>
                      <td>
                        <div class="table-actions">
                          <button class="mini-btn" data-action="open-chapter-page" data-subject="${escapeHtml(item.subject)}" data-name="${escapeHtml(item.name)}">\u7ae0\u8282\u7ba1\u7406</button>
                          <button class="mini-btn" data-action="open-textbook-edit" data-name="${escapeHtml(item.name)}">\u7f16\u8f91</button>
                          <button class="mini-btn danger-mini" data-action="delete-textbook" data-name="${escapeHtml(item.name)}">\u5220\u9664</button>
                        </div>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </section>
        `
        : `
          <div class="split-layout textbook-detail-layout">
            <section class="card section">
              <div class="section-head">
                <div>
                  <h2>\u5f53\u524d\u8bfe\u7a0b\uff1a${escapeHtml(state.selectedTextbookSubject)}</h2>
                </div>
              </div>
              <div class="textbook-version-list">
                ${subjectTextbooks.map((item) => `
                  <div class="textbook-version-card ${state.selectedTextbookName === item.name ? "active" : ""}" data-action="select-textbook" data-subject="${item.subject}" data-name="${item.name}">
                    <strong>${escapeHtml(item.name)}</strong>
                    <div class="muted" style="margin-top:8px;">${escapeHtml(item.version)}</div>
                  </div>
                `).join("")}
              </div>
            </section>
            <section class="card section">
              <div class="section-head">
                <div>
                  <h2>\u7ae0\u8282\u7ba1\u7406</h2>
                  <p>\u5f53\u524d\u6559\u6750\uff1a${escapeHtml(state.selectedTextbookName)}</p>
                </div>
              </div>
              <div class="chapter-toolbar">
                <div class="chapter-search-bar">
                  <input class="chapter-search-input" value="${escapeHtml(state.chapterSearchTerm)}" placeholder="\u641c\u7d22\u7ae0\u8282\u5e76\u5feb\u901f\u5b9a\u4f4d" data-action="chapter-search-input" />
                  <button class="ghost-btn" data-action="chapter-search-run">\u641c\u7d22</button>
                  ${state.chapterSearchTerm ? `
                    <div class="chapter-search-panel">
                      <span class="chapter-search-meta">${chapterCounter}</span>
                      <div class="chapter-search-switcher">
                        <button class="icon-btn chapter-icon-btn" data-action="chapter-search-prev" title="\u4e0a\u4e00\u4e2a">&#8593;</button>
                        <button class="icon-btn chapter-icon-btn" data-action="chapter-search-next" title="\u4e0b\u4e00\u4e2a">&#8595;</button>
                      </div>
                    </div>
                  ` : ""}
                </div>
                <div class="card-actions">
                  <button class="ghost-btn" data-action="import-chapter">\u5bfc\u5165\u7ae0\u8282</button>
                  <button class="primary-btn" data-action="create-root-chapter">\u65b0\u589e\u7ae0\u8282</button>
                </div>
              </div>
              <div class="tree-list chapter-tree-list">
                ${renderChapterTree(getCurrentChapterTree())}
              </div>
            </section>
          </div>
        `
    }
  `;
}

function renderKnowledgePage() {
  const knowledgeMatches = state.knowledgeSearchResults;
  const knowledgeCounter = state.knowledgeSearchTerm
    ? `共 ${knowledgeMatches.length} 个，当前 ${knowledgeMatches.length ? state.knowledgeSearchIndex + 1 : 0}/${knowledgeMatches.length}`
    : "";
  const visibleSubjects = knowledgeSubjects.filter((item) => !state.knowledgeSubjectKeyword || item.name.includes(state.knowledgeSubjectKeyword));
  return `
    ${pageHero("\u77e5\u8bc6\u70b9\u7ba1\u7406", "", ``)}
    <div class="split-layout">
      <section class="card section">
        <div class="section-head">
          <div>
            <h2>\u79d1\u76ee\u5217\u8868</h2>
          </div>
        </div>
        <div class="subject-left-search">
          <input class="chapter-search-input" value="${escapeHtml(state.knowledgeSubjectKeyword)}" placeholder="\u641c\u7d22\u79d1\u76ee" data-action="knowledge-subject-input" />
        </div>
        <div class="list-stack">
          ${visibleSubjects.map((item) => `
            <div class="select-card ${state.selectedKnowledgeSubject === item.name ? "active" : ""}" data-action="select-knowledge-subject" data-name="${item.name}">
              <strong>${escapeHtml(item.name)}</strong>
              <div class="muted" style="margin-top:10px;">${item.count} \u4e2a\u77e5\u8bc6\u70b9</div>
            </div>
          `).join("") || `<div class="empty">\u6682\u65e0\u5339\u914d\u79d1\u76ee</div>`}
        </div>
      </section>
      <section class="card section">
        <div class="section-head">
          <div>
            <h2>${escapeHtml(state.selectedKnowledgeSubject)}\u77e5\u8bc6\u70b9</h2>
          </div>
        </div>
        ${
          state.knowledgeView === "graph"
            ? `
              <div class="knowledge-topbar">
                <div class="knowledge-switches">
                  <button class="${state.knowledgeView === "graph" ? "primary-btn" : "ghost-btn"}" data-action="knowledge-view" data-view="graph">\u56fe\u8c31\u89c6\u56fe</button>
                  <button class="${state.knowledgeView === "tree" ? "primary-btn" : "ghost-btn"}" data-action="knowledge-view" data-view="tree">\u6811\u5f62\u89c6\u56fe</button>
                  <button class="ghost-btn" data-action="open-graph-editor">\u753b\u5e03\u64cd\u4f5c</button>
                  <button class="primary-btn">\u65b0\u589e\u77e5\u8bc6\u70b9</button>
                </div>
              </div>
              ${renderKnowledgeGraph()}
            `
            : `
              <div class="knowledge-topbar">
                <div class="chapter-search-bar knowledge-search-inline">
                  <input class="chapter-search-input" value="${escapeHtml(state.knowledgeSearchTerm)}" placeholder="\u641c\u7d22\u77e5\u8bc6\u70b9\u5e76\u5feb\u901f\u5b9a\u4f4d" data-action="knowledge-search-input" />
                  <button class="ghost-btn" data-action="knowledge-search-run">\u641c\u7d22</button>
                  ${state.knowledgeSearchTerm ? `
                    <div class="chapter-search-panel">
                      <span class="chapter-search-meta">${knowledgeCounter}</span>
                      <div class="chapter-search-switcher">
                        <button class="icon-btn chapter-icon-btn" data-action="knowledge-search-prev" title="\u4e0a\u4e00\u4e2a">&#8593;</button>
                        <button class="icon-btn chapter-icon-btn" data-action="knowledge-search-next" title="\u4e0b\u4e00\u4e2a">&#8595;</button>
                      </div>
                    </div>
                  ` : ""}
                </div>
                <div class="knowledge-switches">
                  <button class="${state.knowledgeView === "graph" ? "primary-btn" : "ghost-btn"}" data-action="knowledge-view" data-view="graph">\u56fe\u8c31\u89c6\u56fe</button>
                  <button class="${state.knowledgeView === "tree" ? "primary-btn" : "ghost-btn"}" data-action="knowledge-view" data-view="tree">\u6811\u5f62\u89c6\u56fe</button>
                  <button class="primary-btn">\u65b0\u589e\u77e5\u8bc6\u70b9</button>
                </div>
              </div>
              <div class="tree-list">${renderKnowledgeTree(getCurrentKnowledgeTree())}</div>
            `
        }
      </section>
    </div>
  `;
}

function renderTagsPage() {
  const currentGroup = tagGroups[state.selectedTagGroupIndex] || tagGroups[0];
  return `
    ${pageHero("\u7cfb\u7edf\u6807\u7b7e\u7ba1\u7406", "", `
      <button class="ghost-btn">\u5bfc\u5165\u6807\u7b7e</button>
    `)}
    <div class="split-layout">
      <section class="card section">
        <div class="section-head">
          <div>
            <h2>\u6807\u7b7e\u5206\u7c7b</h2>
          </div>
          <button class="primary-btn" data-action="open-tag-group-create">\u65b0\u589e\u6807\u7b7e\u5206\u7c7b</button>
        </div>
        <div class="list-stack">
          ${tagGroups.map((item, index) => `
            <div class="select-card ${state.selectedTagGroupIndex === index ? "active" : ""}" data-action="select-tag-group" data-index="${index}">
              <div class="tag-group-row">
                <strong>${escapeHtml(item.name)}</strong>
                <div class="tag-group-actions">
                  <button class="icon-btn" data-action="move-tag-group-up" data-index="${index}" title="\u4e0a\u79fb">&#8593;</button>
                  <button class="icon-btn" data-action="move-tag-group-down" data-index="${index}" title="\u4e0b\u79fb">&#8595;</button>
                  <button class="icon-btn" data-action="open-tag-group-edit" data-index="${index}" title="\u7f16\u8f91">&#9998;</button>
                  <button class="icon-btn danger" data-action="delete-tag-group" data-index="${index}" title="\u5220\u9664">&#128465;</button>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
      <section class="card section">
        <div class="section-head">
          <div>
            <h2>${escapeHtml(currentGroup.name)}</h2>
          </div>
          <button class="primary-btn" data-action="open-tag-item-create">\u65b0\u589e\u6807\u7b7e\u9879</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>\u6807\u7b7e\u540d\u79f0</th>
                <th>\u6392\u5e8f</th>
                <th>\u5907\u6ce8</th>
                <th>\u64cd\u4f5c</th>
              </tr>
            </thead>
            <tbody>
              ${currentGroup.items.map((item, itemIndex) => `
                <tr>
                  <td>${escapeHtml(item.name)}</td>
                  <td>${item.sort}</td>
                  <td>${escapeHtml(item.remark)}</td>
                  <td>
                    <div class="table-actions">
                      <button class="mini-btn" data-action="open-tag-item-edit" data-index="${itemIndex}">\u4fee\u6539</button>
                      <button class="mini-btn danger-mini" data-action="delete-tag-item" data-index="${itemIndex}">\u5220\u9664</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderQuestionBankPage() {
  const currentSubject = questionSubjects[0];
  const currentTextbook = currentSubject.textbooks[0];
  const leftNodes = state.questionTreeMode === "chapter"
    ? getCurrentChapterTree()
    : getCurrentKnowledgeTree();
  return `
    ${pageHero("\u9898\u5e93\u7ba1\u7406", "", `
      <button class="ghost-btn">\u5bfc\u5165\u8bd5\u9898</button>
      <button class="primary-btn">\u65b0\u589e\u8bd5\u9898</button>
    `)}
    <div class="split-layout question-layout">
      <section class="card section">
        <div class="question-left-head">
          <div class="question-label">\u79d1\u76ee</div>
          <div class="subject-select-card active">${escapeHtml(currentSubject.name)}</div>
          <div class="question-label">\u6559\u6750</div>
          <div class="subject-select-card">${escapeHtml(currentTextbook)}</div>
          <div class="inline-list">
            <button class="${state.questionTreeMode === "chapter" ? "primary-btn" : "ghost-btn"}" data-action="question-tree-mode" data-mode="chapter">\u6309\u7ae0\u8282</button>
            <button class="${state.questionTreeMode === "knowledge" ? "primary-btn" : "ghost-btn"}" data-action="question-tree-mode" data-mode="knowledge">\u6309\u77e5\u8bc6\u70b9</button>
          </div>
        </div>
        <div class="tree-list">
          ${state.questionTreeMode === "chapter" ? renderChapterTree(leftNodes) : renderKnowledgeTree(leftNodes)}
        </div>
      </section>
      <section class="card section">
        <div class="section-head">
          <div>
            <h2>\u9898\u76ee\u5217\u8868</h2>
          </div>
        </div>
        <div class="question-filter-bar">
          <input class="chapter-search-input" placeholder="\u641c\u7d22\u9898\u76ee\u540d\u79f0\u3001\u6807\u7b7e\u7b49\u4fe1\u606f" />
          <select class="subject-select">
            <option>\u5168\u90e8\u96be\u5ea6</option>
            <option>\u57fa\u7840</option>
            <option>\u4e2d\u7b49</option>
            <option>\u63d0\u5347</option>
          </select>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>\u9898\u53f7</th>
                <th>\u9898\u578b</th>
                <th>\u7ae0\u8282</th>
                <th>\u77e5\u8bc6\u70b9</th>
                <th>\u96be\u5ea6</th>
                <th>\u6807\u7b7e</th>
              </tr>
            </thead>
            <tbody>
              ${questionRows.map((item) => `
                <tr>
                  <td>${escapeHtml(item.code)}</td>
                  <td>${escapeHtml(item.type)}</td>
                  <td>${escapeHtml(item.chapter)}</td>
                  <td>${escapeHtml(item.point)}</td>
                  <td>${escapeHtml(item.difficulty)}</td>
                  <td>${escapeHtml(item.tags)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderPaperBankPage() {
  return `
    ${pageHero("\u8bd5\u5377\u7ba1\u7406", "\u8bd5\u5377\u4e0a\u4f20\u3001\u6807\u7b7e\u548c\u5173\u8054\u7ae0\u8282 / \u77e5\u8bc6\u70b9\u7684\u5217\u8868\u9875\u5df2\u6062\u590d\u53ef\u89c1\u3002", `
      <button class="ghost-btn">\u6279\u91cf\u4e0a\u4f20</button>
      <button class="primary-btn" data-action="open-paper-create">\u65b0\u589e\u8bd5\u5377</button>
    `)}
    <section class="card section">
      <div class="section-head">
        <div>
          <h2>\u8bd5\u5377\u5217\u8868</h2>
          <p>\u652f\u6301 PDF / DOCX \u8bd5\u5377\u8d44\u6e90\u7edf\u4e00\u7ef4\u62a4\u3002</p>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>\u8bd5\u5377\u540d\u79f0</th>
              <th>\u79d1\u76ee</th>
              <th>\u6587\u4ef6\u7c7b\u578b</th>
              <th>\u5173\u8054\u7ae0\u8282</th>
              <th>\u5173\u8054\u77e5\u8bc6\u70b9</th>
              <th>\u5173\u8054\u6807\u7b7e</th>
            </tr>
          </thead>
          <tbody>
            ${paperRows.map((item) => `
              <tr>
                <td>${escapeHtml(item.name)}</td>
                <td>${escapeHtml(item.subject)}</td>
                <td>${escapeHtml(item.file)}</td>
                <td>${escapeHtml(item.chapter)}</td>
                <td>${escapeHtml(item.knowledge || "")}</td>
                <td>${escapeHtml(item.tags || "")}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderClassesPage() {
  const currentClass = classList.find((item) => item.id === state.selectedClassId) || classList[0];
  return `
    ${pageHero("\u73ed\u7ea7\u5b66\u751f\u7ba1\u7406", "", `
      ${state.classView === "detail" ? `<button class="ghost-btn" data-action="back-class-list">\u8fd4\u56de\u73ed\u7ea7\u5217\u8868</button>` : ``}
      <button class="primary-btn" data-action="open-class-create">\u65b0\u589e\u73ed\u7ea7</button>
    `)}
    ${
      state.classView === "list"
        ? `
          <section class="card section">
            <div class="section-head">
              <div>
                <h2>\u73ed\u7ea7\u5217\u8868</h2>
              </div>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>\u73ed\u7ea7\u540d\u79f0</th>
                    <th>\u73ed\u7ea7\u7f16\u53f7</th>
                    <th>\u542f\u7528\u72b6\u6001</th>
                    <th>\u64cd\u4f5c</th>
                  </tr>
                </thead>
                <tbody>
                  ${classList.map((item) => `
                    <tr>
                      <td>${escapeHtml(item.name)}</td>
                      <td>${escapeHtml(item.code)}</td>
                      <td>${getSubjectStatusTag(item.status)}</td>
                      <td>
                        <div class="table-actions">
                          <button class="mini-btn" data-action="open-class-edit" data-id="${item.id}">\u4fee\u6539</button>
                          <button class="mini-btn danger-mini" data-action="delete-class" data-id="${item.id}">\u5220\u9664</button>
                          <button class="mini-btn" data-action="open-class-detail" data-id="${item.id}">\u8be6\u60c5</button>
                        </div>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </section>
        `
        : `
    <div class="layout-grid">
      <section class="card section">
        <div class="section-head">
          <div>
            <h2>${escapeHtml(currentClass?.name || "")}\u8bfe\u7a0b\u4e0e\u4efb\u8bfe\u6559\u5e08</h2>
          </div>
          <button class="primary-btn">\u65b0\u589e\u8bfe\u7a0b</button>
        </div>
        <div class="subject-cards">
          ${classSubjects.map((item) => `
            <div class="subject-card">
              <strong>${escapeHtml(item.subject)}</strong>
              <div class="table-actions" style="margin-top:12px;">
                <button class="mini-btn">${"\u4fee\u6539\u6559\u5e08"}</button>
                <button class="mini-btn" style="color:#ef6b6b;background:rgba(239,107,107,0.12);border-color:transparent;">${"\u5220\u9664\u8bfe\u7a0b"}</button>
              </div>
              <div class="subject-card-value">${escapeHtml(item.teacher)}</div>
            </div>
          `).join("")}
        </div>
      </section>
      <section class="card section">
        <div class="section-head">
          <div>
            <h2>\u5b66\u751f\u540d\u5355</h2>
          </div>
          <div class="card-actions">
            <button class="ghost-btn">\u5bfc\u5165\u5b66\u751f</button>
            <button class="primary-btn" data-action="open-student-create">\u65b0\u589e\u5b66\u751f</button>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>\u5b66\u751f\u59d3\u540d</th>
                <th>\u5b66\u53f7</th>
                <th>\u8054\u7cfb\u65b9\u5f0f</th>
                <th>\u8d26\u53f7\u72b6\u6001</th>
                <th>\u64cd\u4f5c</th>
              </tr>
            </thead>
            <tbody>
              ${classStudents.map((item, index) => `
                <tr>
                  <td>${escapeHtml(item.name)}</td>
                  <td>${escapeHtml(item.no)}</td>
                  <td>${escapeHtml(item.phone)}</td>
                  <td><span class="tag success">${escapeHtml(item.status)}</span></td>
                  <td>
                    <div class="table-actions">
                      <button class="mini-btn" data-action="open-student-edit" data-index="${index}">\u4fee\u6539</button>
                      <button class="mini-btn danger-mini" data-action="delete-student" data-index="${index}">\u5220\u9664</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
        `
    }
  `;
}

function renderCurrentPage() {
  if (state.page === "subjects") return renderSubjectsPage();
  if (state.page === "textbooks") return renderTextbooksPage();
  if (state.page === "knowledge") return renderKnowledgePage();
  if (state.page === "tags") return renderTagsPage();
  if (state.page === "question-bank") return renderQuestionBankPage();
  if (state.page === "paper-bank") return renderPaperBankPage();
  if (state.page === "classes") return renderClassesPage();
  return `<div class="card empty">\u9875\u9762\u6b63\u5728\u6062\u590d\u4e2d</div>`;
}

function renderModal() {
  if (!state.modal) return "";
  if (state.modal.type === "tag-group") {
    const data = state.modal.data || { name: "", type: "\u5355\u9009", scope: "", remark: "" };
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-card" onclick="event.stopPropagation()">
          <div class="modal-head">
            <h3>${state.modal.mode === "edit" ? "\u4fee\u6539\u6807\u7b7e\u5206\u7c7b" : "\u65b0\u589e\u6807\u7b7e\u5206\u7c7b"}</h3>
            <button class="icon-btn" data-action="close-modal">x</button>
          </div>
          <div class="modal-body">
            <label class="form-row"><span>\u5206\u7c7b\u540d\u79f0</span><input id="tag-group-name" value="${escapeHtml(data.name)}" /></label>
            <label class="form-row"><span>\u5907\u6ce8</span><textarea id="tag-group-remark" rows="3">${escapeHtml(data.remark || "")}</textarea></label>
          </div>
          <div class="modal-foot">
            <button class="ghost-btn" data-action="close-modal">\u53d6\u6d88</button>
            <button class="primary-btn" data-action="save-tag-group">${state.modal.mode === "edit" ? "\u4fdd\u5b58\u4fee\u6539" : "\u786e\u5b9a\u65b0\u589e"}</button>
          </div>
        </div>
      </div>
    `;
  }
  if (state.modal.type === "tag-item") {
    const data = state.modal.data || { name: "", sort: 10, remark: "" };
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-card" onclick="event.stopPropagation()">
          <div class="modal-head">
            <h3>${state.modal.mode === "edit" ? "\u4fee\u6539\u6807\u7b7e\u9879" : "\u65b0\u589e\u6807\u7b7e\u9879"}</h3>
            <button class="icon-btn" data-action="close-modal">x</button>
          </div>
          <div class="modal-body">
            <label class="form-row"><span>\u6807\u7b7e\u540d\u79f0</span><input id="tag-item-name" value="${escapeHtml(data.name)}" /></label>
            <label class="form-row"><span>\u6392\u5e8f</span><input id="tag-item-sort" type="number" value="${escapeHtml(data.sort)}" /></label>
            <label class="form-row"><span>\u5907\u6ce8</span><textarea id="tag-item-remark" rows="3">${escapeHtml(data.remark || "")}</textarea></label>
          </div>
          <div class="modal-foot">
            <button class="ghost-btn" data-action="close-modal">\u53d6\u6d88</button>
            <button class="primary-btn" data-action="save-tag-item">${state.modal.mode === "edit" ? "\u4fdd\u5b58\u4fee\u6539" : "\u786e\u5b9a\u65b0\u589e"}</button>
          </div>
        </div>
      </div>
    `;
  }
  if (state.modal.type === "paper") {
    const data = state.modal.data || { name: "", subject: "", chapter: "", knowledge: "", tags: "" };
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-card" onclick="event.stopPropagation()">
          <div class="modal-head">
            <h3>${state.modal.mode === "edit" ? "\u4fee\u6539\u8bd5\u5377" : "\u65b0\u589e\u8bd5\u5377"}</h3>
            <button class="icon-btn" data-action="close-modal">x</button>
          </div>
          <div class="modal-body">
            <label class="form-row"><span>\u8bd5\u5377\u540d\u79f0</span><input id="paper-name" value="${escapeHtml(data.name)}" /></label>
            <label class="form-row"><span>\u5173\u8054\u79d1\u76ee</span><input id="paper-subject" value="${escapeHtml(data.subject)}" placeholder="\u4f8b\u5982\uff1a\u6570\u5b66" /></label>
            <label class="form-row"><span>\u4e0a\u4f20\u6587\u4ef6</span><input id="paper-file" type="file" /></label>
            <label class="form-row"><span>\u5173\u8054\u77e5\u8bc6\u70b9</span><input id="paper-knowledge" value="${escapeHtml(data.knowledge || "")}" placeholder="\u4f8b\u5982\uff1a\u5bfc\u6570\u7684\u5e94\u7528" /></label>
            <label class="form-row"><span>\u5173\u8054\u6807\u7b7e</span><input id="paper-tags" value="${escapeHtml(data.tags || "")}" placeholder="\u4f8b\u5982\uff1a\u671f\u4e2d,\u57fa\u7840" /></label>
          </div>
          <div class="modal-foot">
            <button class="ghost-btn" data-action="close-modal">\u53d6\u6d88</button>
            <button class="primary-btn" data-action="save-paper">${state.modal.mode === "edit" ? "\u4fdd\u5b58\u4fee\u6539" : "\u786e\u5b9a\u65b0\u589e"}</button>
          </div>
        </div>
      </div>
    `;
  }
  if (state.modal.type === "textbook") {
    const data = state.modal.data || { name: "", subject: "", version: "", status: "\u542f\u7528" };
    const subjectOptions = getAllSubjectOptions();
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-card" onclick="event.stopPropagation()">
          <div class="modal-head">
            <h3>${state.modal.mode === "edit" ? "\u4fee\u6539\u6559\u6750" : "\u65b0\u589e\u6559\u6750"}</h3>
            <button class="icon-btn" data-action="close-modal">x</button>
          </div>
          <div class="modal-body">
            <label class="form-row"><span>\u6559\u6750\u540d\u79f0</span><input id="textbook-name" value="${escapeHtml(data.name)}" /></label>
            <label class="form-row"><span>\u6240\u5c5e\u8bfe\u7a0b</span>
              <select id="textbook-subject">
                <option value="">\u8bf7\u9009\u62e9\u6240\u5c5e\u8bfe\u7a0b</option>
                ${subjectOptions.map((item) => `<option value="${escapeHtml(item)}" ${data.subject === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}
              </select>
            </label>
            <label class="form-row"><span>\u7248\u672c\u4fe1\u606f</span><input id="textbook-version" value="${escapeHtml(data.version)}" placeholder="\u4f8b\u5982\uff1a\u5fc5\u4fee\u4e00 / 2026\u7248" /></label>
            <label class="form-row"><span>\u72b6\u6001</span><select id="textbook-status"><option value="\u542f\u7528" ${data.status === "\u542f\u7528" ? "selected" : ""}>\u542f\u7528</option><option value="\u505c\u7528" ${data.status === "\u505c\u7528" ? "selected" : ""}>\u505c\u7528</option></select></label>
          </div>
          <div class="modal-foot">
            <button class="ghost-btn" data-action="close-modal">\u53d6\u6d88</button>
            <button class="primary-btn" data-action="save-textbook">${state.modal.mode === "edit" ? "\u4fdd\u5b58\u4fee\u6539" : "\u786e\u5b9a\u65b0\u589e"}</button>
          </div>
        </div>
      </div>
    `;
  }
  if (state.modal.type === "class") {
    const data = state.modal.data || { name: "", code: "", status: "\u542f\u7528" };
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-card" onclick="event.stopPropagation()">
          <div class="modal-head">
            <h3>${state.modal.mode === "edit" ? "\u4fee\u6539\u73ed\u7ea7" : "\u65b0\u589e\u73ed\u7ea7"}</h3>
            <button class="icon-btn" data-action="close-modal">x</button>
          </div>
          <div class="modal-body">
            <label class="form-row"><span>\u73ed\u7ea7\u540d\u79f0</span><input id="class-name" value="${escapeHtml(data.name)}" /></label>
            <label class="form-row"><span>\u73ed\u7ea7\u7f16\u53f7</span><input id="class-code" value="${escapeHtml(data.code)}" /></label>
            <label class="form-row"><span>\u542f\u7528\u72b6\u6001</span><select id="class-status"><option value="\u542f\u7528" ${data.status === "\u542f\u7528" ? "selected" : ""}>\u542f\u7528</option><option value="\u505c\u7528" ${data.status === "\u505c\u7528" ? "selected" : ""}>\u505c\u7528</option></select></label>
          </div>
          <div class="modal-foot">
            <button class="ghost-btn" data-action="close-modal">\u53d6\u6d88</button>
            <button class="primary-btn" data-action="save-class">${state.modal.mode === "edit" ? "\u4fdd\u5b58\u4fee\u6539" : "\u786e\u5b9a\u65b0\u589e"}</button>
          </div>
        </div>
      </div>
    `;
  }
  if (state.modal.type === "student") {
    const data = state.modal.data || { name: "", no: "", phone: "", status: "\u542f\u7528" };
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-card" onclick="event.stopPropagation()">
          <div class="modal-head">
            <h3>${state.modal.mode === "edit" ? "\u4fee\u6539\u5b66\u751f" : "\u65b0\u589e\u5b66\u751f"}</h3>
            <button class="icon-btn" data-action="close-modal">x</button>
          </div>
          <div class="modal-body">
            <label class="form-row"><span>\u5b66\u751f\u59d3\u540d</span><input id="student-name" value="${escapeHtml(data.name)}" /></label>
            <label class="form-row"><span>\u5b66\u53f7</span><input id="student-no" value="${escapeHtml(data.no)}" /></label>
            <label class="form-row"><span>\u8054\u7cfb\u65b9\u5f0f</span><input id="student-phone" value="${escapeHtml(data.phone)}" /></label>
            <label class="form-row"><span>\u72b6\u6001</span><select id="student-status"><option value="\u542f\u7528" ${data.status === "\u542f\u7528" ? "selected" : ""}>\u542f\u7528</option><option value="\u505c\u7528" ${data.status === "\u505c\u7528" ? "selected" : ""}>\u505c\u7528</option></select></label>
          </div>
          <div class="modal-foot">
            <button class="ghost-btn" data-action="close-modal">\u53d6\u6d88</button>
            <button class="primary-btn" data-action="save-student">${state.modal.mode === "edit" ? "\u4fdd\u5b58\u4fee\u6539" : "\u786e\u5b9a\u65b0\u589e"}</button>
          </div>
        </div>
      </div>
    `;
  }
  return "";
}

function render() {
  const menus = state.portal === "system" ? systemMenus : schoolMenus;
  document.getElementById("app").innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <div class="portal-switch">
          <button class="portal-btn ${state.portal === "system" ? "active" : ""}" data-action="switch-portal" data-portal="system">\u7cfb\u7edf\u7aef</button>
          <button class="portal-btn ${state.portal === "school" ? "active" : ""}" data-action="switch-portal" data-portal="school">\u5b66\u6821\u7aef</button>
        </div>
        <div class="toolbar-actions">
          <div class="school-badge">\u5f53\u524d\u5b66\u6821 \u5317\u4eac\u5e02\u5546\u4e1a\u5b66\u6821</div>
          <div class="user-badge"><strong>139****9902</strong><span>\u5b66\u6821\u7ba1\u7406\u5458</span></div>
        </div>
      </header>
      <aside class="sidebar">
        <div class="sidebar-inner">
          <div class="brand">
            <div class="brand-mark">\u6559</div>
            <div>
              <strong>\u6559\u5b66\u5e73\u53f0</strong>
              <span>Teaching Platform</span>
            </div>
          </div>
          <div class="nav">
            ${menus.map((item) => `<button class="${state.page === item.id ? "active" : ""}" data-action="change-page" data-page="${item.id}">${escapeHtml(item.label)}</button>`).join("")}
          </div>
          <button class="collapse-btn">\u6536\u8d77\u4fa7\u680f</button>
        </div>
      </aside>
      <main class="content">${renderCurrentPage()}</main>
    </div>
    ${renderModal()}
  `;
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  if (action === "switch-portal") {
    state.portal = target.dataset.portal;
    state.page = state.portal === "system" ? "subjects" : "textbooks";
    render();
  }
  if (action === "change-page") {
    state.page = target.dataset.page;
    render();
  }
  if (action === "subject-tab") {
    state.subjectTab = target.dataset.tab;
    state.subjectKeyword = "";
    state.subjectStatus = "\u5168\u90e8";
    state.subjectCategoryFilter = "\u5168\u90e8";
    state.subjectMajorFilter = "\u5168\u90e8";
    render();
  }
  if (action === "select-major") {
    state.selectedMajorIndex = Number(target.dataset.index || 0);
    state.selectedMajorChildIndex = 0;
    render();
  }
  if (action === "select-major-child") {
    state.selectedMajorIndex = Number(target.dataset.categoryIndex || 0);
    state.selectedMajorChildIndex = Number(target.dataset.childIndex || 0);
    render();
  }
  if (action === "subject-create-public") {
    createPublicSubject();
  }
  if (action === "subject-edit-public") {
    editPublicSubject(target.dataset.name);
  }
  if (action === "subject-toggle-public") {
    togglePublicSubject(target.dataset.name);
  }
  if (action === "subject-delete-public") {
    deletePublicSubject(target.dataset.name);
  }
  if (action === "subject-add-category") {
    addMajorCategory();
  }
  if (action === "subject-edit-category") {
    editMajorCategory(Number(target.dataset.index || 0));
  }
  if (action === "subject-delete-category") {
    deleteMajorCategory(Number(target.dataset.index || 0));
  }
  if (action === "subject-add-major") {
    addMajor(Number(target.dataset.categoryIndex || 0));
  }
  if (action === "subject-edit-major") {
    editMajor(Number(target.dataset.categoryIndex || 0), Number(target.dataset.childIndex || 0));
  }
  if (action === "subject-delete-major") {
    deleteMajor(Number(target.dataset.categoryIndex || 0), Number(target.dataset.childIndex || 0));
  }
  if (action === "subject-create-major") {
    createMajorCourse();
  }
  if (action === "subject-edit-major-course") {
    editMajorCourse(target.dataset.name);
  }
  if (action === "subject-toggle-major-course") {
    toggleMajorCourse(target.dataset.name);
  }
  if (action === "subject-delete-major-course") {
    deleteMajorCourse(target.dataset.name);
  }
  if (action === "subject-import") {
    window.alert("\u5df2\u9884\u7559\u5bfc\u5165\u5165\u53e3\uff0c\u4e0b\u4e00\u8f6e\u53ef\u76f4\u63a5\u63a5\u5165 Excel \u5bfc\u5165\u5f39\u7a97\u3002");
  }
  if (action === "subject-keyword-input") {
    state.subjectKeyword = target.value || "";
    render();
  }
  if (action === "subject-status-change") {
    state.subjectStatus = target.value || "\u5168\u90e8";
    render();
  }
  if (action === "subject-category-change") {
    state.subjectCategoryFilter = target.value || "\u5168\u90e8";
    state.subjectMajorFilter = "\u5168\u90e8";
    const categoryIndex = majorCategories.findIndex((item) => item.name === state.subjectCategoryFilter);
    if (categoryIndex >= 0) syncSelectedMajor(categoryIndex, 0);
    render();
  }
  if (action === "subject-major-change") {
    state.subjectMajorFilter = target.value || "\u5168\u90e8";
    const category = getSelectedCategory();
    const childIndex = category?.majors.findIndex((item) => item.name === state.subjectMajorFilter) ?? -1;
    if (childIndex >= 0) syncSelectedMajor(state.selectedMajorIndex, childIndex);
    render();
  }
  if (action === "select-tag-group") {
    state.selectedTagGroupIndex = Number(target.dataset.index || 0);
    render();
  }
  if (action === "move-tag-group-up") {
    moveTagGroup(Number(target.dataset.index || 0), -1);
    render();
  }
  if (action === "move-tag-group-down") {
    moveTagGroup(Number(target.dataset.index || 0), 1);
    render();
  }
  if (action === "open-tag-group-create") {
    openModal({ type: "tag-group", mode: "create", data: { name: "", type: "\u5355\u9009", scope: "", remark: "" } });
  }
  if (action === "open-tag-group-edit") {
    const index = Number(target.dataset.index || 0);
    const group = tagGroups[index];
    if (!group) return;
    openModal({ type: "tag-group", mode: "edit", index, data: { name: group.name, type: group.type, scope: group.scope, remark: group.remark || "" } });
  }
  if (action === "delete-tag-group") {
    const index = Number(target.dataset.index || 0);
    const group = tagGroups[index];
    if (!group) return;
    if (!window.confirm(`\u786e\u8ba4\u5220\u9664\u6807\u7b7e\u5206\u7c7b\u300c${group.name}\u300d\u5417\uff1f`)) return;
    tagGroups.splice(index, 1);
    state.selectedTagGroupIndex = Math.max(0, Math.min(state.selectedTagGroupIndex, tagGroups.length - 1));
    render();
  }
  if (action === "open-tag-item-create") {
    openModal({ type: "tag-item", mode: "create", data: { name: "", status: "\u542f\u7528", sort: 10, relation: "", remark: "" } });
  }
  if (action === "open-tag-item-edit") {
    const currentGroup = tagGroups[state.selectedTagGroupIndex];
    const index = Number(target.dataset.index || 0);
    const item = currentGroup?.items[index];
    if (!item) return;
    openModal({ type: "tag-item", mode: "edit", index, data: { ...item } });
  }
  if (action === "delete-tag-item") {
    const currentGroup = tagGroups[state.selectedTagGroupIndex];
    const index = Number(target.dataset.index || 0);
    const item = currentGroup?.items[index];
    if (!item) return;
    if (!window.confirm(`\u786e\u8ba4\u5220\u9664\u6807\u7b7e\u9879\u300c${item.name}\u300d\u5417\uff1f`)) return;
    currentGroup.items.splice(index, 1);
    render();
  }
  if (action === "close-modal") {
    closeModal();
  }
  if (action === "save-tag-group") {
    const name = document.getElementById("tag-group-name")?.value.trim();
    const remark = document.getElementById("tag-group-remark")?.value.trim() || "";
    if (!name) {
      window.alert("\u8bf7\u586b\u5199\u6807\u7b7e\u5206\u7c7b\u540d\u79f0\u3002");
      return;
    }
    if (state.modal?.mode === "edit") {
      const group = tagGroups[state.modal.index];
      if (!group) return;
      group.name = name;
      group.remark = remark;
    } else {
      tagGroups.push({ name, type: "\u5355\u9009", scope: "", remark, count: 0, items: [] });
      state.selectedTagGroupIndex = tagGroups.length - 1;
    }
    closeModal();
  }
  if (action === "save-tag-item") {
    const group = tagGroups[state.selectedTagGroupIndex];
    if (!group) return;
    const name = document.getElementById("tag-item-name")?.value.trim();
    const sort = Number(document.getElementById("tag-item-sort")?.value || 10);
    const remark = document.getElementById("tag-item-remark")?.value.trim() || "";
    if (!name) {
      window.alert("\u8bf7\u586b\u5199\u6807\u7b7e\u9879\u540d\u79f0\u3002");
      return;
    }
    const payload = { name, sort, remark };
    if (state.modal?.mode === "edit") {
      group.items[state.modal.index] = payload;
    } else {
      group.items.push(payload);
    }
    closeModal();
  }
  if (action === "open-paper-create") {
    openModal({ type: "paper", mode: "create", data: { name: "", subject: "", chapter: "", knowledge: "", tags: "" } });
  }
  if (action === "open-textbook-create") {
    openModal({ type: "textbook", mode: "create", data: { name: "", subject: "", version: "", status: "\u542f\u7528" } });
  }
  if (action === "open-textbook-edit") {
    const book = textbooks.find((item) => item.name === target.dataset.name);
    if (!book) return;
    openModal({ type: "textbook", mode: "edit", name: book.name, data: { ...book } });
  }
  if (action === "save-textbook") {
    const name = document.getElementById("textbook-name")?.value.trim();
    const subject = document.getElementById("textbook-subject")?.value.trim() || "";
    const version = document.getElementById("textbook-version")?.value.trim() || "";
    const status = document.getElementById("textbook-status")?.value || "\u542f\u7528";
    if (!name) {
      window.alert("\u8bf7\u586b\u5199\u6559\u6750\u540d\u79f0\u3002");
      return;
    }
    if (state.modal?.mode === "edit") {
      const book = textbooks.find((item) => item.name === state.modal.name);
      if (!book) return;
      const oldName = book.name;
      book.name = name;
      book.subject = subject;
      book.version = version;
      book.status = status;
      if (oldName !== name && textbookDirectory[oldName]) {
        textbookDirectory[name] = textbookDirectory[oldName];
        delete textbookDirectory[oldName];
      }
      if (state.selectedTextbookName === oldName) state.selectedTextbookName = name;
    } else {
      textbooks.unshift({ name, subject, version, status });
      if (!textbookDirectory[name]) textbookDirectory[name] = [];
    }
    closeModal();
  }
  if (action === "save-paper") {
    const name = document.getElementById("paper-name")?.value.trim();
    const subject = document.getElementById("paper-subject")?.value.trim() || "";
    const knowledge = document.getElementById("paper-knowledge")?.value.trim() || "";
    const tags = document.getElementById("paper-tags")?.value.trim() || "";
    const fileInput = document.getElementById("paper-file");
    const fileName = fileInput?.files?.[0]?.name || "";
    if (!name) {
      window.alert("\u8bf7\u586b\u5199\u8bd5\u5377\u540d\u79f0\u3002");
      return;
    }
    const ext = fileName.includes(".") ? fileName.split(".").pop().toUpperCase() : "FILE";
    paperRows.unshift({
      name,
      subject,
      file: ext,
      chapter: "\u5f85\u5173\u8054",
      knowledge,
      tags,
    });
    closeModal();
  }
  if (action === "question-tree-mode") {
    state.questionTreeMode = target.dataset.mode || "chapter";
    render();
  }
  if (action === "open-class-create") {
    openModal({ type: "class", mode: "create", data: { name: "", code: "", status: "\u542f\u7528" } });
  }
  if (action === "open-class-edit") {
    const cls = classList.find((item) => item.id === target.dataset.id);
    if (!cls) return;
    openModal({ type: "class", mode: "edit", id: cls.id, data: { ...cls } });
  }
  if (action === "save-class") {
    const name = document.getElementById("class-name")?.value.trim();
    const code = document.getElementById("class-code")?.value.trim();
    const status = document.getElementById("class-status")?.value || "\u542f\u7528";
    if (!name || !code) {
      window.alert("\u8bf7\u5b8c\u6574\u586b\u5199\u73ed\u7ea7\u540d\u79f0\u548c\u7f16\u53f7\u3002");
      return;
    }
    if (state.modal?.mode === "edit") {
      const cls = classList.find((item) => item.id === state.modal.id);
      if (!cls) return;
      cls.name = name; cls.code = code; cls.status = status;
    } else {
      classList.unshift({ id: `class-${Date.now()}`, name, code, status });
    }
    closeModal();
  }
  if (action === "delete-class") {
    const index = classList.findIndex((item) => item.id === target.dataset.id);
    if (index < 0) return;
    if (!window.confirm("\u786e\u8ba4\u5220\u9664\u8be5\u73ed\u7ea7\u5417\uff1f")) return;
    classList.splice(index, 1);
    render();
  }
  if (action === "open-class-detail") {
    state.selectedClassId = target.dataset.id;
    state.classView = "detail";
    render();
  }
  if (action === "back-class-list") {
    state.classView = "list";
    render();
  }
  if (action === "open-student-create") {
    openModal({ type: "student", mode: "create", data: { name: "", no: "", phone: "", status: "\u542f\u7528" } });
  }
  if (action === "open-student-edit") {
    const index = Number(target.dataset.index || 0);
    const student = classStudents[index];
    if (!student) return;
    openModal({ type: "student", mode: "edit", index, data: { ...student } });
  }
  if (action === "save-student") {
    const name = document.getElementById("student-name")?.value.trim();
    const no = document.getElementById("student-no")?.value.trim();
    const phone = document.getElementById("student-phone")?.value.trim();
    const status = document.getElementById("student-status")?.value || "\u542f\u7528";
    if (!name || !no) {
      window.alert("\u8bf7\u5b8c\u6574\u586b\u5199\u5b66\u751f\u59d3\u540d\u548c\u5b66\u53f7\u3002");
      return;
    }
    const payload = { name, no, phone, status };
    if (state.modal?.mode === "edit") {
      classStudents[state.modal.index] = payload;
    } else {
      classStudents.unshift(payload);
    }
    closeModal();
  }
  if (action === "delete-student") {
    const index = Number(target.dataset.index || 0);
    if (!classStudents[index]) return;
    if (!window.confirm("\u786e\u8ba4\u5220\u9664\u8be5\u5b66\u751f\u5417\uff1f")) return;
    classStudents.splice(index, 1);
    render();
  }
  if (action === "textbook-tab") {
    state.textbookTab = target.dataset.tab;
    state.textbookView = "list";
    render();
  }
  if (action === "open-chapter-page") {
    state.selectedTextbookSubject = target.dataset.subject;
    state.selectedTextbookName = target.dataset.name;
    state.textbookView = "chapters";
    state.chapterSearchTerm = "";
    state.chapterSearchResults = [];
    state.chapterSearchIndex = 0;
    render();
  }
  if (action === "back-textbook-list") {
    state.textbookView = "list";
    render();
  }
  if (action === "edit-textbook") {
    const book = textbooks.find((item) => item.name === target.dataset.name);
    if (!book) return;
    const next = window.prompt("\u7f16\u8f91\u6559\u6750\u540d\u79f0", book.name);
    if (next && next.trim()) {
      book.name = next.trim();
      if (state.selectedTextbookName === target.dataset.name) state.selectedTextbookName = book.name;
      render();
    }
  }
  if (action === "delete-textbook") {
    deleteTextbook(target.dataset.name);
  }
  if (action === "select-textbook") {
    state.selectedTextbookSubject = target.dataset.subject;
    state.selectedTextbookName = target.dataset.name;
    state.textbookView = "chapters";
    state.chapterSearchTerm = "";
    state.chapterSearchResults = [];
    state.chapterSearchIndex = 0;
    render();
  }
  if (action === "chapter-search-input") {
    state.chapterSearchTerm = target.value || "";
  }
  if (action === "chapter-search-run") {
    const keyword = state.chapterSearchTerm.trim();
    state.chapterSearchResults = keyword ? flattenChapterMatches(getCurrentChapterTree(), keyword, []) : [];
    state.chapterSearchIndex = 0;
    render();
  }
  if (action === "chapter-search-next" && state.chapterSearchResults.length) {
    state.chapterSearchIndex = (state.chapterSearchIndex + 1) % state.chapterSearchResults.length;
    render();
  }
  if (action === "chapter-search-prev" && state.chapterSearchResults.length) {
    state.chapterSearchIndex = (state.chapterSearchIndex - 1 + state.chapterSearchResults.length) % state.chapterSearchResults.length;
    render();
  }
  if (action === "chapter-toggle") {
    toggleChapterCollapsed(target.dataset.id);
    render();
  }
  if (action === "chapter-up" || action === "chapter-down") {
    const found = findChapterSiblings(getCurrentChapterTree(), target.dataset.id);
    if (found) {
      const offset = action === "chapter-up" ? -1 : 1;
      const swapIndex = found.index + offset;
      if (swapIndex >= 0 && swapIndex < found.siblings.length) {
        [found.siblings[found.index], found.siblings[swapIndex]] = [found.siblings[swapIndex], found.siblings[found.index]];
        render();
      }
    }
  }
  if (action === "chapter-edit") {
    const node = findChapterNode(getCurrentChapterTree(), target.dataset.id);
    if (!node) return;
    const next = window.prompt("\u7f16\u8f91\u7ae0\u8282\u540d\u79f0", node.title);
    if (next) {
      node.title = next.trim();
      render();
    }
  }
  if (action === "chapter-add-child") {
    const node = findChapterNode(getCurrentChapterTree(), target.dataset.id);
    if (!node) return;
    const next = window.prompt("\u65b0\u589e\u4e0b\u7ea7\u7ae0\u8282", "");
    if (next) {
      node.children = node.children || [];
      node.children.push({ id: `ch-${Date.now()}`, title: next.trim(), children: [] });
      render();
    }
  }
  if (action === "chapter-delete") {
    removeChapterNode(getCurrentChapterTree(), target.dataset.id);
    render();
  }
  if (action === "create-root-chapter") {
    const next = window.prompt("\u65b0\u589e\u7ae0\u8282", "");
    if (next && next.trim()) {
      getCurrentChapterTree().push({ id: `ch-${Date.now()}`, title: next.trim(), children: [] });
      render();
    }
  }
  if (action === "import-chapter") {
    window.alert("\u5df2\u9884\u7559 Excel \u5bfc\u5165\u5165\u53e3\uff0c\u4e0b\u4e00\u8f6e\u53ef\u63a5\u5165\u6a21\u62df\u5bfc\u5165\u5f39\u7a97\u4e0e\u6a21\u677f\u4e0b\u8f7d\u3002");
  }
  if (action === "select-knowledge-subject") {
    state.selectedKnowledgeSubject = target.dataset.name;
    state.knowledgeView = "graph";
    state.selectedGraphNodeId = "kg-root";
    state.knowledgeSearchTerm = "";
    state.knowledgeSearchResults = [];
    state.knowledgeSearchIndex = 0;
    render();
  }
  if (action === "knowledge-view") {
    state.knowledgeView = target.dataset.view;
    render();
  }
  if (action === "knowledge-search-run") {
    const keyword = state.knowledgeSearchTerm.trim();
    state.knowledgeSearchResults = keyword ? flattenKnowledgeMatches(getCurrentKnowledgeTree(), keyword, []) : [];
    state.knowledgeSearchIndex = 0;
    render();
  }
  if (action === "knowledge-search-next" && state.knowledgeSearchResults.length) {
    state.knowledgeSearchIndex = (state.knowledgeSearchIndex + 1) % state.knowledgeSearchResults.length;
    render();
  }
  if (action === "knowledge-search-prev" && state.knowledgeSearchResults.length) {
    state.knowledgeSearchIndex = (state.knowledgeSearchIndex - 1 + state.knowledgeSearchResults.length) % state.knowledgeSearchResults.length;
    render();
  }
  if (action === "knowledge-add-child") {
    const node = findKnowledgeNode(getCurrentKnowledgeTree(), target.dataset.id);
    if (!node) return;
    const next = window.prompt("\u65b0\u589e\u4e0b\u7ea7\u77e5\u8bc6\u70b9", "");
    if (next && next.trim()) {
      node.children = node.children || [];
      node.children.push({ id: `kn-${Date.now()}`, name: next.trim(), children: [] });
      render();
    }
  }
  if (action === "knowledge-edit") {
    const node = findKnowledgeNode(getCurrentKnowledgeTree(), target.dataset.id);
    if (!node) return;
    const next = window.prompt("\u7f16\u8f91\u77e5\u8bc6\u70b9\u540d\u79f0", node.name);
    if (next && next.trim()) {
      node.name = next.trim();
      render();
    }
  }
  if (action === "knowledge-delete") {
    if (!window.confirm("\u786e\u8ba4\u5220\u9664\u8be5\u77e5\u8bc6\u70b9\u5417\uff1f")) return;
    removeKnowledgeNode(getCurrentKnowledgeTree(), target.dataset.id);
    render();
  }
  if (action === "open-graph-editor") {
    openGraphEditorWindow();
  }
  if (action === "graph-select") {
    state.selectedGraphNodeId = target.dataset.id;
    render();
  }
  if (action === "graph-edit") {
    const graph = knowledgeGraphs[state.selectedKnowledgeSubject];
    const node = graph?.nodes.find((item) => item.id === state.selectedGraphNodeId);
    if (!node) return;
    const next = window.prompt("\u7f16\u8f91\u8282\u70b9\u6587\u5b57", node.label);
    if (next) {
      node.label = next.trim();
      render();
    }
  }
  if (action === "graph-add-child") {
    const graph = knowledgeGraphs[state.selectedKnowledgeSubject];
    const parent = graph?.nodes.find((item) => item.id === state.selectedGraphNodeId);
    if (!graph || !parent) return;
    const next = window.prompt("\u65b0\u589e\u5b50\u8282\u70b9", "");
    if (next) {
      const id = `kg-${Date.now()}`;
      graph.nodes.push({
        id,
        label: next.trim(),
        x: parent.x + 80,
        y: parent.y + 60,
        color: parent.color === "#2f73ff" ? "#7e9bff" : parent.color,
      });
      graph.edges.push([parent.id, id]);
      state.selectedGraphNodeId = id;
      render();
    }
  }
  if (action === "graph-delete") {
    const graph = knowledgeGraphs[state.selectedKnowledgeSubject];
    if (!graph || state.selectedGraphNodeId === "kg-root") return;
    graph.nodes = graph.nodes.filter((item) => item.id !== state.selectedGraphNodeId);
    graph.edges = graph.edges.filter(([from, to]) => from !== state.selectedGraphNodeId && to !== state.selectedGraphNodeId);
    state.selectedGraphNodeId = "kg-root";
    render();
  }
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const action = target.dataset?.action;
  if (action === "subject-keyword-input") {
    state.subjectKeyword = target.value || "";
    render();
  }
  if (action === "subject-left-keyword-input") {
    state.subjectLeftKeyword = target.value || "";
    render();
  }
  if (action === "knowledge-search-input") {
    state.knowledgeSearchTerm = target.value || "";
    render();
  }
  if (action === "knowledge-subject-input") {
    state.knowledgeSubjectKeyword = target.value || "";
    render();
  }
  if (action === "chapter-search-input") {
    state.chapterSearchTerm = target.value || "";
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const action = target.dataset?.action;
  if (action === "subject-status-change") {
    state.subjectStatus = target.value || "\u5168\u90e8";
    render();
  }
  if (action === "subject-category-change") {
    state.subjectCategoryFilter = target.value || "\u5168\u90e8";
    state.subjectMajorFilter = "\u5168\u90e8";
    const categoryIndex = majorCategories.findIndex((item) => item.name === state.subjectCategoryFilter);
    if (categoryIndex >= 0) syncSelectedMajor(categoryIndex, 0);
    render();
  }
  if (action === "subject-major-change") {
    state.subjectMajorFilter = target.value || "\u5168\u90e8";
    const visible = getVisibleSubjectCategories();
    const hit = visible.find((category) => category.majors.some((item) => item.name === state.subjectMajorFilter));
    if (hit) {
      const major = hit.majors.find((item) => item.name === state.subjectMajorFilter);
      syncSelectedMajor(hit.__categoryIndex, major.__majorIndex);
    }
    render();
  }
});

document.addEventListener("dblclick", (event) => {
  const target = event.target.closest("[data-action='graph-select']");
  if (!target) return;
  state.selectedGraphNodeId = target.dataset.id;
  const graph = knowledgeGraphs[state.selectedKnowledgeSubject];
  const node = graph?.nodes.find((item) => item.id === state.selectedGraphNodeId);
  if (!node) return;
  const next = window.prompt("\u5feb\u901f\u7f16\u8f91\u8282\u70b9\u540d\u79f0", node.label);
  if (next && next.trim()) {
    node.label = next.trim();
    render();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.modal) {
    closeModal();
  }
});

render();
