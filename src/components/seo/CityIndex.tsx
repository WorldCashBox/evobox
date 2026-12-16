"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { CityDistrictGroup } from "@/data/geo";

export function CityIndex({ groups }: { groups: CityDistrictGroup[] }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();

  const visible = useMemo(() => {
    if (!needle) return groups;
    return groups
      .map((group) => ({
        ...group,
        regions: group.regions
          .map((region) => ({
            ...region,
            cities: region.cities.filter((city) => {
              const hay = `${city.name} ${city.region} ${city.inCity}`.toLowerCase();
              return hay.includes(needle);
            }),
          }))
          .filter((region) => region.cities.length > 0),
      }))
      .filter((group) => group.regions.length > 0);
  }, [groups, needle]);

  return (
    <div>
      <label className="block max-w-md">
        <span className="text-sm font-medium text-[var(--ink)]">Найти город</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Например, Владивосток"
          className="mt-2 h-11 w-full rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper)] px-3 text-sm text-[var(--ink)] outline-none ring-[var(--signal)] placeholder:text-[var(--ink-soft)] focus:ring-2"
        />
      </label>

      {visible.length === 0 ? (
        <p className="mt-8 text-sm text-[var(--ink-soft)]">
          Такого города в списке нет. Оставьте заявку и укажите его — доставка и удалённый запуск
          не ограничены этим справочником.
        </p>
      ) : (
        <div className="mt-10 space-y-12">
          {visible.map((group) => (
            <section key={group.id} aria-labelledby={`district-${group.id}`}>
              <h2
                id={`district-${group.id}`}
                className="font-display text-xl font-bold tracking-tight text-[var(--ink)]"
              >
                {group.label}
              </h2>
              <div className="mt-6 space-y-8">
                {group.regions.map((region) => (
                  <div key={region.region}>
                    <h3 className="text-sm font-semibold text-[var(--ink-soft)]">{region.region}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {region.cities.map((city) => (
                        <li key={city.slug}>
                          <Link
                            href={`/kassy-evotor/${city.slug}`}
                            className="inline-flex min-h-10 items-center rounded-full border border-[var(--line)] bg-[var(--paper)] px-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--signal)] hover:text-ink-accent"
                          >
                            {city.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
