
import { GoogleGenAI, Type } from "@google/genai";

// Always use a named parameter for apiKey and strictly process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const parseLeadFromText = async (text: string) => {
  // Use ai.models.generateContent to query GenAI
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Extract detailed lead information for an interior decoration business in Querétaro, Mexico from this text: "${text}". 
    Return a JSON object with: name, email, phone, company, neighborhood, propertyType (House/Apartment/Office), serviceType (Blinds/Curtains/Laminated Flooring/Upholstery/Interior Decoration), totalValue (numeric in MXN pesos), source, and status. 
    PropertyType and ServiceType MUST be one of the specified options. If missing, use 'House' and 'Blinds' as defaults. Value should be a number.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          email: { type: Type.STRING },
          phone: { type: Type.STRING },
          neighborhood: { type: Type.STRING },
          propertyType: { type: Type.STRING, enum: ['House', 'Apartment', 'Office'] },
          serviceType: { type: Type.STRING, enum: ['Blinds', 'Curtains', 'Laminated Flooring', 'Upholstery', 'Interior Decoration'] },
          totalValue: { type: Type.NUMBER },
          source: { type: Type.STRING },
          status: { type: Type.STRING },
        },
        required: ["name", "neighborhood", "serviceType"]
      }
    }
  });

  // Use response.text property (not a method) to get the string output
  return JSON.parse(response.text.trim());
};

export const getSalesInsights = async (leads: any[]) => {
  const summary = leads.map(l => `${l.name} (${l.status}, $${l.totalValue} MXN, Area: ${l.neighborhood})`).join(', ');
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `You are a strategic sales consultant for VSM CRM (specialized in decor) in Querétaro, Mexico. Analyze these leads and suggest which neighborhoods to target more heavily and how to move "Quotation Sent" leads to "Contract Approved": ${summary}. Give 3 concise, high-impact tips focusing on the local Querétaro market.`,
  });
  // Use response.text property directly
  return response.text;
};
