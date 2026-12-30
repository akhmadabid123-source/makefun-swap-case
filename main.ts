import{readFileSync}from"fs";
const b=readFileSync(0);
b.forEach((c,i)=>{if((c|32)>96&&(c|32)<123)b[i]=c^32});
process.stdout.write(b);
