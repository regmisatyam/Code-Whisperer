import { cn } from "@/lib/utils";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface CodeBlockProps {
  code: string;
  language?: string;
  className?: string;
  title?: string;
  loading?: boolean;
}

export function CodeBlock({ code, className, title, loading = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("flex flex-col h-full rounded-xl border border-white/10 bg-black/20 overflow-hidden", className)}>
      {(title || code) && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/5">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {title || "Code"}
          </span>
          {code && !loading && (
            <button
              onClick={handleCopy}
              className="text-muted-foreground hover:text-white transition-colors"
              title="Copy code"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          )}
        </div>
      )}
      
      <div className="relative flex-1 overflow-auto bg-[#0d1117] p-4 font-mono text-sm">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            <div className="h-4 bg-white/10 rounded w-3/4"></div>
            <div className="h-4 bg-white/10 rounded w-1/2"></div>
            <div className="h-4 bg-white/10 rounded w-5/6"></div>
          </div>
        ) : code ? (
          <pre className="text-blue-100 whitespace-pre-wrap break-all">
            <code>{code}</code>
          </pre>
        ) : (
          <span className="text-white/20 italic select-none">No code generated yet...</span>
        )}
      </div>
    </div>
  );
}
