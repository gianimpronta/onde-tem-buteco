import Link from "next/link";
import Header from "@/components/ui/header";
import { BottomNav } from "@/components/ui/bottom-nav";

export default function PublicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <div className="pb-20 md:pb-0">
        {children}
        <footer className="mx-auto w-full max-w-5xl px-4 pb-6 pt-2 text-center font-body text-[12px] text-ink-muted sm:px-6">
          Site independente, sem vínculo com o Comida di Buteco ·{" "}
          <Link href="/privacidade" className="underline hover:text-ink">
            Privacidade
          </Link>
        </footer>
      </div>
      <BottomNav />
    </>
  );
}
