import { createClient } from "redis";

const client = await createClient()
  .on("error", (err: any) => console.log("redis client error", err))
  .connect();


type WebsiteEvent={url:string,id:string}
async function xAdd({url,id}:WebsiteEvent) {
    await client.xAdd(
        "betteruptime:website","*",{
            url,
            id
        }
    )
    
}
export async function xAddBulk(websites: WebsiteEvent[]) {
    for (let i = 0; i < websites.length; i++) {
        const website = websites[i];
        if (website) {
            await xAdd({
                url: website.url,
                id: website.id
            })
        }
    }
}


