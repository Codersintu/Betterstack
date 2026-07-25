import {describe, it, expect, beforeAll} from "bun:test";
import axios from "axios";
import { BACKEND_URL } from "./config";
import { createUser } from "./testUtils";


describe("Website gets created", () => {
    let jwt:string,token:string;

    beforeAll(async ()=>{
        const data=await createUser();
        jwt=data.jwt;
        token=data.jwt;
    })
    it("website not created if url is not present", async () => {
        try{
            const response = await axios.post(`${BACKEND_URL}/website`, {
                name: "Test Website"
            },{
                headers:{
                    Authorization: token
                }
            });
        expect(false,"website created when it should not be");
        } catch (error) {
        }
    });

    it("website gets created if url is present", async () => {
        try{
            const response = await axios.post(`${BACKEND_URL}/website`, {
                name: "Test Website",
                url: "https://google.com"
            });
            expect(response.data.id).not.toBeNull();
        } catch (error) {
            expect(false,"website not created when it should be");
        }
    })
});

describe("can fetch website",()=>{
    let token1:string,userId1:string;
    let token2:string,userId2:string;

    beforeAll(async ()=>{
        const user1=await createUser();
        const user2=await createUser();
         token1=user1.jwt;
         token2=user2.jwt;
         userId1=user1.id;
         userId2=user2.id;
    });

    it("Is able to fetch a website that the user created",async()=>{
        const websiteResponse=await axios.post(`${BACKEND_URL}/website`,{
            url:"https://nrnvrnvr.com/"
        },{
            headers:{
                Authorization: token1
            }
        })

        const getWebsiteResponse=await axios.get(`${BACKEND_URL}/status/${websiteResponse}`,{
            headers:{
                Authorization: token1
            }
        })

        console.log(getWebsiteResponse.data)

        expect(getWebsiteResponse.data.id).toBe(websiteResponse.data.id)
        expect(getWebsiteResponse.data.user_Id).toBe(userId1)
    })

    it("cant access website created by other user",async ()=>{
        const websiteResponse=await axios.post(`${BACKEND_URL}/website`,{
            url:"https://nrnvrnvr.com/"
        },{
            headers:{
                Authorization: token1
            }
        })

        try {
            await axios.get(`${BACKEND_URL}/status/${websiteResponse.data.id}`,{
                headers:{
                    Authorization: token1
                }
            })
            expect(false,"should be able to access website of a diff user")
        } catch (error) {
            
        }
    })
})

describe("should be able to get all website",()=>{
    let token:string,userId:string;
    

    beforeAll(async ()=>{
        const user1=await createUser();
         token=user1.jwt;
         userId=user1.id;
    });
    it("Can fetch its own set of website",async ()=>{
        const websiteResponse=await axios.post(`${BACKEND_URL}/website`,{
            url:"https://google.com/"
        },{
            headers:{
                Authorization: token
            }
        })

        await axios.post(`${BACKEND_URL}/website`,{
            url:"https://facebook.com/"
        },{
            headers:{
                Authorization: token
            }
        })

        try {
          const response=  await axios.get(`${BACKEND_URL}/websites`,{
                headers:{
                    Authorization: token
                }
            })
            expect(response.data.websites.length==2,"Incorrect number of websites created")
        } catch (error) {
            
        }
    })
})