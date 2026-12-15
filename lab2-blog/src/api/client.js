const BASE_URL = import.meta.env.PROD ? '' : 'http://127.0.0.1:3001' // 接入自己后台时填 "https://你的域名/api"
const USE_MOCK = BASE_URL === '' // 空地址 = 使用模拟后台数据
import { mockRequest } from './mock'
export async function request(path, options = {}) {
  if (USE_MOCK) {
    // 模拟后台：mock 也返回统一响应
    const mockBody = await mockRequest(path, options) // { code, message, data }
    if (mockBody.code !== 0) throw new Error(mockBody.message)
    return mockBody.data // 必须解出 data，否则调用方拿到的是整个信封
  }
  const res = await fetch(
    (options.method === 'POST' && location.search === '?fail=1'
      ? 'http://127.0.0.1:3999'
      : BASE_URL) + path,
    {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    },
  )
  if (!res.ok) throw new Error('HTTP ' + res.status)
  const result = await res.json()
  // json-server 直接返回 JSON，标准接口返回统一信封。
  const body =
    result && typeof result.code === 'number'
      ? result
      : {
          code: 0,
          message: 'ok',
          data:
            options.method === 'DELETE'
              ? { id: path.split('/').pop() }
              : result,
        } // 统一响应 { code, message, data }
  if (body.code !== 0) throw new Error(body.message)
  return body.data
}
export const http = {
  get: (p) => request(p),
  post: (p, d) => request(p, { method: 'POST', body: JSON.stringify(d) }),
  put: (p, d) => request(p, { method: 'PUT', body: JSON.stringify(d) }),
  del: (p) => request(p, { method: 'DELETE' }),
}
