import { Briefcase, Building2, Calendar } from "lucide-react";
import { CAREER } from "@/constants/data";

export default function Career() {
  return (
    <section id="career" className="section section-alt">
      <div className="mx-auto max-w-4xl">
        <h2 className="section-heading">
          <Briefcase size={24} />
          Career
        </h2>

        <ul className="flex flex-col gap-8">
          {CAREER.map((item) => (
            <li key={item.role} className="timeline-item">
              <div className="card p-6">
              <h3
                className="text-lg font-bold"
                style={{ color: "var(--heading)" }}
              >
                {item.role}
              </h3>
              <p
                className="mt-1 flex items-center gap-1.5 text-sm"
                style={{ color: "var(--body)" }}
              >
                <Building2 size={14} />
                {item.company}
              </p>

              {item.stack && item.stack.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <p
                className="mt-3 flex items-center gap-1.5 text-sm font-medium"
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
