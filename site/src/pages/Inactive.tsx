import logoIcon from "@/assets/logo-icon.png";

// Site vitrine mis en pause : une seule page, en FR / DE / IT. Les mentions légales restent accessibles.
export default function Inactive() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-white px-4 py-12">
      <div className="w-full max-w-md text-center">
        <img src={logoIcon} alt="Appletics" className="w-20 h-20 mx-auto rounded-2xl shadow-md mb-6" />
        <h1 className="text-3xl font-black text-gray-900 mb-3">Site inactif</h1>
        <p className="text-gray-600 leading-relaxed mb-8">
          Le site Appletics est actuellement inactif. Merci de votre visite.
        </p>
        <div className="space-y-2 text-sm text-gray-500 mb-10">
          <p lang="de">Die Website von Appletics ist derzeit inaktiv.</p>
          <p lang="it">Il sito di Appletics è attualmente inattivo.</p>
        </div>
        <a href="/mentions-legales" className="text-xs text-gray-400 hover:text-orange-600 underline">
          Mentions légales
        </a>
      </div>
    </main>
  );
}
