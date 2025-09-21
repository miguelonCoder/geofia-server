// planner.ts
import axios from "axios";
import { prompt } from './prompt'


export class Planner {
  private apiKey: string
  constructor(apiKey: string){
    this.apiKey = apiKey
  }
  async createPlan(userQuery: string) {
    try {
      const response = await axios.post(
        "https://api.fireworks.ai/inference/v1/chat/completions",
        {
          model: "accounts/fireworks/models/deepseek-v3p1", // modelo gratuito
          messages: [
            {
              role: "system",
              content: prompt,
            },
            { role: "user", content: userQuery },
          ],
          max_tokens: 512,
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
          },
        }
      );

      return extractJson(response.data.choices[0].message?.content);
    } catch (error: any) {
      console.error("❌ Error creando plan:", error.response?.data || error);
      throw error;
    }
  }

    async explainResult(results: string) {
    try {
      const response = await axios.post(
        "https://api.fireworks.ai/inference/v1/chat/completions",
        {
          model: "accounts/fireworks/models/llama-v3p1-8b-instruct", // modelo gratuito
          messages: [
            {
              role: "system",
              content: 'eres un analista de datos espaciales',
            },
            { role: "user", content: results },
          ],
          max_tokens: 512,
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data.choices[0].message?.content;
    } catch (error: any) {
      console.error("❌ Error creando plan:", error.response?.data || error);
      throw error;
    }
  }
}


/**
 * Extrae un JSON válido de un string, aunque tenga texto extra alrededor.
 * @param input - Texto completo que devuelve el LLM
 * @returns objeto JSON parseado o null si falla
 */
function extractJson<T = any>(input: string): T | null {
  try {
    // Busca el primer { y el último }
    const start = input.indexOf("{");
    const end = input.lastIndexOf("}");

    if (start === -1 || end === -1 || end <= start) {
      return null;
    }

    const jsonString = input.slice(start, end + 1);

    return JSON.parse(jsonString) as T;
  } catch (err) {
    console.error("❌ Error extrayendo JSON:", err);
    return null;
  }
}
