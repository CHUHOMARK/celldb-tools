# Field dictionary · 字段说明

| Field | Meaning | 口径 |
|---|---|---|
| slug | Stable catalog lookup key | 使用搜索返回的完整标识 |
| model, brand, brandZh | Model and brand names | 型号与品牌 |
| chemistry, format | Published labels | 化学体系与外形，Li-ion 未细分 |
| capacityAh, nominalVoltageV | Nominal capacity (Ah), voltage (V) | 标称参数，不代表实测结果 |
| lengthMm, widthMm, heightMm, diameterMm | Dimensions in mm | 各轴定义以图纸为准 |
| weightG | Weight in grams | 重量，克 |
| hasDatasheet | Catalog document flag | 不代表免登录下载 |
| url | Localized public model or report URL | 可引用的站内页面 |
| manufacturerPdf, revision | Optional selected public PDF and its revision | 仅在有匹配资料时返回，缺失时请查看型号页 |

Null and omitted fields mean unavailable. Never substitute zero. 缺失值不补零。

## Snapshot · 汇总口径

- brands and models count distinct published brand and model IDs represented in the catalog.
- documents counts associated published document IDs. covered and multiple count models with at least one and at least two documents respectively.
- versions counts populated version fields after common placeholders are removed. manufacturerPdf counts matching manufacturer references with PDF links, including family or tentative documents. Live search uses a stricter direct-link filter.
- chemistry, formats and capacityAh use models as denominator. languages uses documents. zh-en counts one bilingual record. Unknown stays in the denominator.
- 型号含不同变体，文件未按内容去重。规格书版本字段非空不代表已核验，原厂 PDF 来源与站内文件存在重叠。快照不是市场份额或供应库存。
