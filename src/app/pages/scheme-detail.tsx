import { useParams, Link } from "react-router";
import { useAppStore } from "../store/app-store";
import { t } from "../utils/translations";
import { schemes } from "../data/schemes";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { ArrowLeft, ExternalLink, CheckCircle, FileText, Info } from "lucide-react";

export function SchemeDetail() {
  const { id } = useParams();
  const { language } = useAppStore();
  const scheme = schemes.find(s => s.id === id);

  if (!scheme) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">
          {language === 'en' ? 'Scheme not found' :
           language === 'hi' ? 'योजना नहीं मिली' :
           'ಯೋಜನೆ ಕಂಡುಬಂದಿಲ್ಲ'}
        </h2>
        <Link to="/schemes">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {language === 'en' ? 'Back to Schemes' :
             language === 'hi' ? 'योजनाओं पर वापस जाएं' :
             'ಯೋಜನೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ'}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <Link to="/schemes">
        <Button variant="ghost" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          {language === 'en' ? 'Back' : language === 'hi' ? 'वापस' : 'ಹಿಂದೆ'}
        </Button>
      </Link>

      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 flex-1">
            <h1 className="text-3xl font-bold">{scheme.name[language]}</h1>
            <Badge className="text-sm">{scheme.category}</Badge>
          </div>
          {scheme.officialLink && (
            <Button asChild>
              <a href={scheme.officialLink} target="_blank" rel="noopener noreferrer" className="gap-2">
                {t("visit", language)} {t("officialWebsite", language)}
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Info className="h-5 w-5 text-primary" />
              <CardTitle>{language === 'en' ? 'About' : language === 'hi' ? 'के बारे में' : 'ಬಗ್ಗೆ'}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{scheme.description[language]}</p>
          </CardContent>
        </Card>
      </div>

      {/* Benefits */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <CardTitle>{t("benefits", language)}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {scheme.benefits[language].map((benefit, index) => (
              <li key={index} className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 mt-0.5 text-green-600 shrink-0" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Eligibility */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-600" />
            <CardTitle>{t("checkEligibility", language)}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {scheme.eligibility.minAge !== undefined && (
              <div>
                <dt className="text-sm font-semibold">
                  {language === 'en' ? 'Minimum Age' : language === 'hi' ? 'न्यूनतम आयु' : 'ಕನಿಷ್ಠ ವಯಸ್ಸು'}
                </dt>
                <dd className="text-muted-foreground">{scheme.eligibility.minAge} {language === 'en' ? 'years' : language === 'hi' ? 'वर्ष' : 'ವರ್ಷಗಳು'}</dd>
              </div>
            )}
            {scheme.eligibility.maxAge !== undefined && (
              <div>
                <dt className="text-sm font-semibold">
                  {language === 'en' ? 'Maximum Age' : language === 'hi' ? 'अधिकतम आयु' : 'ಗರಿಷ್ಠ ವಯಸ್ಸು'}
                </dt>
                <dd className="text-muted-foreground">{scheme.eligibility.maxAge} {language === 'en' ? 'years' : language === 'hi' ? 'वर्ष' : 'ವರ್ಷಗಳು'}</dd>
              </div>
            )}
            {scheme.eligibility.gender && scheme.eligibility.gender !== 'any' && (
              <div>
                <dt className="text-sm font-semibold">{t("yourGender", language)}</dt>
                <dd className="text-muted-foreground capitalize">{t(scheme.eligibility.gender, language)}</dd>
              </div>
            )}
            {scheme.eligibility.income?.max && (
              <div>
                <dt className="text-sm font-semibold">
                  {language === 'en' ? 'Maximum Income' : language === 'hi' ? 'अधिकतम आय' : 'ಗರಿಷ್ಠ ಆದಾಯ'}
                </dt>
                <dd className="text-muted-foreground">₹{scheme.eligibility.income.max.toLocaleString()}</dd>
              </div>
            )}
          </div>
          
          {scheme.eligibility.documents && scheme.eligibility.documents.length > 0 && (
            <>
              <Separator />
              <div>
                <h4 className="text-sm font-semibold mb-2">{t("requiredDocuments", language)}</h4>
                <ul className="space-y-1">
                  {scheme.eligibility.documents.map((doc, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* How to Apply */}
      <Card>
        <CardHeader>
          <CardTitle>{t("howToApply", language)}</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-3">
            {scheme.applicationProcess[language].map((step, index) => (
              <li key={index} className="flex gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                  {index + 1}
                </div>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        <Link to="/eligibility" className="flex-1">
          <Button className="w-full gap-2">
            <CheckCircle className="h-4 w-4" />
            {t("checkEligibility", language)}
          </Button>
        </Link>
        <Link to="/form-assistant" className="flex-1">
          <Button variant="outline" className="w-full gap-2">
            <FileText className="h-4 w-4" />
            {t("formAssistant", language)}
          </Button>
        </Link>
      </div>
    </div>
  );
}
