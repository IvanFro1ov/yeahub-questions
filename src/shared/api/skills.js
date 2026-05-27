import { fetchAllPaginated } from "./base.js";

export const getSkills = () => fetchAllPaginated("/skills");
