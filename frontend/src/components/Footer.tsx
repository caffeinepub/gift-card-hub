import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[#4F8CFF]/20 bg-[#0F1220]/30 backdrop-blur-sm mt-auto">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="text-center text-sm text-[#B9C1D9]">
          <p className="flex items-center justify-center gap-2 flex-wrap">
            <span>© 2025. Built with</span>
            <Heart className="w-4 h-4 text-[#7C7CFF] fill-[#7C7CFF] inline-block" />
            <span>using</span>
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#FFFFFF] hover:text-[#6EE7E0] transition-colors duration-300 underline decoration-[#4F8CFF]/30 hover:decoration-[#6EE7E0]"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
