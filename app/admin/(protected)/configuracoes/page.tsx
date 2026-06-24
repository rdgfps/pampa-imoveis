import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/queries";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const metadata: Metadata = { title: "Configurações — Admin" };

export default async function ConfiguracoesPage() {
  const settings = await getSiteSettings();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-xl font-medium text-ink-900">Configurações do site</h1>
        <p className="text-sm text-ink-400 mt-0.5">
          Informações da imobiliária exibidas publicamente no site.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-ink-100 p-6">
        <SettingsForm settings={settings} />
      </div>
    </div>
  );
}
