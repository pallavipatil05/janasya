import { Outlet, Link, useLocation } from "react-router";
import { useTheme } from "next-themes";
import { useAppStore } from "../store/app-store";
import { t } from "../utils/translations";
import { Button } from "./ui/button";
import { 
  Home, 
  MessageCircle, 
  FileText, 
  CheckCircle, 
  FormInput, 
  Settings as SettingsIcon,
  Shield,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

export function Layout() {
  const location = useLocation();
  const { theme } = useTheme();
  const { language, fontSize, highContrast } = useAppStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: t("home", language), icon: Home },
    { path: "/chat", label: t("chat", language), icon: MessageCircle },
    { path: "/schemes", label: t("schemes", language), icon: FileText },
    { path: "/eligibility", label: t("eligibility", language), icon: CheckCircle },
    { path: "/form-assistant", label: t("formAssistant", language), icon: FormInput },
    { path: "/admin", label: t("admin", language), icon: Shield },
    { path: "/settings", label: t("settings", language), icon: SettingsIcon },
  ];

  const fontSizeClass = {
    normal: "text-base",
    large: "text-lg",
    "extra-large": "text-xl"
  }[fontSize];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <div className={`min-h-screen ${fontSizeClass} ${highContrast ? 'contrast-150' : ''}`}>
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t("appName", language)}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      className="gap-2"
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path} className="block">
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      className="w-full justify-start gap-2"
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  </Link>
                );
              })}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t mt-auto">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>{t("appName", language)} - {t("tagline", language)}</p>
            
          </div>
        </div>
      </footer>
    </div>
  );
}
