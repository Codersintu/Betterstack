import { xAddBulk } from "redisstream/client";
import { prisma } from "db/client";

async function main() {
    let websites=await prisma.website.findMany({
        select:{
            url:true,
            id:true
        }
    })
     console.log("website",websites);
  const resp=  await xAddBulk(websites.map(w=>({
        url:w.url,
        id:w.id
    })))

    console.log("resp",resp)
    
}

setInterval(()=>{
    main();
},3 * 1000);
main();