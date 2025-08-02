import { Link } from 'wouter'

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Our Template</h1>
          <p className="text-xl text-gray-600">
            A powerful foundation for your next React project
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Modern Stack</h2>
            <ul className="space-y-2 text-gray-600">
              <li>⚡ Vite for lightning-fast development</li>
              <li>⚛️ React 19 with latest features</li>
              <li>🎨 Tailwind CSS for utility-first styling</li>
              <li>🧭 Wouter for lightweight routing</li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Developer Experience</h2>
            <ul className="space-y-2 text-gray-600">
              <li>🚀 Fast HMR and build times</li>
              <li>📝 TypeScript ready</li>
              <li>🔍 ESLint and Biome integration</li>
              <li>📱 Responsive design utilities</li>
            </ul>
          </div>
        </div>
        
        <div className="text-center">
          <Link
            href="/"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-block"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}