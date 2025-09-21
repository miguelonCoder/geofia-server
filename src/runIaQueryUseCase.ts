import "dotenv/config";
import { Executor } from "./executor";
import { Planner } from "./planner";
import { createExplanationPrompt } from "./prompt-explanation";

export const runIaQuery = async (query: string) => {
  const planner = new Planner(process.env.API_KEY!);
  const executor = new Executor();

  // Paso 1: generar plan
  const jsonPlan = await planner.createPlan(query);
  console.log("Plan del LLM:", jsonPlan);

  if (jsonPlan && jsonPlan.sql && jsonPlan.text && jsonPlan.geometryType && jsonPlan.properties && !jsonPlan.error) {
    // Paso 2: ejecutar plan
    const data = await executor.execute(jsonPlan.sql);
    const explanationPrompt = createExplanationPrompt(query, JSON.stringify(data))
    const explanation = await planner.explainResult(explanationPrompt)

    return {
      data,
      properties: jsonPlan.properties,
      textIndication: explanation,
      error: null
    }

  } else if (jsonPlan.error) {
    throw new Error(jsonPlan.error)
  }
  else {
    throw new Error('error creando el plan de consulta para "' + query + '"')
  }
};

