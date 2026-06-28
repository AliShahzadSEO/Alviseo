export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Dashboard</h1>
      <p className="text-sm text-gray-500 mb-8">Welcome to AlviSEO</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ModuleCard
          title="Backlink Tracking"
          description="Track vendor spend, backlinks acquired, and citation checklists."
          href="/backlink-tracking"
          status="active"
        />
        <ModuleCard
          title="Site Architecture"
          description="Generate tailored sitemaps, content blueprints, and internal linking strategy."
          href="/site-architecture"
          status="soon"
        />
        <ModuleCard
          title="E-commerce Optimization"
          description="Cluster products into SEO-friendly categories and surface optimization gaps."
          href="/ecommerce"
          status="soon"
        />
        <ModuleCard
          title="Rank & Visibility"
          description="Track traditional SERP rankings and AI search visibility together."
          href="/rank-visibility"
          status="soon"
        />
        <ModuleCard
          title="Content Freshness"
          description="Periodic alerts when published content goes stale or misses new developments."
          href="/content-freshness"
          status="soon"
        />
      </div>
    </div>
  );
}

function ModuleCard({
  title,
  description,
  href,
  status,
}: {
  title: string;
  description: string;
  href: string;
  status: "active" | "soon";
}) {
  return (
    <a
      href={href}
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:border-blue-300 hover:shadow-sm transition-all"
    >
      <div className="flex items-start justify-between mb-2">
        <h2 className="font-semibold text-gray-900">{title}</h2>
        {status === "soon" && (
          <span className="text-[10px] font-medium bg-gray-100 text-gray-500 px-2 py-0.5 rounded ml-2 mt-0.5">
            Coming soon
          </span>
        )}
        {status === "active" && (
          <span className="text-[10px] font-medium bg-blue-50 text-blue-600 px-2 py-0.5 rounded ml-2 mt-0.5">
            Active
          </span>
        )}
      </div>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </a>
  );
}
