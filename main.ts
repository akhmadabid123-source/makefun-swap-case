import{readFileSync}from"fs";
const b=readFileSync(0);
for(let i=0;i<b.length;i++){const c=b[i];if((c>64&&c<91)||(c>96&&c<123))b[i]=c^32}
process.stdout.write(b);
