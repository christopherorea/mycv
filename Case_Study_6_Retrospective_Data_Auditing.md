# Case Study 6: Statistical Governance & Production Data Auditing

**Preventing silent data leakage, target contamination, and statistical bias before models reach production.**

---

## 📑 Table of Contents
1. [Executive Summary & Positioning](#-executive-summary--positioning)
2. [Key Performance Indicators](#-key-performance-indicators)
3. [My Role & Ownership](#-my-role--ownership)
4. [The Macro Engineering Challenge](#-the-macro-engineering-challenge)
5. [Solution Architecture & Audit Pipeline](#-solution-architecture--audit-pipeline)
6. [Primary Audit Findings & Secondary Benchmarks](#-primary-audit-findings--secondary-benchmarks)
7. [Governance & Anti-Bias Rules](#-governance--anti-bias-rules)
8. [Key Takeaways](#-key-takeaways)

---

## 🎯 Executive Summary & Positioning

### Paradigm Shift
Transitioned from **recipe-driven modeling heuristics** (mean target imputation, unstandardized PCA, random time-series splits, and ungrouped row-level regressions) to a **standardized 5-phase statistical governance framework** that detects silent data corruption before production deployment.

### Headline Result
**Executed a forensic statistical audit across enterprise operational, macroeconomic, and benchmark ML pipelines** that:
- ✅ Recovered **6.2x explained variance** in Enterprise Contact Center Sentiment ($R^2$: `4.83%` → **`29.80%`**) by eliminating target imputation and introducing entity-level aggregation + English Proficiency (`EPL SCORE`)
- ✅ Lifted **continuous regression generalization** (`Wizeline` 20-feature benchmark) from `0.713` (single-split RF) to **`0.838`** (5-fold CV `HistGradientBoosting`) while exposing non-linear feature suppression
- ✅ Replaced **accounting-identity leakage and random temporal splits** in 30 years of INEGI macroeconomic series (`1993–2023`) with chronological validation and base-2019 structural clustering
- ✅ Established an **open-source, reproducible audit methodology** in Python/`uv` ([multivariate-data-auditing](https://github.com/christopherorea/multivariate-data-auditing))

---

## 🚀 Key Performance Indicators

| Enterprise / Benchmark Dataset | Silent Failure Mode | Audited Governance Pipeline | Production Impact |
| :--- | :--- | :--- | :--- |
| **Contact Center Operations** (`n = 10,466` rows, `555` agents) | `62.5%` target mean imputation + `>0.5` cutoff on `[-100, 100]` scale | **Entity-level OLS (`agent_id`) + `EPL SCORE`** | **`4.83%` → `29.80%` R²** (**6.2x** signal recovery) |
| **Regression Benchmark** (`n = 800`, `20` orthogonal features) | Single train/test split + unnecessary PCA destroying signal | **5-Fold CV `HistGradientBoosting` + VIF/Permutation audit** | **`0.713` → `0.838` R²** (**+12.5 pts** generalization) |
| **Macroeconomic Time Series** (INEGI IGAE `1993–2023`, `353` mos.) | Accounting identity (`Total ~ Sectors`) + random `train_test_split` | **Chronological split + `2019=100` trajectory clustering** | Exposed `-46.59%` post-2021 structural shift |

---

## 👨‍💼 My Role & Ownership

- **Authored** a 5-phase **Statistical Governance & Multivariate Auditing Methodology** enforcing strict target preservation, entity-hierarchy alignment, confounder control, and test-selection contracts.
- **Built** reproducible Python/`uv` audit pipelines (`scipy`, `statsmodels`, `scikit-learn`, `pandas`) eliminating silent data leakage and non-reproducible notebook states.
- **Designed** automated refutation protocols (paired controls, Levene variance checks, clustered standard errors, and `GroupKFold`) to neutralize confirmation bias prior to model sign-off.

---

## 🔍 The Macro Engineering Challenge

In enterprise ML, models rarely fail in production because of the wrong algorithm; they fail silently due to **upstream statistical and data-handling defects**:
1. **Target Contamination:** Imputing missing dependent variables ($Y$) with the mean flattens variance and blinds downstream classifiers.
2. **Entity & Granularity Traps:** Modeling noisy daily observations (`1–3` surveys/day) without entity-level aggregation (`agent_id`) or clustered standard errors hides true operational levers.
3. **Temporal & Accounting Leakage:** Shuffling time-series rows during `train_test_split` or regressing totals against their own accounting components creates artificial $R^2 \approx 1.0$ that collapses under real exogenous shocks.
4. **Confirmation Bias:** Without predefined refutation tests, misapplied statistics (e.g., $\chi^2$ on continuous averages, `f_oneway` as a variance test) reinforce prior assumptions instead of truth.

---

## 🏗️ Solution Architecture & Audit Pipeline

```mermaid
graph TD
    A["Raw Production & Historical Datasets"] --> B("Phase 0: Schema, Scale & Missingness Audit")
    B --> C["Phase 1: Dual Granularity (Row vs Entity Aggregation)"]
    C --> D["Phase 2: Parametric + Non-Parametric Exploration & PCA"]
    D --> E["Phase 3: Clustered OLS / GroupKFold / Chronological Splits"]
    E --> F["Phase 4: Matched Hypothesis Tests (Friedman, Levene, Chi2)"]
    F --> G("Phase 5: Anti-Bias Refutation & Production Sign-Off")
```

---

## 📊 Primary Audit Findings & Secondary Benchmarks

### Primary Operational & Macroeconomic Audits
1. **Contact Center Sentiment (`n = 10,466`):** Removing mean imputation on `Sentiment` (`62.56%` missing), filtering non-working days, aggregating by `agent_id` (`n = 279`), and merging `English Proficiency (EPL SCORE)` revealed three statistically significant operational drivers (`p <= 0.01`): **Solution Center adherence (`SC% Trial`, $r=+0.44$)**, **`AHT` ($\rho=+0.26$)**, and **`EPL SCORE` (`+3.13` pts per unit)**.
2. **Continuous Regression Benchmark (`n = 800`, `20` features):** VIF confirmed near-zero multicollinearity (`Max VIF = 1.04`), explaining why PCA degraded $R^2$ (`0.71 → 0.10`). Switching to `HistGradientBoosting` captured non-linear feature interactions (`feature_18`), lifting 5-fold CV $R^2$ to **`0.8375`**.
3. **INEGI Macroeconomic Series (`1993–2023`):** Replacing accounting-identity regressions and random splits with strict chronological validation (`1994–2017` train vs. `2017–2023` test) proved historical lags predict normal cycles (`R² = 0.731`) but fail on exogenous shocks (`R² = -0.256`), while base-`2019` clustering isolated the `-46.59%` post-2021 structural drop in professional services (outsourcing reform).

### Secondary Stress-Tests (Behavioral & Telemetry Benchmarks)
- Validated the 5-phase framework across three auxiliary benchmarks: **E-Commerce & Behavioral Telemetry** (Medallion Bronze → Silver → Gold ingestion unifying transactional records, external REST APIs, and `1,651` behavioral events, confirming sunk-cost commitment $p = 1.46 \times 10^{-13}$), **Multiplatform Review Bias** (`n = 5,699`, paired Friedman controls on `106` identical titles refuting prior confirmation bias), and **Engineering Repository Telemetry** (`1,432` commits across `86` repos).

---

## 🛡️ Governance & Anti-Bias Rules

1. **Never impute the target ($Y$):** Always filter to observed ground truth before modeling.
2. **Respect entity & time structure:** Use `GroupKFold` / clustered SEs for repeated entities and chronological splits (`shuffle=False`) for time series.
3. **Match the test to the data:** $\chi^2$ strictly for integer counts; `Levene` for variances; `Friedman`/`Wilcoxon` for paired multi-condition comparisons.
4. **Predefine refutation criteria:** Test the exact controlled slice capable of disproving the analyst's favorite hypothesis before production sign-off.

---

## 💡 Key Takeaways

- **Statistical governance prevents silent production failures:** Fixing target leakage and entity granularity recovered **6.2x** more operational signal than switching algorithms blindly.
- **Public Reproducible Repository:** [multivariate-data-auditing](https://github.com/christopherorea/multivariate-data-auditing)
