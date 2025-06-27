import { message } from "antd";
import { apiMap } from "./apiMap";
import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
  AxiosProgressEvent,
} from "axios";

enum ContentType {
  json = "application/json",
  formData = "multipart/form-data",
  formUrlencoded = "application/x-www-form-urlencoded",
  xml = "text/xml",
}

const defaultConfig = {
  timeout: 100000,
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: false,
};

class Client {
  private instance: AxiosInstance;
  private controllerMap = new Map<string, AbortController>();

  constructor(config: AxiosRequestConfig) {
    this.instance = axios.create(config);
    this.setupInterceptors();
  }

  // 拦截器
  private setupInterceptors() {
    // 请求拦截器
    this.instance.interceptors.request.use(
      (config: AxiosRequestConfig): any => {
        try {
          config.headers = config.headers || {};
          const userStoreStr = window.sessionStorage.getItem("userStore");

          if (userStoreStr) {
            // const userStore = JSON.parse(userStoreStr);
            config.headers.Authorization =
              "eyJhbGciOiJIUzI1NiJ9.eyJqdGkiOiIzYzcxODNkYmExOWM0NDgxODM5M2ZjODBiOTc3ZWFmNSIsInN1YiI6Ijc0ZDM4MDhkZWMzMjdiOTgyMjg0NTVkMTQyMjNhZmQ2IiwiaXNzIjoic2puIiwiaWF0IjoxNzUwOTg2MzM3LCJleHAiOjE3NTEwMDA3Mzd9.joeTgd-_xiLK753nFGo1MBscOztZQvAlF-CGQSwqfMY";
          }

          return config;
        } catch (error) {
          this.wrapError(error);
          return Promise.reject(error);
        }
      },
      (err: AxiosError) => {
        return Promise.reject(this.wrapError(err));
      }
    );

    // 响应拦截器
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        if (response?.data?.status?.value === 300) {
          message.warning("登录失效，请重新登录！");
          window.sessionStorage.removeItem("userStore");
          if (import.meta.env.MODE !== "development") {
            location.href = `${
              import.meta.env.VITE_WEBSITE_BASE_URL
            }/centre/login`;
          }
        }
        return Promise.resolve(response.data);
      },
      (err: AxiosError) => {
        return Promise.reject(this.wrapError(err));
      }
    );
  }

  // 封装错误
  private wrapError(error: unknown): Error {
    if (axios.isAxiosError(error)) {
      return new Error(`API Error: ${error.code} - ${error.message}`);
    }
    return error instanceof Error ? error : new Error("Unknown network error");
  }

  private generateRequestKey(
    url: string,
    method: string,
    params?: Record<string, any>,
    data?: unknown
  ): string {
    const stringify = (obj: any) =>
      obj
        ? JSON.stringify(
            Object.keys(obj)
              .sort()
              .map((k) => [k, obj[k]])
          )
        : "";
    return `${method}:${url}:${stringify(params)}:${stringify(data)}`;
  }

  private _request<T>(config: AxiosRequestConfig): Promise<T> {
    const { url, method, params, data } = config;
    const key = this.generateRequestKey(url!, method!, params, data);

    if (this.controllerMap.has(key)) {
      this.controllerMap.get(key)?.abort();
    }

    const controller = new AbortController();
    this.controllerMap.set(key, controller);

    return this.instance
      .request({
        ...config,
        signal: controller.signal,
      })
      .finally(() => {
        this.controllerMap.delete(key);
      }) as Promise<T>;
  }

  public get<T = any>(
    url: string,
    query?: Record<string, any>,
    options?: AxiosRequestConfig
  ): Promise<T> {
    return this._request<T>({
      url,
      method: "GET",
      ...options,
      params: query,
    });
  }

  public post<T = any>(
    url: string,
    data?: unknown,
    options?: AxiosRequestConfig
  ): Promise<T> {
    return this._request<T>({
      url,
      method: "POST",
      ...options,
      data,
    });
  }

  public upload<T = any>(
    url: string,
    file: File,
    onProgress?: (progress: number) => void,
    options?: AxiosRequestConfig
  ): Promise<T> {
    const formData = new FormData();
    formData.append("file", file);

    return this._request<T>({
      url,
      method: "POST",
      ...options,
      data: formData,
      headers: {
        "Content-Type": ContentType.formData,
        ...options?.headers,
      },
      onUploadProgress: (e: AxiosProgressEvent) => {
        const percent = Math.round((e.loaded * 100) / (e.total || 1));
        onProgress?.(percent);
      },
    });
  }

  public download(
    url: string,
    query?: Record<string, any>,
    options?: AxiosRequestConfig
  ): Promise<Blob> {
    return this._request<Blob>({
      url,
      method: "GET",
      ...options,
      params: query,
      responseType: "blob",
    });
  }
}

const server = new Client(defaultConfig);

export default server;
export { apiMap };
