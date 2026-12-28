// Sitemap <lastmod> per page: the newest date on which a fact shown there was checked. Pages with no such date get none.
const newest = (dates) => dates.filter(Boolean).sort().at(-1);

export function lastModByPath(site) {
  const out = new Map();
  const set = (p, dates) => { const d = newest(dates); if (d) out.set(p, d); };
  const companyDates = (p) => [p.company.last_verified_date, ...p.fees.map((f) => f.last_verified_date)];
  for (const p of site.companyPages) set(p.path, companyDates(p));
  for (const p of site.cityPages) set(p.path, p.companies.flatMap(companyDates));
  for (const p of site.guidePages) set(p.path, [p.guide.last_verified]);
  const fees = site.feeRows.map((f) => f.last_verified_date);
  for (const p of site.indexable.filter((x) => ['fee-comparison', 'fee-guide-hub', 'fee-guide'].includes(x.type))) set(p.path, fees);
  return out;
}
