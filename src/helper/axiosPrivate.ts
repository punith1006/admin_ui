import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
  AxiosHeaders,
} from "axios";
import refreshTokenFn from "./refreshToken";
import { baseUrl } from "./constants";
import { toast } from "react-toastify";
// Create a custom type for Axios configuration with custom properties
interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  sent?: boolean;
  retryCount?: number;
}

// Create an Axios instance
const axiosPrivate = axios.create({
  baseURL: baseUrl,
  timeout: 5000, // Optional: Set a timeout for requests
});

// Request Interceptor
axiosPrivate.interceptors.request.use(
  async (
    config: CustomAxiosRequestConfig,
  ): Promise<InternalAxiosRequestConfig> => {
    const localStorageSession: string | null = localStorage.getItem("session");

    if (localStorageSession) {
      const localSession = JSON.parse(localStorageSession);

      if (localSession?.accessToken) {
        if (!config.headers) {
          config.headers = new AxiosHeaders();
        }

        config.headers.set(
          "authorization",
          `Bearer ${localSession?.accessToken}`,
        );
      }
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// Response Interceptor for handling 401 and retrying 429 errors
axiosPrivate.interceptors.response.use(
  (response) => response,
  async (error: any) => {
    const config = error.config as CustomAxiosRequestConfig;

    // Handle token expiration (401 Unauthorized)
    if (error.response?.status === 401 && !config?.sent) {
      config.sent = true;

      try {
        const result = await refreshTokenFn();

        if (result?.accessToken) {
          if (!config.headers) {
            config.headers = new AxiosHeaders();
          }

          config.headers.set("authorization", `Bearer ${result?.accessToken}`);

          return axiosPrivate(config);
        }
      } catch (refreshError) {
        // Handle refresh token error
        return Promise.reject(refreshError);
      }
    } else {
      console.log("what is the error");
      //   console.log(error.response?.data?.message);

      toast.error(
        (error.response?.data?.message ??
          (error.response?.data?.details ?? []).length == 0)
          ? "some thing went wrong"
          : (error.response?.data?.details ?? [])[0].message,
      );
    }

    // Handle 429 Too Many Requests with retry logic
    if (error.response?.status === 429) {
      config.retryCount = config.retryCount || 0;

      if (config.retryCount < 5) {
        // Limit retries to prevent infinite loops
        config.retryCount += 1;

        // Exponential backoff (starting with 1 second, doubling each retry)
        const backoffTime = Math.pow(2, config.retryCount) * 1000;
        await new Promise((resolve) => setTimeout(resolve, backoffTime));

        return axiosPrivate(config);
      }
    }

    return Promise.reject(error);
  },
);

export { axiosPrivate };

/*
import axios, { AxiosError, InternalAxiosRequestConfig, AxiosHeaders } from "axios";
import refreshTokenFn from "./refreshToken";
import { baseUrl } from "./constants";

// Create a custom type for Axios configuration with custom properties
interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
    sent?: boolean;
    retryCount?: number;
}

// Create an Axios instance
const axiosPrivate = axios.create({
    baseURL: baseUrl,
    timeout: 5000, // Optional: Set a timeout for requests
});

// Request Interceptor
axiosPrivate.interceptors.request.use(
    async (config: CustomAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
        const localStorageSession: string | null = localStorage.getItem("session");

        if (localStorageSession) {
            const localSession = JSON.parse(localStorageSession);

            if (localSession?.accessToken) {
                if (!config.headers) {
                    config.headers = new AxiosHeaders();
                }

                config.headers.set('authorization', `Bearer ${localSession?.accessToken}`);
            }
        }

        return config;
    },
    (error: AxiosError) => Promise.reject(error)
);

// Response Interceptor for handling 401 and retrying 429 errors
axiosPrivate.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const config = error.config as CustomAxiosRequestConfig;

        // Handle token expiration (401 Unauthorized)
        if (error?.response?.status === 401 && !config.sent) {
            config.sent = true;

            const result = await refreshTokenFn();

            if (result?.accessToken) {
                if (!config.headers) {
                    config.headers = new AxiosHeaders();
                }

                config.headers.set('authorization', `Bearer ${result?.accessToken}`);
            }

            return axiosPrivate(config);
        }

        // Handle 429 Too Many Requests with retry logic
        if (error?.response?.status === 429) {
            const maxRetries = 3; // Maximum number of retries
            const retryDelay = 1000; // Initial delay (1 second)

            config.retryCount = config.retryCount || 0;

            if (config.retryCount < maxRetries) {
                config.retryCount += 1;

                // Wait before retrying (exponential backoff)
                await new Promise(resolve => setTimeout(resolve, retryDelay * config.retryCount));

                return axiosPrivate(config);
            }
        }

        return Promise.reject(error);
    }
);

export { axiosPrivate };

*/
/*import axios, { AxiosRequestConfig, AxiosError } from "axios";
import refreshTokenFn from "./refreshToken";
import { baseUrl } from "./constants";


axios.defaults.baseURL = baseUrl;

axios.interceptors.request.use(
    async (config:any) => {
        const localStorageSession:string| null=localStorage.getItem("session");
    let localSession ;
   if(localStorageSession!=null){
    localSession= JSON.parse(localStorageSession);
   }

        if (localSession?.accessToken) {
            config.headers= {
                ...config.headers,
                authorization: `Bearer ${localSession?.accessToken}`,
                
            };
        }

        return config;
    },
    (error) => Promise.reject(error)
);

axios.interceptors.response.use(
    (response) => response,
    async (error) => {
        const config = error?.config;

        if (error?.response?.status === 401 && !config?.sent) {
            config.sent = true;

            const result = await refreshTokenFn();

            if (result?.accessToken) {
                config.headers = {
                    ...config.headers,
                    authorization: `Bearer ${result?.accessToken}`,
                };
            }

            return axios(config);
        }
        return Promise.reject(error);
    }
);

// Add an interceptor to handle retries
axiosInstance.interceptors.response.use(
    response => response,
    async error => {
      const { config, response: { status } } = error;
      const maxRetries = 3; // Maximum number of retries
      const retryDelay = 1000; // Initial delay (1 second)
  
      // Check if the status is 429 and retries are not exhausted
      if (status === 429 && config.retryCount < maxRetries) {
        config.retryCount = config.retryCount || 0;
        config.retryCount += 1;
  
        // Wait for a while before retrying (exponential backoff)
        await new Promise(resolve => setTimeout(resolve, retryDelay * config.retryCount));
  
        // Retry the request
        return axiosInstance(config);
      }
  
      // Reject the promise if retries are exhausted or other errors
      return Promise.reject(error);
    }
  );
  
export const axiosPrivate = axios;

*/
