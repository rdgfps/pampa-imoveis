"use client";

import { useState } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { deletePropertyAction } from "@/actions/property.actions";
import { Button } from "@/components/ui/button";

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
      <Button
        onClick={() => setConfirm(true)}
        variant="outline"
        size="sm"
        className="border-red-200 text-red-500 hover:bg-red-50 hover:text-red-700"
      >
        <Trash2 size={13} />
        Excluir
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded px-3 py-1.5">
      <p className="text-xs text-red-600">Confirmar exclusão?</p>
      <Button
        onClick={handleDelete}
        disabled={loading}
        variant="ghost"
        size="sm"
        className="h-7 px-2 text-red-700 hover:bg-red-100 hover:text-red-900"
      >
        {loading && <Loader2 size={11} className="animate-spin" />}
        Sim, excluir
      </Button>
      <Button
        onClick={() => setConfirm(false)}
        variant="ghost"
        size="sm"
        className="h-7 px-2 text-ink-400 hover:text-ink-700"
      >
        Cancelar
      </Button>
    </div>
  );
}
