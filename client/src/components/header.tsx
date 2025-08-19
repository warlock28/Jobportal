import { Link, useLocation } from "wouter";
import { Briefcase, Settings } from "lucide-react";

export default function Header() {
  const [location] = useLocation();

  return (
    <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/">
                <h1 className="text-2xl font-bold text-primary cursor-pointer" data-testid="logo">
                  JobPortal Pro
                </h1>
              </Link>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link href="/">
              <button 
                className={`px-3 py-2 text-sm font-medium transition-colors flex items-center ${
                  location === "/" ? "text-primary" : "text-slate-700 hover:text-primary"
                }`}
                data-testid="nav-browse-jobs"
              >
                <Briefcase className="w-4 h-4 mr-2" />
                Browse Jobs
              </button>
            </Link>
            <Link href="/admin">
              <button 
                className={`px-3 py-2 text-sm font-medium transition-colors flex items-center ${
                  location === "/admin" ? "text-primary" : "text-slate-500 hover:text-primary"
                }`}
                data-testid="nav-admin-panel"
              >
                <Settings className="w-4 h-4 mr-2" />
                Admin Panel
              </button>
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors" data-testid="button-sign-in">
              <i className="fas fa-user mr-2"></i>Sign In
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
