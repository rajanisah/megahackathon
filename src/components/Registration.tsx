import { motion } from "framer-motion";
import { ExternalLink, FileText } from "lucide-react";

/**
 * Paste your Google Form URL below (or set VITE_GOOGLE_FORM_URL in .env).
 * Example: "https://docs.google.com/forms/d/e/1FAIpQLSe.../viewform"
 */
const GOOGLE_FORM_URL =
  import.meta.env.VITE_GOOGLE_FORM_URL ||
  "https://docs.google.com/forms/d/e/1FAIpQLSdT7H39iY2Qib3zh4SQDGGLUkW_oiM-W5-SRsixSte5APu1tg/viewform?usp=header";

const PLACEHOLDER_TOKEN = "YOUR_GOOGLE_FORM_ID";

const recommendedFields = [
  "Team Name",
  "Team Leader Name, Email & Phone",
  "College / University, Department & Year (1st–3rd)",
  "Problem Domain (e.g. Agentic AI, HealthTech, FinTech)",
  "Team Members (up to 3 additional members)",
];

function getGoogleFormUrls(rawUrl: string): {
  isConfigured: boolean;
  openUrl: string;
  embedUrl: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.includes(PLACEHOLDER_TOKEN)) {
    return { isConfigured: false, openUrl: "", embedUrl: "" };
  }

  try {
    const openParsed = new URL(trimmed);
    openParsed.searchParams.delete("embedded");

    const embedParsed = new URL(trimmed);
    if (embedParsed.hostname.includes("docs.google.com")) {
      embedParsed.searchParams.set("embedded", "true");
    }

    return {
      isConfigured: true,
      openUrl: openParsed.toString(),
      embedUrl: embedParsed.toString(),
    };
  } catch {
    return { isConfigured: false, openUrl: "", embedUrl: "" };
  }
}

const Registration = () => {
  const { isConfigured, openUrl, embedUrl } = getGoogleFormUrls(GOOGLE_FORM_URL);

  return (
    <section id="register" className="py-20 relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Register Your <span className="text-gradient">Team</span>
          </h2>
          <p className="text-primary font-bold tracking-widest text-sm uppercase mb-2 text-center">
            MEGA AI HACKATHON
          </p>
          <p className="section-subtitle">
            Ready to take on the challenge? Register your team now for Mega AI Hackathon 2026 via our Google Form.
            Open for students up to 3rd year.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glow-card p-6 md:p-8">
            {isConfigured ? (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border/60 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        Official Registration Form
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Fill out the form below or open it in a new tab.
                      </p>
                    </div>
                  </div>
                  <a
                    href={openUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neon-button-secondary inline-flex items-center justify-center gap-2 text-sm py-2.5 px-5"
                  >
                    Open in Google Forms
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <div className="w-full overflow-hidden rounded-xl border border-border/60 bg-background/60">
                  <iframe
                    src={embedUrl}
                    title="Mega AI Hackathon Registration Google Form"
                    className="w-full min-h-[720px] border-0"
                    loading="lazy"
                  >
                    Loading…
                  </iframe>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 space-y-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <div className="space-y-2 max-w-2xl mx-auto">
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    Connect Your Google Form
                  </h3>
                  <p className="text-muted-foreground text-sm md:text-base">
                    Paste your Google Form link into{" "}
                    <code className="px-1.5 py-0.5 rounded bg-muted text-primary text-xs">
                      GOOGLE_FORM_URL
                    </code>{" "}
                    in{" "}
                    <code className="px-1.5 py-0.5 rounded bg-muted text-foreground text-xs">
                      src/components/Registration.tsx
                    </code>{" "}
                    (or set{" "}
                    <code className="px-1.5 py-0.5 rounded bg-muted text-primary text-xs">
                      VITE_GOOGLE_FORM_URL
                    </code>{" "}
                    in <code className="px-1.5 py-0.5 rounded bg-muted text-foreground text-xs">.env</code>) to embed
                    it directly here.
                  </p>
                </div>

                <div className="max-w-lg mx-auto text-left rounded-xl border border-border/60 bg-muted/30 p-5">
                  <p className="font-display text-sm font-semibold text-foreground mb-3">
                    Suggested Fields for Your Google Form
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                    {recommendedFields.map((field) => (
                      <li key={field}>{field}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <a
                    href="https://forms.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neon-button inline-flex items-center justify-center gap-2 text-sm py-3 px-6"
                  >
                    Create Form on Google Forms
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Registration;
