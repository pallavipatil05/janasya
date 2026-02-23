import { useState, useRef, useEffect } from "react";
import { useAppStore } from "../store/app-store";
import { t } from "../utils/translations";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { ScrollArea } from "../components/ui/scroll-area";
import { Badge } from "../components/ui/badge";
import { Send, Mic, MicOff, Bot, User, Sparkles } from "lucide-react";
import { useSpeechRecognition } from "../hooks/use-speech-recognition";
import { schemes } from "../data/schemes";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function ChatBot() {
  const { language } = useAppStore();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: language === 'en' ? 
        "Hello! I'm JanSahay AI, your government schemes assistant. I can help you find schemes, check eligibility, and guide you through application processes. How can I help you today?" :
        language === 'hi' ?
        "नमस्ते! मैं जनसहाय AI हूं, आपका सरकारी योजना सहायक। मैं आपको योजनाएं खोजने, पात्रता जांचने और आवेदन प्रक्रियाओं में मार्गदर्शन करने में मदद कर सकता हूं। आज मैं आपकी कैसे मदद कर सकता हूं?" :
        "ನಮಸ್ಕಾರ! ನಾನು ಜನಸಹಾಯ AI, ನಿಮ್ಮ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಸಹಾಯಕ. ನಾನು ನಿಮಗೆ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲು, ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಲು ಮತ್ತು ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆಗಳ ಮೂಲಕ ಮಾರ್ಗದರ್ಶನ ನೀಡಲು ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { transcript, isListening, startListening, stopListening, isSupported } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setInput(transcript);
    }
  }, [transcript]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check if asking about specific scheme
    const scheme = schemes.find(s => 
      lowerMessage.includes(s.name.en.toLowerCase()) ||
      lowerMessage.includes(s.name.hi.toLowerCase()) ||
      lowerMessage.includes(s.name.kn.toLowerCase())
    );

    if (scheme) {
      const name = scheme.name[language];
      const desc = scheme.description[language];
      const benefits = scheme.benefits[language].join('\n- ');
      
      return language === 'en' ?
        `${name}\n\n${desc}\n\nKey Benefits:\n- ${benefits}\n\nWould you like to know about eligibility or how to apply?` :
        language === 'hi' ?
        `${name}\n\n${desc}\n\nमुख्य लाभ:\n- ${benefits}\n\nक्या आप पात्रता या आवेदन कैसे करें के बारे में जानना चाहेंगे?` :
        `${name}\n\n${desc}\n\nಮುಖ್ಯ ಪ್ರಯೋಜನಗಳು:\n- ${benefits}\n\nನೀವು ಅರ್ಹತೆ ಅಥವಾ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ ಎಂಬುದರ ಬಗ್ಗೆ ತಿಳಿಯಲು ಬಯಸುವಿರಾ?`;
    }

    // Check if asking about eligibility
    if (lowerMessage.includes('eligib') || lowerMessage.includes('पात्र') || lowerMessage.includes('ಅರ್ಹ')) {
      return language === 'en' ?
        "To check your eligibility, I'll need some information:\n\n1. Your age\n2. Gender\n3. Annual income\n4. State/Location\n\nYou can use our Eligibility Checker tool for a detailed analysis, or tell me these details and I'll help you find suitable schemes!" :
        language === 'hi' ?
        "आपकी पात्रता जांचने के लिए, मुझे कुछ जानकारी चाहिए:\n\n1. आपकी उम्र\n2. लिंग\n3. वार्षिक आय\n4. राज्य/स्थान\n\nविस्तृत विश्लेषण के लिए आप हमारे पात्रता जांचकर्ता टूल का उपयोग कर सकते हैं, या मुझे ये विवरण बताएं और मैं आपको उपयुक्त योजनाएं खोजने में मदद करूंगा!" :
        "ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಲು, ನನಗೆ ಕೆಲವು ಮಾಹಿತಿ ಬೇಕು:\n\n1. ನಿಮ್ಮ ವಯಸ್ಸು\n2. ಲಿಂಗ\n3. ವಾರ್ಷಿಕ ಆದಾಯ\n4. ರಾಜ್ಯ/ಸ್ಥಳ\n\nವಿವರವಾದ ವಿಶ್ಲೇಷಣೆಗಾಗಿ ನೀವು ನಮ್ಮ ಅರ್ಹತೆ ಪರಿಶೀಲಕ ಸಾಧನವನ್ನು ಬಳಸಬಹುದು, ಅಥವಾ ನನಗೆ ಈ ವಿವರಗಳನ್ನು ತಿಳಿಸಿ ಮತ್ತು ನಾನು ನಿಮಗೆ ಸೂಕ್ತ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ!";
    }

    // Check if asking about housing schemes
    if (lowerMessage.includes('hous') || lowerMessage.includes('घर') || lowerMessage.includes('ಮನೆ')) {
      return language === 'en' ?
        "For housing, you might be interested in:\n\n1. **Pradhan Mantri Awas Yojana (PMAY)** - Provides subsidy of ₹1.2-2.67 lakh for house construction\n\nWould you like detailed information about PMAY or other housing schemes?" :
        language === 'hi' ?
        "आवास के लिए, आप इनमें रुचि रख सकते हैं:\n\n1. **प्रधानमंत्री आवास योजना (PMAY)** - घर निर्माण के लिए ₹1.2-2.67 लाख की सब्सिडी प्रदान करता है\n\nक्या आप PMAY या अन्य आवास योजनाओं के बारे में विस्तृत जानकारी चाहेंगे?" :
        "ವಸತಿಗಾಗಿ, ನೀವು ಇವುಗಳಲ್ಲಿ ಆಸಕ್ತಿ ಹೊಂದಿರಬಹುದು:\n\n1. **ಪ್ರಧಾನಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ (PMAY)** - ಮನೆ ನಿರ್ಮಾಣಕ್ಕಾಗಿ ₹1.2-2.67 ಲಕ್ಷ ಸಬ್ಸಿಡಿ ನೀಡುತ್ತದೆ\n\nನೀವು PMAY ಅಥವಾ ಇತರ ವಸತಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ವಿವರವಾದ ಮಾಹಿತಿಯನ್ನು ಬಯಸುವಿರಾ?";
    }

    // Check if asking about farmer schemes
    if (lowerMessage.includes('farm') || lowerMessage.includes('किसान') || lowerMessage.includes('ರೈತ')) {
      return language === 'en' ?
        "For farmers, here are some beneficial schemes:\n\n1. **PM-KISAN** - ₹6000/year direct cash transfer\n2. **PM Fasal Bima Yojana** - Crop insurance\n\nWould you like to know more about any specific scheme?" :
        language === 'hi' ?
        "किसानों के लिए, यहां कुछ लाभकारी योजनाएं हैं:\n\n1. **PM-KISAN** - ₹6000/वर्ष सीधा नकद हस्तांतरण\n2. **PM फसल बीमा योजना** - फसल बीमा\n\nक्या आप किसी विशिष्ट योजना के बारे में अधिक जानना चाहेंगे?" :
        "ರೈತರಿಗೆ, ಇಲ್ಲಿ ಕೆಲವು ಪ್ರಯೋಜನಕಾರಿ ಯೋಜನೆಗಳಿವೆ:\n\n1. **PM-KISAN** - ವರ್ಷಕ್ಕೆ ₹6000 ನೇರ ನಗದು ವರ್ಗಾವಣೆ\n2. **PM ಫಸಲ್ ಬೀಮಾ ಯೋಜನೆ** - ಬೆಳೆ ವಿಮೆ\n\nನೀವು ಯಾವುದಾದರೂ ನಿರ್ದಿಷ್ಟ ಯೋಜನೆಯ ಬಗ್ಗೆ ಹೆಚ್ಚು ತಿಳಿಯಲು ಬಯಸುವಿರಾ?";
    }

    // Check if asking about health schemes
    if (lowerMessage.includes('health') || lowerMessage.includes('स्वास्थ्य') || lowerMessage.includes('ಆರೋಗ್ಯ')) {
      return language === 'en' ?
        "For healthcare, check out:\n\n1. **Ayushman Bharat (PM-JAY)** - ₹5 lakh health cover per family\n2. Free treatment at empanelled hospitals\n\nWould you like to check if you're eligible for Ayushman Bharat?" :
        language === 'hi' ?
        "स्वास्थ्य देखभाल के लिए, देखें:\n\n1. **आयुष्मान भारत (PM-JAY)** - प्रति परिवार ₹5 लाख का स्वास्थ्य कवर\n2. सूचीबद्ध अस्पतालों में मुफ्त उपचार\n\nक्या आप जांचना चाहेंगे कि आप आयुष्मान भारत के लिए पात्र हैं?" :
        "ಆರೋಗ್ಯ ಸೇವೆಗಾಗಿ, ಇವುಗಳನ್ನು ನೋಡಿ:\n\n1. **ಆಯುಷ್ಮಾನ್ ಭಾರತ್ (PM-JAY)** - ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ₹5 ಲಕ್ಷ ಆರೋಗ್ಯ ರಕ್ಷಣೆ\n2. ಸೇರ್ಪಡೆಗೊಂಡ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಉಚಿತ ಚಿಕಿತ್ಸೆ\n\nನೀವು ಆಯುಷ್ಮಾನ್ ಭಾರತ್‌ಗೆ ಅರ್ಹರಾಗಿದ್ದೀರಾ ಎಂದು ಪರಿಶೀಲಿಸಲು ಬಯಸುವಿರಾ?";
    }

    // Check if asking about women schemes
    if (lowerMessage.includes('women') || lowerMessage.includes('महिला') || lowerMessage.includes('ಮಹಿಳೆ') || lowerMessage.includes('girl') || lowerMessage.includes('बेटी')) {
      return language === 'en' ?
        "Schemes for women and girls:\n\n1. **Beti Bachao Beti Padhao** - Education and welfare for girl child\n2. **PM Ujjwala Yojana** - Free LPG connection for BPL women\n\nWhich scheme would you like to explore?" :
        language === 'hi' ?
        "महिलाओं और लड़कियों के लिए योजनाएं:\n\n1. **बेटी बचाओ बेटी पढ़ाओ** - बालिका के लिए शिक्षा और कल्याण\n2. **PM उज्ज्वला योजना** - BPL महिलाओं के लिए मुफ्त LPG कनेक्शन\n\nआप किस योजना का पता लगाना चाहेंगे?" :
        "ಮಹಿಳೆಯರು ಮತ್ತು ಹುಡುಗಿಯರಿಗಾಗಿ ಯೋಜನೆಗಳು:\n\n1. **ಬೇತಿ ಬಚಾವೋ ಬೇತಿ ಪಡಾವೋ** - ಹೆಣ್ಣು ಮಕ್ಕಳಿಗೆ ಶಿಕ್ಷಣ ಮತ್ತು ಕಲ್ಯಾಣ\n2. **PM ಉಜ್ವಲಾ ಯೋಜನೆ** - BPL ಮಹಿಳೆಯರಿಗೆ ಉಚಿತ LPG ಸಂಪರ್ಕ\n\nನೀವು ಯಾವ ಯೋಜನೆಯನ್ನು ಅನ್ವೇಷಿಸಲು ಬಯಸುವಿರಿ?";
    }

    // Check if asking about business/loan schemes
    if (lowerMessage.includes('business') || lowerMessage.includes('loan') || lowerMessage.includes('व्यवसाय') || lowerMessage.includes('ऋण') || lowerMessage.includes('ವ್ಯಾಪಾರ') || lowerMessage.includes('ಸಾಲ')) {
      return language === 'en' ?
        "For business and loans:\n\n1. **MUDRA Yojana** - Loans up to ₹10 lakh without collateral\n2. **Stand Up India** - Loans for SC/ST/Women entrepreneurs\n\nWould you like help applying for a MUDRA loan?" :
        language === 'hi' ?
        "व्यवसाय और ऋण के लिए:\n\n1. **मुद्रा योजना** - बिना संपार्श्विक के ₹10 लाख तक का ऋण\n2. **स्टैंड अप इंडिया** - SC/ST/महिला उद्यमियों के लिए ऋण\n\nक्या आप मुद्रा ऋण के लिए आवेदन करने में मदद चाहेंगे?" :
        "ವ್ಯಾಪಾರ ಮತ್ತು ಸಾಲಗಳಿಗಾಗಿ:\n\n1. **ಮುದ್ರಾ ಯೋಜನೆ** - ಮೇಲಾಧಾರವಿಲ್ಲದೆ ₹10 ಲಕ್ಷದವರೆಗೆ ಸಾಲಗಳು\n2. **ಸ್ಟ್ಯಾಂಡ್ ಅಪ್ ಇಂಡಿಯಾ** - SC/ST/ಮಹಿಳಾ ಉದ್ಯಮಿಗಳಿಗೆ ಸಾಲಗಳು\n\nನಿಮಗೆ ಮುದ್ರಾ ಸಾಲಕ್ಕಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಸಹಾಯ ಬೇಕೇ?";
    }

    // Default response
    return language === 'en' ?
      `I can help you with:\n\n• Finding government schemes\n• Checking eligibility\n• Understanding application processes\n• Explaining scheme benefits\n\nYou can ask about specific schemes like PMAY, PM-KISAN, Ayushman Bharat, or ask by category like "housing schemes", "farmer schemes", "health schemes", etc.\n\nWhat would you like to know?` :
      language === 'hi' ?
      `मैं आपकी मदद कर सकता हूं:\n\n• सरकारी योजनाएं खोजने में\n• पात्रता जांचने में\n• आवेदन प्रक्रियाओं को समझने में\n• योजना लाभों को समझाने में\n\nआप विशिष्ट योजनाओं जैसे PMAY, PM-KISAN, आयुष्मान भारत के बारे में पूछ सकते हैं, या "आवास योजनाएं", "किसान योजनाएं", "स्वास्थ्य योजनाएं" आदि श्रेणी के अनुसार पूछ सकते हैं।\n\nआप क्या जानना चाहेंगे?` :
      `ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ:\n\n• ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕುವುದು\n• ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸುವುದು\n• ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು\n• ಯೋಜನೆಯ ಪ್ರಯೋಜನಗಳನ್ನು ವಿವರಿಸುವುದು\n\nನೀವು PMAY, PM-KISAN, ಆಯುಷ್ಮಾನ್ ಭಾರತ್‌ನಂತಹ ನಿರ್ದಿಷ್ಟ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳಬಹುದು, ಅಥವಾ "ವಸತಿ ಯೋಜನೆಗಳು", "ರೈತರ ಯೋಜನೆಗಳು", "ಆರೋಗ್ಯ ಯೋಜನೆಗಳು" ಇತ್ಯಾದಿ ವರ್ಗದ ಪ್ರಕಾರ ಕೇಳಬಹುದು.\n\nನೀವು ಏನು ತಿಳಿಯಲು ಬಯಸುವಿರಿ?`;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(input),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            {t("chat", language)}
          
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Chat Messages */}
          <ScrollArea className="h-[500px] pr-4">
            <div className="space-y-4">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.role === 'assistant' && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Bot className="h-4 w-4" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-2 ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{message.content}</p>
                      <p className="mt-1 text-xs opacity-70">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                    {message.role === 'user' && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="rounded-lg bg-muted px-4 py-2">
                    <div className="flex gap-1">
                      <div className="h-2 w-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="h-2 w-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="h-2 w-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={scrollRef} />
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t("askQuestion", language)}
              className="flex-1"
            />
            {isSupported && (
              <Button
                variant={isListening ? "destructive" : "outline"}
                size="icon"
                onClick={isListening ? stopListening : startListening}
              >
                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </Button>
            )}
            <Button onClick={handleSend} disabled={!input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
          
          {isListening && (
            <div className="text-sm text-center text-muted-foreground animate-pulse">
              {t("listening", language)}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}