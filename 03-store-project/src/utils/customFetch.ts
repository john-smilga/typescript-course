import axios from 'axios';

const productionUrl = 'https://strapi-production-8c80d68d.up.railway.app/api';

export const customFetch = axios.create({
  baseURL: productionUrl,
});
