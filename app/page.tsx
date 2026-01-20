export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-10 text-gray-900">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-extrabold text-blue-600">Hi, I'm Yau Hong Wai</h1>
        <p className="mt-4 text-xl italic">IT internship student</p>
        
        <div className="mt-8 rounded-xl bg-white p-6 shadow-lg">
          <h2 className="text-2xl font-bold">About Me</h2>
          <p className="mt-2 text-gray-600">
            I studied at TARUMT, majoring in Computer Science.
            I like to play video games usually.
            Lastly, I love solving problems and learning new technologies!
          </p>
        </div>

        <div className="mt-8 flex gap-4 justify-center">
          <a href="#" className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700">GitHub</a>
          <a href="#" className="rounded-lg border border-blue-600 px-6 py-2 text-blue-600 hover:bg-blue-50">Contact Me</a>
        </div>
      </div>
    </main>
  );
}