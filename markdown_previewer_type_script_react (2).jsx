import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { marked } from "marked";

// Configure marked options
marked.setOptions({
  breaks: true,
  gfm: true,
});

export default function MarkdownPreviewer() {
  const [markdown, setMarkdown] = useState<string>(`# Markdown Previewer\n\n## Type something...\n\n- List item 1\n- List item 2\n\n**Bold text**\n\n[Link](https://example.com)`);

  const getMarkdownText = () => {
    return { __html: marked.parse(markdown) };
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Editor */}
      <Card className="shadow-lg rounded-2xl">
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold mb-3">Editor</h2>
          <Textarea
            className="w-full h-[70vh]"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
          />
        </CardContent>
      </Card>

      {/* Preview */}
      <Card className="shadow-lg rounded-2xl">
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold mb-3">Preview</h2>
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={getMarkdownText()}
          />
        </CardContent>
      </Card>
    </div>
  );
}
