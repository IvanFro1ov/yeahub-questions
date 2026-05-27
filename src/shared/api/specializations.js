import { fetchAllPaginated } from "./base.js";

export const getSpecializations = () =>
  fetchAllPaginated("/specializations");
