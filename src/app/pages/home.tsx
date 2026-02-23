import { Link } from "react-router";
import { useAppStore } from "../store/app-store";
import { t } from "../utils/translations";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { 
  Languages, 
  Brain, 
  FileEdit, 
  Mic, 
  ArrowRight,
  Sparkles,
  Users,
  TrendingUp
} from "lucide-react";
import { motion } from "motion/react";

export function Home() {
  const { language } = useAppStore();

  const features = [
    {
      icon: Languages,
      title: t("features.multilingualTitle", language),
      description: t("features.multilingualDesc", language),
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Brain,
      title: t("features.aiPoweredTitle", language),
      description: t("features.aiPoweredDesc", language),
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: FileEdit,
      title: t("features.simpleFormsTitle", language),
      description: t("features.simpleFormsDesc", language),
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Mic,
      title: t("features.voiceInputTitle", language),
      description: t("features.voiceInputDesc", language),
      color: "from-orange-500 to-red-500"
    }
  ];

  const stats = [
    { icon: Users, value: "10M+", label: language === 'en' ? 'Users Helped' : language === 'hi' ? 'उपयोगकर्ताओं की मदद की' : 'ಬಳಕೆದಾರರಿಗೆ ಸಹಾಯ ಮಾಡಲಾಗಿದೆ' },
    { icon: FileEdit, value: "100+", label: language === 'en' ? 'Government Schemes' : language === 'hi' ? 'सरकारी योजनाएं' : 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು' },
    { icon: TrendingUp, value: "95%", label: language === 'en' ? 'Success Rate' : language === 'hi' ? 'सफलता दर' : 'ಯಶಸ್ಸಿನ ದರ' },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <motion.section 
        className="text-center space-y-6 py-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
       
       <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          {t("welcomeTitle", language)}
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {t("welcomeSubtitle", language)}
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center pt-4">
          <Link to="/chat">
            <Button size="lg" className="gap-2">
              {t("getStarted", language)}
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <Link to="/schemes">
            <Button size="lg" variant="outline" className="gap-2">
              {t("learnMore", language)}
            </Button>
          </Link>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section 
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <Icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </CardContent>
            </Card>
          );
        })}
      </motion.section>

      {/* Features Section */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">{language === 'en' ? 'Key Features' : language === 'hi' ? 'मुख्य विशेषताएं' : 'ಮುಖ್ಯ ವೈಶಿಷ್ಟ್ಯಗಳು'}</h2>
          <p className="text-muted-foreground">
            {language === 'en' ? 'Everything you need to access government schemes' : 
             language === 'hi' ? 'सरकारी योजनाओं तक पहुंचने के लिए आपको जो कुछ भी चाहिए' : 
             'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಪ್ರವೇಶಿಸಲು ನಿಮಗೆ ಬೇಕಾದದ್ದು'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-2`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <motion.section 
        className="text-center space-y-6 py-12 px-6 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h2 className="text-3xl font-bold">
          {language === 'en' ? 'Ready to get started?' : 
           language === 'hi' ? 'शुरू करने के लिए तैयार हैं?' : 
           'ಪ್ರಾರಂಭಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?'}
        </h2>
        <p className="text-white/90 max-w-xl mx-auto">
          {language === 'en' ? 'Start chatting with our AI assistant or browse available schemes' : 
           language === 'hi' ? 'हमारे AI सहायक से चैट करना शुरू करें या उपलब्ध योजनाओं को ब्राउज़ करें' : 
           'ನಮ್ಮ AI ಸಹಾಯಕರೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಲು ಪ್ರಾರಂಭಿಸಿ ಅಥವಾ ಲಭ್ಯವಿರುವ ಯೋಜನೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ'}
        </p>
        <Link to="/chat">
          <Button size="lg" variant="secondary" className="gap-2">
            {t("getStarted", language)}
            <ArrowRight className="h-5 w-5" />
          </Button>
        </Link>
      </motion.section>
    </div>
  );
}
