import axios from 'axios'
import { ElMessage } from 'element-plus'

/*
 * Axios 实例 - 统一的HTTP请求配置
 * 遵循 frontend-base 规范
 */
const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000
})

// 请求拦截器 - 注入token
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (err) => {
    console.error('请求配置错误', err)
    return Promise.reject(err)
  }
)

// 响应拦截器 - 统一错误处理
instance.interceptors.response.use(
  (response) => {
    const res = response.data
    const bizCode = Number(res.code)
    if (bizCode === 200) {
      return res.data
    }

    const message = String(res.message || '操作失败')
    ElMessage({ message, duration: 1800, offset: 56, showClose: true, type: 'error' })
    return Promise.reject(new Error(message))
  },
  (err) => {
    if (err.code === 'ERR_CANCELED') {
      return Promise.reject(err)
    }

    let message = '请求失败'
    if (err.response) {
      switch (err.response.status) {
        case 400: message = '请求参数错误'; break
        case 401: message = '未登录或登录已过期'; break
        case 403: message = '没有权限'; break
        case 404: message = '请求资源不存在'; break
        case 500: message = '服务器错误'; break
        case 503: message = '服务维护中'; break
        default: message = `连接失败(${err.response.status})`
      }
    } else if (err.code === 'ECONNABORTED') {
      message = '请求超时, 请稍后重试'
    } else if (err.code === 'ECONNREFUSED') {
      message = '无法连接到服务器'
    } else if (err.code === 'ENOTFOUND') {
      message = '网络连接失败'
    } else if (!navigator.onLine) {
      message = '网络已断开, 请检查网络'
    } else if (err.message) {
      message = err.message
    }

    ElMessage({ message, duration: 1800, offset: 56, showClose: true, type: 'error' })
    return Promise.reject(err)
  }
)

// 导出的请求方法
export function axiosGet(url: string, params?: Record<string, any>) {
  return instance.get(url, { params })
}

export function axiosPost(url: string, data?: Record<string, any>) {
  return instance.post(url, data)
}

export function axiosPut(url: string, data?: Record<string, any>, params?: Record<string, any>) {
  return instance.put(url, data, { params })
}

export function axiosDelete(url: string, params?: Record<string, any>) {
  return instance.delete(url, { params })
}

export default instance
