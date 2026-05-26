export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-500 py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <span>© {new Date().getFullYear()} Direct Car Buyers. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Terms of Use</a>
          <a href="tel:1800000000" className="hover:text-gray-300 transition-colors">1800 000 000</a>
        </div>
      </div>
    </footer>
  )
}
