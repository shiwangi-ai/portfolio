import { Languages as LanguagesIcon } from "lucide-react";
import { LANGUAGES } from "@/constants/data";

export default function Languages() {
  return (
    <section id="languages" className="section section-alt">
      <div className="mx-auto max-w-4xl">
        <h2 className="section-heading">
          <LanguagesIcon size={24} />
          Languages
        </h2>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {LANGUAGES.map((lang) => (
            <li
              key={lang.name}
              className="card flex flex-col items-center gap-2 p-8 text-center"
            >
              <span className="text-5xl" aria-hidden="true">
                {lang.flag}
              </span>
              <h3
                className="text-lg font-bold"
                style={{ color: "var(--heading)" }}
              >
                {lang.name}
              </h3>
              <p className="text-sm" style={{ color: "var(--body)" }}>
                {lang.level}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
