
import { GoogleGenAI, Type } from "@google/genai";
import { PageAnalysis } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        url: { type: Type.STRING },
        headInfo: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING, description: "The text content of the <title> tag." },
                metaTags: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING, description: "The 'name' or 'property' attribute of the meta tag." },
                            content: { type: Type.STRING, description: "The 'content' attribute of the meta tag." }
                        }
                    }
                }
            }
        },
        header: {
            type: Type.OBJECT,
            properties: {
                summary: { type: Type.STRING, description: "A brief summary of the header's purpose, e.g., 'Contains logo and primary navigation'." },
                components: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of key components like 'Logo', 'Navigation Menu', 'Search Bar'." }
            }
        },
        mainSections: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    tag: { type: Type.STRING, description: "The main semantic tag, e.g., <section>, <article>, <div>." },
                    heading: { type: Type.STRING, description: "The main h1-h6 heading text within the section. 'N/A' if none." },
                    summary: { type: Type.STRING, description: "A one-sentence summary of the section's content and purpose." },
                    repeatedBlocks: { type: Type.STRING, description: "Description of any repeated patterns, e.g., 'A grid of 3 product cards'. 'N/A' if none." }
                }
            }
        },
        footer: {
            type: Type.OBJECT,
            properties: {
                summary: { type: Type.STRING, description: "A brief summary of the footer's purpose, e.g., 'Contains contact info, social links, and copyright'." },
                components: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of key components like 'Sitemap Links', 'Contact Information', 'Copyright notice'." }
            }
        },
        internalLinks: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of all unique, absolute internal URLs found on the page."
        }
    }
};

export const analyzeUrl = async (url: string): Promise<PageAnalysis> => {
    const prompt = `
        You are an expert web structure analyzer. You are given the URL: "${url}".
        Assume you have already fetched its complete HTML content. Now, perform a thorough analysis of this HTML and provide a detailed structural breakdown.

        Your analysis must include:
        1.  **Meta + Head Info:** Extract the page <title> and key <meta> tags (like description, keywords, viewport, og:title).
        2.  **HTML Layout:** Identify the main semantic regions: <header>, <main>, and <footer>. Summarize their purpose and list key components within them.
        3.  **Section Hierarchy:** Inside <main>, detail each major <section>, <article>, or content container. For each, identify its primary heading (h1-h6), provide a brief summary of its content, and note any repeated blocks (like cards, grids, or lists).
        4.  **Internal Links:** Extract all unique, absolute internal hyperlinks found on the page. Ensure the links are fully qualified URLs based on the original URL.

        Provide the output ONLY in the specified JSON format. Do not include any explanatory text before or after the JSON object.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const parsedData = JSON.parse(jsonText);
        
        // Ensure the URL in the response matches the requested URL
        parsedData.url = url;

        return parsedData as PageAnalysis;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get a valid structural analysis from the AI model.");
    }
};
   