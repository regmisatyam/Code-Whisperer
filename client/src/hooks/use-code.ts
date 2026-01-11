import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

// Helper type for mutation inputs
type TranslateInput = z.infer<typeof api.ai.translate.input>;
type ExecuteInput = z.infer<typeof api.code.execute.input>;

export function useTranslate() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: TranslateInput) => {
      const res = await fetch(api.ai.translate.path, {
        method: api.ai.translate.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Translation failed");
      }
      
      return api.ai.translate.responses[200].parse(await res.json());
    },
    onError: (error) => {
      toast({
        title: "Translation Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useExecute() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: ExecuteInput) => {
      const res = await fetch(api.code.execute.path, {
        method: api.code.execute.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Execution failed");
      }

      return api.code.execute.responses[200].parse(await res.json());
    },
    onError: (error) => {
      toast({
        title: "Execution Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
