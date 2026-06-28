import { createClient } from "@/lib/supabase/server";
import AddVendorForm from "./add-vendor-form";

type Vendor = {
  id: string;
  name: string;
  budget_allocated: number;
  created_at: string;
};

type BacklinkRow = {
  vendor_id: string;
};

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export default async function BacklinkTrackingPage() {
  const supabase = await createClient();

  const [{ data: rawVendors }, { data: rawBacklinks }] = await Promise.all([
    supabase
      .from("vendors")
      .select("id, name, budget_allocated, created_at")
      .order("created_at", { ascending: false }),
    supabase.from("backlinks").select("vendor_id"),
  ]);

  const vendors = (rawVendors ?? []) as Vendor[];
  const backlinks = (rawBacklinks ?? []) as BacklinkRow[];

  const countByVendor = backlinks.reduce<Record<string, number>>((acc, b) => {
    acc[b.vendor_id] = (acc[b.vendor_id] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          Backlink Tracking
        </h1>
        <p className="text-sm text-gray-500">
          Vendor spend and link acquisition overview
        </p>
      </div>

      <div className="space-y-6">
        <AddVendorForm />

        <div className="bg-white rounded-xl border border-gray-200">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Vendors</h2>
          </div>

          {vendors.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-gray-400">
              No vendors yet. Add your first vendor above.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Name
                    </th>
                    <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Budget Allocated
                    </th>
                    <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Backlinks Acquired
                    </th>
                    <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Cost per Link
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {vendors.map((vendor) => {
                    const count = countByVendor[vendor.id] ?? 0;
                    const costPerLink =
                      count > 0 ? vendor.budget_allocated / count : null;

                    return (
                      <tr
                        key={vendor.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-5 py-4 font-medium text-gray-900">
                          {vendor.name}
                        </td>
                        <td className="px-5 py-4 text-right text-gray-700">
                          {formatCurrency(vendor.budget_allocated)}
                        </td>
                        <td className="px-5 py-4 text-right text-gray-700">
                          {count}
                        </td>
                        <td className="px-5 py-4 text-right text-gray-500">
                          {costPerLink !== null
                            ? formatCurrency(costPerLink)
                            : "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
