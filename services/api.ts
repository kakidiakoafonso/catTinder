// import { QueryClient } from "@tanstack/react-query";
// import { initQueryClient } from '@ts-rest/react-query';
// import axios, { AxiosError } from "axios";
// import { catContract } from "./contracts";
// import { contract } from "./ts-rest.config";

// const baseURL = "https://api.thecatapi.com/v1";
// export const axiosInstance = axios.create({
//   baseURL,
// });

// export const queryClient = new QueryClient();

// const seviceContract = contract.router({
//   cats: catContract,
// });

// export const services = initQueryClient(seviceContract, {
//   baseUrl: baseURL,
//   api: async ({ path, method, body, headers }) => {
//     try {
//       const response = await axiosInstance.request({
//         method,
//         url: path,
//         data: body,
//         headers,
//       });

//       return {
//         status: response.status,
//         body: response.data,
//         headers: response.headers as any,
//       };
//     } catch (error) {
//       if (error instanceof AxiosError) {
//         return {
//           status: error.response?.status || 500,
//           body: error.response?.data,
//           headers: error.response?.headers as any,
//         };
//       }

//       return { status: 500, body: error, headers: {} };
//     }
//   },
// });
