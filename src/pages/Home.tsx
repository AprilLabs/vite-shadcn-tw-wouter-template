import { Link } from 'wouter'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center p-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Welcome to Vite + React + Wouter
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          A modern React template with Tailwind CSS and Wouter routing
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            href="/about"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  )
}