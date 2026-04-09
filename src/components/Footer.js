export default function Footer() {
  return (
    <footer className="footer bg-primary text-white py-8 text-center">
            <div className="container max-w-6xl mx-auto px-5">
                <hr className="border-t border-secondary mb-4"/>
                <p>&copy; 2025 LibrAspire. <span>All rights reserved.</span></p>
                <p className="footer-links mt-2">
                    <a href="mailto:support@libraspire.com"
                        className="text-[#cbd5e1] hover:text-white transition-colors mx-2">Email</a>
                    |
                    <a href="#" target="_blank"
                        className="text-[#cbd5e1] hover:text-white transition-colors mx-2">Twitter</a>
                    |
                    <a href="#" target="_blank"
                        className="text-[#cbd5e1] hover:text-white transition-colors mx-2">Facebook</a>
                    |
                    <a href="#" target="_blank"
                        className="text-[#cbd5e1] hover:text-white transition-colors mx-2">Instagram</a>
                </p>
                <address className="not-italic mt-4 text-[#94a3b8]">
                    Jl Raya ITS, Surabaya, Indonesia
                </address>
            </div>
        </footer>
  );
}