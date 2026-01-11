import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { translatePseudocode } from "./openai";
import { exec } from "child_process";
import fs from "fs";
import path from "path";
import { promisify } from "util";

const execAsync = promisify(exec);
const writeFileAsync = promisify(fs.writeFile);
const unlinkAsync = promisify(fs.unlink);

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post(api.ai.translate.path, async (req, res) => {
    try {
      const { pseudocode } = api.ai.translate.input.parse(req.body);
      const pythonCode = await translatePseudocode(pseudocode);
      res.json({ pythonCode });
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  });

  app.post(api.code.execute.path, async (req, res) => {
    try {
      const { pythonCode } = api.code.execute.input.parse(req.body);
      
      // Create a temporary file
      const tempFile = path.join("/tmp", `script_${Date.now()}.py`);
      await writeFileAsync(tempFile, pythonCode);

      try {
        // Execute the python script with a timeout
        const { stdout, stderr } = await execAsync(`python3 ${tempFile}`, { timeout: 5000 });
        
        const output = stdout + (stderr ? `\nError:\n${stderr}` : "");
        res.json({ output, error: stderr || undefined });
      } catch (execError: any) {
         // Handle execution errors (e.g., syntax errors, runtime errors)
         const output = execError.stdout || "";
         const error = execError.stderr || execError.message;
         res.json({ output, error });
      } finally {
        // Cleanup
        try {
          await unlinkAsync(tempFile);
        } catch (e) {
          console.error("Failed to delete temp file:", e);
        }
      }

    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  });

  return httpServer;
}
