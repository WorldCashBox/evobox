import Link from "next/link";

/** Extra ranking block for FN-replacement article (models + DIY vs service). */
export function FnReplacementExtras() {
  return (
    <aside className="mt-12 space-y-8 rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper-muted)] p-6 sm:p-8">
      <div>
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">
          Замена ФН на популярных моделях
        </h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink-soft)]">
          <li>
            <strong className="text-[var(--ink)]">Эвотор 5 / 5 ST</strong> — компактный корпус, ФН
            доступен снизу/сзади по инструкции. После закрытия архива ставят ФН 15 или 36 мес. и
            перерегистрируют ККТ.
          </li>
          <li>
            <strong className="text-[var(--ink)]">Эвотор 5i</strong> — касса+терминал; при замене ФН
            важно не сбить эквайринг и проверить тестовый платёж после перерегистрации.
          </li>
          <li>
            <strong className="text-[var(--ink)]">Эвотор 7.2 / 7.3</strong> — следите за актуальной
            прошивкой перед закрытием архива; при ошибках лучше не форсировать самостоятельно.
          </li>
        </ul>
      </div>

      <div>
        <h2 className="font-display text-lg font-semibold text-[var(--ink)]">
          Самостоятельно или с Эвобокс
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
          Своими силами имеет смысл, если есть опыт закрытия архива и доступ в ЛК ФНС/ОФД. Если
          касса в торговле «здесь и сейчас», срочный срок ФН или ошибка при перерегистрации —
          оформите{" "}
          <Link href="/services#fn-replacement" className="font-medium text-ink-accent underline-offset-4 hover:underline">
            услугу замены ФН
          </Link>
          : закроем архив, поставим накопитель и проведём перерегистрацию.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
          ФН в каталоге:{" "}
          <Link href="/catalog/fn-15" className="font-medium text-ink-accent underline-offset-4 hover:underline">
            15 месяцев
          </Link>
          {" / "}
          <Link href="/catalog/fn-36" className="font-medium text-ink-accent underline-offset-4 hover:underline">
            36 месяцев
          </Link>
          .
        </p>
      </div>
    </aside>
  );
}
