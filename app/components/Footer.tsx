export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-900 py-10 text-gray-300 w-full">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div>
          <h3 className="text-lg font-semibold text-white">EdTech Platform</h3>
          <p className="text-sm text-gray-400">
            Empowering learning through video.
          </p>
        </div>

        <nav className="flex gap-6">
          <a href="#videos" className="hover:text-white">
            Videos
          </a>
          <a href="#faq" className="hover:text-white">
            FAQ
          </a>
          <a href="https://github.com" target="_blank" className="hover:text-white">
            GitHub
          </a>
        </nav>
      </div>

      <div className="mt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} EdTech Platform. All rights reserved.
      </div>
    </footer>
  );
}
