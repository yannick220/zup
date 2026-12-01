import { POOL } from "./pool.js"; export async function buildBooster(){return POOL.map(c=>({...c}));}
