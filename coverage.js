import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";
const data=JSON.parse(readFileSync(new URL("./coverage-2026-12-21.json",import.meta.url),"utf8"));
for(const key of ["chemistry","formats","capacityAh","languages"]){
  const base=key==="languages"?data.documents:data.models;
  const bins=Object.entries(data[key]);
  assert.equal(bins.reduce((n,[,v])=>n+v,0),base,key);
  console.table(bins.map(([label,n])=>({[key]:label,count:n,percent:(100*n/base).toFixed(1)})));
}
console.log("Models with a datasheet record",data.covered,"/",data.models);
