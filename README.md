# CellDB Tools · 电芯规格书数据工具

Official public resources for [CellDB](https://www.mewyeahcloud.com/en/about), a battery cell datasheet and specification database. Search by model or brand, compare ratings and trace a value to the source page.

[中文说明](#中文说明) · [Datasheet library](https://www.mewyeahcloud.com/en/datasheets) · [Coverage report](https://www.mewyeahcloud.com/en/reports/cell-datasheets-2026) · [Field dictionary](FIELDS.md)

## Connect an MCP client

Add a remote Streamable HTTP server at **https://www.mewyeahcloud.com/api/mcp** in a compatible client. The endpoint is public and read-only. No database credentials or API keys are needed. Example for clients using URL-based configuration:

```json
{"mcpServers":{"celldb":{"type":"http","url":"https://www.mewyeahcloud.com/api/mcp"}}}
```

Ask the client to find EVE MB31 and REPT CB75 with `search_cells`, then pass the returned slugs to `compare_cells`. Ask for the source URLs and missing values. Verify dimensions, tolerances and the revision supplied for your lot before making a substitution.

| Tool | Arguments | Output |
|---|---|---|
| search_cells | query, optional capacityAh and limit (1–10) | Live catalog matches and model URLs |
| compare_cells | slugs, 2–4 distinct values | Public values in the input order |
| datasheet_coverage | none required | Dated aggregate snapshot and citation URL |

Every tool accepts `locale` (en or zh). Use only public search terms. Calls send arguments to CellDB. Restricted files remain subject to website permissions.

## Try it with Node.js 22+

```sh
npm ci --ignore-scripts
npm test
node coverage.js
node client.js list
node client.js search_cells MB31
node client.js search_cells CB75
node client.js compare_cells eve-mb31 rept-battero-cb75-314ah
node client.js datasheet_coverage
```

The comparison example uses catalog identifiers. If they change, use the current slugs returned by search. Set CELLDB_LANGUAGE to zh for Chinese page links. The SDK client requires a network connection. The snapshot analysis runs offline.

## 中文说明

这是 [CellDB 电芯数据库](https://www.mewyeahcloud.com/zh/about)的官方公开技术资源。可查询[厂家规格书](https://www.mewyeahcloud.com/zh/datasheets)、比较型号、查看[中英文统计报告](https://www.mewyeahcloud.com/zh/reports/cell-datasheets-2026)。

在支持远程 MCP 的客户端选择 Streamable HTTP，填写上方地址。每次查询只传公开的品牌或型号。示例提问：

> 分别查找亿纬 MB31 与瑞浦 CB75，按检索结果中的 slug 对比容量、电压和尺寸，列出缺失字段和中文来源链接。不要推断两款电芯可以互换。

## Snapshot and attribution

[2026-12-21 aggregate JSON](coverage-2026-12-21.json) covers 493 model records from 82 brands. 485 models have at least one of 519 datasheet records. Counts describe CellDB catalog coverage only. Documents are counted by record, including access-controlled records. No original PDFs or raw database dumps are distributed.

Cite CellDB, *2026 Battery Cell Datasheet Coverage Report*, 2026-12-21, https://www.mewyeahcloud.com/en/reports/cell-datasheets-2026. For corrections, open an issue with the public model link, field, document revision and page number. Do not attach restricted documents or customer data.
