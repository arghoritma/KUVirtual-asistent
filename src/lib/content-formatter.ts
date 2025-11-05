'use client';

// Utility functions untuk memformat konten AI responses
export const formatAIResponse = (content: string): string => {
  if (!content || typeof content !== 'string') return content;

  // Clean up common AI response patterns
  let formatted = content
    // Fix spacing around markdown elements
    .replace(/\*\*([^*]+)\*\*/g, '**$1**')
    .replace(/\*([^*]+)\*/g, '*$1*')
    .replace(/`([^`]+)`/g, '`$1`')
    // Add proper spacing for lists
    .replace(/^([-*+]|\d+\.)\s+/gm, '$1 ')
    // Ensure proper line breaks before headers
    .replace(/\n(#{1,6}\s)/g, '\n\n$1')
    // Clean up multiple newlines
    .replace(/\n{3,}/g, '\n\n')
    // Fix blockquotes
    .replace(/^>\s*/gm, '> ')
    // Ensure proper spacing around code blocks
    .replace(/```(\w+)?\n/g, (match, lang) => `\n\`\`\`${lang || ''}\n`)
    .replace(/\n```/g, '\n\`\`\`\n');

  return formatted.trim();
};

// Enhanced markdown detection
export const hasMarkdown = (content: string): boolean => {
  if (!content || typeof content !== 'string') return false;

  const markdownPatterns = [
    /\*\*[^*]+\*\*/,           // Bold **text**
    /\*[^*]+\*/,              // Italic *text*  
    /`[^`]+`/,                // Inline code `code`
    /```[\s\S]*?```/,         // Code blocks
    /^#{1,6}\s+/m,            // Headers # ## ###
    /^[-*+]\s+/m,             // Unordered lists
    /^\d+\.\s+/m,             // Ordered lists  
    /^>\s+/m,                 // Blockquotes
    /\[.+\]\(.+\)/,          // Links [text](url)
    /~~[^~]+~~/,             // Strikethrough ~~text~~
    /^\s*[-*_]{3,}\s*$/m,    // Horizontal rules
    /^\s*\|.+\|\s*$/m,       // Tables
  ];

  return markdownPatterns.some(pattern => pattern.test(content));
};

// Smart content type detection
export const detectContentType = (content: string): 'markdown' | 'plain' | 'code' | 'json' => {
  if (!content || typeof content !== 'string') return 'plain';

  // Check if it's JSON
  try {
    JSON.parse(content.trim());
    return 'json';
  } catch {}

  // Check if it's primarily code (high ratio of programming symbols)
  const codePatterns = /[{}()[\];,<>=+\-*\/&|!%^~]/g;
  const codeMatches = content.match(codePatterns);
  const codeRatio = codeMatches ? codeMatches.length / content.length : 0;
  
  if (codeRatio > 0.15) {
    return 'code';
  }

  // Check for markdown
  if (hasMarkdown(content)) {
    return 'markdown';
  }

  return 'plain';
};

// Format content based on type
export const formatContentByType = (content: string, type?: string): string => {
  const detectedType = type || detectContentType(content);
  
  switch (detectedType) {
    case 'markdown':
      return formatAIResponse(content);
    
    case 'json':
      try {
        const parsed = JSON.parse(content);
        return '```json\n' + JSON.stringify(parsed, null, 2) + '\n```';
      } catch {
        return content;
      }
    
    case 'code':
      // Wrap in code block if not already
      if (!content.includes('```')) {
        return '```\n' + content + '\n```';
      }
      return content;
    
    default:
      return content;
  }
};

// Special formatting for Indonesian educational content
export const formatEducationalContent = (content: string): string => {
  return content
    // Format common educational terms
    .replace(/\b(kurikulum|silabus|RPP|jadwal)\b/gi, '**$1**')
    .replace(/\b(kelas \w+|tingkat \w+)\b/gi, '**$1**')
    .replace(/\b(matematika|bahasa indonesia|bahasa inggris|ipa|ips|pkn|agama|olahraga|seni)\b/gi, '*$1*')
    // Format school-related terms
    .replace(/\b(sekolah dasar|SD|sekolah menengah|SMP|SMA|SMK)\b/gi, '**$1**')
    // Format time periods
    .replace(/\b(semester \w+|tahun ajaran \d+\/\d+)\b/gi, '*$1*')
    // Format assessment terms
    .replace(/\b(ujian|ulangan|UTS|UAS|UN|penilaian)\b/gi, '**$1**');
};

export default {
  formatAIResponse,
  hasMarkdown,
  detectContentType,
  formatContentByType,
  formatEducationalContent,
};