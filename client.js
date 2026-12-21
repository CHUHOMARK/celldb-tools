import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const [tool="search_cells", ...args]=process.argv.slice(2);
const locale=process.env.CELLDB_LANGUAGE==="zh"?"zh":"en";
const client=new Client({name:"celldb-tools",version:"1.0.0"});
const endpoint=new URL(process.env.CELLDB_ENDPOINT || "https://www.mewyeahcloud.com/api/mcp");
if(endpoint.protocol!=="https:" && !["localhost","127.0.0.1"].includes(endpoint.hostname)) throw Error("Use HTTPS outside local development.");
try{
  await client.connect(new StreamableHTTPClientTransport(endpoint));
  const {tools}=await client.listTools();
  if(tool==="list") console.log(tools.map(t=>t.name));
  else {
    if(!tools.some(t=>t.name===tool)) throw Error("Unknown tool. Run node client.js list.");
    const input=tool==="search_cells"?{query:args.join(" ")||"MB31",locale}:tool==="compare_cells"?{slugs:args,locale}:{locale};
    const result=await client.callTool({name:tool,arguments:input});
    if(result.isError) throw Error(JSON.stringify(result.content));
    console.log(JSON.stringify(JSON.parse(result.content[0].text),null,2));
  }
}finally{await client.close();}
