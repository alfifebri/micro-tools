import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, ContentSection } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch about dev-utilities.vercel.app — send feedback, report a bug, or suggest a new developer tool.",
};

const contactEmail = "alfifebriawan4@gmail.com";

const linkClass =
  "font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground";

export default function ContactPage() {
  return (
    <ContentPage
      eyebrow="Contact"
      title="Get in touch"
      description="Have feedback on the UI/UX, spotted a bug, or want to suggest a simple developer utility to add next? We would like to hear about it."
    >
      <ContentSection title="Send an email">
        <p>
          The fastest way to reach us is by email at{" "}
          <a href={`mailto:${contactEmail}`} className={linkClass}>
            {contactEmail}
          </a>
          . Messages are read directly, and genuine feedback about the tools is
          always welcome.
        </p>
      </ContentSection>

      <ContentSection title="What to include">
        <p>To help us respond quickly, please include:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>The name of the tool or page you are writing about.</li>
          <li>
            A short description of the issue, suggestion, or feedback you have.
          </li>
          <li>
            Steps to reproduce a bug, plus your browser and device if relevant.
          </li>
          <li>
            For tool requests, a sentence about what the utility should do and
            when you would use it.
          </li>
        </ul>
      </ContentSection>

      <ContentSection title="Before you send">
        <p>
          Please do not include passwords, API keys, production tokens, or other
          sensitive data in your message. If you are reporting a bug in a tool
          that processes sensitive input, describe the problem with a redacted
          example instead.
        </p>
        <p>
          Many common questions about privacy, local processing, and
          advertising are already answered in the{" "}
          <Link href="/privacy-policy" className={linkClass}>
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className={linkClass}>
            Terms of Service
          </Link>
          .
        </p>
      </ContentSection>

      <ContentSection title="While you wait">
        <p>
          You can keep exploring the{" "}
          <Link href="/tools" className={linkClass}>
            full toolbox
          </Link>{" "}
          or read more{" "}
          <Link href="/about" className={linkClass}>
            about the project
          </Link>
          . Every tool is free to use and runs in your browser.
        </p>
      </ContentSection>
    </ContentPage>
  );
}
