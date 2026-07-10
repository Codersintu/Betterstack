import {z} from "zod";

export const UserSchema = z.object({
  username: z.string().min(2).max(100),
  password: z.string().min(3).max(100)
});

export const websiteSchema = z.object({
    url: z.string().url(),
    timeAdded: z.date()
});