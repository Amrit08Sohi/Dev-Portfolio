import "@/App.css";
import { ExternalLink, Mail, ArrowUpRight, Check } from "lucide-react";
import Heading from "./Heading";
import Reveal from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./icons";
import z from "zod";
import { profile } from "@/data/profile";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const Contact = () => {
  const schema = z.object({
    name: z.string().min(2, "Please enter your name"),
    email: z.string().email("Please enter a valid email"),
    message: z.string().min(10, "Tell me a little more about the opportunity"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: zodResolver(schema) });

  const contact = (v) => {
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Opportunity for ${profile.name}`)}&body=${encodeURIComponent(`Hi ${profile.name},\n\n${v.message}\n\nName: ${v.name}\nEmail: ${v.email}`)}`;
    reset();
  };
  return (
    <section
      id="contact"
      className="contact-section"
      data-testid="contact-section"
    >
      <div className="wrap contact-grid">
        <Reveal>
          <Heading
            eyebrow="06 / Contact"
            title={
              <>
                Have an interesting opportunity?
                <br />
                <em>Let's connect.</em>
              </>
            }
            copy="I'm always interested in connecting with people, exploring opportunities and discussing interesting software engineering challenges."
          />
          <div className="contact-links">
            <a href={`mailto:${profile.email}`} data-testid="contact-email">
              <Mail size={17} />
              {profile.email}
            </a>
            <a href={profile.linkedin} data-testid="contact-linkedin">
              <LinkedinIcon size={17} />
              LinkedIn profile <ExternalLink size={14} />
            </a>
            <a href={profile.github} data-testid="contact-github">
              <GithubIcon />
              GitHub profile <ExternalLink size={14} />
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <form
            className="contact-form"
            onSubmit={handleSubmit(contact)}
            data-testid="contact-form"
          >
            <label>
              Name
              <input
                {...register("name")}
                placeholder="Your name"
                data-testid="contact-name"
              />
              {errors.name && <small>{errors.name.message}</small>}
            </label>
            <label>
              Email
              <input
                {...register("email")}
                placeholder="you@example.com"
                data-testid="contact-email-input"
              />
              {errors.email && <small>{errors.email.message}</small>}
            </label>
            <label>
              Message
              <textarea
                {...register("message")}
                placeholder="Tell me about the opportunity..."
                rows="4"
                data-testid="contact-message"
              />
              {errors.message && <small>{errors.message.message}</small>}
            </label>
            <button
              className="primary-btn"
              type="submit"
              data-testid="contact-submit"
            >
              Open email client <ArrowUpRight size={17} />
            </button>
            <p className="form-note">
              <Check size={14} /> This opens your email app with a prefilled
              message.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;