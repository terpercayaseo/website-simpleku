export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <main className="text-center bg-white p-10 rounded-2xl shadow-md max-w-md">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Halo, Selamat Datang! 👋
        </h1>
        <p className="text-gray-600 mb-6">
          Ini adalah website pertama saya yang dibuat menggunakan Next.js. Sangat cepat dan mudah diatur!
        </p>
        <a 
          href="/tentang" 
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition"
        >
          Pelajari Lebih Lanjut
        </a>
      </main>
    </div>
  );
}