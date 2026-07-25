import { xAck, xCreateGroup, xReadGroup } from "redisstream/client";
import axios from "axios";
import { prisma } from "db/client";
const REGION_ID="usa";
const WORKER_ID=process.env.WORKER_ID!;

if(!WORKER_ID){
    throw new Error("worker id not provided")
}

type websiteticksProps= {
    id: string;
    response_time_ms: number;
    status: "Up" | "Down" | "Unknown"
    region_id: string;
    website_id: string;
}
async function main() {
    const regionName=await createRegion(REGION_ID);
  


    
    await xCreateGroup(regionName.id);

    const response = await xReadGroup(regionName.id , WORKER_ID);
    if (!response) {
        return;
    }

   const messages = response[0]?.messages;
   

   const promises = messages.map(({ message }: any) =>
     fetchWebsite(message.url, message.id,regionName.id)
    );
    const results = await Promise.all(promises);

console.log(results);

    // Process the website...

    await Promise.all(
      messages.map(({ id }:any) => xAck(regionName.id, id))
     );
}
async function createRegion(name: string) {
    return await prisma.region.create({
        data: {
            name,
        },
    });
}

async function fetchWebsite(url:string,websiteId:string,regionId:string) {
     return new Promise<websiteticksProps>((resolve,reject)=>{
           const startTime=Date.now();
           axios.get(url)
                .then(async()=>{
                const endTime=Date.now();
               const tick=await prisma.websiteTrick.create({
                data:{
                  response_time_ms:endTime - startTime,
                  status:"Up",
                  region_id:regionId,
                  website_id:websiteId,
                  createdAt:new Date()
                }
                })
                   resolve(tick)
                })
                .catch(async()=>{
                const endTime=Date.now();
               const ticks=await prisma.websiteTrick.create({
                data:{
                  response_time_ms:endTime -startTime,
                  status:"Down",
                  region_id:regionId,
                  website_id:websiteId,
                   createdAt:new Date()
                }
                })
                resolve(ticks);
            })
        })
    
}

setInterval(()=>{
    main();
},3 * 1000);
main()