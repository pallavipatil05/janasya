import { useState } from "react";
import { Link } from "react-router";
import { useAppStore } from "../store/app-store";
import { t } from "../utils/translations";
import { schemes } from "../data/schemes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Search, ExternalLink, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export function Schemes() {
  const { language } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = Array.from(new Set(schemes.map(s => s.category)));

  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = 
      scheme.name[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.description[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || scheme.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">{t("schemes", language)}</h1>
        <p className="text-muted-foreground">
          {language === 'en' ? 'Browse all available government schemes' :
           language === 'hi' ? 'सभी उपलब्ध सरकारी योजनाओं को देखें' :
           'ಎಲ್ಲಾ ಲಭ್ಯವಿರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ'}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("searchSchemes", language)}
            className="pl-10"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder={t("category", language)} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("allCategories", language)}</SelectItem>
            {categories.map(cat => (
              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">
        {language === 'en' ? `${filteredSchemes.length} schemes found` :
         language === 'hi' ? `${filteredSchemes.length} योजनाएं मिलीं` :
         `${filteredSchemes.length} ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿವೆ`}
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSchemes.map((scheme, index) => (
          <motion.div
            key={scheme.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg">{scheme.name[language]}</CardTitle>
                  <Badge>{scheme.category}</Badge>
                </div>
                <CardDescription className="line-clamp-2">
                  {scheme.description[language]}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-semibold mb-2">{t("benefits", language)}</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {scheme.benefits[language].slice(0, 2).map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Link to={`/schemes/${scheme.id}`} className="flex-1">
                  <Button variant="default" className="w-full gap-2">
                    {t("viewDetails", language)}
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
                {scheme.officialLink && (
                  <Button
                    variant="outline"
                    size="icon"
                    asChild
                  >
                    <a href={scheme.officialLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredSchemes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {language === 'en' ? 'No schemes found matching your criteria' :
             language === 'hi' ? 'आपके मानदंडों से मेल खाती कोई योजना नहीं मिली' :
             'ನಿಮ್ಮ ಮಾನದಂಡಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಯಾವುದೇ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ'}
          </p>
        </div>
      )}
    </div>
  );
}
