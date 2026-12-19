import React, { useState } from 'react';
import { Bold, Italic, Heading, List, Link2, Code, Eye } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Button } from '../ui';
import { useToast } from '../context/ToastContext';

const INITIAL_TEXT =
  '# Admin Panel v2 — Release Notes\n\nRebuilt using authentic **shadcn/ui** component architecture and semantic tokens.\n\n- Crisp zinc-50 / zinc-950 surface hierarchy\n- Fixed `Sales` KPI figure to **42,339**\n- Interactive `Sheet` drawer for live theme customization\n\n> Use the toolbar above to insert markdown snippets.';

const TOOLBAR = [
  { icon: Bold, text: '**bold**' },
  { icon: Italic, text: '*italic*' },
  { icon: Heading, text: '\n## Heading' },
  { icon: List, text: '\n- List item' },
  { icon: Link2, text: '[Link](https://example.com)' },
  { icon: Code, text: '`code`' }
];

const Editor = () => {
  const { showToast } = useToast();
  const [editorText, setEditorText] = useState(INITIAL_TEXT);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Markdown Editor</h1>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">Split-pane editor with live preview</p>
        </div>
        <Button onClick={() => showToast('Draft saved!')}>Save Draft</Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="overflow-hidden">
          <div className="p-2 border-b border-[hsl(var(--border))] flex flex-wrap gap-1 bg-[hsl(var(--muted))]/40">
            {TOOLBAR.map((t, i) => {
              const Icon = t.icon;
              return (
                <Button key={i} variant="ghost" size="icon" onClick={() => setEditorText((p) => `${p} ${t.text}`)}>
                  <Icon className="h-4 w-4" />
                </Button>
              );
            })}
          </div>
          <textarea
            value={editorText}
            onChange={(e) => setEditorText(e.target.value)}
            className="w-full min-h-[340px] p-5 bg-transparent text-sm font-mono focus:outline-none resize-y"
          />
        </Card>
        <Card>
          <CardHeader className="pb-3 border-b border-[hsl(var(--border))]">
            <CardTitle className="text-sm flex items-center gap-2"><Eye className="h-4 w-4" /> Live Preview</CardTitle>
          </CardHeader>
          <CardContent className="p-5 whitespace-pre-wrap text-sm leading-relaxed text-[hsl(var(--foreground))]">
            {editorText}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Editor;
