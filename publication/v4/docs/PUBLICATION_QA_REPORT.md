# Publication quality assurance report, Version 4.0 / 出版质量验收报告 4.0 版

Checks run on 19 December 2026. This is an **internal** assessment, made by the AI assistant that prepared the edition. It does not replace independent review, and no outside party has reviewed this paper.

检查日期为 2026 年 12 月 19 日。本报告是**内部**评估，由制作本版的 AI 助手完成，不能代替独立评审。本文尚未经任何外部评审。

"Pass" means the stated check was run and succeeded. "通过"表示所述检查已运行并成功。

## Gates 01 to 08 / 八道门禁

| Gate / 门禁 | Result / 结果 | Basis and limits / 依据与局限 |
| --- | --- | --- |
| 01 Strategic Consistency / 战略一致性 | Pass, self-assessed / 通过（自评） | One proposition, five hypotheses, three separations and eight stages run through all 28 chapters. The independent competition project is absent from text and figures, by test. WAOC is stated to be neither a product nor owned. |
| 02 Scientific Integrity / 科学诚信 | Pass with limits / 有保留通过 | Genesis is labelled a research programme and the six dimensions a proposed framework. Every hypothesis has a refutation condition. No hypothesis has been tested to its own standard. Thresholds are not yet publicly registered. |
| 03 Technical Evidence / 技术证据 | **Partial / 部分通过** | 30 entries with 20 fields. Records and code were read, and no experiment was re-run. Some fields are gaps. No claim is verified by a third party. Most sources are private, so outsiders cannot check them. |
| 04 Architecture Integrity / 架构完整性 | Pass, self-assessed / 通过（自评） | Figures 5, 6 and 7 and Tables 7.2, A.1 and A.2 agree. Figure 6 separates what exists from the target, and line style shows maturity. |
| 05 Safety and Human Sovereignty / 安全与人类自主权 | Pass as a design / 设计层面通过 | Chapter 25 and Appendix E. No system may enlarge its own authority. The amendment process has not been exercised, and the physical protections are a design with no implementation. |
| 06 Bilingual Consistency / 双语一致性 | Pass with limits / 有保留通过 | Structure, labels, citations and tables are identical by script. Carried-over Chinese passages were not read again in full. No independent native editor. |
| 07 Visual and Publication Quality / 视觉与出版质量 | Pass / 通过 | See the next table. |
| 08 Final Editorial Review / 最终编辑审阅 | **Internal only, outside review outstanding / 仅内部完成，外部评审未进行** | Five reading perspectives were applied internally. None was a person with that role. |

## Gate 07 in detail / 门禁 07 明细

| Check / 检查项 | Result / 结果 |
| --- | --- |
| Pages rendered and inspected as images / 逐页渲染查看 | 127 English, 117 Chinese. After the last fixes, the changed pages were inspected again |
| Blank pages / 空白页 | None by script |
| Missing glyphs or garbled text / 缺字与乱码 | None found |
| Fonts / 字体 | All embedded |
| Content wider than the page / 内容超宽 | None, measured in the browser |
| Contents page numbers / 目录页码 | All 36 chapter and appendix entries match, both editions |
| Figure numbers / 图号 | Figures 2 to 33 each have one caption sequence; Figure 1 is the cover |
| Figure resolution / 图片分辨率 | All vector. Neither PDF contains a bitmap |
| Links / 链接 | Internal links resolve. Outside addresses were checked when the references were prepared |
| References / 参考文献 | 110, all cited, none dangling |

Found and corrected in this pass: contents and figure lists spilling onto a second page, two nearly empty pages, label collisions in eight figures, and a broken label in Figure 24. Some chapters still end with a short page, because each chapter starts on a new one.

本次发现并修正：目录与图谱各溢出一页、两处几乎空白的页面、八幅图的标签重叠，以及图 24 的断行。由于每章另起一页，部分章节末页仍然较短。

## Gate 08, internal perspectives / 门禁 08 内部五种视角

| Perspective / 视角 | Strongest remaining objection / 仍然存在的最强异议 |
| --- | --- |
| Researcher / 研究者 | The samples are small and scored by their developers. H1 to H5 are testable but untested. |
| Architect / 架构师 | Of 18 exchanges between engines, four have code and one has a production record. The unified architecture is mostly a design. |
| Industry expert / 行业专家 | No outside user evidence appears. Performance was measured on one Apple computer. |
| Editor / 编辑 | 127 pages is long. The executive summary has to stand alone for most readers. |
| Outside reader / 外部读者 | The number of product names is demanding. Figure 5 and Appendix A are the remedy. |

## Website repository checks / 网站仓库检查

| Check / 检查项 | Result / 结果 |
| --- | --- |
| Content tests / 内容测试 | 43 of 43, seven of them new |
| TypeScript and production build / 类型检查与生产构建 | Pass. The first build attempt stopped on a Next.js security advisory, and an unchanged second attempt passed |
| ESLint | 0 errors, 16 warnings |
| `npm audit --omit=dev --audit-level=high`, as in CI | Pass, with two moderate advisories |
| Version 3.0 / 3.0 版 | Manuscripts, figures, PDFs and website unchanged |

## Failed or unresolved / 未通过与未解决事项

1. No third-party verification of any technical claim, and no outside review of the paper. / 没有任何技术主张经第三方验证，白皮书也未经外部评审。
2. No independent native-language edit in either language. / 两种语言均无独立母语编辑。
3. Retained project figures were not re-run. / 项目留存的数据没有重新运行。
4. Some registry fields are recorded as gaps, including missing raw logs. / 登记表中部分字段为证据缺口，包括缺失的原始日志。
5. Automated checks were failing or absent in several project repositories at the time of review. In one of them the checks fail before the tests run, so its test suite is not used as evidence. The projects are named in the internal copy only. / 审阅时若干项目仓库的自动检查失败或不存在；其中一个在测试运行前即失败，其测试套件未用作证据。项目名称只列在内部副本中。
6. Statements about other companies rest mostly on their own publications. / 关于其他公司的内容主要依据其自行发布的材料。
7. A critical advisory affects `cross-spawn`, a development dependency of the website. It predates this change and is outside the CI threshold, which covers production packages. It belongs in a separate change. / 网站的开发依赖 `cross-spawn` 有一条严重安全公告，早于本次变更，应另行处理。
8. PDFs were inspected as rendered by Chromium and Poppler. No print proof or screen-reader session was made. / 未做印刷打样，也未做屏幕阅读器测试。

## Decision needed / 待决定事项

Version 4.0 has not been released. Merging, replacing Version 3.0 on the website and announcing the release each need the owner's approval.

4.0 版尚未发布。合并、替换官网 3.0 版以及对外宣布，均需所有者批准。
