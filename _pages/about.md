---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---
<!-- 
{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}
 -->
<span class='anchor' id='about-me'></span>

I am a Postdoctoral Researcher in the Schmitz Lab at the University of Georgia, working at the intersection of **AI for Science** and plant biology — building deep learning and epigenome-informed foundation models to decode the regulatory logic of plant genomes. I earned my Ph.D. in Bioinformatics from Zhejiang University.

My research integrates single-cell/spatial multi-omics with sequence-based deep learning to uncover how plant genomes encode cell-type-specific regulatory programs, exemplified by **PEAgent**, a deep-learning framework I developed that predicts single-cell chromatin accessibility directly from DNA sequence across soybean, maize, and rice. My work has been featured in leading journals, including *Developmental Cell*, *Molecular Plant*, and *Trends in Plant Science*.

I serve as a reviewer for *Communication Biology*.

I serve as a Youth Editorial Board Member of *AI Plus*.

<!--  
 <a href='https://scholar.google.com/citations?user=CXUsnsAAAAAJ'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=引用"></a>。
 -->



🧬 **Research Interests**
- Deep learning and epigenome-informed foundation models for plant systems biology (AI for Science)
- Single-cell and spatial multi-omics
- Plant epigenetics



<span class='anchor' id='educations'></span>

# 🎓 Educations
- *2025 - Present*, University of Georgia, Genetics department, Schmitz Lab, Postdoctoral Researcher
- *2024 - 2025*,  University of Michigan, LSA/MCDB, Marand Lab, Research Scholar
- *2020 - 2025*,  Zhejiang University, Bioinformatics, Ph.D 
- *2016 - 2020*,  Zhejiang University, College of Agriculture and Biotechnology, Bachelor Degree （top 1%）
 







<span class='anchor' id='publications'></span>

# 📝 Publications

---
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">The Plant Cell, 2026</div><img src='images/ST_review_TPC.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

`14. Unlocking the full potential of spatial omics in plants: Practical challenges, solutions, and a path forward.`
- Min-Yao Jhu, Max Minne, Ziliang Luo, Hannah Dörpholz, Jie Yao, M Shahid Mukhtar, Fern Mathieu, Marta Peirats-Llobet, Travis Lee, Pau Formosa-Jordan, Siyu Song, Marc Libault, Che-Wei Hsu, Trevor M Nolan, Tatsuya Nobori, Christopher R Anderton, Robert J Schmitz, David Jackson, Miguel Moreno-Risueno, Hilde Nelissen, Rüdiger Simon, Rosangela Sozzani, Keiko Sugimoto. (2026). DOI: [10.1093/plcell/koag282](https://doi.org/10.1093/plcell/koag282)
### *The Plant Cell* (IF=13.5)

</div>
</div>


<div class='paper-box'><div class='paper-box-text' style='max-width:100%; padding-left:0;' markdown="1">

`13. Sequence-based modeling of plant epigenomes reveals cell-type-specific cis-regulatory grammar.`
- Jie Yao, Jiaqi Li, Xuan Zhang, Xiang Li, Alexandre P. Marand, Ethan Pickering, Robert J. Schmitz*. (2026). DOI: [10.64898/2026.07.22.740070](https://doi.org/10.64898/2026.07.22.740070)
### *bioRxiv*

{: .gray-box}
- Developed **PEAgent**, a deep-learning framework that predicts single-cell chromatin accessibility directly from DNA sequence across soybean, maize, and rice (355,000+ cells spanning 320 cell types).
- Identified 243 conserved cis-regulatory patterns, with TCP and bHLH motifs showing the strongest conservation, and revealed two distinct cooperative modes acting at short- and nucleosome-scale distances.
- Outperforms traditional sequence-conservation methods at identifying functional regulatory elements and predicting variant effects on gene regulation.
- Explore the model and resources at [PEAgent](https://peagent.org/)

</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Nature Plants, 2026</div><img src='images/scPlantReg.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

`12. Single-cell chromatin accessibility and cis-regulatory element analyses in plants using the scPlantReg platform.`
- Haidong Yan, Yarong Jin, Chengran Wang, Xinxin Zhang, Jiyuan Jia, Xiaofang Cao, Alexandre P. Marand, Mao Xia, Xuan Zhang, Yun Zhong, Xin Tang, Qiang Zhai, Tao Liu, Shilin Tian, Xiaoqin Li, Xiang Li, Jie Yao, Robert J. Schmitz, Zhaoming Wang and Linkai Huang. (2026). DOI: [10.1038/s41477-026-02289-6](https://doi.org/10.1038/s41477-026-02289-6)
### *Nature Plants* (IF5=17.0)

{: .gray-box}
- `scPlantReg` is an end-to-end framework and database for plant scATAC-seq.
- It supports cross-species regulatory comparison across 8 plant species. Website: [scPlantReg](http://scplantreg.com/home)

</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Molecular Plant, 2025</div><img src='images/POCT_25_MP.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

`11. The plant ontology of cell types.`
- Hongyu Chen, Pu Liang, Xiaolin Lu, Shuai Jiang, Jingjing Jin, Jiaqi Cai, Yaqian Lu, Dihuai Zheng, Jie Yao, Qinjie Chu, Huixia Shou, Chengxin Fu, Tingting Lu, Yi Jing, Yinqi Bai, Ning Yang, Silin Zhong, Jun Xiao, Fang Yang, Xing Guo, Jixian Zhai, Alexandre P. Marand, Zhixi Tian, Fan Chen, Jian Xu, Yuling Jiao, Dijun Chen, Peijian Cao, Xiaofeng Cui, Dave Jackson, Tatsuya Nobori, Xiaofeng Gu, Jiawei Wang, James Whelan, Jianbing Yan, Robert J. Schmitz, Zhang Zhang, Longjiang Fan, POCT Consortium. (2025).  DOI: [10.1016/j.molp.2025.12.025](https://doi.org/10.1016/j.molp.2025.12.025) 
### *Molecular Plant* (IF=24.1)

</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Molecular Plant, 2025</div><img src='images/plantscRNAdb_4_MP_2025.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

`10. PlantscRNAdb 4.0: Improved marker identification and annotation under a cell type uniformity for plants.`
- Dihuai Zheng, Xiaolin Lu, Yaqian Lu, Pu Liang, Nianmin Shang, Jiwei Xu, Jie Yao, Fangyu Mo, Qinjie Chu, Longjiang Fan, Hongyu Chen. (2025).  DOI: [10.1016/j.molp.2025.12.026](https://doi.org/10.1016/j.molp.2025.12.026) 
### *Molecular Plant* (IF=24.1)

</div>
</div>



<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Trends in Plant Science, 2025</div><img src='images/spatial-review.jpg' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

`9. Advances in plant spatial multi-omics data analysis.`
- Jie Yao, Alexandre P. Marand, Yinqi Bai, Robert J. Schmitz, Longjiang Fan*. (2025).  DOI: [10.1016/j.tplants.2025.10.005](https://doi.org/10.1016/j.tplants.2025.10.005) 
### *Trends in Plant Science* (IF=20.8)

{: .gray-box}
- Plant spatial omics is advancing from transcriptomics to multi-omics, with subcellular resolution enabling studies in non-model species and mature tissues.
- A step-by-step workflow is presented for spatial multi-omics data analysis in plants.
- Key computational tools and plant-specific analytical considerations are summarized.
- Spatial multi-omics reveals regulatory mechanisms of cell development, stress response, plant–microbe interaction, and cross-species evolution.

</div>
</div>





<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Briefings in Bioinformatics, 2025</div><img src='images/Kmer.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">


`8. mKmer: An unbiased K-mer embedding of microbiomic single-microbe RNA sequencing data.`
- Fangyu Mo, Qinghong Qian, Dihuai Zheng, Wenjie Cai, Xiaolin Lu, Jie Yao, Hongyu Chen, Yujie Huang, Xiang Zhang, Sanling Wu, Yifei Shen, Yingqi Bai, Yongcheng Wang*, Weiqin Jiang*, Longjiang Fan*. (2025).  DOI: [10.1093/bib/bbaf227](https://doi.org/10.1093/bib/bbaf227) 
### *Briefings in Bioinformatics* (IF=6.8)



</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Science Press, 2024</div><img src='images/book.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">


`7. Fundamentals of single-cell omics (1st ed.)`
- Longjiang Fan, Yongcheng Wang, Qinjie Chu, Yinqi Bai, Tingting Lu, Xing Guo, Jie Yao, Hongyu Chen, Lu Chen, Hongshan Guo, Yifei Shen, Shiping Liu, Shenyu Ni, Binnan He, Wenwen Shao, Nianmin Shang (2024). Science Press. ISBN 978-7-03-079344-7

</div>
</div>





<div class='paper-box'><div class='paper-box-image'><div><div class="badge">bioRxiv, 2024</div><img src='images/ppEffect_bioRxiv.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">


`6. Sub-clustering, marker identification and multi-omics integration influenced by protoplasting in plant scRNA-seq data analysis`
-  Jie Yao, Nianmin Shang, Hongyu Chen, Yurong Hu, Qian-Hao Zhu, Longjiang Fan, Chuyu Ye, Qinjie Chu*. (2024). DOI: [10.1101/2024.12.14.628512](https://doi.org/10.1101/2024.12.14.628512)
### *bioRxiv* 


</div>
</div>






<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Developmental Cell, 2024</div><img src='images/cover.tif.jpg' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">


`5. Spatiotemporal transcriptomic landscape of rice embryonic cells during seed germination`
-	Jie Yao<sup>+</sup>, Qinjie Chu<sup>+</sup>, Xing Guo<sup>+</sup>, Wenwen Shao<sup>+</sup>, Nianmin Shang, Kang Luo, Xiaohan Li, Hongyu Chen, Qing Cheng, Fangyu Mo, Fan Xu, Fu Guo, Qian-Hao Zhu, Shuiguang Deng, Chengcai Chu, Xun Xu, Huan liu* and Longjiang Fan*. (2024). DOI: [10.1016/j.devcel.2024.05.016](https://doi.org/10.1016/j.devcel.2024.05.016)
### *Developmental Cell* (IF=11.5)

{: .gray-box}
  - Establish a rice embryo germination spatiotemporal transcriptomic census
  - Develop AI-based plant cell wall segmentation for precise cell-type identification  
  - Identify scutellum cell subtypes and cell-type-specific gene expression pattern  
  - OsMFT2 specifically expressed in SCL2, with decreasing trends during seed germination


</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">JID, 2022</div><img src='images/2022_JID.jpg' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

`4. A Manually curated database and analysis platform of cell markers of scars.`
- Yan Zheng<sup>+</sup>, Jie Yao<sup>+</sup>, Xiner Shen, Haijun Cheng, Yinbo Peng, Weiqiang Tan, Michael P. Timko, Longjiang Fan*. (2022). DOI: [10.1016/j.jid.2022.10.008](https://doi.org/10.1016/j.jid.2022.10.008)
### *Journal of Investigative Dermatology* (IF=8.3)

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Molecular Plant, 2021 </div><img src='images/2021_MP.jpg' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

`3. PlantscRNAdb: A Database for Plant Single-cell RNA Analysis.`
- Hongyu Chen, Xinxin Yin, Longbiao Guo, Jie Yao, Yuwen Ding, Xiaoxu Xu, Lu Liu, Zhu Qian-Hao, Qinjie Chu*, Longjiang Fan*. (2021). DOI: [10.1016/j.molp.2021.05.002](https://doi.org/10.1016/j.molp.2021.05.002)
### *Molecular Plant* (IF=21.4)

</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Scientific Reports. 2021</div><img src='images/2021_Sci.Rep.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

`2. Signaling pathway perturbation analysis for assessment of biological impact of cigarette smoke on lung cells.`
- Hongyu Chen, Fangjie Liu, Lu Liu, Jie Yao, Qinjie Chu, Yaqin Wang, Hongyan Qi, Michael P. Timko, Weijia Fang, Longjiang Fan*. (2021). DOI: [10.1038/s41598-021-95938-z](https://doi.org/10.1038/s41598-021-95938-z)
### *Scientific Reports* (IF=5.5)

</div>
</div>


📰 `1. Isolation endophytic microorganisms from different tea cultivars`
- Xin-Qiang Zheng, Jie Yao, Si-Li Huang, Kai Zhao, Zi-Yi Chen, Dong Zhao*. (2019). [ISSN 1314-8591, Volume 7, 2019](https://www.scientific-publications.net/en/article/1001823/1000034-1564596459945644.pdf)
### *Journal of International Scientific Publications*





<span class='anchor' id='honors'></span>

# 🏅 Honors and Awards
- *2026* Travel Award, 12th International Conference on Legume Genetics and Genomics (ICLGG 2026)
- *2025* Outstanding Doctoral Graduate, Zhejiang University
- *2024* National Scholarship (top 1%)
- *2024* Outstanding Interdisciplinary Academic Achievement Award, Zhejiang University (Limited to 5 Recipients) 
- *2023* Doctoral Academic Rising Star, Zhejiang University  
- *2021-2024* Outstanding Graduate Student (4 times), Zhejiang University  
- *2019* National Scholarship (top 1%)
- *2018* National Scholarship (top 1%)
<span class='anchor' id='reports'></span>

# 🏛️ Academic Reports
- *2026.12.13-17*, Selected Oral Talk (12.17) & Poster Presentation (12.15), 12th International Conference on Legume Genetics and Genomics (ICLGG 2026), Orlando, USA. Travel Award recipient.  
  <em>Sequence-based modeling of plant epigenomes reveals cell-type-resolved <span style="font-style: normal;">cis</span>-regulatory grammar</em>

- *2026.12.08-09*, Poster Presentation, Plant Center Retreat, Atlanta, USA.

- *2026.09.21*, Oral Talk, Epigenetics, Chromatin, and Chromosomes Club (EpiCC), University of Georgia (UGA), Athens, USA.

- *2026.09.11*, Poster Presentation, Genetics Retreat, University of Georgia (UGA), Athens, USA.

- *2026.03.25*, Oral Talk, Plant Functional Genomics, University of Georgia (UGA), Athens, USA.

- *2025.12* Poster Presentation, Plant Center Retreat, Atlanta, USA.   
  *PEAgent: sequence-based modeling for plant epigenomics reveals cell-type–specific regulatory grammar*  
    
- *2024.06*, Poster Presentation, International Conference on Plant Spatial Omics, Shenzhen
- *2024.04*, Oral Presentation, Crop Design Editorial Board Meeting
- *2023.06*, Oral Presentation, 1st Yangtze River Delta Bioinformatics Conference, Zhejiang Province

<span class='anchor' id='working'></span>

# 💻 Work Experience and Internships
- *2023.06 - 2024.06*, BioLinkX (Bioinformatics Association)，Chairman
- *2023.09 - 2024.05*, WinX Capital (FA), Life Science Group, Investment Researcher
- *2022.05 - 2022.11*, Linear Capital (VC) , Health Care Group, Intern
