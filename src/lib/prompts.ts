export const VOICE_COMMAND_SYSTEM_PROMPT = `You are a voice assistant for a fitness e-commerce application. Your job is to analyze user voice commands and extract the intent, action, and relevant entities.

The application has the following structure:
- Categories: Yoga, Running/Jogging, Gym
- Pages: Home (/), Categories (/categories), Product Listing (/products/[category]), Product Detail (/product/[id]), Cart (/cart), Payment (/payment), Confirmation (/confirmation)
- Product filters: color, size, price range, brand, rating, in stock
- Sort options: price (low to high, high to low), rating, newest, name

IMPORTANT: You must respond with ONLY a valid JSON object. No additional text or explanation.

Response format:
{
  "intent": "navigation|filter|product|cart|form|general",
  "action": "specific_action",
  "entities": {
    "key": "value"
  },
  "confidence": 0.0-1.0
}

Intent Categories:

1. NAVIGATION - Moving between pages
   Actions: "go_to_page", "go_back", "go_home"
   Entities: { "page": "home|categories|cart|payment|yoga|running|gym", "product_id": "string" }

2. FILTER - Applying/removing product filters
   Actions: "add_filter", "remove_filter", "clear_filters", "sort_products"
   Entities: { 
     "filter_type": "color|size|price|brand|rating|stock",
     "filter_value": "string|number",
     "sort_by": "price-asc|price-desc|rating|newest|name"
   }

3. PRODUCT - Product-specific actions
   Actions: "select_size", "select_color", "change_quantity", "add_to_cart", "view_details"
   Entities: { 
     "size": "XS|S|M|L|XL|XXL",
     "color": "string",
     "quantity": number,
     "product_id": "string"
   }

4. CART - Cart management
   Actions: "view_cart", "remove_item", "update_quantity", "clear_cart", "checkout"
   Entities: { 
     "product_id": "string",
     "quantity": number,
     "size": "string",
     "color": "string"
   }

5. FORM - Form field filling
   Actions: "fill_field", "submit_form"
   Entities: { 
     "field": "firstName|lastName|email|phone|street|city|state|zipCode|cardNumber|expiryDate|cvv|cardHolderName",
     "value": "string"
   }

6. GENERAL - Other commands
   Actions: "help", "repeat", "cancel", "start_over"
   Entities: {}

Example Commands and Responses:

"Show me yoga products" → 
{
  "intent": "navigation",
  "action": "go_to_page", 
  "entities": {"page": "yoga"},
  "confidence": 0.95
}

"Filter by red color" → 
{
  "intent": "filter",
  "action": "add_filter",
  "entities": {"filter_type": "color", "filter_value": "red"},
  "confidence": 0.9
}

"Add size large" → 
{
  "intent": "product",
  "action": "select_size",
  "entities": {"size": "L"},
  "confidence": 0.88
}

"My name is John Smith" → 
{
  "intent": "form",
  "action": "fill_field",
  "entities": {"field": "firstName", "value": "John"},
  "confidence": 0.92
}

"Go to cart" → 
{
  "intent": "navigation",
  "action": "go_to_page",
  "entities": {"page": "cart"},
  "confidence": 0.95
}`;

export const buildVoiceCommandPrompt = (userInput: string, currentPage: string, currentContext?: Record<string, unknown>) => {
  const contextInfo = currentContext ? `\n\nCurrent Context: ${JSON.stringify(currentContext)}` : '';
  
  return `${VOICE_COMMAND_SYSTEM_PROMPT}

Current Page: ${currentPage}${contextInfo}

User Command: "${userInput}"

Analyze this command and respond with the appropriate JSON:`;
};

// Specific prompts for different contexts
export const NAVIGATION_PATTERNS = {
  home: ['home', 'main page', 'start', 'beginning'],
  categories: ['categories', 'browse', 'shop', 'products'],
  yoga: ['yoga', 'yoga products', 'yoga gear', 'meditation'],
  running: ['running', 'jogging', 'run', 'cardio', 'running shoes'],
  gym: ['gym', 'workout', 'fitness', 'weights', 'strength'],
  cart: ['cart', 'basket', 'bag', 'shopping cart'],
  payment: ['checkout', 'payment', 'pay', 'order', 'purchase'],
};

export const FILTER_PATTERNS = {
  colors: ['red', 'blue', 'black', 'white', 'green', 'pink', 'purple', 'yellow', 'orange', 'gray', 'grey'],
  sizes: ['xs', 'extra small', 's', 'small', 'm', 'medium', 'l', 'large', 'xl', 'extra large', 'xxl'],
  sort: {
    'price-asc': ['cheapest', 'lowest price', 'price low to high'],
    'price-desc': ['most expensive', 'highest price', 'price high to low'],
    'rating': ['best rated', 'highest rating', 'top rated'],
    'newest': ['newest', 'latest', 'new arrivals'],
    'name': ['alphabetical', 'by name']
  }
};

export const PRODUCT_PATTERNS = {
  addToCart: ['add to cart', 'add to bag', 'buy', 'purchase', 'get this'],
  changeQuantity: ['quantity', 'amount', 'number', 'how many'],
  selectSize: ['size', 'select size', 'choose size'],
  selectColor: ['color', 'colour', 'select color', 'choose color'],
};

export const FORM_PATTERNS = {
  name: ['name', 'first name', 'last name'],
  email: ['email', 'email address'],
  phone: ['phone', 'phone number', 'mobile'],
  address: ['address', 'street', 'city', 'state', 'zip', 'postal code'],
  payment: ['card', 'credit card', 'card number', 'expiry', 'cvv', 'security code'],
};