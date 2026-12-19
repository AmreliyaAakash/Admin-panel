import React, { useState } from 'react';
import { Sun, Moon, Check, Copy, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Switch, Button } from '../ui';
import { cn } from '../lib/utils';
import { ACCENT_PRESETS } from '../data/dummy';
import { useStateContext } from '../context/ContextProvider';
import { useToast } from '../context/ToastContext';

const ColorPicker = () => {
  const { darkMode, setDarkMode, accent, setAccent } = useStateContext();
  const { showToast } = useToast();
  const [copiedHex, setCopiedHex] = useState(false);

  const copyColorHex = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(accent.hex).catch(() => {});
    setCopiedHex(true);
    showToast(`Copied ${accent.hex}`);
    setTimeout(() => setCopiedHex(false), 1800);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Theme Customizer</CardTitle>
          <CardDescription>Updates `--primary` across all shadcn/ui components live.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between rounded-lg border border-[hsl(var(--border))] p-4">
            <div>
              <p className="text-sm font-medium">Appearance</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Switch between Light and Dark mode</p>
            </div>
            <div className="flex items-center gap-2">
              <Sun className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
              <Moon className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-3">
              Primary Accent Color
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {ACCENT_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => setAccent(preset)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-lg border p-2.5 text-sm font-medium transition cursor-pointer',
                    accent.name === preset.name
                      ? 'border-[hsl(var(--primary))] bg-[hsl(var(--muted))]'
                      : 'border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))]/60'
                  )}
                >
                  <span className="h-4 w-4 rounded-full shrink-0" style={{ backgroundColor: preset.hex }} />
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-[hsl(var(--border))] px-4 py-3 bg-[hsl(var(--muted))]/40">
            <span className="font-mono text-sm font-semibold">{accent.hex.toUpperCase()}</span>
            <Button variant="outline" size="sm" onClick={copyColorHex}>
              {copiedHex ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedHex ? 'Copied' : 'Copy HEX'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card
        className="flex flex-col justify-between p-6 text-white border-0"
        style={{ background: `linear-gradient(135deg, ${accent.hex} 0%, #09090b 100%)` }}
      >
        <Sparkles className="h-8 w-8 text-white/80" />
        <div className="mt-12 space-y-2">
          <h3 className="text-2xl font-bold">Live Token Preview</h3>
          <p className="text-sm text-white/80">
            Every Button, Badge, Switch, active sidebar item, focus ring, and chart series dynamically inherits your
            selected shadcn/ui primary token.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default ColorPicker;
