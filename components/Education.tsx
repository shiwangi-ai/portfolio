import { Calendar, GraduationCap } from "lucide-react";
import { EDUCATION } from "@/constants/data";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="mx-auto max-w-4xl">
        <h2 className="section-heading">
          <GraduationCap size={26} />
          Education
        </h2>

        <ul className="flex flex-col gap-8">
          {EDUCATION.map((item) => (
            <li key={item.degree} className="timeline-item">
              <div className="card p-6">
              <h3
                className="text-lg font-bold"
                style={{ color: "var(--heading)" }}
              >
                {item.degree}
              </h3>
              <p className="mt-1 text-sm" style={{ color: "var(--body)" }}>
                {item.university}
              </p>
              <p
                className="mt-2 flex items-center gap-1.5 text-sm font-medium"
                style={{ color: "var(--accent)" }}
              >
                <Calendar size={14} />
                {item.years}
              </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
