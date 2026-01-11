import { useState } from "react";
import { Play, Terminal, Code2, Sparkles, Loader2, Eraser } from "lucide-react";
import { useTranslate, useExecute } from "@/hooks/use-code";
import { CodeBlock } from "@/components/ui/code-block";
import { Button } from "@/components/ui/button";

const DEFAULT_PSEUDOCODE = `create a list of numbers from 1 to 10
for each number in the list:
  if the number is even:
    print "Even number found: " and the number
  else:
    print "Odd number: " and the number`;

export default function Home() {
  const [pseudocode, setPseudocode] = useState(DEFAULT_PSEUDOCODE);
  const [pythonCode, setPythonCode] = useState("");
  const [output, setOutput] = useState("");
  
  const translateMutation = useTranslate();
  const executeMutation = useExecute();
  
  const isRunning = translateMutation.isPending || executeMutation.isPending;

  const handleRun = async () => {
    if (!pseudocode.trim()) return;

    // Reset previous states
    setPythonCode("");
    setOutput("");
    
    try {
      // Step 1: Translate
      const translation = await translateMutation.mutateAsync({ pseudocode });
      setPythonCode(translation.pythonCode);
      
      // Step 2: Execute
      const execution = await executeMutation.mutateAsync({ pythonCode: translation.pythonCode });
      setOutput(execution.error || execution.output);
    } catch (error) {
      // Errors handled by mutation hooks (toasts)
      console.error(error);
    }
  };

  const handleClear = () => {
    setPseudocode("");
    setPythonCode("");
    setOutput("");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-[1800px] mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">Natural Code IDE</h1>
              <p className="text-xs text-muted-foreground font-medium">No syntax. Just logic.</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleClear}
              className="text-muted-foreground hover:text-foreground"
              disabled={isRunning}
            >
              <Eraser className="w-4 h-4 mr-2" />
              Clear
            </Button>
            <Button 
              onClick={handleRun}
              disabled={isRunning || !pseudocode.trim()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-95"
            >
              {isRunning ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {translateMutation.isPending ? "Translating..." : "Executing..."}
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2 fill-current" />
                  Run Logic
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-6 overflow-hidden">
        <div className="max-w-[1800px] mx-auto h-full grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-7rem)]">
          
          {/* Left Column: Editor */}
          <div className="flex flex-col gap-4 h-full">
            <div className="flex items-center gap-2 px-1">
              <div className="p-1.5 rounded-md bg-secondary text-secondary-foreground">
                <Code2 className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-semibold text-foreground/80 tracking-wide uppercase">Logic Editor</h2>
            </div>
            
            <div className="flex-1 bg-card rounded-xl border border-border shadow-2xl shadow-black/20 overflow-hidden group focus-within:ring-2 focus-within:ring-primary/50 transition-all">
              <textarea
                value={pseudocode}
                onChange={(e) => setPseudocode(e.target.value)}
                placeholder="Write your logic here in plain English...&#10;Example:&#10;create a list of numbers from 1 to 10&#10;for each number, if it is even, print it"
                className="code-editor text-base lg:text-lg placeholder:text-muted-foreground/30 text-white/90"
                spellCheck={false}
              />
            </div>
            <div className="px-1 text-xs text-muted-foreground flex justify-between">
              <span>Supports natural language commands</span>
              <span>{pseudocode.length} characters</span>
            </div>
          </div>

          {/* Right Column: Output & Code */}
          <div className="flex flex-col gap-6 h-full">
            
            {/* Python Output (Top Half) */}
            <div className="flex-1 flex flex-col gap-4 min-h-0">
               <div className="flex items-center gap-2 px-1">
                <div className="p-1.5 rounded-md bg-blue-500/10 text-blue-400">
                  <Terminal className="w-4 h-4" />
                </div>
                <h2 className="text-sm font-semibold text-foreground/80 tracking-wide uppercase">Generated Python</h2>
              </div>
              <div className="flex-1 min-h-0">
                <CodeBlock 
                  code={pythonCode} 
                  loading={translateMutation.isPending} 
                  language="python"
                />
              </div>
            </div>

            {/* Console Output (Bottom Half) */}
            <div className="flex-1 flex flex-col gap-4 min-h-0">
              <div className="flex items-center gap-2 px-1">
                <div className="p-1.5 rounded-md bg-green-500/10 text-green-400">
                  <Play className="w-4 h-4" />
                </div>
                <h2 className="text-sm font-semibold text-foreground/80 tracking-wide uppercase">Console Output</h2>
              </div>
              
              <div className="flex-1 bg-black rounded-xl border border-white/10 shadow-inner p-4 font-mono text-sm overflow-auto">
                {executeMutation.isPending ? (
                  <div className="flex items-center gap-2 text-yellow-500 animate-pulse">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Running code...</span>
                  </div>
                ) : output ? (
                  <pre className="text-green-400 whitespace-pre-wrap">{output}</pre>
                ) : (
                  <span className="text-white/20 italic">Ready to execute. Click "Run Logic" to start.</span>
                )}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
