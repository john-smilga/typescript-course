import axios from 'axios';

const productionUrl = 'https://strapi-store-server.up.railway.app/api';

export const customFetch = axios.create({
  baseURL: productionUrl,
});
