import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-5xl flex-col items-center justify-center py-24 px-8 bg-white dark:bg-black">
        <div className="z-10 w-full items-center justify-between font-mono text-sm flex flex-col">
          <h1 className="text-4xl font-bold mb-8 text-black dark:text-white">代码生成平台</h1>

          <div className="mb-8 text-center">
            <p className="text-xl mb-4 text-black dark:text-white">
              欢迎使用代码生成平台，将自然语言转换为可用的系统
            </p>
            <p className="text-lg text-gray-500 dark:text-gray-400">
              在聊天窗口中输入您的需求，AI将帮助您生成相应的代码
            </p>
          </div>

          <div className="mt-4 flex items-center justify-center">
            <Link
              href="/chat"
              className="group bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-md transition-all duration-200 ease-in-out"
            >
              开始聊天
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            <div className="border border-gray-200 dark:border-gray-700 p-6 rounded-lg bg-white dark:bg-black">
              <h3 className="text-xl font-semibold mb-3 text-black dark:text-white">聊天窗口</h3>
              <p className="text-gray-600 dark:text-gray-400">通过自然语言描述您的需求，我们的AI将理解您的意图</p>
            </div>

            <div className="border border-gray-200 dark:border-gray-700 p-6 rounded-lg bg-white dark:bg-black">
              <h3 className="text-xl font-semibold mb-3 text-black dark:text-white">实时预览</h3>
              <p className="text-gray-600 dark:text-gray-400">查看AI生成的代码和应用程序预览</p>
            </div>

            <div className="border border-gray-200 dark:border-gray-700 p-6 rounded-lg bg-white dark:bg-black">
              <h3 className="text-xl font-semibold mb-3 text-black dark:text-white">团队协作</h3>
              <p className="text-gray-600 dark:text-gray-400">多人实时协作，共同提出需求并作出决策</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
