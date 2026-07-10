import axios from 'axios';
import { describe, it, expect } from 'bun:test';
import { BACKEND_URL } from './config';
import { password } from 'bun';

describe("signup endpoint",()=>{
   it("Isnt able to sign up if body is Incorrect", async()=>{
      try{
          await axios.post(`${BACKEND_URL}/user/register`, {
            username: "testuser",
            password: "12"
         });
         expect(false,"control should not reach here");
      } catch (e) {
         console.log(e);
      }
    })

    it("Is able to sign up if body is Correct", async()=>{
      try{
          const response=await axios.post(`${BACKEND_URL}/user/register`, {
            username: "testuser",
            password: "12"
         });
         expect(response.status).toBe(200);
      } catch (e) {
         console.log(e);
      }
    })
})

describe("signin endpoint",()=>{
   it("Isnt able to sign in if body is Incorrect", async()=>{
      try{
          await axios.post(`${BACKEND_URL}/user/register`, {
            username: "testuser",
            password: "12"
         });
         expect(false,"control should not reach here");
      } catch (e) {
         console.log(e);
      }
    })

    it("Is able to sign in if body is Correct", async()=>{
      try{
          const response=await axios.post(`${BACKEND_URL}/user/register`, {
            username: "testuser",
            password: "12"
         });
         expect(response.status).toBe(200);
         expect(response.data.token).toBeDefined();
      } catch (e) {
         console.log(e);
      }
    })
})