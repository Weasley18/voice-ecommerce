import { GoogleGenerativeAI } from '@google/generative-ai';
import { VoiceCommand } from '@/types';
import { buildVoiceCommandPrompt } from './prompts';

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

if (!API_KEY) {
  console.warn('Gemini API key not found. Voice commands will use fallback processing.');
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

export class VoiceCommandProcessor {
  private model = genAI?.getGenerativeModel({ model: 'gemini-1.5-flash' });

  async processCommand(
    transcript: string,
    currentPage: string,
    context?: Record<string, unknown>
  ): Promise<VoiceCommand> {
    if (!this.model) {
      return this.fallbackProcessing(transcript);
    }

    try {
      const prompt = buildVoiceCommandPrompt(transcript, currentPage, context);
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Parse the JSON response
      const commandData = JSON.parse(text.trim());
      
      // Validate the response structure
      if (!this.isValidCommand(commandData)) {
        throw new Error('Invalid command structure');
      }

      return commandData as VoiceCommand;
    } catch (error) {
      console.error('Error processing voice command:', error);
      return this.fallbackProcessing(transcript);
    }
  }

  private isValidCommand(data: unknown): boolean {
    if (!data || typeof data !== 'object') return false;
    
    const cmd = data as Record<string, unknown>;
    return (
      typeof cmd.intent === 'string' &&
      typeof cmd.action === 'string' &&
      typeof cmd.entities === 'object' &&
      typeof cmd.confidence === 'number'
    );
  }

  private fallbackProcessing(transcript: string): VoiceCommand {
    const lowerTranscript = transcript.toLowerCase();

    // Navigation patterns
    if (lowerTranscript.includes('home') || lowerTranscript.includes('main')) {
      return {
        intent: 'navigation',
        action: 'go_to_page',
        entities: { page: 'home' },
        confidence: 0.7
      };
    }

    if (lowerTranscript.includes('cart') || lowerTranscript.includes('basket')) {
      return {
        intent: 'navigation',
        action: 'go_to_page',
        entities: { page: 'cart' },
        confidence: 0.8
      };
    }

    if (lowerTranscript.includes('yoga')) {
      return {
        intent: 'navigation',
        action: 'go_to_page',
        entities: { page: 'yoga' },
        confidence: 0.8
      };
    }

    if (lowerTranscript.includes('running') || lowerTranscript.includes('jogging')) {
      return {
        intent: 'navigation',
        action: 'go_to_page',
        entities: { page: 'running' },
        confidence: 0.8
      };
    }

    if (lowerTranscript.includes('gym') || lowerTranscript.includes('workout')) {
      return {
        intent: 'navigation',
        action: 'go_to_page',
        entities: { page: 'gym' },
        confidence: 0.8
      };
    }

    // Color filters with various patterns
    const colors = ['red', 'blue', 'black', 'white', 'green', 'pink', 'purple', 'yellow', 'orange', 'gray', 'grey', 'brown', 'navy', 'teal'];
    for (const color of colors) {
      if (lowerTranscript.includes(color) || 
          lowerTranscript.includes(`show ${color}`) || 
          lowerTranscript.includes(`filter by ${color}`) ||
          lowerTranscript.includes(`${color} items`) ||
          lowerTranscript.includes(`${color} products`)) {
        return {
          intent: 'filter',
          action: 'add_filter',
          entities: { filter_type: 'color', filter_value: color },
          confidence: 0.8
        };
      }
    }

    // Size filters with various patterns
    const sizes = [
      { pattern: ['extra small', 'xs', 'x small'], value: 'XS' },
      { pattern: ['small', 's'], value: 'S' },
      { pattern: ['medium', 'm'], value: 'M' },
      { pattern: ['large', 'l'], value: 'L' },
      { pattern: ['extra large', 'xl', 'x large'], value: 'XL' },
      { pattern: ['xxl', 'double xl'], value: 'XXL' }
    ];

    for (const size of sizes) {
      if (size.pattern.some(pattern => 
        lowerTranscript.includes(pattern) ||
        lowerTranscript.includes(`size ${pattern}`) ||
        lowerTranscript.includes(`filter by ${pattern}`) ||
        lowerTranscript.includes(`show ${pattern}`) ||
        lowerTranscript.includes(`${pattern} size`)
      )) {
        return {
          intent: 'filter',
          action: 'add_filter',
          entities: { filter_type: 'size', filter_value: size.value },
          confidence: 0.8
        };
      }
    }

    // Brand filters (you can expand this based on your actual brands)
    const brands = ['nike', 'adidas', 'lululemon', 'under armour', 'reebok', 'puma'];
    for (const brand of brands) {
      if (lowerTranscript.includes(brand) ||
          lowerTranscript.includes(`show ${brand}`) ||
          lowerTranscript.includes(`filter by ${brand}`) ||
          lowerTranscript.includes(`${brand} products`)) {
        return {
          intent: 'filter',
          action: 'add_filter',
          entities: { filter_type: 'brand', filter_value: brand },
          confidence: 0.8
        };
      }
    }

    // Clear filters
    if (lowerTranscript.includes('clear filter') || 
        lowerTranscript.includes('remove filter') ||
        lowerTranscript.includes('reset filter') ||
        lowerTranscript.includes('show all')) {
      return {
        intent: 'filter',
        action: 'clear_filters',
        entities: {},
        confidence: 0.9
      };
    }

    // Add to cart
    if (lowerTranscript.includes('add to cart') || lowerTranscript.includes('buy')) {
      return {
        intent: 'product',
        action: 'add_to_cart',
        entities: {},
        confidence: 0.8
      };
    }

    // Checkout
    if (lowerTranscript.includes('checkout') || lowerTranscript.includes('payment')) {
      return {
        intent: 'navigation',
        action: 'go_to_page',
        entities: { page: 'payment' },
        confidence: 0.8
      };
    }

    // Default fallback
    return {
      intent: 'general',
      action: 'help',
      entities: {},
      confidence: 0.3
    };
  }
}