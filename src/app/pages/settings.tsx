import { useTheme } from "next-themes";
import { useAppStore } from "../store/app-store";
import { t } from "../utils/translations";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Switch } from "../components/ui/switch";
import { Separator } from "../components/ui/separator";
import { Settings as SettingsIcon, Languages, Moon, Sun, Monitor, Type, Eye } from "lucide-react";

export function Settings() {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, fontSize, setFontSize, highContrast, setHighContrast } = useAppStore();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <SettingsIcon className="h-8 w-8 text-primary" />
          {t("settingsTitle", language)}
        </h1>
        <p className="text-muted-foreground">
          {language === 'en' ? 'Customize your experience' :
           language === 'hi' ? 'अपने अनुभव को अनुकूलित करें' :
           'ನಿಮ್ಮ ಅನುಭವವನ್ನು ಕಸ್ಟಮೈಸ್ ಮಾಡಿ'}
        </p>
      </div>

      {/* Language Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Languages className="h-5 w-5 text-primary" />
            <CardTitle>{t("language", language)}</CardTitle>
          </div>
          <CardDescription>
            {language === 'en' ? 'Choose your preferred language' :
             language === 'hi' ? 'अपनी पसंदीदा भाषा चुनें' :
             'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup value={language} onValueChange={(value: any) => setLanguage(value)}>
            <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted cursor-pointer">
              <RadioGroupItem value="en" id="en" />
              <Label htmlFor="en" className="flex-1 cursor-pointer">
                <div className="font-medium">English</div>
                <div className="text-sm text-muted-foreground">Default language</div>
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted cursor-pointer">
              <RadioGroupItem value="hi" id="hi" />
              <Label htmlFor="hi" className="flex-1 cursor-pointer">
                <div className="font-medium">हिंदी (Hindi)</div>
                <div className="text-sm text-muted-foreground">भारत की राष्ट्रीय भाषा</div>
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted cursor-pointer">
              <RadioGroupItem value="kn" id="kn" />
              <Label htmlFor="kn" className="flex-1 cursor-pointer">
                <div className="font-medium">ಕನ್ನಡ (Kannada)</div>
                <div className="text-sm text-muted-foreground">ಕರ್ನಾಟಕದ ಅಧಿಕೃತ ಭಾಷೆ</div>
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Appearance Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            {theme === 'dark' ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-primary" />}
            <CardTitle>{t("appearance", language)}</CardTitle>
          </div>
          <CardDescription>
            {language === 'en' ? 'Customize how the app looks' :
             language === 'hi' ? 'ऐप कैसा दिखता है इसे अनुकूलित करें' :
             'ಅಪ್ಲಿಕೇಶನ್ ಹೇಗೆ ಕಾಣುತ್ತದೆ ಎಂಬುದನ್ನು ಕಸ್ಟಮೈಸ್ ಮಾಡಿ'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label className="mb-3 block">{t("theme", language)}</Label>
              <RadioGroup value={theme} onValueChange={setTheme}>
                <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted cursor-pointer">
                  <RadioGroupItem value="light" id="light" />
                  <Label htmlFor="light" className="flex items-center gap-2 flex-1 cursor-pointer">
                    <Sun className="h-4 w-4" />
                    <span>{t("light", language)}</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted cursor-pointer">
                  <RadioGroupItem value="dark" id="dark" />
                  <Label htmlFor="dark" className="flex items-center gap-2 flex-1 cursor-pointer">
                    <Moon className="h-4 w-4" />
                    <span>{t("dark", language)}</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted cursor-pointer">
                  <RadioGroupItem value="system" id="system" />
                  <Label htmlFor="system" className="flex items-center gap-2 flex-1 cursor-pointer">
                    <Monitor className="h-4 w-4" />
                    <span>{t("system", language)}</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Accessibility Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-primary" />
            <CardTitle>{t("accessibility", language)}</CardTitle>
          </div>
          <CardDescription>
            {language === 'en' ? 'Make the app easier to use' :
             language === 'hi' ? 'ऐप का उपयोग आसान बनाएं' :
             'ಅಪ್ಲಿಕೇಶನ್ ಬಳಸಲು ಸುಲಭಗೊಳಿಸಿ'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="mb-3 block flex items-center gap-2">
              <Type className="h-4 w-4" />
              {t("fontSize", language)}
            </Label>
            <RadioGroup value={fontSize} onValueChange={(value: any) => setFontSize(value)}>
              <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted cursor-pointer">
                <RadioGroupItem value="normal" id="normal-size" />
                <Label htmlFor="normal-size" className="flex-1 cursor-pointer">
                  <div className="font-medium">{t("normal", language)}</div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'en' ? 'Standard text size' :
                     language === 'hi' ? 'मानक पाठ आकार' :
                     'ಪ್ರಮಾಣಿತ ಪಠ್ಯ ಗಾತ್ರ'}
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted cursor-pointer">
                <RadioGroupItem value="large" id="large-size" />
                <Label htmlFor="large-size" className="flex-1 cursor-pointer">
                  <div className="font-medium text-lg">{t("large", language)}</div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'en' ? 'Larger and easier to read' :
                     language === 'hi' ? 'बड़ा और पढ़ने में आसान' :
                     'ದೊಡ್ಡದು ಮತ್ತು ಓದಲು ಸುಲಭ'}
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted cursor-pointer">
                <RadioGroupItem value="extra-large" id="xl-size" />
                <Label htmlFor="xl-size" className="flex-1 cursor-pointer">
                  <div className="font-medium text-xl">{t("extraLarge", language)}</div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'en' ? 'Maximum readability' :
                     language === 'hi' ? 'अधिकतम पठनीयता' :
                     'ಗರಿಷ್ಠ ಓದುವಿಕೆ'}
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="high-contrast">{t("highContrast", language)}</Label>
              <p className="text-sm text-muted-foreground">
                {language === 'en' ? 'Increase color contrast for better visibility' :
                 language === 'hi' ? 'बेहतर दृश्यता के लिए रंग कंट्रास्ट बढ़ाएं' :
                 'ಉತ್ತಮ ಗೋಚರತೆಗಾಗಿ ಬಣ್ಣದ ಕಾಂಟ್ರಾಸ್ಟ್ ಹೆಚ್ಚಿಸಿ'}
              </p>
            </div>
            <Switch
              id="high-contrast"
              checked={highContrast}
              onCheckedChange={setHighContrast}
            />
          </div>
        </CardContent>
      </Card>

      {/* Info */}
      <Card className="bg-muted">
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground">
            {language === 'en' ? 'Your settings are saved locally and will persist across sessions.' :
             language === 'hi' ? 'आपकी सेटिंग्स स्थानीय रूप से सहेजी जाती हैं और सत्रों में बनी रहेंगी।' :
             'ನಿಮ್ಮ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಸೆಷನ್‌ಗಳಾದ್ಯಂತ ಮುಂದುವರಿಯುತ್ತದೆ.'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
