window.VIRTUAL_STAINING_STUDIES = [
  {
    "date": "2019-03-04",
    "author": "Rivenson et al.",
    "venue": "Nature Biomedical Engineering",
    "doi": "10.1038/s41551-019-0362-y",
    "kind": "he",
    "level": "paired",
    "name": "Label-free virtual staining",
    "zh": {
      "cancer": "多器官",
      "team": "Yair Rivenson、Aydogan Ozcan 共同通讯（UCLA）",
      "method": "自体荧光 → H&E / 特殊染色。人体唾液腺、甲状腺、肾、肝和肺，同一标本化学染色作参照。",
      "finding": "盲法病理比较未见重大不一致，建立了无标记成像到数字染色的可行性。",
      "limit": "早期多组织技术验证；不能推断特定癌种的诊断准确率。"
    },
    "en": {
      "cancer": "Multiple organs",
      "team": "Yair Rivenson and Aydogan Ozcan, co-corresponding authors (UCLA)",
      "method": "Autofluorescence → H&E / special stains. Human salivary gland, thyroid, kidney, liver and lung; chemical staining of the same specimens served as reference.",
      "finding": "Blinded pathology comparison found no major discordances, demonstrating technical feasibility.",
      "limit": "Early multi-tissue validation; it does not establish cancer-specific diagnostic accuracy."
    }
  },
  {
    "date": "2024-07-26",
    "author": "Wong et al.",
    "venue": "Modern Pathology",
    "doi": "10.1016/j.modpat.2024.100573",
    "kind": "he",
    "level": "reader",
    "name": "Virtual H&E and PIN4",
    "zh": {
      "cancer": "前列腺癌",
      "team": "Carson McNeil、Yang Wang（Verily Life Sciences）通讯；Google、Leica Biosystems 合作",
      "method": "未染色前列腺组织高光谱自体荧光 → H&E 与 PIN4 IHC（CK5/6、p63、AMACR）。",
      "finding": "结合泌尿病理专家阅片与已验证的 Gleason 评分模型评估虚拟染色。",
      "limit": "特定平台和任务的阅片证据；未证明可替代其他癌种或平台下的实染。"
    },
    "en": {
      "cancer": "Prostate cancer",
      "team": "Carson McNeil and Yang Wang (Verily Life Sciences), with Google and Leica Biosystems",
      "method": "Hyperspectral autofluorescence of unstained prostate tissue → H&E and PIN4 IHC (CK5/6, p63 and AMACR).",
      "finding": "Evaluation combined genitourinary pathologist review with a previously validated Gleason scoring model.",
      "limit": "Reader evidence is specific to this platform and task; it does not establish replacement across settings."
    }
  },
  {
    "date": "2024-09-09",
    "author": "Pati et al.",
    "venue": "Nature Machine Intelligence",
    "doi": "10.1038/s42256-024-00889-5",
    "kind": "ihc",
    "level": "paired",
    "name": "VirtualMultiplexer",
    "zh": {
      "cancer": "前列腺癌 · 胰腺癌",
      "team": "Marianna Kruithof-de Julio（University of Bern）、Marianna Rapsomaniki（University of Lausanne 等）共同通讯",
      "method": "H&E → 单标记虚拟 IHC；以 EMPaCT 前列腺组织芯片开发，胰腺癌组织芯片含 117 例。",
      "finding": "从前列腺队列扩展到胰腺组织作跨组织探索，原文同时报告基质假信号和 CD146⁺ 血管漏检。",
      "limit": "训练使用不配对图像；形态逼真或跨癌种可生成不等于逐细胞与实染一致。"
    },
    "en": {
      "cancer": "Prostate · Pancreatic cancer",
      "team": "Marianna Kruithof-de Julio (University of Bern) and Marianna Rapsomaniki (University of Lausanne and collaborators), co-corresponding authors",
      "method": "H&E → virtual single-marker IHC. Development used the EMPaCT prostate tissue microarray; a pancreatic tissue microarray included 117 cases.",
      "finding": "The study explored cross-tissue transfer to pancreas and reported stromal false signals and missed CD146-positive vessels.",
      "limit": "Training used unpaired images; visual plausibility and cross-tissue transfer do not establish cell-level agreement."
    }
  },
  {
    "date": "2025-05-22",
    "author": "Park, Shin et al.",
    "venue": "Nature Communications",
    "doi": "10.1038/s41467-025-59820-0",
    "kind": "he",
    "level": "paired",
    "name": "3D holotomography → H&E",
    "zh": {
      "cancer": "结肠癌",
      "team": "Tae Hyun Hwang（Vanderbilt）、YongKeun Park（KAIST）共同通讯；Su-Jin Shin（Yonsei University Gangnam Severance Hospital）共同第一",
      "method": "无染色结肠癌厚切片三维折射率成像 → 虚拟 H&E；以化学 H&E 作方法验证。",
      "finding": "展示最高 50 μm 厚切片中的三维组织微结构。",
      "limit": "不是临床诊断多中心验证；厚度、制片及设备差异会影响外推。"
    },
    "en": {
      "cancer": "Colon cancer",
      "team": "Tae Hyun Hwang (Vanderbilt) and YongKeun Park (KAIST), co-corresponding; Su-Jin Shin (Yonsei University Gangnam Severance Hospital), co-first",
      "method": "3D refractive-index imaging of unstained thick colon cancer sections → virtual H&E, with chemical H&E as a methodological reference.",
      "finding": "Demonstrated 3D tissue microanatomy in sections up to 50 μm thick.",
      "limit": "Not a multicenter diagnostic validation; section thickness, preparation and hardware affect generalizability."
    }
  },
  {
    "date": "2025-06-16",
    "author": "Huang, Li et al.",
    "venue": "Nature Biomedical Engineering",
    "doi": "10.1038/s41551-025-01421-9",
    "kind": "qc",
    "level": "qa",
    "name": "AQuA hallucination detection",
    "zh": {
      "cancer": "人体组织切片",
      "team": "Aydogan Ozcan 团队（UCLA），Luzhe Huang、Yuzhu Li 共同第一",
      "method": "对生成式虚拟染色做图像质控；对照化学染色，在测试中检查形态偏差。",
      "finding": "AQuA 不依赖部署时已有配对实染，可筛查部分看似逼真但失真的输出。",
      "limit": "质控性能不等于生成正确；对新扫描仪、癌种或生成器仍需验证。"
    },
    "en": {
      "cancer": "Human tissue sections",
      "team": "Aydogan Ozcan group (UCLA); Luzhe Huang and Yuzhu Li, co-first authors",
      "method": "Image QA for generative virtual staining; chemical-stain references were used in testing for morphological departures.",
      "finding": "AQuA can flag some plausible-looking errors without requiring paired chemical staining at inference time.",
      "limit": "QA does not guarantee correctness; new scanners, cancers or generators still require validation."
    }
  },
  {
    "date": "2025-08-04",
    "author": "Andani, Chen et al.",
    "venue": "Nature Machine Intelligence",
    "doi": "10.1038/s42256-025-01074-y",
    "kind": "multi",
    "level": "external",
    "name": "HistoPlexer",
    "zh": {
      "cancer": "黑色素瘤",
      "team": "Viktor H. Koelzer、Gunnar Rätsch 共同通讯；Swiss Tumor Profiler Consortium 与 ETH Zürich 等团队",
      "method": "H&E → 11 个蛋白标记的 IMC 图；TuPro 转移性黑色素瘤，同组织块连续切片作实测对照。",
      "finding": "同时生成多标记图；另在独立 TCGA-SKCM 队列探索预后和免疫亚型。",
      "limit": "TCGA 下游外测不是患者配对 IMC 验证；相邻切片也不能保证逐细胞对应。"
    },
    "en": {
      "cancer": "Melanoma",
      "team": "Viktor H. Koelzer and Gunnar Rätsch, co-corresponding; Swiss Tumor Profiler Consortium and ETH Zürich collaborators",
      "method": "H&E → IMC-like maps for 11 proteins. Metastatic melanoma from TuPro; measured IMC used consecutive sections from the same block.",
      "finding": "Generated multiple markers jointly and examined downstream prognosis and immune subtypes in independent TCGA-SKCM cases.",
      "limit": "External downstream testing in TCGA is not paired IMC validation; adjacent sections do not guarantee cell-level registration."
    }
  },
  {
    "date": "2026-03-12",
    "author": "Sun et al.",
    "venue": "npj Breast Cancer",
    "doi": "10.1038/s41523-026-00915-2",
    "kind": "he",
    "level": "reader",
    "name": "Multispectral virtual H&E",
    "zh": {
      "cancer": "乳腺癌",
      "team": "Xingye Chen（Beihang University）、Jiandong Wang（Chinese PLA General Hospital）共同通讯",
      "method": "多光谱自体荧光 → 虚拟 H&E；五位乳腺病理医生盲评。",
      "finding": "82.2% 指虚拟图像的整体染色评分不低于标准图像。",
      "limit": "这个百分比不是诊断准确率；评分差异不显著也不能证明预设界值下的非劣效。"
    },
    "en": {
      "cancer": "Breast cancer",
      "team": "Xingye Chen (Beihang University) and Jiandong Wang (Chinese PLA General Hospital), co-corresponding authors",
      "method": "Multispectral autofluorescence → virtual H&E, evaluated by five blinded breast pathologists.",
      "finding": "82.2% refers to virtual images with overall staining scores no lower than standard images.",
      "limit": "This percentage is not diagnostic accuracy; a nonsignificant score difference does not establish noninferiority."
    }
  },
  {
    "date": "2026-11-13",
    "author": "Fan et al.",
    "venue": "Nature Cancer",
    "doi": "10.1038/s43018-026-01270-8",
    "kind": "multi",
    "level": "external",
    "name": "Hist2Prot",
    "zh": {
      "cancer": "结肠癌等",
      "team": "Sen Yang、Wenjun Deng、Xiang Pan、Shanye Yin 共同通讯；Ant Group、MGH/Harvard、Jiangnan University、Albert Einstein/Montefiore 等机构合作",
      "method": "H&E → 单细胞空间蛋白图；同片 G4X 作配对参考，另有独立同平台与外部跨平台蛋白数据；COAD 内测 6 人。",
      "finding": "推断图能重现部分细胞与组织空间模式；7 个队列共 1,774 人用于下游不同任务。",
      "limit": "1,774 不是结肠癌样本数；下游预测不能证明可替代实测蛋白或用于选药。"
    },
    "en": {
      "cancer": "Colon and other cancers",
      "team": "Sen Yang, Wenjun Deng, Xiang Pan and Shanye Yin, co-corresponding; Ant Group, MGH/Harvard, Jiangnan University and Albert Einstein/Montefiore collaboration",
      "method": "H&E → single-cell spatial protein maps, with same-section G4X reference and independent same- and cross-platform protein datasets; COAD internal test: six patients.",
      "finding": "Inferred maps recovered some cellular and tissue patterns; seven cohorts totaling 1,774 patients supported separate downstream tasks.",
      "limit": "The 1,774 are not a colon cancer sample count; downstream prediction does not establish assay replacement or treatment selection."
    }
  }
];
