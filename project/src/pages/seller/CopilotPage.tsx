import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, User, Sparkles, TrendingDown, DollarSign, Package } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { sellerCopilotQuery } from '@/services/aiService';
import { mockSellerAnalytics } from '@/services/mockData';

interface Message {
  role: 'user' | 'ai';
  content: string;
}

const suggestions = [
  { icon: TrendingDown, text: 'Why are returns increasing?', color: 'error' },
  { icon: DollarSign, text: 'How is my revenue trending?', color: 'success' },
  { icon: Package, text: 'What is my best-selling product?', color: 'primary' },
  { icon: Sparkles, text: 'How can I reduce returns?', color: 'secondary' },
];

export default function CopilotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      content: "Hi! I'm your AI Seller Copilot. I can analyze your store data and answer questions about returns, revenue, and product performance. Try asking me something!",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (text?: string) => {
    const query = text || input;
    if (!query.trim()) return;

    setMessages((prev) => [...prev, { role: 'user', content: query }]);
    setInput('');
    setLoading(true);

    const response = await sellerCopilotQuery(query, mockSellerAnalytics);

    setMessages((prev) => [...prev, { role: 'ai', content: response }]);
    setLoading(false);
  };

  return (
    <div>
      <PageHeader
        title="AI Seller Copilot"
        description="Ask questions about your store and get AI-powered insights"
        action={<Badge variant="primary"><Sparkles className="h-3 w-3" /> Powered by FitGen AI</Badge>}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Chat */}
        <div className="lg:col-span-2">
          <Card className="flex h-[600px] flex-col">
            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-6">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ${
                    msg.role === 'ai'
                      ? 'bg-gradient-to-br from-primary-400 to-secondary-500 text-white'
                      : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                  }`}>
                    {msg.role === 'ai' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                  </div>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                    msg.role === 'ai'
                      ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      : 'bg-primary-500 text-white'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </motion.div>
              ))}

              {loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-400 to-secondary-500 text-white">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="flex items-center gap-1 rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-800">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        className="h-2 w-2 rounded-full bg-primary-400"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-slate-200 p-4 dark:border-slate-800">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about returns, revenue, products..."
                  className="input flex-1"
                />
                <Button onClick={() => handleSend()} loading={loading} disabled={loading}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Suggestions sidebar */}
        <div className="space-y-4">
          <Card>
            <CardContent>
              <h3 className="mb-3 font-display text-sm font-bold text-slate-900 dark:text-white">Suggested Questions</h3>
              <div className="space-y-2">
                {suggestions.map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.text}
                      onClick={() => handleSend(s.text)}
                      className="flex w-full items-center gap-3 rounded-xl border border-slate-200 p-3 text-left transition-all hover:border-primary-300 hover:bg-primary-50 dark:border-slate-800 dark:hover:border-primary-500/50 dark:hover:bg-primary-500/10"
                    >
                      <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-${s.color}-100 text-${s.color}-600 dark:bg-${s.color}-500/10 dark:text-${s.color}-400`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{s.text}</span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <h3 className="mb-3 font-display text-sm font-bold text-slate-900 dark:text-white">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Return Rate</span>
                  <span className="font-bold text-slate-900 dark:text-white">{mockSellerAnalytics.returnRate}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Revenue</span>
                  <span className="font-bold text-slate-900 dark:text-white">${mockSellerAnalytics.totalRevenue.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Products</span>
                  <span className="font-bold text-slate-900 dark:text-white">{mockSellerAnalytics.totalProducts}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
