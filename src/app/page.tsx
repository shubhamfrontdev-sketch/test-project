import { ResearchHome } from "@/components/home/research-home";
import { AppFooter } from "@/components/layout/app-footer";
import { AppHeader } from "@/components/layout/app-header";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <ResearchHome />
      <AppFooter />
    </div>
  );
}
