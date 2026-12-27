import{readdirSync as d,readFileSync as r,writeFileSync as w}from"fs"
let I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output"
for(let f of d(I))if(f.endsWith(".in")){let a=r(I+"/"+f,"utf8").split("\n");if(a.at(-1)=="")a.pop();w(O+"/"+f.slice(0,-3)+".out",a.map(l=>{let c=[...l];for(let i=0;i+1<c.length;i+=2)[c[i],c[i+1]]=[c[i+1],c[i]];return c.join("")}).join("\n")+(a.length?"\n":""))}
