import { useState } from "react";
import { useAppStore } from "../store/app-store";
import { t } from "../utils/translations";
import { schemes, Scheme } from "../data/schemes";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Plus, Edit, Trash2, Shield, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export function Admin() {
  const { language } = useAppStore();
  const [localSchemes, setLocalSchemes] = useState(schemes);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingScheme, setEditingScheme] = useState<Scheme | null>(null);
  const [formData, setFormData] = useState({
    nameEn: '',
    nameHi: '',
    nameKn: '',
    descEn: '',
    descHi: '',
    descKn: '',
    category: ''
  });

  const handleAdd = () => {
    setEditingScheme(null);
    setFormData({
      nameEn: '',
      nameHi: '',
      nameKn: '',
      descEn: '',
      descHi: '',
      descKn: '',
      category: ''
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (scheme: Scheme) => {
    setEditingScheme(scheme);
    setFormData({
      nameEn: scheme.name.en,
      nameHi: scheme.name.hi,
      nameKn: scheme.name.kn,
      descEn: scheme.description.en,
      descHi: scheme.description.hi,
      descKn: scheme.description.kn,
      category: scheme.category
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.nameEn || !formData.category) {
      toast.error(language === 'en' ? 'Please fill required fields' : 
                  language === 'hi' ? 'कृपया आवश्यक फ़ील्ड भरें' : 
                  'ದಯವಿಟ್ಟು ಅಗತ್ಯ ಕ್ಷೇತ್ರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ');
      return;
    }

    if (editingScheme) {
      // Update existing scheme
      setLocalSchemes(localSchemes.map(s => 
        s.id === editingScheme.id 
          ? {
              ...s,
              name: { en: formData.nameEn, hi: formData.nameHi, kn: formData.nameKn },
              description: { en: formData.descEn, hi: formData.descHi, kn: formData.descKn },
              category: formData.category
            }
          : s
      ));
      toast.success(language === 'en' ? 'Scheme updated successfully' : 
                    language === 'hi' ? 'योजना सफलतापूर्वक अपडेट की गई' : 
                    'ಯೋಜನೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ');
    } else {
      // Add new scheme
      const newScheme: Scheme = {
        id: `custom-${Date.now()}`,
        name: { en: formData.nameEn, hi: formData.nameHi, kn: formData.nameKn },
        description: { en: formData.descEn, hi: formData.descHi, kn: formData.descKn },
        category: formData.category,
        eligibility: { gender: 'any' },
        benefits: { en: [], hi: [], kn: [] },
        applicationProcess: { en: [], hi: [], kn: [] }
      };
      setLocalSchemes([...localSchemes, newScheme]);
      toast.success(language === 'en' ? 'Scheme added successfully' : 
                    language === 'hi' ? 'योजना सफलतापूर्वक जोड़ी गई' : 
                    'ಯೋಜನೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ');
    }

    setIsDialogOpen(false);
  };

  const handleDelete = (schemeId: string) => {
    if (confirm(language === 'en' ? 'Are you sure you want to delete this scheme?' :
                language === 'hi' ? 'क्या आप वाकई इस योजना को हटाना चाहते हैं?' :
                'ನೀವು ಖಚಿತವಾಗಿ ಈ ಯೋಜನೆಯನ್ನು ಅಳಿಸಲು ಬಯಸುವಿರಾ?')) {
      setLocalSchemes(localSchemes.filter(s => s.id !== schemeId));
      toast.success(language === 'en' ? 'Scheme deleted successfully' : 
                    language === 'hi' ? 'योजना सफलतापूर्वक हटाई गई' : 
                    'ಯೋಜನೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಅಳಿಸಲಾಗಿದೆ');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            {t("adminPanel", language)}
          </h1>
          <p className="text-muted-foreground">{t("manageSchemes", language)}</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAdd} className="gap-2">
              <Plus className="h-4 w-4" />
              {t("addNewScheme", language)}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingScheme ? t("edit", language) : t("addNewScheme", language)}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nameEn">{t("schemeName", language)} (English) *</Label>
                <Input
                  id="nameEn"
                  value={formData.nameEn}
                  onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                  placeholder="Scheme name in English"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nameHi">{t("schemeName", language)} (हिंदी)</Label>
                <Input
                  id="nameHi"
                  value={formData.nameHi}
                  onChange={(e) => setFormData({ ...formData, nameHi: e.target.value })}
                  placeholder="योजना का नाम हिंदी में"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nameKn">{t("schemeName", language)} (ಕನ್ನಡ)</Label>
                <Input
                  id="nameKn"
                  value={formData.nameKn}
                  onChange={(e) => setFormData({ ...formData, nameKn: e.target.value })}
                  placeholder="ಯೋಜನೆಯ ಹೆಸರು ಕನ್ನಡದಲ್ಲಿ"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">{t("category", language)} *</Label>
                <Input
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="Housing, Health, Agriculture, etc."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="descEn">{t("schemeDescription", language)} (English)</Label>
                <Textarea
                  id="descEn"
                  value={formData.descEn}
                  onChange={(e) => setFormData({ ...formData, descEn: e.target.value })}
                  placeholder="Description in English"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="descHi">{t("schemeDescription", language)} (हिंदी)</Label>
                <Textarea
                  id="descHi"
                  value={formData.descHi}
                  onChange={(e) => setFormData({ ...formData, descHi: e.target.value })}
                  placeholder="विवरण हिंदी में"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="descKn">{t("schemeDescription", language)} (ಕನ್ನಡ)</Label>
                <Textarea
                  id="descKn"
                  value={formData.descKn}
                  onChange={(e) => setFormData({ ...formData, descKn: e.target.value })}
                  placeholder="ವಿವರಣೆ ಕನ್ನಡದಲ್ಲಿ"
                  rows={3}
                />
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  {t("cancel", language)}
                </Button>
                <Button onClick={handleSave}>
                  {t("save", language)}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Info Alert */}
      <Card className="border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/20">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                {language === 'en' ? 'Demo Admin Panel' :
                 language === 'hi' ? 'डेमो एडमिन पैनल' :
                 'ಡೆಮೊ ಅಡ್ಮಿನ್ ಪ್ಯಾನೆಲ್'}
              </p>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                {language === 'en' ? 'This is a demo admin panel. Changes are stored locally and will reset on page refresh. In production, this would connect to a database.' :
                 language === 'hi' ? 'यह एक डेमो एडमिन पैनल है। परिवर्तन स्थानीय रूप से संग्रहीत होते हैं और पेज रीफ्रेश पर रीसेट हो जाएंगे। उत्पादन में, यह एक डेटाबेस से जुड़ा होगा।' :
                 'ಇದು ಡೆಮೊ ಅಡ್ಮಿನ್ ಪ್ಯಾನೆಲ್ ಆಗಿದೆ. ಬದಲಾವಣೆಗಳನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಪುಟ ರಿಫ್ರೆಶ್ ಮಾಡಿದಾಗ ಮರುಹೊಂದಿಸಲಾಗುತ್ತದೆ. ಉತ್ಪಾದನೆಯಲ್ಲಿ, ಇದು ಡೇಟಾಬೇಸ್‌ಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ.'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Schemes Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'All Schemes' : language === 'hi' ? 'सभी योजनाएं' : 'ಎಲ್ಲಾ ಯೋಜನೆಗಳು'}
          </CardTitle>
          <CardDescription>
            {language === 'en' ? `Total: ${localSchemes.length} schemes` :
             language === 'hi' ? `कुल: ${localSchemes.length} योजनाएं` :
             `ಒಟ್ಟು: ${localSchemes.length} ಯೋಜನೆಗಳು`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("schemeName", language)}</TableHead>
                  <TableHead>{t("category", language)}</TableHead>
                  <TableHead className="text-right">
                    {language === 'en' ? 'Actions' : language === 'hi' ? 'क्रियाएं' : 'ಕ್ರಿಯೆಗಳು'}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {localSchemes.map((scheme) => (
                  <TableRow key={scheme.id}>
                    <TableCell className="font-medium">{scheme.name[language]}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{scheme.category}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(scheme)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(scheme.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
