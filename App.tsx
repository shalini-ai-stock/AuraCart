
import React, { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatInterface } from './components/ChatInterface';
import { AppState, MessageRole, ChatMessage, Product } from './types';
import { gemini } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    messages: [],
    cart: [],
    isSearching: false,
    isVisualizing: false,
  });

  const addMessage = useCallback((msg: ChatMessage) => {
    setState(prev => ({ ...prev, messages: [...prev.messages, msg] }));
  }, []);

  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: MessageRole.USER,
      content: text,
      timestamp: Date.now()
    };
    addMessage(userMsg);

    setState(prev => ({ ...prev, isSearching: true }));

    try {
      const history = state.messages.map(m => ({
        role: m.role === MessageRole.USER ? 'user' : 'model' as 'user' | 'model',
        parts: [{ text: m.content }]
      }));

      const response = await gemini.chatWithSearch(text, history);
      const products = await gemini.extractProducts(response.text);

      // Enhance product items with placeholder images if missing
      const enhancedProducts: Product[] = products.map((p, idx) => ({
        ...p,
        id: `prod-${Date.now()}-${idx}`,
        image: `https://picsum.photos/seed/${idx + Date.now()}/400/400`,
        source: response.groundingSources?.[0]?.title || 'AuraCart Search'
      }));

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: MessageRole.ASSISTANT,
        content: response.text,
        products: enhancedProducts,
        groundingSources: response.groundingSources,
        timestamp: Date.now()
      };
      
      addMessage(botMsg);
    } catch (error) {
      console.error(error);
      addMessage({
        id: Date.now().toString(),
        role: MessageRole.ASSISTANT,
        content: "I encountered an error while searching. Please check your connection and try again.",
        timestamp: Date.now()
      });
    } finally {
      setState(prev => ({ ...prev, isSearching: false }));
    }
  };

  const handleVisualise = async (prompt: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: MessageRole.USER,
      content: `Visualize this for me: ${prompt}`,
      timestamp: Date.now()
    };
    addMessage(userMsg);

    setState(prev => ({ ...prev, isVisualizing: true }));

    try {
      const image = await gemini.visualize(prompt);
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: MessageRole.ASSISTANT,
        content: "Here's a high-fidelity visualization of what you're looking for. This can help you find similar items in terms of aesthetic and style.",
        visualizations: image ? [image] : [],
        timestamp: Date.now()
      };
      addMessage(botMsg);
    } catch (error) {
      addMessage({
        id: Date.now().toString(),
        role: MessageRole.ASSISTANT,
        content: "I couldn't generate a visualization right now. Try a different prompt.",
        timestamp: Date.now()
      });
    } finally {
      setState(prev => ({ ...prev, isVisualizing: false }));
    }
  };

  const addToCart = (product: Product) => {
    setState(prev => ({
      ...prev,
      cart: [...prev.cart, product]
    }));
  };

  const removeFromCart = (id: string) => {
    setState(prev => ({
      ...prev,
      cart: prev.cart.filter(item => item.id !== id)
    }));
  };

  return (
    <div className="flex h-screen w-full bg-[#09090b] text-zinc-50 overflow-hidden">
      <main className="flex-1 h-full flex flex-col">
        <ChatInterface 
          messages={state.messages} 
          onSendMessage={handleSendMessage}
          onVisualise={handleVisualise}
          isSearching={state.isSearching}
          isVisualizing={state.isVisualizing}
          addToCart={addToCart}
        />
      </main>
      <Sidebar 
        cart={state.cart} 
        removeFromCart={removeFromCart} 
      />
    </div>
  );
};

export default App;
