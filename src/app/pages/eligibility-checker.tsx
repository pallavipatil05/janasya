import { useState } from "react";
import { Link } from "react-router";
import { useAppStore } from "../store/app-store";
import { t } from "../utils/translations";
import { schemes } from "../data/schemes";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Badge } from "../components/ui/badge";
import { CheckCircle, XCircle, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface EligibilityForm {
  age: string;
  gender: 'male' | 'female' | 'other';
  income: string;
}

export function EligibilityChecker() {
  const { language } = useAppStore();
  const [form, setForm] = useState<EligibilityForm>({
    age: '',
    gender: 'other',
    income: ''
  });
  const [results, setResults] = useState<{ eligible: typeof schemes; notEligible: typeof schemes } | null>(null);

  const checkEligibility = () => {
    const age = parseInt(form.age);
    const income = parseInt(form.income);

    if (isNaN(age) || isNaN(income)) {
      return;
    }

    const eligible: typeof schemes = [];
    const notEligible: typeof schemes = [];

    schemes.forEach(scheme => {
      let isEligible = true;

      // Check age
      if (scheme.eligibility.minAge !== undefined && age < scheme.eligibility.minAge) {
        isEligible = false;
      }
      if (scheme.eligibility.maxAge !== undefined && age > scheme.eligibility.maxAge) {
        isEligible = false;
      }

      // Check gender
      if (scheme.eligibility.gender && scheme.eligibility.gender !== 'any') {
        if (form.gender !== scheme.eligibility.gender) {
          isEligible = false;
        }
      }

      // Check income
      if (scheme.eligibility.income?.max !== undefined && income > scheme.eligibility.income.max) {
        isEligible = false;
      }
      if (scheme.eligibility.income?.min !== undefined && income < scheme.eligibility.income.min) {
        isEligible = false;
      }

      if (isEligible) {
        eligible.push(scheme);
      } else {
        notEligible.push(scheme);
      }
    });

    setResults({ eligible, notEligible });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">{t("eligibilityChecker", language)}</h1>
        <p className="text-muted-foreground">{t("checkYourEligibility", language)}</p>
      </div>

      {/* Form */}
      <Card>
        <CardHeader>
          <CardTitle>{language === 'en' ? 'Enter Your Details' : language === 'hi' ? 'अपना विवरण दर्ज करें' : 'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ'}</CardTitle>
          <CardDescription>
            {language === 'en' ? 'We will check your eligibility for all government schemes' :
             language === 'hi' ? 'हम सभी सरकारी योजनाओं के लिए आपकी पात्रता की जांच करेंगे' :
             'ನಾವು ಎಲ್ಲಾ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗೆ ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತೇವೆ'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="age">{t("yourAge", language)}</Label>
              <Input
                id="age"
                type="number"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                placeholder="25"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="income">{t("annualIncome", language)}</Label>
              <Input
                id="income"
                type="number"
                value={form.income}
                onChange={(e) => setForm({ ...form, income: e.target.value })}
                placeholder="200000"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>{t("yourGender", language)}</Label>
            <RadioGroup value={form.gender} onValueChange={(value: any) => setForm({ ...form, gender: value })}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="male" />
                <Label htmlFor="male" className="font-normal">{t("male", language)}</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="female" />
                <Label htmlFor="female" className="font-normal">{t("female", language)}</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="other" id="other" />
                <Label htmlFor="other" className="font-normal">{t("other", language)}</Label>
              </div>
            </RadioGroup>
          </div>

          <Button onClick={checkEligibility} className="w-full" size="lg">
            {t("checkNow", language)}
          </Button>
        </CardContent>
      </Card>

      {/* Results */}
      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Eligible Schemes */}
            {results.eligible.length > 0 && (
              <Card className="border-green-200 dark:border-green-900">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-400">
                    <CheckCircle className="h-5 w-5" />
                    {t("eligibleSchemes", language)} ({results.eligible.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {results.eligible.map((scheme) => (
                    <Card key={scheme.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold">{scheme.name[language]}</h3>
                              <Badge variant="secondary">{scheme.category}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {scheme.description[language]}
                            </p>
                          </div>
                          <Link to={`/schemes/${scheme.id}`}>
                            <Button size="sm" variant="outline" className="gap-2 shrink-0">
                              {t("viewDetails", language)}
                              <ChevronRight className="h-3 w-3" />
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Not Eligible Schemes */}
            {results.notEligible.length > 0 && (
              <Card className="border-red-200 dark:border-red-900">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-700 dark:text-red-400">
                    <XCircle className="h-5 w-5" />
                    {t("notEligibleSchemes", language)} ({results.notEligible.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {results.notEligible.map((scheme) => (
                    <div key={scheme.id} className="flex items-center justify-between py-2 border-b last:border-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{scheme.name[language]}</span>
                        <Badge variant="outline" className="text-xs">{scheme.category}</Badge>
                      </div>
                      <Link to={`/schemes/${scheme.id}`}>
                        <Button size="sm" variant="ghost" className="gap-1">
                          {language === 'en' ? 'View' : language === 'hi' ? 'देखें' : 'ನೋಡಿ'}
                          <ChevronRight className="h-3 w-3" />
                        </Button>
                      </Link>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {results.eligible.length === 0 && results.notEligible.length === 0 && (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">
                    {language === 'en' ? 'No schemes found matching your criteria' :
                     language === 'hi' ? 'आपके मानदंडों से मेल खाती कोई योजना नहीं मिली' :
                     'ನಿಮ್ಮ ಮಾನದಂಡಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಯಾವುದೇ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ'}
                  </p>
                </CardContent>
              </Card>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
