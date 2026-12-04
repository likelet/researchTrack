window.VIRTUAL_SPATIAL_STUDIES = [
  {
    "date": "2020-08-03",
    "author": "Schmauch et al.",
    "venue": "Nature Communications",
    "doi": "10.1038/s41467-020-17678-4",
    "kind": "bulk-label",
    "level": "proxy",
    "name": "HE2RNA",
    "zh": {
      "cancer": "多癌种",
      "team": "Benoît Schmauch、Gilles Wainrib 共同通讯（Owkin）。",
      "method": "以 TCGA 的 H&E 和 8,725 例配对 bulk RNA 标签训练；推断时输入是 H&E。",
      "finding": "从常规全切片预测病例级 RNA 表达，并用独立 CD3/CD20 染色检验部分局部热图。",
      "significance": "说明病例级 bulk 标签能帮助学习与形态相关的表达信号，可作弱监督基线。",
      "limit": "bulk 是训练标签，不是推断输入；IHC 代理验证不是对全转录组空间 RNA 的实测验证。"
    },
    "en": {
      "cancer": "Pan-cancer",
      "team": "Benoît Schmauch and Gilles Wainrib, co-corresponding authors (Owkin).",
      "method": "Trained on matched H&E and bulk RNA labels from 8,725 TCGA patients; inference uses H&E.",
      "finding": "Predicted case-level RNA expression from routine slides; independent CD3/CD20 stains were used to assess selected local maps.",
      "significance": "Shows how case-level bulk labels can teach morphology-associated expression, providing a weakly supervised baseline.",
      "limit": "Bulk is a training label, not an inference input; IHC proxy validation is not direct validation of spatial RNA across the transcriptome."
    }
  },
  {
    "date": "2024-01-02",
    "author": "Zhang et al.",
    "venue": "Nature Biotechnology",
    "doi": "10.1038/s41587-023-02019-9",
    "kind": "measured-st",
    "level": "spatial",
    "name": "iStar",
    "zh": {
      "cancer": "乳腺癌、结直肠癌等",
      "team": "Daiwei Zhang 等，Mingyao Li 团队（University of Pennsylvania）。",
      "method": "用实测空转 spot 和高分辨率 H&E 学习更细尺度的表达；也演示向仅有图像的切片转移。",
      "finding": "以乳腺癌等数据展示表达细化；部分超分辨评估使用 Xenium 聚合得到的模拟 Visium。",
      "significance": "提供了检验区域或亚 spot 表达是否保留空间结构的对照路线。",
      "limit": "实测 spot 约束不是 bulk 约束；接近单细胞尺度的预测不等于逐细胞实测。"
    },
    "en": {
      "cancer": "Breast and colorectal cancer, among others",
      "team": "Daiwei Zhang et al., Mingyao Li group (University of Pennsylvania).",
      "method": "Learns finer-scale expression from measured spatial spots and high-resolution H&E, with transfer to image-only sections also demonstrated.",
      "finding": "Demonstrated expression refinement, including breast cancer; some super-resolution tests used Xenium-derived pseudo-Visium data.",
      "significance": "Provides a comparator for testing whether regional or subspot expression maps retain spatial structure.",
      "limit": "Measured spot constraints differ from bulk constraints; near-cell-scale predictions are not direct measurements of individual cells."
    }
  },
  {
    "date": "2026-05-08",
    "author": "Shulman, Campagnolo et al.",
    "venue": "Cell",
    "doi": "10.1016/j.cell.2026.04.023",
    "kind": "image",
    "level": "spatial",
    "name": "Path2Space",
    "zh": {
      "cancer": "乳腺癌",
      "team": "Eldad D. Shulman、Eytan Ruppin 共同通讯（NCI Center for Cancer Research）。",
      "method": "从 H&E 与实测空转配对数据学习；推断只用 H&E。bulk 指标用于部分下游任务的比较。",
      "finding": "推断数千基因的空间表达，并在包括 TCGA 976 例乳腺癌在内的队列探索空间亚型与临床关联。",
      "significance": "是评估病例实测 bulk 能否带来额外定位精度的直接 H&E-only 基线。",
      "limit": "乳腺癌结果不能视作结直肠癌外部验证；下游临床关联不等于模型指导治疗获益。"
    },
    "en": {
      "cancer": "Breast cancer",
      "team": "Eldad D. Shulman and Eytan Ruppin, co-corresponding authors (NCI Center for Cancer Research).",
      "method": "Learns from paired H&E and measured spatial transcriptomics; inference uses only H&E. Bulk biomarkers serve as downstream comparators.",
      "finding": "Inferred spatial expression for thousands of genes and explored spatial subtypes and clinical associations in cohorts including 976 TCGA breast tumors.",
      "significance": "A direct H&E-only baseline when testing whether measured case-level bulk improves localization.",
      "limit": "Breast results are not external validation in colorectal cancer; downstream associations do not establish benefit from model-guided treatment."
    }
  },
  {
    "date": "2026-06-10",
    "author": "He et al.",
    "venue": "International Journal of Molecular Sciences",
    "doi": "10.3390/ijms27125259",
    "kind": "fusion",
    "level": "probabilistic",
    "name": "HistoMap",
    "zh": {
      "cancer": "结肠癌案例，多组织开发",
      "team": "Qiuju Zhang、Lei Cao 共同通讯（Harbin Medical University）。",
      "method": "从 bulk 解卷积并生成拟单细胞表达，再用 H&E 形态与单细胞/实测空转参考定位。研究展示了 14 例结直肠癌案例。",
      "finding": "生成候选空间分布，并在结肠癌中探索浸润前沿 SPP1⁺ 巨噬细胞与免疫排斥。",
      "significance": "直接展示了 bulk 提供病例表达约束、H&E 提供空间组织线索的融合思路。",
      "limit": "参考细胞不来自目标切片；概率投射不能当作该切片的逐细胞实测结果，模型关联也不证明因果。"
    },
    "en": {
      "cancer": "Colon cancer case study; multi-tissue development",
      "team": "Qiuju Zhang and Lei Cao, co-corresponding authors (Harbin Medical University).",
      "method": "Deconvolves bulk and simulates single-cell profiles, then maps them using H&E morphology and single-cell/measured spatial references. The paper illustrates 14 colorectal cancer cases.",
      "finding": "Generated candidate spatial maps and explored SPP1-positive macrophages at the invasive front and immune exclusion in colon cancer.",
      "significance": "Illustrates how bulk can constrain case-level expression while H&E supplies evidence about spatial organization.",
      "limit": "Reference cells do not originate from the target section; probabilistic projection is not measured cell-level ground truth and does not establish causality."
    }
  }
];
