import { PersonalLetter } from "@/components/personal-letter";
import { SiteHeader } from "@/components/ui/site-header";

export default function Projeto() {
  return (
    <div className="project-page min-h-screen">
      <SiteHeader />
      <main>
        <h1 className="px-6 pt-28 text-center text-3xl font-normal">Projeto</h1>
        <PersonalLetter />
      </main>
    </div>
  );
}