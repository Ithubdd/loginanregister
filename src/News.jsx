
const news = [
  {
    title: "Искусственный интеллект ускоряет развитие IT",
    text: "Крупные IT-компании продолжают активно инвестировать в искусственный интеллект, автоматизацию и машинное обучение, расширяя сферы применения технологий."
  },
  {
    title: "Рост спроса на разработчиков",
    text: "В 2025 году наблюдается устойчивый рост спроса на frontend и backend разработчиков, особенно со знанием React, Node.js и облачных платформ."
  },
  {
    title: "Кибербезопасность выходит на первый план",
    text: "Из-за увеличения числа цифровых сервисов компании уделяют больше внимания защите данных, внедряя современные системы безопасности."
  },
  {
    title: "Облачные технологии и DevOps",
    text: "Облака и DevOps-подходы становятся стандартом для разработки и развертывания приложений, повышая скорость и надежность сервисов."
  }
]

export default function News({ onLogout }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-indigo-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">IT‑Новости</h1>
        <button
          onClick={onLogout}
          className="bg-white text-indigo-600 px-4 py-1 rounded-lg hover:bg-gray-100"
        >
          Выйти
        </button>
      </header>

      <main className="max-w-5xl mx-auto p-6 grid gap-6 md:grid-cols-2">
        {news.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition"
          >
            <h2 className="font-semibold text-lg mb-2">{item.title}</h2>
            <p className="text-gray-600 text-sm">{item.text}</p>
          </div>
        ))}
      </main>
    </div>
  )
}
