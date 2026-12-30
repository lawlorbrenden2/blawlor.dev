import { EmailContact } from "../components/EmailContact";
import { profile } from "../content/profile";

export function AboutPage() {
  return (
    <div className="max-w-4xl">
      <p className="eyebrow mb-5">Behind the code</p>
      <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
        A little about me.
      </h1>
      <p className="prose-copy mt-6">
        Developer. Curious by default. This is where my work and experiments
        come together.
      </p>
      <p className="mt-5 rounded-lg border border-line bg-surface px-4 py-3 text-sm text-muted">
        Profile in progress: the bio, experience, contact details, social links,
        and resume below are placeholders.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          className="button button-primary"
          href={profile.resume}
          download="blawlor-resume-placeholder.pdf"
        >
          Download Resume PDF <span aria-hidden="true">↓</span>
        </a>
        <a
          className="button"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
          <span className="sr-only"> (placeholder, opens in new tab)</span>
        </a>
        <a
          className="button"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn <span aria-hidden="true">↗</span>
          <span className="sr-only"> (placeholder, opens in new tab)</span>
        </a>
      </div>
      <div className="mt-14 grid gap-12 border-t border-line pt-10 sm:grid-cols-[1fr_2fr]">
        <h2 className="section-title">The short version</h2>
        <div className="prose-copy space-y-4">
          {profile.bio.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <h2 className="section-title">Experience</h2>
        <div className="space-y-8">
          {profile.experience.map((item) => (
            <article key={item.role}>
              <p className="eyebrow mb-2">{item.period}</p>
              <h3 className="mb-3 font-semibold">{item.role}</h3>
              <p className="prose-copy">{item.description}</p>
            </article>
          ))}
        </div>
        <h2 className="section-title">Other projects</h2>
        <p className="prose-copy">{profile.projects}</p>
        <h2 className="section-title">Let’s connect</h2>
        <div>
          <p className="mb-4 text-sm leading-7 text-muted">
            For opportunities, interesting problems, or a good conversation.
          </p>
          <EmailContact email={profile.email} />
        </div>
      </div>
    </div>
  );
}
