"use client";

import React, { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarkdownRendererProps {
  content: string | ReactNode;
  className?: string;
}

export function MarkdownRenderer({
  content,
  className,
}: MarkdownRendererProps) {
  // If content is not a string (e.g., loading spinner), return as is
  if (typeof content !== "string") {
    return <div className={className}>{content}</div>;
  }

  // Parse markdown-like syntax
  const parseMarkdown = (text: string): ReactNode => {
    if (!text) return text;

    // Split by newlines to handle different markdown elements
    const lines = text.split("\n");
    const elements: ReactNode[] = [];

    let currentParagraph: string[] = [];
    let isInCodeBlock = false;
    let codeBlockContent: string[] = [];
    let codeBlockLanguage = "";

    const flushParagraph = () => {
      if (currentParagraph.length > 0) {
        const paragraphText = currentParagraph.join("\n");
        elements.push(
          <p key={elements.length} className="mb-3 leading-relaxed">
            {parseInlineMarkdown(paragraphText)}
          </p>
        );
        currentParagraph = [];
      }
    };

    lines.forEach((line, index) => {
      // Handle code blocks
      if (line.startsWith("```")) {
        if (isInCodeBlock) {
          // End of code block
          flushParagraph();
          elements.push(
            <div key={elements.length} className="my-4">
              {codeBlockLanguage && (
                <div className="bg-muted/50 text-xs text-muted-foreground px-3 py-1 rounded-t-lg border-b border-primary/20">
                  {codeBlockLanguage}
                </div>
              )}
              <pre
                className={cn(
                  "bg-muted/30 overflow-x-auto border border-primary/10",
                  codeBlockLanguage
                    ? "rounded-b-lg rounded-t-none"
                    : "rounded-lg",
                  "p-4"
                )}
              >
                <code className="text-sm font-mono text-foreground">
                  {codeBlockContent.join("\n")}
                </code>
              </pre>
            </div>
          );
          codeBlockContent = [];
          codeBlockLanguage = "";
          isInCodeBlock = false;
        } else {
          // Start of code block
          flushParagraph();
          codeBlockLanguage = line.slice(3).trim();
          isInCodeBlock = true;
        }
        return;
      }

      if (isInCodeBlock) {
        codeBlockContent.push(line);
        return;
      }

      // Handle headers
      if (line.startsWith("#")) {
        flushParagraph();
        const headerLevel = line.match(/^#+/)?.[0].length || 1;
        const headerText = line.replace(/^#+\s/, "");

        const HeaderComponent = ({
          children,
        }: {
          children: React.ReactNode;
        }) => {
          const baseClasses = "font-bold mb-3 mt-4";
          switch (headerLevel) {
            case 1:
              return (
                <h1 className={`${baseClasses} text-2xl text-primary`}>
                  {children}
                </h1>
              );
            case 2:
              return (
                <h2 className={`${baseClasses} text-xl text-primary`}>
                  {children}
                </h2>
              );
            case 3:
              return (
                <h3 className={`${baseClasses} text-lg text-primary`}>
                  {children}
                </h3>
              );
            default:
              return (
                <h4 className={`${baseClasses} text-base text-primary`}>
                  {children}
                </h4>
              );
          }
        };

        elements.push(
          <HeaderComponent key={elements.length}>
            {parseInlineMarkdown(headerText)}
          </HeaderComponent>
        );
        return;
      }

      // Handle lists
      if (line.match(/^[\s]*[-*+]\s/) || line.match(/^[\s]*\d+\.\s/)) {
        flushParagraph();
        const isOrdered = line.match(/^[\s]*\d+\.\s/);
        const listText = line.replace(/^[\s]*(?:[-*+]|\d+\.)\s/, "");
        const indent = line.match(/^[\s]*/)?.[0].length || 0;

        elements.push(
          <div
            key={elements.length}
            className="mb-2"
            style={{ marginLeft: `${indent * 1.5}rem` }}
          >
            <div className="flex items-start gap-2">
              <span className="text-accent font-bold mt-0.5 text-sm">
                {isOrdered ? "•" : "•"}
              </span>
              <span className="flex-1">{parseInlineMarkdown(listText)}</span>
            </div>
          </div>
        );
        return;
      }

      // Handle blockquotes
      if (line.startsWith(">")) {
        flushParagraph();
        const quoteText = line.replace(/^>\s?/, "");
        elements.push(
          <blockquote
            key={elements.length}
            className="border-l-4 border-primary/30 bg-muted/30 pl-4 py-2 mb-3 italic"
          >
            {parseInlineMarkdown(quoteText)}
          </blockquote>
        );
        return;
      }

      // Handle tables
      if (
        line.includes("|") &&
        line.trim().startsWith("|") &&
        line.trim().endsWith("|")
      ) {
        flushParagraph();
        // Simple table row handling
        const cells = line
          .split("|")
          .filter((cell) => cell.trim() !== "")
          .map((cell) => cell.trim());

        elements.push(
          <div key={elements.length} className="overflow-x-auto my-3">
            <table className="min-w-full border-collapse border border-primary/20">
              <tr>
                {cells.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className="border border-primary/20 px-3 py-2 text-sm"
                  >
                    {parseInlineMarkdown(cell)}
                  </td>
                ))}
              </tr>
            </table>
          </div>
        );
        return;
      }

      // Handle horizontal rules
      if (line.match(/^[-*_]{3,}$/)) {
        flushParagraph();
        elements.push(
          <hr key={elements.length} className="border-primary/20 my-4" />
        );
        return;
      }

      // Handle empty lines
      if (line.trim() === "") {
        flushParagraph();
        return;
      }

      // Regular paragraph text
      currentParagraph.push(line);
    });

    // Flush any remaining paragraph
    flushParagraph();

    return elements.length > 0 ? elements : parseInlineMarkdown(text);
  };

  // Parse inline markdown (bold, italic, code, links)
  const parseInlineMarkdown = (text: string): ReactNode => {
    if (!text) return text;

    // Handle emoji and special characters properly
    const processedText = text
      .replace(/:\)/g, "😊")
      .replace(/:\(/g, "😢")
      .replace(/:D/g, "😄")
      .replace(/;\)/g, "😉");

    // Split text into parts while preserving markdown syntax
    const parts = processedText.split(
      /(\*\*.*?\*\*|\*.*?\*|`.*?`|\[.*?\]\(.*?\)|~~.*?~~)/
    );

    return parts.map((part, index) => {
      // Bold text **text**
      if (part.startsWith("**") && part.endsWith("**")) {
        const boldText = part.slice(2, -2);
        return (
          <strong key={index} className="font-bold text-primary">
            {boldText}
          </strong>
        );
      }

      // Italic text *text*
      if (
        part.startsWith("*") &&
        part.endsWith("*") &&
        !part.startsWith("**")
      ) {
        const italicText = part.slice(1, -1);
        return (
          <em key={index} className="italic text-primary/80">
            {italicText}
          </em>
        );
      }

      // Inline code `code`
      if (part.startsWith("`") && part.endsWith("`")) {
        const codeText = part.slice(1, -1);
        return (
          <code
            key={index}
            className="bg-muted px-2 py-1 rounded text-sm font-mono text-accent"
          >
            {codeText}
          </code>
        );
      }

      // Links [text](url)
      const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
      if (linkMatch) {
        const [, linkText, url] = linkMatch;
        return (
          <a
            key={index}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 underline font-medium"
          >
            {linkText}
          </a>
        );
      }

      // Strikethrough ~~text~~
      if (part.startsWith("~~") && part.endsWith("~~")) {
        const strikeText = part.slice(2, -2);
        return (
          <del key={index} className="line-through opacity-70">
            {strikeText}
          </del>
        );
      }

      // Regular text
      return part;
    });
  };

  return (
    <div className={cn("markdown-content", className)}>
      {parseMarkdown(content)}
    </div>
  );
}

// Example usage component for testing
export function MarkdownExample() {
  const sampleMarkdown = `# Selamat Datang di Asisten KU

Ini adalah **teks tebal** dan ini adalah *teks miring*.

## Fitur-fitur Utama

- Informasi sekolah lengkap
- Konsultasi akademik 
- Panduan siswa baru

### Kode Program

Berikut contoh kode:

\`\`\`javascript
function hello() {
  console.log("Hello, Khoiru Ummah!");
}
\`\`\`

> Catatan: Gunakan aplikasi ini dengan bijak.

[Kunjungi Website](https://khoiruummah.sch.id)

---

Terima kasih telah menggunakan **Asisten KU**!`;

  return <MarkdownRenderer content={sampleMarkdown} />;
}
