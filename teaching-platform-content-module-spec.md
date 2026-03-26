# 教学平台基础数据模块设计方案

## 1. 现有后台复原结论

基于你提供的现有地址 `https://manage-elf-44177023.figma.site/tenants`，结合已发布页面入口和前端 bundle 中可提取出的路由信息，当前后台已经可以较明确地复原出以下基础骨架：

### 1.1 已有系统定位

- 平台名称：智慧教学平台管理后台
- 产品形态：多租户后台管理系统
- 已有核心能力：
  - 租户管理
  - 用户中心
  - 角色/权限分配
  - 数据字典管理
  - 系统参数管理

### 1.2 已确认路由

- `/tenants`
- `/users`
- `/roles`
- `/dict`
- `/params`

### 1.3 已有信息架构推断

从页面命名和文案风格看，现有后台至少分为两层：

- 平台级基础管理
  - 租户管理
  - 用户中心
  - 角色管理 / 权限分配
- 系统配置
  - 字典管理
  - 系统参数

### 1.4 现有视觉与交互风格推断

现有后台基本采用中后台常见模式：

- 左侧菜单导航 + 右侧内容区
- 面包屑导航
- 列表页为主，配合弹窗表单完成新增/编辑
- 状态标签、开关、搜索、筛选、分页、行操作
- 蓝色为主色，白底卡片式内容区

因此，新增业务内容管理模块建议完全沿用这套模式，保证：

- 学习成本低
- 权限接入简单
- 页面复用高
- 设计和开发成本可控

---

## 2. 新增模块的总目标

在现有“租户 + 用户 + 权限”的后台骨架上，新增一套“教学业务基础内容管理”。

这套内容需要同时支持两种管理视角：

- 系统端（超级管理员端）
  - 维护平台级标准内容
  - 控制哪些内容可被学校拉取
- 学校端（学校管理员端）
  - 拉取系统初始内容
  - 在学校范围内继续增删改查
  - 维护学校自有教材、章节、知识点、标签、班级、学生名单

核心设计原则：

- 科目仅系统端维护，学校端只读使用
- 教材、章节、知识点、标签支持“系统标准内容 + 学校本地副本”
- 知识点独立于章节，不再强依附章节树
- 发布能力以“是否可被学校拉取”为核心
- 来源要清晰区分：系统拉取 / 学校自建

---

## 3. 统一业务模型

## 3.1 核心对象

- 科目 `subject`
- 教材 `textbook`
- 章节 `chapter`
- 知识点 `knowledge_point`
- 知识关系 `knowledge_relation`
- 标签 `tag`
- 学校拉取记录 `content_pull_record`
- 班级 `class`
- 学生 `student`

## 3.2 关键关系

- 一个科目下有多个教材
- 一个教材下有一棵章节树
- 一个科目下有多个知识点
- 知识点可选关联多个教材、多个章节
- 知识点之间可以形成图谱关系
- 标签可被教材、章节、知识点使用
- 学校可从系统拉取教材、知识点、标签及关系
- 学校端教材、知识点、标签需要记录来源

## 3.3 推荐的“来源”枚举

- `system`
- `school`

## 3.4 推荐的“发布状态”策略

建议统一采用两层状态，而不是每个模块都自定义不同语义：

- 业务状态
  - `active`
  - `disabled`
- 发布状态
  - `draft`
  - `published`
  - `unpublished`

适用建议：

- 科目、标签、班级、学生：
  - 只保留业务状态 `active / disabled`
- 教材、知识点：
  - 同时保留业务状态和发布状态
- 章节：
  - 默认只保留业务状态，是否发布跟随教材即可

这样能避免“启用/停用”和“发布/下架”概念混乱。

---

## 4. 菜单结构设计

## 4.1 系统端菜单

- 平台管理
  - 租户管理
  - 用户中心
  - 角色权限
- 系统配置
  - 字典管理
  - 系统参数
- 业务内容管理
  - 科目管理
  - 教材管理
  - 知识点管理
  - 知识图谱关系
  - 标签管理

说明：

- “章节管理”不建议单独放在一级菜单
- 更适合从“教材管理”进入某个教材的章节树页
- 如果业务量很大，也可以在“业务内容管理”下增加“章节管理”二级菜单

## 4.2 学校端菜单

- 学校基础管理
  - 用户中心
  - 角色权限
- 教学内容管理
  - 拉取系统内容
  - 教材管理
  - 知识点管理
  - 知识图谱关系
  - 标签管理
- 教学组织管理
  - 班级管理
  - 学生名单管理

说明：

- 学校端没有科目管理
- 章节管理作为教材详情页内页处理更自然

---

## 5. 系统端页面设计

## 5.1 科目管理

### 页面目标

维护平台级科目清单，供教材、知识点等对象归属使用。

### 列表字段

- 科目名称
- 状态
- 排序
- 备注
- 更新时间
- 操作人
- 操作

### 筛选项

- 科目名称
- 状态

### 行操作

- 编辑
- 停用 / 启用
- 排序调整

### 弹窗表单字段

- 科目名称
- 状态
- 排序
- 备注

### 规则建议

- 科目名称全局唯一
- 已被教材或知识点引用的科目不允许删除，只允许停用

## 5.2 教材管理（系统教材库）

### 页面目标

维护平台标准教材，控制是否允许学校拉取。

### 列表字段

- 教材名称
- 所属科目
- 版本名
- 出版社
- 册次
- 业务状态
- 发布状态
- 更新时间
- 操作

### 筛选项

- 教材名称
- 所属科目
- 发布状态
- 业务状态

### 行操作

- 编辑
- 停用 / 启用
- 发布 / 下架
- 进入章节管理

### 新增/编辑表单字段

- 教材名称
- 所属科目
- 版本名
- 出版社
- 学段（可选）
- 年级适配（可选）
- 册次
- 简介/备注
- 业务状态

### 推荐补充字段

- 封面图（可选）
- ISBN（可选）
- 适用地区（可选）

### 详情页信息块建议

- 基础信息
- 章节树概览
- 关联知识点数量
- 最近更新时间

## 5.3 系统章节管理

### 页面定位

建议作为教材详情页中的“章节目录维护”页，而不是独立一级页面。

### 页面结构

- 左侧：教材基础信息卡
- 中间：章节树
- 右侧：章节详情编辑区或弹窗

### 树节点能力

- 新增同级章节
- 新增下级章节
- 编辑
- 调整上级
- 拖拽排序
- 停用 / 删除（若允许）

### 字段

- 章节名称
- 所属教材
- 上级章节
- 排序号
- 章节说明/备注
- 标签

### 设计原则

- 章节只负责目录结构和教学组织
- 知识点不强制挂在章节上
- 后续如需“本章涉及哪些知识点”，使用章节引用知识点即可

## 5.4 知识点管理（系统知识点库）

### 页面目标

维护平台标准知识点库，以科目为主维度管理。

### 列表字段

- 知识点名称
- 所属科目
- 标签数
- 关联教材数
- 关联章节数
- 业务状态
- 发布状态
- 更新时间
- 操作

### 筛选项

- 知识点名称
- 所属科目
- 标签
- 发布状态
- 业务状态

### 行操作

- 编辑
- 停用 / 启用
- 发布 / 下架
- 查看关系

### 新增/编辑表单字段

- 知识点名称
- 所属科目
- 知识点描述/定义
- 标签
- 关联教材
- 关联章节
- 业务状态

### 规则建议

- 同一科目下知识点名称唯一
- 如果后续一期要轻量上线，可以先不做“关联教材/章节”

## 5.5 知识图谱关系管理

### 页面目标

维护知识点之间的关系。

### 列表字段

- 起点知识点
- 终点知识点
- 所属科目
- 关系类型
- 关系说明
- 更新时间
- 操作

### 筛选项

- 所属科目
- 关系类型
- 起点知识点
- 终点知识点

### 行操作

- 删除

### 新增关系表单字段

- 起点知识点
- 终点知识点
- 关系类型
- 关系说明

### 关系类型建议枚举

- 先修
- 包含
- 关联
- 同义
- 易混淆

### 规则建议

- 同一对知识点 + 同一关系类型不能重复
- 起点和终点不能相同

## 5.6 标签管理（系统标签库）

### 页面目标

维护平台标准标签，供章节、知识点等对象复用。

### 列表字段

- 标签名称
- 标签分类
- 状态
- 使用次数
- 更新时间
- 操作

### 筛选项

- 标签名称
- 标签分类
- 状态

### 行操作

- 编辑
- 停用 / 启用

### 表单字段

- 标签名称
- 标签分类/类型
- 状态
- 备注

### 标签分类建议

- 重点
- 难点
- 能力
- 方法
- 自定义

---

## 6. 学校端页面设计

## 6.1 拉取系统初始内容

### 页面目标

让学校管理员从平台标准内容中导入本校可用内容。

### 页面结构建议

- 顶部筛选区
- 中部按模块分区选择导入内容
- 底部导入结果与历史记录

### 筛选项

- 科目
- 教材关键词
- 发布时间（可选）

### 可拉取内容分区

- 教材
  - 支持多选
  - 默认包含章节
- 知识点
  - 支持按科目全量拉取
  - 或按筛选范围拉取
- 标签
  - 选择是否同步系统标签
- 知识关系
  - 选择是否同步知识点关系

### 列表字段

- 教材名称
- 所属科目
- 版本信息
- 发布状态

### 执行结果字段

- 拉取任务编号
- 拉取内容类型
- 成功/失败
- 导入数量
- 失败原因
- 操作人
- 拉取时间

### 关键交互建议

- 如果教材已拉取，再次拉取时提示：
  - 跳过
  - 覆盖更新
  - 仅拉取新增内容

### 推荐实现策略

第一期尽量不要做复杂增量比对，先支持：

- 首次拉取
- 再次拉取时按“跳过已存在”处理

## 6.2 学校教材管理

### 列表字段

- 教材名称
- 所属科目
- 来源
- 状态
- 章节数
- 更新时间
- 操作

### 筛选项

- 教材名称
- 所属科目
- 来源
- 状态

### 行操作

- 编辑
- 停用 / 启用
- 删除
- 进入章节管理

### 表单字段

- 教材名称
- 所属科目
- 来源（展示只读）
- 状态
- 简介/备注

### 规则建议

- 系统拉取来的教材可编辑，但保留来源标识
- 如果需要更严谨，可增加“是否允许修改系统来源内容”的产品开关

## 6.3 学校章节管理

### 页面目标

维护学校教材章节树，并可组织章节与知识点的教学关系。

### 字段

- 章节名称
- 所属教材
- 上级章节
- 排序号
- 标签
- 关联知识点
- 章节说明/备注

### 节点操作

- 新增
- 编辑
- 删除
- 拖拽排序
- 调整层级

### 推荐交互

- 点击树节点右侧更多按钮展开操作
- 支持右侧抽屉编辑

## 6.4 学校知识点管理

### 列表字段

- 知识点名称
- 所属科目
- 来源
- 标签数
- 状态
- 关联教材数
- 关联章节数
- 更新时间
- 操作

### 筛选项

- 知识点名称
- 所属科目
- 来源
- 标签
- 状态

### 行操作

- 编辑
- 启用 / 停用
- 删除
- 跳转关系管理

### 表单字段

- 知识点名称
- 所属科目（只读展示）
- 描述/定义
- 来源（只读）
- 状态
- 标签
- 关联教材
- 关联章节

## 6.5 学校知识图谱关系

### 列表字段

- 起点知识点
- 终点知识点
- 关系类型
- 关系说明
- 操作

### 筛选项

- 所属科目
- 关系类型

### 行操作

- 删除

### 一期建议

- 先做列表管理
- 图谱可视化放到后续版本

## 6.6 学校标签管理

### 列表字段

- 标签名称
- 标签分类
- 来源
- 状态
- 使用次数
- 更新时间
- 操作

### 行操作

- 学校标签：编辑 / 删除 / 启用停用
- 系统标签：只读展示

### 关键规则

- 系统标签不可直接修改
- 学校标签可完全管理

## 6.7 班级管理

### 列表字段

- 班级名称
- 状态
- 学生人数
- 备注
- 更新时间
- 操作

### 表单字段

- 班级名称
- 状态
- 备注

## 6.8 学生名单管理

### 列表字段

- 学生姓名
- 学号
- 状态
- 联系方式
- 关联账号
- 所属班级
- 更新时间
- 操作

### 筛选项

- 学生姓名
- 学号
- 状态
- 班级

### 表单字段

- 学生姓名
- 学号
- 状态
- 联系方式
- 关联账号
- 所属班级

### 建议补充能力

- 批量导入
- 批量分班
- 导出名单

---

## 7. 页面层级和跳转关系

## 7.1 系统端

```mermaid
flowchart TD
    A["业务内容管理"] --> B["科目管理"]
    A --> C["教材管理"]
    A --> D["知识点管理"]
    A --> E["知识图谱关系"]
    A --> F["标签管理"]
    C --> G["章节管理(教材内页)"]
```

## 7.2 学校端

```mermaid
flowchart TD
    A["教学内容管理"] --> B["拉取系统内容"]
    A --> C["教材管理"]
    A --> D["知识点管理"]
    A --> E["知识图谱关系"]
    A --> F["标签管理"]
    C --> G["章节管理(教材内页)"]
    H["教学组织管理"] --> I["班级管理"]
    H --> J["学生名单管理"]
```

---

## 8. 权限设计建议

## 8.1 系统端权限点

- `subject:view`
- `subject:create`
- `subject:update`
- `subject:disable`
- `subject:sort`
- `textbook:view`
- `textbook:create`
- `textbook:update`
- `textbook:publish`
- `textbook:disable`
- `chapter:view`
- `chapter:create`
- `chapter:update`
- `chapter:sort`
- `knowledge:view`
- `knowledge:create`
- `knowledge:update`
- `knowledge:publish`
- `knowledge:disable`
- `knowledge_relation:view`
- `knowledge_relation:create`
- `knowledge_relation:delete`
- `tag:view`
- `tag:create`
- `tag:update`
- `tag:disable`

## 8.2 学校端权限点

- `school_content_pull:view`
- `school_content_pull:execute`
- `school_textbook:view`
- `school_textbook:create`
- `school_textbook:update`
- `school_textbook:delete`
- `school_chapter:view`
- `school_chapter:create`
- `school_chapter:update`
- `school_chapter:delete`
- `school_knowledge:view`
- `school_knowledge:create`
- `school_knowledge:update`
- `school_knowledge:delete`
- `school_relation:view`
- `school_relation:create`
- `school_relation:delete`
- `school_tag:view`
- `school_tag:create`
- `school_tag:update`
- `school_tag:delete`
- `school_class:view`
- `school_class:create`
- `school_class:update`
- `school_class:delete`
- `school_student:view`
- `school_student:create`
- `school_student:update`
- `school_student:delete`
- `school_student:import`

---

## 9. 数据库表设计建议

以下是偏一期可落地的最小设计。

## 9.1 系统侧

### `sys_subject`

- `id`
- `name`
- `status`
- `sort`
- `remark`
- `created_at`
- `updated_at`
- `created_by`
- `updated_by`

### `sys_textbook`

- `id`
- `subject_id`
- `name`
- `version_name`
- `publisher`
- `volume`
- `description`
- `biz_status`
- `publish_status`
- `published_at`
- `unpublished_at`
- `created_at`
- `updated_at`
- `created_by`
- `updated_by`

### `sys_chapter`

- `id`
- `textbook_id`
- `parent_id`
- `name`
- `sort`
- `remark`
- `status`
- `created_at`
- `updated_at`

### `sys_tag`

- `id`
- `name`
- `category`
- `status`
- `remark`
- `created_at`
- `updated_at`

### `sys_chapter_tag_rel`

- `id`
- `chapter_id`
- `tag_id`

### `sys_knowledge_point`

- `id`
- `subject_id`
- `name`
- `description`
- `biz_status`
- `publish_status`
- `published_at`
- `unpublished_at`
- `created_at`
- `updated_at`

### `sys_knowledge_tag_rel`

- `id`
- `knowledge_point_id`
- `tag_id`

### `sys_knowledge_textbook_rel`

- `id`
- `knowledge_point_id`
- `textbook_id`

### `sys_knowledge_chapter_rel`

- `id`
- `knowledge_point_id`
- `chapter_id`

### `sys_knowledge_relation`

- `id`
- `from_knowledge_id`
- `to_knowledge_id`
- `relation_type`
- `remark`
- `created_at`
- `updated_at`

## 9.2 学校侧

### `school_textbook`

- `id`
- `school_id`
- `subject_id`
- `source_type`
- `source_textbook_id`
- `name`
- `description`
- `status`
- `created_at`
- `updated_at`

### `school_chapter`

- `id`
- `school_id`
- `textbook_id`
- `parent_id`
- `source_chapter_id`
- `name`
- `sort`
- `remark`
- `status`
- `created_at`
- `updated_at`

### `school_tag`

- `id`
- `school_id`
- `source_type`
- `source_tag_id`
- `name`
- `category`
- `status`
- `remark`
- `created_at`
- `updated_at`

### `school_knowledge_point`

- `id`
- `school_id`
- `subject_id`
- `source_type`
- `source_knowledge_id`
- `name`
- `description`
- `status`
- `created_at`
- `updated_at`

### `school_knowledge_relation`

- `id`
- `school_id`
- `from_knowledge_id`
- `to_knowledge_id`
- `relation_type`
- `remark`
- `created_at`
- `updated_at`

### `school_content_pull_record`

- `id`
- `school_id`
- `subject_id`
- `pull_type`
- `options_json`
- `result_status`
- `result_summary`
- `operator_id`
- `created_at`

### `school_class`

- `id`
- `school_id`
- `name`
- `status`
- `remark`
- `created_at`
- `updated_at`

### `school_student`

- `id`
- `school_id`
- `name`
- `student_no`
- `status`
- `mobile`
- `user_id`
- `created_at`
- `updated_at`

### `school_student_class_rel`

- `id`
- `school_id`
- `student_id`
- `class_id`

---

## 10. 接口设计建议

## 10.1 系统端

- `GET /api/sys/subjects`
- `POST /api/sys/subjects`
- `PUT /api/sys/subjects/{id}`
- `PATCH /api/sys/subjects/{id}/status`
- `PATCH /api/sys/subjects/sort`

- `GET /api/sys/textbooks`
- `POST /api/sys/textbooks`
- `PUT /api/sys/textbooks/{id}`
- `PATCH /api/sys/textbooks/{id}/status`
- `PATCH /api/sys/textbooks/{id}/publish-status`
- `GET /api/sys/textbooks/{id}/chapters`

- `POST /api/sys/chapters`
- `PUT /api/sys/chapters/{id}`
- `DELETE /api/sys/chapters/{id}`
- `PATCH /api/sys/chapters/sort`

- `GET /api/sys/knowledge-points`
- `POST /api/sys/knowledge-points`
- `PUT /api/sys/knowledge-points/{id}`
- `PATCH /api/sys/knowledge-points/{id}/status`
- `PATCH /api/sys/knowledge-points/{id}/publish-status`

- `GET /api/sys/knowledge-relations`
- `POST /api/sys/knowledge-relations`
- `DELETE /api/sys/knowledge-relations/{id}`

- `GET /api/sys/tags`
- `POST /api/sys/tags`
- `PUT /api/sys/tags/{id}`
- `PATCH /api/sys/tags/{id}/status`

## 10.2 学校端

- `GET /api/school/content-pulls/available`
- `POST /api/school/content-pulls`
- `GET /api/school/content-pulls/history`

- `GET /api/school/textbooks`
- `POST /api/school/textbooks`
- `PUT /api/school/textbooks/{id}`
- `DELETE /api/school/textbooks/{id}`

- `GET /api/school/textbooks/{id}/chapters`
- `POST /api/school/chapters`
- `PUT /api/school/chapters/{id}`
- `DELETE /api/school/chapters/{id}`
- `PATCH /api/school/chapters/sort`

- `GET /api/school/knowledge-points`
- `POST /api/school/knowledge-points`
- `PUT /api/school/knowledge-points/{id}`
- `DELETE /api/school/knowledge-points/{id}`

- `GET /api/school/knowledge-relations`
- `POST /api/school/knowledge-relations`
- `DELETE /api/school/knowledge-relations/{id}`

- `GET /api/school/tags`
- `POST /api/school/tags`
- `PUT /api/school/tags/{id}`
- `DELETE /api/school/tags/{id}`

- `GET /api/school/classes`
- `POST /api/school/classes`
- `PUT /api/school/classes/{id}`
- `DELETE /api/school/classes/{id}`

- `GET /api/school/students`
- `POST /api/school/students`
- `PUT /api/school/students/{id}`
- `DELETE /api/school/students/{id}`
- `POST /api/school/students/import`

---

## 11. 关键业务规则

## 11.1 关于“拉取”

建议学校拉取采用“复制副本”模式，而不是直接引用系统数据：

- 系统内容作为模板
- 拉取后在学校侧生成本地数据
- 学校可自行修改
- 系统与学校数据解耦

优点：

- 权限简单
- 历史可追溯
- 不会因系统内容变化直接影响学校数据

## 11.2 关于“来源”

所有学校侧教材、知识点、标签、章节建议保留以下字段：

- `source_type`
- `source_xxx_id`

这样可以支持：

- 展示来源
- 后续增量同步
- 审计

## 11.3 关于“删除”

建议：

- 系统端优先停用，不做硬删除
- 学校端可删除本校自建数据
- 学校端删除系统拉取数据时，如已被教学业务使用，建议改为停用

## 11.4 关于“章节与知识点”

建议一期就明确：

- 知识点独立于章节
- 章节是目录结构
- 章节和知识点的关联只是引用关系

这样后续扩展会更轻松：

- 同一知识点可出现在多个教材 / 多个章节
- 支持跨教材知识图谱

---

## 12. 推荐的页面原型结构

每个列表页尽量统一为：

- 顶部：面包屑 + 标题 + 副标题
- 中部：筛选区
- 下方：表格列表
- 右上：新增按钮
- 行内：编辑 / 状态切换 / 删除 / 更多

每个编辑页优先使用：

- 简单对象：弹窗
- 树结构对象：抽屉或详情侧栏
- 复杂对象：独立详情页

对应建议：

- 科目：弹窗
- 标签：弹窗
- 知识点：抽屉或弹窗
- 教材：抽屉或独立编辑页
- 章节：树页 + 右侧抽屉
- 拉取系统内容：独立页面
- 学生导入：弹窗或独立页

---

## 13. 一期上线范围建议

如果你希望第一期尽快落地，我建议范围收敛为：

- 系统端
  - 科目管理
  - 教材管理
  - 章节管理
  - 知识点管理
  - 标签管理
  - 知识关系管理
  - 教材/知识点发布能力
- 学校端
  - 拉取系统内容
  - 教材管理
  - 章节管理
  - 知识点管理
  - 标签管理
  - 班级管理
  - 学生名单管理

可延后项：

- 图谱可视化
- 增量同步策略
- 批量导入高级校验
- 教材版本复杂模型
- 细颗粒度内容对比

---

## 14. 最终推荐落地方式

如果你是基于已有后台继续扩展，推荐按下面顺序推进：

1. 先补菜单和权限点
2. 再落系统端核心对象：科目、教材、章节、知识点、标签、关系
3. 再做学校端复制模型和拉取逻辑
4. 最后补班级和学生名单

这样做的原因：

- 系统端是学校端的数据源
- 学校端复制逻辑依赖系统端数据结构稳定
- 班级和学生模块相对独立，放后面不阻塞内容模块

---

## 15. 当前结论

结合你已有的后台方向，这次新增最适合放在现有后台下的一级业务模块“业务内容管理”中，并按“双端模型”设计：

- 系统端维护标准内容与发布范围
- 学校端拉取并维护本校副本

其中最关键的产品决策已经明确：

- 科目只在系统端管理
- 知识点独立于章节
- 学校拉取后拥有本地可编辑副本
- 标签无年级维度
- 班级与学生名单仅学校端存在

如果后续你要继续往“开发稿”推进，下一步最适合做的是这三件事之一：

- 把这份方案细化成“页面线框和按钮级交互”
- 把这份方案转成“数据库 DDL + 接口文档”
- 按你现有前端技术栈，直接开始搭页面结构和路由
