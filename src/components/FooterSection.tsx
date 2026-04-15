import { FlaskConical } from "lucide-react";

const stats = [
  { value: "7", label: "Production Steps" },
  { value: "4", label: "Main Chemicals" },
  { value: "99.9%", label: "Effectiveness Rate" },
];

export default function FooterSection() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <FlaskConical className="w-10 h-10 mx-auto mb-4 opacity-80" />
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">Project Success</h2>
        <p className="text-sm opacity-70 max-w-lg mx-auto mb-10">
          Professional hand sanitizer production with advanced chemistry and industry standards.
        </p>

        <div className="grid grid-cols-3 gap-8 max-w-md mx-auto mb-12">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-display font-bold">{s.value}</div>
              <div className="text-xs opacity-60 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/10 pt-6">
          <p className="text-xs opacity-50">
            © 2024 Chemical Engineering Project | Professional Sanitizer Production
          </p>
        </div>
      </div>
    </footer>
  );
}
