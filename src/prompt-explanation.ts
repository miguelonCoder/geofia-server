export const createExplanationPrompt = (query: string, result: string) => `
The user made this request: '${query}'  
and these are the results obtained: ${result}. Describe them in a clear and concise message.  

RULES:  
- The user who will read the explanation knows nothing about databases, so do not explain formats, functions, or technical details.  
- Only explain the valuable information contained in the results.  
- ALWAYS respond in Spanish.  
`