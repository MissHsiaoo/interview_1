# Project figure sources

Twenty-three explanatory units across twelve chapters pair text with a figure. Images preserve their original content. Figures can be enlarged independently of the project window.

## AlpsBench

Primary source: https://arxiv.org/html/2603.26680v2

- `assets/research/alps-real-dialogue.png`: image5.png in the user-provided introduce.pptx; real-dialogue distribution and explicit/implicit preference comparison.
- `assets/research/alps-tasks.png`: image6.png in introduce.pptx; four benchmark tasks.
- `assets/alps-pipeline.png`: image7.png in introduce.pptx; benchmark construction.
- `assets/research/alps-extraction.png`: image8.png in introduce.pptx; direct versus indirect extraction.
- `assets/research/alps-retrieval.png`: original `fig07_task3_retrieval_heatmap.png` from the paper HTML.
- `assets/research/alps-utilization.png`: image10.png in introduce.pptx; memory-system utilization results.

## RootMem / IMLogic

Primary source: https://arxiv.org/html/2606.23283v2

- `assets/research/root-case.png`: image13.png in introduce.pptx; aquarium preference and cat-related logical constraint.
- `assets/research/imlogic-evaluation.png`: image15.png in introduce.pptx; evaluation setup.
- `assets/rootmem-framework.png`: image17.png in introduce.pptx; root-rule construction and retrieval.
- `assets/research/root-results.png`: image18.png in introduce.pptx; memory-level retrieval results.
- `assets/research/root-systems.png`: image19.png in introduce.pptx; integration into three existing systems.
- `assets/research/root-ablation.png`: image22.png in introduce.pptx; component ablation.

## Xiaoyi internship · Qualitative presentation

Source: the user's Huawei conclusion deck, personalized memory utilization section. At the user's request, the website omits quantitative results, dataset size, candidate counts, scoring thresholds, model-number labels and training hyperparameters. Original evidence remains in the user's source deck, which has not been changed.

- `assets/huawei/evaluation.svg`: qualitative diagram of evaluation scenario design, seed-driven generation, programmatic validation, semantic audit, feedback revision and judging; based on slides 48–50 of the conclusion deck. No dataset size, thresholds, model versions or scores.
- `assets/huawei/objectives.svg`: joint evaluation of task quality, memory use, emotional response and appropriate personalization.
- `assets/huawei/data.svg`: failure-mechanism-driven generation, audit and repair; no scale claims.
- `assets/huawei/grpo.svg`: diverse same-input candidates, combined rewards and relative policy updates; no numerical configuration.
- `assets/huawei/opsd.svg`: reference selection, Critic-selected regions, teacher/student distributions and local correction; no numeric loss formula or hyperparameters.
- `assets/huawei/case.svg`: qualitative summary of the dog-care example; weekday details are generalized and response text is presented as a summary rather than a verbatim quotation.

Quantitative result/ablation charts and the numerical scoring illustration have been removed from deployment assets. Earlier superseded Xiaoyi figures have also been removed. Other research projects retain their original evidence and numbers.

## PereGRM / PersonaEmp

Primary sources: https://arxiv.org/html/2606.00728v2 and https://aclanthology.org/2026.findings-emnlp.2227/

- `assets/research/empathy-case.png`: original intro.png, differing empathy needs.
- `assets/research/personaemp-pipeline.png`: original dataset_pipe.png, data and persona construction.
- `assets/research/peregrm-framework.png`: original peregrm.png, personalized reward framework.
- `assets/research/peregrm-analysis.png`: original method_analysis.png, ablation and criterion analysis.
- `assets/research/peregrm-ood.png`: chart redrawn from Table 1, Qwen3-8B backbone / OOD split. Method order: Base, RAG, PERM, PereGRM, PereGRM@8. Qwen3 judge: 3.64, 3.52, 4.04, 4.34, 4.44. DeepSeek judge: 2.82, 2.78, 3.22, 3.32, 3.38. Both axes use 0–5 with the measured score range labeled 1–5. Caption explicitly identifies the chart as a redraw.
