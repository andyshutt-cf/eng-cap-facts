import { buildAuthHeader, HIBOB_BASE_URL } from "./client";
import type { HiBobEmployee, HiBobPeopleSearchResponse } from "@/types/hibob";
import { ENGINEERING_CAPABILITY_PREFIX } from "@/lib/constants";

const FIELDS = [
  "root.id",
  "root.firstName",
  "root.surname",
  "work.department",
  "work.site",
  "work.title",
  "work.startDate",
];

async function fetchAllEmployees(): Promise<HiBobEmployee[]> {
  const body = {
    fields: FIELDS,
    humanReadable: "REPLACE",
  };

  const response = await fetch(`${HIBOB_BASE_URL}/people/search`, {
    method: "POST",
    headers: {
      Authorization: buildAuthHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`HiBob API error: ${response.status} ${text}`);
  }

  const data: HiBobPeopleSearchResponse = await response.json();
  return data.employees ?? [];
}

function isEngineeringDept(value: string | undefined): boolean {
  if (!value) return false;
  return value.toLowerCase().startsWith(ENGINEERING_CAPABILITY_PREFIX.toLowerCase());
}

export interface FetchResult {
  employees: HiBobEmployee[];
  regionSourceField: "department" | "site" | "both" | "none";
}

export async function fetchEngineeringEmployees(): Promise<FetchResult> {
  const all = await fetchAllEmployees();

  const byDept = all.filter((e) => isEngineeringDept(e.work?.department));
  const bySite = all.filter((e) => isEngineeringDept(e.work?.site));

  // Merge — prefer dept match, supplement with any site-only matches
  const seen = new Set<string>(byDept.map((e) => e.id));
  const merged = [...byDept];
  for (const emp of bySite) {
    if (!seen.has(emp.id)) {
      seen.add(emp.id);
      merged.push(emp);
    }
  }

  const hasDept = byDept.length > 0;
  const hasSite = bySite.length > 0;
  let regionSourceField: FetchResult["regionSourceField"];
  if (hasDept && hasSite) regionSourceField = "both";
  else if (hasDept) regionSourceField = "department";
  else if (hasSite) regionSourceField = "site";
  else regionSourceField = "none";

  return { employees: merged, regionSourceField };
}
