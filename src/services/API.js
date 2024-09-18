import axios from 'axios';
import ApiConstants from '../constants/APIConstant';

export const axiosAgent = axios.create({
  baseURL: ApiConstants.baseUrl,
  timeout: 3000,
  headers: {},
});
