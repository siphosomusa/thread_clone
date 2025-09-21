import { Client, Databases, Functions, Storage, Account } from "appwrite";

export const client = new Client();

export const PROJECT_ID = import.meta.env.VITE_PROJECT_ID;
export const VITE_ENDPOINT = import.meta.env.VITE_ENDPOINT;
export const COLLECTIONS_ID_THREADS = import.meta.env.VITE_COLLECTIONS_ID;
export const DEV_DB_ID = import.meta.env.VITE_DB_ID;
export const FUNCTION_ID = import.meta.env.VITE_FUNCTION_ID;
export const BUCKET_ID_IMAGES = import.meta.env.VITE_BUCKET_ID_IMAGE;
export const COLLECTIONS_ID_PROFILES = "68a4279200075a0d6fe3";


client
    .setEndpoint(VITE_ENDPOINT)
    .setProject(PROJECT_ID);


export const account = new Account(client);
export const database = new Databases(client);
export const functions = new Functions(client);
export const storage = new Storage(client);
export default client;