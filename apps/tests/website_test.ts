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