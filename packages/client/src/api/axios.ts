import axios from 'axios'


const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api/v1',
    withCredentials: true, // надсилати cookies з кожним запитом
    headers: {'Content-Type': 'application/json'},
})


// skip refresh after 401 error:
const skipInterceptorUrls = [
    '/auth/me',
    '/auth/refresh',
    '/auth/login',
    '/auth/register'
]

//
api.interceptors.response.use(
    (response) => response, // НЕ ПОМИЛКА - повертаємо
    async (error) => {
        // сюди заходять помилки

        // зберігаємо оригінальний запит, щоб потім його повторити
        const originalRequest = error.config
        const url = originalRequest?.url ?? ''


        // якщо URL в списку виключень, то одразу повертаємо помилку
        if (skipInterceptorUrls.some((path) => url.includes(path))) {
            return Promise.reject(error)
        }

        // намагаємось отримати новий токен, якщо не успішно - виходимо з циклу
        // якщо успішно - відтворюємо початковий запит
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true
            try {
                await axios.post('/api/v1/auth/refresh', {}, {withCredentials: true})
                return api(originalRequest)
            } catch {
                return Promise.reject(error)
            }
        }

        return Promise.reject(error)
    },
)

export default api
