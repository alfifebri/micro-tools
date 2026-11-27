export type ToolGuide = {
  title: string;
  intro: string[];
  steps: string[];
  note: {
    title: string;
    body: string;
  };
};

export const toolGuides: Record<string, ToolGuide> = {
  "json-to-ts": {
    title: "What is a JSON to TypeScript Converter?",
    intro: [
      "A JSON to TypeScript converter transforms raw JSON objects or API responses into clean TypeScript interfaces or type definitions. Working with external REST APIs or webhooks often means dealing with nested payloads—generating types automatically saves manual typing and reduces mismatched property names.",
    ],
    steps: [
      "Paste a sample JSON payload into the input box.",
      "Generate the corresponding TypeScript types or interfaces right in your browser.",
      "Copy the output into your project and adjust optional fields or union types where needed.",
    ],
    note: {
      title: "Practical Tip",
      body: "Always review generated types against edge-case responses (such as null values, empty arrays, or optional fields) so your runtime validation and compile-time types stay aligned.",
    },
  },
  base64: {
    title: "What is a Base64 Encoder / Decoder?",
    intro: [
      "Base64 encoding converts binary or text data into an ASCII string representation using a 64-character alphabet, while decoding reverses that process back into readable text or data. Developers commonly use Base64 when passing small payloads in headers, data URIs, or configuration values where raw characters might cause issues.",
    ],
    steps: [
      "Enter plain text to encode or paste a Base64 string to decode.",
      "Switch modes or inspect the converted output immediately in the browser.",
      "Copy the resulting string for testing, debugging, or configuration work.",
    ],
    note: {
      title: "Important Note",
      body: "Base64 is an encoding format, not encryption. Anyone with the encoded string can decode it, so never treat Base64 as a way to hide passwords, API keys, or confidential data.",
    },
  },
  "jwt-decoder": {
    title: "What is a JWT Decoder?",
    intro: [
      "A JSON Web Token (JWT) Decoder lets you inspect the header, payload, and claims of a token directly inside your browser. JWTs are widely used in modern web applications and APIs for stateless authentication and authorization. Because decoding only reads Base64URL-encoded segments without verifying cryptographic signatures, it is ideal for quick debugging during development.",
    ],
    steps: [
      "Paste your JWT string into the input field.",
      "View the formatted JSON output for both the Header (algorithm and token type) and Payload (claims such as sub, iat, and exp).",
      "Check expiration timestamps or custom claims before copying what you need.",
    ],
    note: {
      title: "Privacy & Security Note",
      body: "All token parsing happens locally in your browser—nothing is uploaded to a remote server. Still, avoid pasting production secrets or sensitive session tokens on shared or untrusted devices.",
    },
  },
  "uuid-generator": {
    title: "What is a UUID Generator?",
    intro: [
      "A UUID (Universally Unique Identifier) Generator creates 128-bit unique identifiers—commonly UUID v4—used as primary keys, request IDs, or correlation tokens across databases and distributed systems. Generating identifiers in bulk saves time when seeding test data, writing fixtures, or prototyping APIs.",
    ],
    steps: [
      "Choose how many UUIDs you want to generate and select your preferred formatting option (such as lowercase, uppercase, or without hyphens).",
      "Click generate to produce random identifiers immediately.",
      "Copy single values or the entire batch with one click.",
    ],
    note: {
      title: "Practical Tip",
      body: "UUID v4 relies on randomness rather than sequential ordering. For large relational tables where index locality matters, consider whether random UUIDs or time-ordered IDs fit your database workload best.",
    },
  },
  "qr-code-generator": {
    title: "What is a QR Code Generator?",
    intro: [
      "A QR Code Generator converts text, URLs, or short strings into a scannable two-dimensional matrix code. It is useful for quickly opening links on a mobile phone while testing web apps, sharing local/staging URLs, or creating simple reference codes without opening heavy design software.",
    ],
    steps: [
      "Enter the URL or text you want to encode.",
      "Wait for the QR preview to update and check that the code is crisp and scannable.",
      "Download or copy the generated QR image for your workflow.",
    ],
    note: {
      title: "Best Practices",
      body: "Keep encoded URLs clean and test scanning with a phone camera—especially if the target link is long or includes query parameters.",
    },
  },
  "color-palette": {
    title: "What is a Color Palette & Contrast Checker?",
    intro: [
      "A Color Palette & Contrast Checker helps developers and designers pick cohesive colors and verify contrast ratios between text and background colors. Proper contrast keeps interfaces readable across different screens and lighting conditions while supporting accessibility guidelines such as WCAG.",
    ],
    steps: [
      "Pick or enter foreground (text) and background color values.",
      "Check the live preview and contrast ratio scores to see if readability passes standard thresholds.",
      "Copy the color codes or palette values into your CSS, Tailwind config, or design tokens.",
    ],
    note: {
      title: "Design Tip",
      body: "Pay extra attention to small body text, muted helper labels, and buttons over dynamic backgrounds—those are the spots where low contrast hurts usability the most.",
    },
  },
  "json-formatter": {
    title: "What is a JSON Formatter?",
    intro: [
      "A JSON Formatter cleans up, indents, and validates raw or minified JSON payloads so deeply nested objects and arrays are easy to inspect. When debugging API payloads, JSON logs, or configuration files, clean indentation helps catch syntax mistakes like stray commas or unclosed brackets quickly.",
    ],
    steps: [
      "Paste raw or single-line JSON into the editor.",
      "Format or validate the structure to read keys, types, and nesting clearly.",
      "Copy the formatted output or minify it when you need a compact string.",
    ],
    note: {
      title: "Common Use Cases",
      body: "Use it whenever you inspect third-party API responses, prepare mock fixtures for UI components, or verify configuration files before deployment.",
    },
  },
  "markdown-previewer": {
    title: "What is a Markdown Live Previewer?",
    intro: [
      "A Markdown Live Previewer lets you write Markdown syntax on one side and see the rendered formatted output side by side in real time. It is handy for drafting README files, documentation notes, changelogs, or issue descriptions without guessing how headings, lists, or code blocks will render.",
    ],
    steps: [
      "Type or paste Markdown text into the editor area.",
      "Watch the live preview update as you add headings, lists, links, or code snippets.",
      "Copy the Markdown source or formatted output for your repository or notes.",
    ],
    note: {
      title: "Writing Tip",
      body: "Previewing as you go makes it easy to spot broken fenced code blocks, nested lists, or formatting quirks before publishing documentation.",
    },
  },
};
