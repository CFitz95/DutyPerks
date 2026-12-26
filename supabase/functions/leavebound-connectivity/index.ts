Deno.serve(async (req) => {
 const reply=(body:unknown,status=200)=>Response.json(body,{status,headers:{"Cache-Control":"no-store"}});
 const key=Deno.env.get("LEAVEBOUND_TEST_TOKEN");
 if (!key || key.length < 32 || req.headers.get("x-leavebound-test-token") !== key) return reply({error:"Forbidden"},403);
 if(req.method!=="POST") return reply({error:"POST required"},405);
 const openai=Deno.env.get("OPENAI_API_KEY"), brave=Deno.env.get("BRAVE_SEARCH_API_KEY");
 const check=async (url:string,headers:Record<string,string>)=>{try{const r=await fetch(url,{headers,signal:AbortSignal.timeout(10000),redirect:"error"});await r.body?.cancel();return {ok:r.ok,status:r.status};}catch{return {ok:false,status:0};}};
 const [a,b]=await Promise.all([openai?check("https://api.openai.com/v1/models",{Authorization:"Bearer "+openai}):{ok:false,missing:true},brave?check("https://api.search.brave.com/res/v1/web/search?q=military+discount+official&count=1",{ "X-Subscription-Token":brave,Accept:"application/json"}):{ok:false,missing:true}]);
 return reply({openai:a,brave:b,mode:"connectivity-only",publication:false});
});