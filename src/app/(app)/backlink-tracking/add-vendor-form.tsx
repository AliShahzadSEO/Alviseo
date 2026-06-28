"use client";

import { useActionState, useEffect, useRef } from "react";
import { addVendor } from "@/app/actions/vendors";

export default function AddVendorForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, isPending] = useActionState(addVendor, undefined);
  const prevPendingRef = useRef(false);

  useEffect(() => {
    if (prevPendingRef.current && !isPending && !state?.error) {
      formRef.current?.reset();
    }
    prevPendingRef.current = isPending;
  }, [isPending, state]);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h2 className="font-semibold text-gray-900 mb-4">Add Vendor</h2>
      <form ref={formRef} action={action}>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            name="name"
            type="text"
            placeholder="Vendor name"
            required
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            name="budget_allocated"
            type="number"
            min="0"
            step="0.01"
            placeholder="Budget ($)"
            required
            className="w-36 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={isPending}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium text-sm rounded-lg transition-colors whitespace-nowrap"
          >
            {isPending ? "Adding..." : "Add Vendor"}
          </button>
        </div>
        {state?.error && (
          <p className="mt-2 text-sm text-red-600">{state.error}</p>
        )}
      </form>
    </div>
  );
}
