import Header from "./Header";
import TopBar from "./TopBar";
import QuickQuote from "./QuickQuote";
import FloatingContact from "./FloatingContact";
import ChatBot from "./ChatBot";
import Footer from "./Footer";
import Reveal from "./Reveal";

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-white">
      <div className="sticky top-0 z-50">
        <TopBar />
        <Header />
      </div>
      <main className="flex-1">{children}</main>
      <Footer />
      <Reveal />
      <FloatingContact />
      <ChatBot />
      <QuickQuote />
    </div>
  );
}
