import './globals.css';

export const metadata = {
  title: 'SQL-to-Excel Visualizer',
  description: 'Interactive SQL query execution visualizer with step-by-step animations',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-purple-950 via-purple-900 to-purple-950">
        <nav className="bg-gradient-to-r from-purple-900 to-purple-800 text-white shadow-2xl border-b-2 border-purple-600">
          <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
            <h1 className="text-xl sm:text-2xl font-bold text-purple-50">SQL-to-Excel Visualizer</h1>
            <p className="text-purple-200 text-xs sm:text-sm mt-1">
              Learn SQL execution step-by-step with animated visualizations
            </p>
          </div>
        </nav>
        <main className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">{children}</main>
        <footer className="bg-gradient-to-r from-purple-950 to-purple-900 text-purple-200 py-4 sm:py-6 mt-8 sm:mt-12 border-t-2 border-purple-800">
          <div className="container mx-auto px-3 sm:px-4 text-center">
            <p className="text-xs sm:text-sm">
              © 2025 SQL-to-Excel Visualizer | Educational Tool for Learning SQL
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
