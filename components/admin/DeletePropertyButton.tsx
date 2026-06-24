"use client";

import { useState } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { deletePropertyAction } from "@/actions/property.actions";

export function DeletePropertyButton({ id }: { id: string }) {
  const [confirm, setConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);
    const result = await deletePropertyAction(id);
    if (result && !result.success) {
      toast.error(result.error);
      setLoading(false);
      setConfirm(false);
    }
    // Se successo, deletePropertyAction faz redirect()
  }

  if (!confirm) {
    return (
      <button
        onClick={() => setConfirm(true)}
        className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors px-2.5 py-1.5 rounded border border-red-200"
      >
        <Trash2 size={13} />
        Excluir
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded px-3 py-1.5">
      <p className="text-xs text-red-600">Confirmar exclusão?</p>
      <button
        onClick={handleDelete}
        disabled={loading}
        className="text-xs font-medium text-red-700 hover:text-red-900 flex items-center gap-1"
      >
        {loading && <Loader2 size={11} className="animate-spin" />}
        Sim, excluir
      </button>
      <button
        onClick={() => setConfirm(false)}
        className="text-xs text-ink-400 hover:text-ink-700"
      >
        Cancelar
      </button>
    </div>
  );
}
