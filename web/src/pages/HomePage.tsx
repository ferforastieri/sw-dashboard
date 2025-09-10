function HomePage() {
  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Bem-vindo ao seu painel de controle
        </p>
      </div>
      
      <div className="max-w-4xl">
        <div className="bg-card rounded-lg border p-8 text-center">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Projeto Configurado! 🎉
            </h2>
            <p className="text-muted-foreground">
              React + TypeScript + Tailwind CSS + Vite + Headless UI
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="bg-green-50 dark:bg-green-900/20 rounded p-3">
              <div className="font-medium text-green-900 dark:text-green-100">React 18</div>
              <div className="text-green-700 dark:text-green-300">Framework</div>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded p-3">
              <div className="font-medium text-purple-900 dark:text-purple-100">TypeScript</div>
              <div className="text-purple-700 dark:text-purple-300">Type Safety</div>
            </div>
            <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded p-3">
              <div className="font-medium text-cyan-900 dark:text-cyan-100">Tailwind</div>
              <div className="text-cyan-700 dark:text-cyan-300">Styling</div>
            </div>
            <div className="bg-orange-50 dark:bg-orange-900/20 rounded p-3">
              <div className="font-medium text-orange-900 dark:text-orange-100">Vite</div>
              <div className="text-orange-700 dark:text-orange-300">Build Tool</div>
            </div>
          </div>
          
          <div className="mt-8 text-xs text-muted-foreground">
            Sidebar funcional com tema dinâmico! 🚀
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage