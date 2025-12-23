
import { useState } from 'react'
import News from './News'

export default function App() {
  const [mode, setMode] = useState('login')
  const [page, setPage] = useState('auth')

  if (page === 'news') {
    return <News onLogout={() => { setPage('auth'); setMode('login') }} />
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-2xl font-bold text-center mb-2">
          {mode === 'login' ? 'Вход' : 'Регистрация'}
        </h1>
        <p className="text-center text-gray-500 mb-6">
          {mode === 'login' ? 'Войдите в аккаунт' : 'Создайте аккаунт'}
        </p>

        <form className="space-y-4">
          {mode === 'register' && (
            <input
              type="text"
              placeholder="Имя"
              className="w-full border rounded-lg px-4 py-2"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded-lg px-4 py-2"
          />

          <input
            type="password"
            placeholder="Пароль"
            className="w-full border rounded-lg px-4 py-2"
          />

          {mode === 'register' && (
            <input
              type="password"
              placeholder="Повторите пароль"
              className="w-full border rounded-lg px-4 py-2"
            />
          )}

          <button
            type="button"
            onClick={() => setPage('news')}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
          >
            {mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>

        <div className="text-center mt-6 text-sm">
          {mode === 'login' ? (
            <span>
              Нет аккаунта?{' '}
              <button
                className="text-indigo-600 hover:underline"
                onClick={() => setMode('register')}
              >
                Регистрация
              </button>
            </span>
          ) : (
            <span>
              Уже есть аккаунт?{' '}
              <button
                className="text-indigo-600 hover:underline"
                onClick={() => setMode('login')}
              >
                Войти
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
