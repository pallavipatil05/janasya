import { useState } from "react";
import { useAppStore } from "../store/app-store";
import { t } from "../utils/translations";
import { schemes } from "../data/schemes";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { ArrowRight, ArrowLeft, CheckCircle, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FormStep {
  id: string;
  question: {
    en: string;
    hi: string;
    kn: string;
  };
  type: 'text' | 'number' | 'textarea' | 'select';
  options?: string[];
}

export function FormAssistant() {
  const { language } = useAppStore();
  const [selectedScheme, setSelectedScheme] = useState<string>('');
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isComplete, setIsComplete] = useState(false);

  const formSteps: FormStep[] = [
    {
      id: 'name',
      question: {
        en: "What is your full name?",
        hi: "आपका पूरा नाम क्या है?",
        kn: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು ಏನು?"
      },
      type: 'text'
    },
    {
      id: 'aadhaar',
      question: {
        en: "Enter your Aadhaar number (12 digits)",
        hi: "अपना आधार नंबर दर्ज करें (12 अंक)",
        kn: "ನಿಮ್ಮ ಆಧಾರ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ (12 ಅಂಕಿಗಳು)"
      },
      type: 'text'
    },
    {
      id: 'phone',
      question: {
        en: "What is your mobile number?",
        hi: "आपका मोबाइल नंबर क्या है?",
        kn: "ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಏನು?"
      },
      type: 'text'
    },
    {
      id: 'address',
      question: {
        en: "Enter your complete address",
        hi: "अपना पूरा पता दर्ज करें",
        kn: "ನಿಮ್ಮ ಸಂಪೂರ್ಣ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ"
      },
      type: 'textarea'
    },
    {
      id: 'income',
      question: {
        en: "What is your annual household income?",
        hi: "आपकी वार्षिक घरेलू आय क्या है?",
        kn: "ನಿಮ್ಮ ವಾರ್ಷಿಕ ಮನೆಯ ಆದಾಯ ಎಷ್ಟು?"
      },
      type: 'number'
    },
    {
      id: 'bankAccount',
      question: {
        en: "Enter your bank account number",
        hi: "अपना बैंक खाता नंबर दर्ज करें",
        kn: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ"
      },
      type: 'text'
    },
    {
      id: 'ifsc',
      question: {
        en: "Enter your bank IFSC code",
        hi: "अपना बैंक IFSC कोड दर्ज करें",
        kn: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ IFSC ಕೋಡ್ ನಮೂದಿಸಿ"
      },
      type: 'text'
    }
  ];

  const scheme = schemes.find(s => s.id === selectedScheme);
  const progress = selectedScheme ? ((currentStep + 1) / formSteps.length) * 100 : 0;

  const handleNext = () => {
    if (currentStep < formSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStartForm = () => {
    if (selectedScheme) {
      setCurrentStep(0);
      setFormData({});
      setIsComplete(false);
    }
  };

  const handleRestart = () => {
    setSelectedScheme('');
    setCurrentStep(0);
    setFormData({});
    setIsComplete(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">{t("formAssistantTitle", language)}</h1>
        <p className="text-muted-foreground">{t("formAssistantDesc", language)}</p>
      </div>

      {!selectedScheme || currentStep === -1 ? (
        /* Scheme Selection */
        <Card>
          <CardHeader>
            <CardTitle>{t("selectScheme", language)}</CardTitle>
            <CardDescription>
              {language === 'en' ? 'Choose a scheme to get started with the application process' :
               language === 'hi' ? 'आवेदन प्रक्रिया शुरू करने के लिए एक योजना चुनें' :
               'ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಪ್ರಾರಂಭಿಸಲು ಒಂದು ಯೋಜನೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select value={selectedScheme} onValueChange={setSelectedScheme}>
              <SelectTrigger>
                <SelectValue placeholder={language === 'en' ? 'Select a scheme' : language === 'hi' ? 'एक योजना चुनें' : 'ಒಂದು ಯೋಜನೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ'} />
              </SelectTrigger>
              <SelectContent>
                {schemes.map(scheme => (
                  <SelectItem key={scheme.id} value={scheme.id}>
                    {scheme.name[language]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {scheme && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-muted rounded-lg space-y-2"
              >
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{scheme.name[language]}</h3>
                  <Badge>{scheme.category}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{scheme.description[language]}</p>
              </motion.div>
            )}

            <Button onClick={handleStartForm} disabled={!selectedScheme} className="w-full" size="lg">
              {t("startForm", language)}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      ) : isComplete ? (
        /* Completion */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="border-green-200 dark:border-green-900">
            <CardContent className="pt-12 pb-12 text-center space-y-6">
              <div className="flex justify-center">
                <div className="h-16 w-16 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-green-700 dark:text-green-400">
                  {language === 'en' ? 'Form Completed!' :
                   language === 'hi' ? 'फॉर्म पूरा हुआ!' :
                   'ಫಾರ್ಮ್ ಪೂರ್ಣಗೊಂಡಿದೆ!'}
                </h2>
                <p className="text-muted-foreground">
                  {language === 'en' ? 'Your application has been prepared. Please review the details and submit it on the official portal.' :
                   language === 'hi' ? 'आपका आवेदन तैयार हो गया है। कृपया विवरण की समीक्षा करें और इसे आधिकारिक पोर्टल पर जमा करें।' :
                   'ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ತಯಾರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸಿ.'}
                </p>
              </div>

              <div className="p-4 bg-muted rounded-lg text-left space-y-2 max-w-md mx-auto">
                <h3 className="font-semibold text-sm">
                  {language === 'en' ? 'Your Information:' :
                   language === 'hi' ? 'आपकी जानकारी:' :
                   'ನಿಮ್ಮ ಮಾಹಿತಿ:'}
                </h3>
                {formSteps.map(step => formData[step.id] && (
                  <div key={step.id} className="text-sm flex justify-between border-b pb-1 last:border-0">
                    <span className="text-muted-foreground">{step.question[language]}</span>
                    <span className="font-medium">{formData[step.id]}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                {scheme?.officialLink && (
                  <Button asChild>
                    <a href={scheme.officialLink} target="_blank" rel="noopener noreferrer">
                      {language === 'en' ? 'Go to Official Portal' :
                       language === 'hi' ? 'आधिकारिक पोर्टल पर जाएं' :
                       'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗೆ ಹೋಗಿ'}
                    </a>
                  </Button>
                )}
                <Button variant="outline" onClick={handleRestart}>
                  {language === 'en' ? 'Start New Form' :
                   language === 'hi' ? 'नया फॉर्म शुरू करें' :
                   'ಹೊಸ ಫಾರ್ಮ್ ಪ್ರಾರಂಭಿಸಿ'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        /* Form Steps */
        <div className="space-y-6">
          {/* Progress */}
          <Card>
            <CardContent className="pt-6 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {language === 'en' ? 'Progress' : language === 'hi' ? 'प्रगति' : 'ಪ್ರಗತಿ'}
                </span>
                <span className="font-semibold">
                  {currentStep + 1} / {formSteps.length}
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </CardContent>
          </Card>

          {/* Current Step */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <Badge variant="secondary">
                      {language === 'en' ? 'Step' : language === 'hi' ? 'चरण' : 'ಹಂತ'} {currentStep + 1}
                    </Badge>
                  </div>
                  <CardTitle>{formSteps[currentStep].question[language]}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {formSteps[currentStep].type === 'textarea' ? (
                    <Textarea
                      value={formData[formSteps[currentStep].id] || ''}
                      onChange={(e) => setFormData({ ...formData, [formSteps[currentStep].id]: e.target.value })}
                      rows={4}
                      placeholder={language === 'en' ? 'Enter your answer...' : language === 'hi' ? 'अपना उत्तर दर्ज करें...' : 'ನಿಮ್ಮ ಉತ್ತರವನ್ನು ನಮೂದಿಸಿ...'}
                    />
                  ) : (
                    <Input
                      type={formSteps[currentStep].type}
                      value={formData[formSteps[currentStep].id] || ''}
                      onChange={(e) => setFormData({ ...formData, [formSteps[currentStep].id]: e.target.value })}
                      placeholder={language === 'en' ? 'Enter your answer...' : language === 'hi' ? 'अपना उत्तर दर्ज करें...' : 'ನಿಮ್ಮ ಉತ್ತರವನ್ನು ನಮೂದಿಸಿ...'}
                    />
                  )}

                  <div className="flex gap-3">
                    {currentStep > 0 && (
                      <Button variant="outline" onClick={handleBack} className="gap-2">
                        <ArrowLeft className="h-4 w-4" />
                        {language === 'en' ? 'Back' : language === 'hi' ? 'वापस' : 'ಹಿಂದೆ'}
                      </Button>
                    )}
                    <Button
                      onClick={handleNext}
                      disabled={!formData[formSteps[currentStep].id]}
                      className="flex-1 gap-2"
                    >
                      {currentStep === formSteps.length - 1 ? (
                        <>
                          {language === 'en' ? 'Complete' : language === 'hi' ? 'पूर्ण करें' : 'ಪೂರ್ಣಗೊಳಿಸಿ'}
                          <CheckCircle className="h-4 w-4" />
                        </>
                      ) : (
                        <>
                          {language === 'en' ? 'Next' : language === 'hi' ? 'आगे' : 'ಮುಂದೆ'}
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Scheme Info */}
          {scheme && (
            <Card className="bg-muted">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-primary mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold mb-1">
                      {language === 'en' ? 'Applying for:' : language === 'hi' ? 'आवेदन कर रहे हैं:' : 'ಅರ್ಜಿ ಸಲ್ಲಿಸುತ್ತಿದ್ದೀರಿ:'}
                    </p>
                    <p className="text-sm text-muted-foreground">{scheme.name[language]}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
