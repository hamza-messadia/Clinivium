'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Search, Moon, Sun, LayoutDashboard, FileText, ListTree, 
  Activity, Stethoscope, Pill, Newspaper, CalendarDays, 
  BookOpen, Sparkles, Clock, Heart, Brain, Baby, Bone, 
  Droplets, Eye, Thermometer, Clipboard, Plus,
  Send, Info, Mail, ChevronRight, Download, Share2, 
  ShieldCheck, X, Loader2, Lock, FileWarning, Home,
  Facebook, Twitter, Linkedin, Star 
} from 'lucide-react';

// --- المكونات (Components) ---

// مكون الإعلانات
const AdPlaceholder = ({ type = 'horizontal', className = '' }) => {
  return (
    <div className={`flex flex-col items-center justify-center bg-slate-100/50 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden transition-all duration-500 ${className}`}>
      <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1 pt-2">Publicité</span>
      <div className={`w-full flex items-center justify-center text-slate-300 dark:text-slate-600 font-bold italic p-4 text-sm`}>
        {type === 'horizontal' ? 'Bannière Horizontale (728x90)' : type === 'sidebar' ? 'Bannière Verticale (300x600)' : 'Annonce Native'}
      </div>
    </div>
  );
};

// نافذة عرض التفاصيل (Modal)
const ResourceModal = ({ resource, isOpen, onClose, isFavorite, onToggleFavorite }) => {
  if (!isOpen || !resource) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-500" onClick={onClose}></div>
      <div className="relative bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl ring-1 ring-slate-900/5 overflow-hidden animate-in fade-in zoom-in-95 duration-300 transition-all duration-500">
        
        {/* رأس النافذة */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-start bg-slate-50/50 dark:bg-slate-800/50 transition-colors duration-500">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-lg bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 text-[10px] font-black uppercase tracking-wider transition-colors duration-500">
                Version {resource.version}
              </span>
              <span className="flex items-center gap-1 text-slate-400 text-xs font-bold transition-colors duration-500">
                <Clock size={12} /> {resource.time}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white leading-tight transition-colors duration-500">
              {resource.title}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-full text-slate-500 transition-all duration-300"
          >
            <X size={20} />
          </button>
        </div>

        {/* محتوى النافذة */}
        <div className="p-8">
          <div className="flex items-start gap-4 p-4 bg-teal-50 dark:bg-teal-900/20 rounded-2xl border border-teal-100 dark:border-teal-800/50 mb-6 transition-colors duration-500">
            <Info className="text-teal-600 shrink-0 mt-0.5" size={20} />
            <p className="text-sm text-teal-900 dark:text-teal-300 leading-relaxed font-medium transition-colors duration-500">
              Ce document est un résumé clinique destiné aux professionnels de santé. Veuillez vérifier les mises à jour avant application clinique.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500/50 transition-all duration-300 group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 transition-colors duration-500">
                  <FileText size={20} />
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white transition-colors duration-500">Télécharger le PDF</div>
                  <div className="text-xs text-slate-500 font-medium transition-colors duration-500">{resource.size} • PDF Standard</div>
                </div>
              </div>
              <Download size={20} className="text-slate-400 group-hover:text-teal-600 transition-colors duration-300" />
            </div>
          </div>
        </div>

        {/* تذييل النافذة */}
        <div className="p-6 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex justify-between gap-3 transition-colors duration-500">
           <button 
            onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(resource.id);
            }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all duration-300 text-sm ${
                isFavorite 
                ? 'bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/30' 
                : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
            {isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          </button>

          <div className="flex gap-3">
            <button onClick={onClose} className="px-5 py-2.5 rounded-xl font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 text-sm">
                Fermer
            </button>
            <button className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold shadow-lg shadow-teal-500/20 flex items-center gap-2 text-sm transition-transform active:scale-95 duration-300">
                <Share2 size={16} /> Partager
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// مكون الصفحات الثابتة (مثل من نحن، اتصل بنا)
const StaticPageContent = ({ title, icon: Icon, children }) => (
  <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-12 border border-slate-200 dark:border-slate-800 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500 transition-colors duration-500">
    <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-100 dark:border-slate-800 transition-colors duration-500">
      <div className="w-14 h-14 rounded-2xl bg-teal-50 dark:bg-teal-900/30 text-teal-600 flex items-center justify-center transition-colors duration-500">
        <Icon size={28} />
      </div>
      <h1 className="text-3xl font-black text-slate-900 dark:text-white transition-colors duration-500">{title}</h1>
    </div>
    <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-teal-600 transition-colors duration-500">
      {children}
    </div>
  </div>
);

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeSpecialty, setActiveSpecialty] = useState('all');
  const [visibleItems, setVisibleItems] = useState(8);
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);
  
  // --- منطق نظام المفضلة ---
  // تحميل المفضلة من التخزين المحلي عند البدء
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('clinivium_favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  // حفظ المفضلة في التخزين المحلي عند التغيير
  useEffect(() => {
    localStorage.setItem('clinivium_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(favId => favId !== id) 
        : [...prev, id]
    );
  };

  const searchRef = useRef(null);

  const logoUrl = "http://www.image-heberg.fr/files/17669817152199019983.png"; 

  // --- منطق التمرير السلس ---
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [activeTab]);

  // البيانات الوهمية (Mock Data)
  const allCards = useMemo(() => Array.from({ length: 48 }, (_, i) => ({
    id: i + 1,
    title: i % 3 === 0 
      ? `Protocole de traitement de l'arthrite aiguë ${i + 1}` 
      : i % 2 === 0 
      ? `Guide posologique pédiatrique - Edition ${i + 1}` 
      : `Critères de diagnostic : Infarctus et AVC ${i + 1}`,
    time: `${i + 1} jours`,
    size: "1.2 MB",
    version: "2024",
    specialty: ['cardio', 'neuro', 'pediatrie', 'ortho', 'internal', 'hemo'][i % 6],
    category: ['pdf', 'scores', 'protocols', 'medicaments'][i % 4]
  })), []);

  const mainCategories = [
    { id: 'dashboard', label: 'Tableau de bord', icon: <LayoutDashboard size={18} /> },
    { id: 'favorites', label: 'Favoris', icon: <Heart size={18} /> }, // تبويب المفضلة
    { id: 'pdf', label: 'Ressources PDF', icon: <FileText size={18} /> },
    { id: 'classifications', label: 'Classifications', icon: <ListTree size={18} /> },
    { id: 'scores', label: 'Scores Médicaux', icon: <Activity size={18} /> },
    { id: 'protocols', label: 'Protocoles - CAT', icon: <Stethoscope size={18} /> },
    { id: 'medicaments', label: 'Médicaments', icon: <Pill size={18} /> },
    { id: 'news', label: 'Actualités', icon: <Newspaper size={18} /> },
    { id: 'congres', label: 'Congrès', icon: <CalendarDays size={18} /> },
    { id: 'courses', label: 'Formations', icon: <BookOpen size={18} /> },
  ];

  const specialties = [
    { id: 'all', label: 'Tous', icon: <Sparkles size={22} /> },
    { id: 'cardio', label: 'Cardio', icon: <Heart size={22} /> },
    { id: 'neuro', label: 'Neuro', icon: <Brain size={22} /> },
    { id: 'pediatrie', label: 'Pédia', icon: <Baby size={22} /> },
    { id: 'ortho', label: 'Ortho', icon: <Bone size={22} /> },
    { id: 'internal', label: 'Interne', icon: <Clipboard size={22} /> },
    { id: 'hemo', label: 'Hémo', icon: <Droplets size={22} /> },
    { id: 'ophta', label: 'Ophta', icon: <Eye size={22} /> },
    { id: 'infectio', label: 'Infectio', icon: <Thermometer size={22} /> },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    return searchQuery.length > 0 
      ? allCards.filter(card => card.title.toLowerCase().includes(searchQuery.toLowerCase()))
      : [];
  }, [searchQuery, allCards]);

  const gridCards = useMemo(() => {
    return allCards.filter(card => {
      // فلترة المفضلة
      if (activeTab === 'favorites') {
        return favorites.includes(card.id);
      }
      
      const matchesSpecialty = activeSpecialty === 'all' || card.specialty === activeSpecialty;
      const matchesCategory = activeTab === 'dashboard' || card.category === activeTab;
      return matchesSpecialty && matchesCategory;
    });
  }, [allCards, activeSpecialty, activeTab, favorites]);

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleItems(prev => prev + 8);
      setIsLoadingMore(false);
    }, 800);
  };

  const handleOpenResource = (resource) => {
    setSelectedResource(resource);
  };

  const renderContent = () => {
    if (activeTab === 'privacy') {
      return (
        <StaticPageContent title="Politique de Confidentialité" icon={Lock}>
          <h3>1. Introduction</h3>
          <p>Bienvenue sur Clinivium. Nous respectons votre vie privée et nous nous engageons à protéger vos données personnelles. Cette politique de confidentialité vous informera sur la manière dont nous traitons vos données lorsque vous visitez notre site.</p>
          
          <h3>2. Les données que nous collectons</h3>
          <p>Nous pouvons collecter, utiliser, stocker et transférer différents types de données, y compris :</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Données d'identité (nom, prénom si vous créez un compte).</li>
            <li>Données de contact (adresse email).</li>
            <li>Données techniques (adresse IP, type de navigateur).</li>
          </ul>

          <h3>3. Utilisation des données</h3>
          <p>Nous utilisons vos données uniquement pour améliorer votre expérience utilisateur, gérer votre compte, et vous envoyer notre newsletter si vous y avez souscrit.</p>

          <h3>4. Cookies</h3>
          <p>Notre site utilise des cookies pour améliorer l'expérience utilisateur. Vous pouvez configurer votre navigateur pour refuser tous ou certains cookies.</p>
        </StaticPageContent>
      );
    }

    if (activeTab === 'terms') {
      return (
        <StaticPageContent title="Conditions d'Utilisation" icon={FileWarning}>
          <h3>1. Avertissement Médical Important</h3>
          <p className="font-bold text-red-500">Les informations fournies sur Clinivium sont destinées uniquement à des fins éducatives et informatives pour les professionnels de santé. Elles ne remplacent en aucun cas le jugement clinique d'un médecin qualifié.</p>
          
          <h3>2. Acceptation des conditions</h3>
          <p>En accédant à ce site web, vous acceptez d'être lié par les présentes conditions d'utilisation, toutes les lois et réglementations applicables.</p>

          <h3>3. Propriété intellectuelle</h3>
          <p>Le contenu publié sur ce site (textes, images, logos) est la propriété de Clinivium ou de ses concédants de licence et est protégé par le droit d'auteur.</p>

          <h3>4. Limitation de responsabilité</h3>
          <p>Clinivium ne saurait être tenu responsable des dommages directs ou indirects résultant de l'utilisation ou de l'impossibilité d'utiliser les documents présents sur le site.</p>
        </StaticPageContent>
      );
    }

    if (activeTab === 'about') {
      return (
        <StaticPageContent title="À Propos de Clinivium" icon={Info}>
          <p className="text-lg leading-relaxed transition-colors duration-500">
            <strong>Clinivium</strong> est une plateforme numérique innovante dédiée aux professionnels de santé. Notre mission est de centraliser et de simplifier l'accès aux connaissances médicales validées.
          </p>
          <div className="my-8 p-6 bg-teal-50 dark:bg-teal-900/20 rounded-2xl border-l-4 border-teal-500 transition-colors duration-500">
            <h4 className="text-teal-700 dark:text-teal-400 font-bold mb-2">Notre Mission</h4>
            <p className="m-0 text-slate-600 dark:text-slate-300 transition-colors duration-500">Fournir un accès rapide, fiable et gratuit aux protocoles, scores et classifications médicales pour améliorer la prise en charge des patients.</p>
          </div>
          <p className="transition-colors duration-500">Fondé par une équipe de médecins passionnés par l'éducation médicale et la technologie, Clinivium s'efforce de devenir la référence francophone pour l'aide à la décision clinique.</p>
        </StaticPageContent>
      );
    }

    if (activeTab === 'contact') {
      return (
        <StaticPageContent title="Contactez-nous" icon={Mail}>
          <p className="mb-8 transition-colors duration-500">Vous avez une question, une suggestion ou vous souhaitez contribuer ? N'hésitez pas à nous contacter.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl transition-colors duration-500">
                <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/50 text-teal-600 flex items-center justify-center rounded-full transition-colors duration-500">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase transition-colors duration-500">Email</div>
                  <div className="font-semibold transition-colors duration-500">contact@clinivium.com</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl transition-colors duration-500">
                <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/50 text-teal-600 flex items-center justify-center rounded-full transition-colors duration-500">
                  <Facebook size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase transition-colors duration-500">Réseaux Sociaux</div>
                  <div className="font-semibold transition-colors duration-500">@CliniviumMedical</div>
                </div>
              </div>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1 transition-colors duration-500">Votre Nom</label>
                <input type="text" className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 outline-none focus:ring-2 ring-teal-500 transition-all duration-500 dark:text-white" placeholder="Dr. ..." />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-1 transition-colors duration-500">Message</label>
                <textarea rows="4" className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 outline-none focus:ring-2 ring-teal-500 transition-all duration-500 dark:text-white" placeholder="Votre message..."></textarea>
              </div>
              <button className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl transition-all duration-300 shadow-lg shadow-teal-500/20 active:scale-[0.98]">
                Envoyer le message
              </button>
            </form>
          </div>
        </StaticPageContent>
      );
    }

    // Default: Render Grid and Filters
    return (
      <>
        {/* Specialty Filters */}
        {activeTab !== 'favorites' && (
            <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex-shrink-0 transition-colors duration-500">Spécialités</span>
                <div className="h-px w-full bg-slate-200 dark:bg-slate-800 transition-colors duration-500"></div>
            </div>
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-6 pt-2 px-1">
                {specialties.map((spec) => {
                const isActive = activeSpecialty === spec.id;
                return (
                    <button
                    key={spec.id}
                    onClick={() => { setActiveSpecialty(spec.id); setVisibleItems(8); }}
                    className={`group relative flex-shrink-0 w-24 h-28 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all duration-300 ease-out border ${
                        isActive 
                        ? 'bg-gradient-to-b from-teal-500 to-teal-700 border-teal-500 text-white shadow-xl shadow-teal-500/30 scale-105 -translate-y-1' 
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-teal-400 dark:hover:border-teal-500 hover:shadow-lg hover:-translate-y-1'
                    }`}
                    >
                    <div className={`p-2.5 rounded-full transition-all duration-300 ${
                        isActive 
                        ? 'bg-white/20 text-white' 
                        : 'bg-slate-50 dark:bg-slate-800 text-teal-600 dark:text-teal-400 group-hover:bg-teal-50 dark:group-hover:bg-teal-900/30'
                    }`}>
                        {spec.icon}
                    </div>
                    <span className={`text-[11px] font-bold tracking-wide transition-colors ${
                        isActive ? 'text-white' : 'text-slate-600 dark:text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400'
                    }`}>
                        {spec.label}
                    </span>
                    
                    {/* Active Indicator at bottom */}
                    {isActive && (
                        <div className="absolute bottom-2 w-1 h-1 bg-white rounded-full opacity-50"></div>
                    )}
                    </button>
                );
                })}
            </div>
            </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <h3 className="font-black text-xl flex items-center gap-2 transition-colors duration-500">
            <span className="w-2 h-8 bg-teal-600 rounded-full transition-colors duration-500"></span>
            {mainCategories.find(c => c.id === activeTab)?.label}
            <span className="ml-2 text-sm text-slate-400 font-normal transition-colors duration-500">
              ({gridCards.length} résultats)
            </span>
          </h3>
        </div>

        {/* Grid Content */}
        {gridCards.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {gridCards.slice(0, visibleItems).map((card, index) => {
                const isFavorite = favorites.includes(card.id);
                return (
                <React.Fragment key={card.id}>
                  {index === 4 && (
                    <div className="col-span-1 sm:col-span-2">
                      <AdPlaceholder className="h-32 mb-4" />
                    </div>
                  )}
                  
                  <div 
                    className="group relative bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:shadow-teal-500/10 hover:border-teal-500/50 transition-all duration-500 overflow-hidden flex flex-col justify-between h-full"
                  >
                    {/* Hover Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-teal-50/50 dark:to-teal-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        {/* Category Icon with bg */}
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 text-teal-600 dark:text-teal-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-teal-50 dark:group-hover:bg-teal-900/30 transition-all duration-500">
                          {mainCategories.find(c => c.id === card.category)?.icon}
                        </div>
                        
                        {/* Favorites Button */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorite(card.id);
                            }}
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                                isFavorite 
                                ? 'bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-900/20' 
                                : 'bg-transparent text-slate-300 hover:bg-slate-50 hover:text-red-400 dark:hover:bg-slate-800'
                            }`}
                            title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                        >
                            <Heart size={20} fill={isFavorite ? "currentColor" : "none"} className={`transition-transform duration-300 ${isFavorite ? 'scale-110' : ''}`} />
                        </button>
                      </div>
                      
                      {/* Title */}
                      <h4 className="text-lg font-bold mb-3 leading-snug text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors duration-300 line-clamp-2 min-h-[3.5rem]">
                        {card.title}
                      </h4>

                      {/* Specialty Tag */}
                      <div className="flex items-center gap-2 mb-6">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                              {specialties.find(s => s.id === card.specialty)?.icon && React.cloneElement(specialties.find(s => s.id === card.specialty).icon, { size: 12 })}
                              {specialties.find(s => s.id === card.specialty)?.label || 'Général'}
                          </span>
                      </div>
                    </div>

                    {/* Footer Section */}
                    <div className="relative z-10 mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-slate-400 text-xs font-bold">
                        <Clock size={14} />
                        <span>{card.time}</span>
                      </div>
                      
                      <button 
                        onClick={() => handleOpenResource(card)}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-xs font-black hover:bg-teal-600 dark:hover:bg-teal-500 hover:text-white dark:hover:text-white transition-all duration-300 shadow-lg shadow-slate-200/50 dark:shadow-none hover:shadow-teal-500/30 transform active:scale-95"
                      >
                        <span>Ouvrir</span>
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </React.Fragment>
              );})}
            </div>
            
            {/* Load More Button */}
            {visibleItems < gridCards.length && (
              <div className="mt-12 text-center">
                <button 
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="group relative inline-flex items-center gap-2 px-8 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:border-teal-600 dark:hover:border-teal-400 transition-all duration-500 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoadingMore ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                  )}
                  <span>{isLoadingMore ? 'Chargement...' : 'Voir plus de résultats'}</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 transition-colors duration-500">
            <LayoutDashboard size={40} className="mx-auto text-slate-400 mb-4" />
            <p className="text-slate-500 text-sm transition-colors duration-500">
                {activeTab === 'favorites' ? 'Vous n\'avez aucun favori pour le moment.' : 'Aucune ressource disponible.'}
            </p>
            {activeTab !== 'favorites' && (
                <button onClick={() => { setActiveTab('dashboard'); setActiveSpecialty('all'); }} className="mt-4 text-teal-600 font-bold text-sm hover:underline">
                Réinitialiser les filtres
                </button>
            )}
          </div>
        )}
      </>
    );
  };

  return (
    <div className={`${darkMode ? 'dark' : ''} min-h-screen font-sans antialiased`} dir="ltr">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        
        /* CSS عالمي للانتقال السلس (Global Smooth Transition) */
        *, *::before, *::after {
          transition-property: background-color, border-color, color, fill, stroke, opacity, box-shadow, transform, filter;
          transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
          transition-duration: 500ms;
        }
      `}</style>

      <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-500">
        
        {/* Navigation */}
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-all duration-500">
          <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div 
                className="flex items-center cursor-pointer group"
                onClick={() => { setActiveTab('dashboard'); setActiveSpecialty('all'); }}
              >
                {/* Header Logo with Smooth Dark Mode Transition */}
                <img 
                  src={logoUrl}
                  alt="Clinivium Logo" 
                  className={`h-10 md:h-14 w-auto object-contain transition-all duration-500 hover:scale-105 ${darkMode ? 'brightness-0 invert opacity-90' : ''}`}
                  onError={(e) => { e.target.src = "https://via.placeholder.com/180x50?text=CLINIVIUM"; }}
                />
              </div>

              <div className="hidden lg:flex items-center gap-6 border-l border-slate-200 dark:border-slate-800 pl-6 transition-all duration-500">
                {/* Home Button */}
                <button 
                  onClick={() => { setActiveTab('dashboard'); setActiveSpecialty('all'); }}
                  className={`flex items-center gap-2 text-sm font-bold transition-all duration-500 ${activeTab === 'dashboard' ? 'text-teal-600' : 'text-slate-500 dark:text-slate-400 hover:text-teal-600'}`}
                >
                  <Home size={16} />
                  <span>Accueil</span>
                </button>
                {/* Contact Button */}
                <button 
                  onClick={() => setActiveTab('contact')}
                  className={`flex items-center gap-2 text-sm font-bold transition-all duration-500 ${activeTab === 'contact' ? 'text-teal-600' : 'text-slate-500 dark:text-slate-400 hover:text-teal-600'}`}
                >
                  <Mail size={16} />
                  <span>Contact</span>
                </button>
                {/* About Button */}
                <button 
                  onClick={() => setActiveTab('about')}
                  className={`flex items-center gap-2 text-sm font-bold transition-all duration-500 ${activeTab === 'about' ? 'text-teal-600' : 'text-slate-500 dark:text-slate-400 hover:text-teal-600'}`}
                >
                  <Info size={16} />
                  <span>À propos</span>
                </button>

                {/* Social Icons in Header */}
                <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
                    <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Facebook size={18} /></a>
                    <a href="#" className="text-slate-400 hover:text-sky-500 transition-colors"><Twitter size={18} /></a>
                    <a href="#" className="text-slate-400 hover:text-blue-700 transition-colors"><Linkedin size={18} /></a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
              {/* زر الوضع الليلي الاحترافي الجديد */}
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`relative w-16 h-8 rounded-full p-1 transition-colors duration-500 ease-in-out focus:outline-none focus:ring-2 focus:ring-teal-500/30 ${
                  darkMode ? 'bg-slate-700' : 'bg-slate-200'
                }`}
                aria-label="Toggle Dark Mode"
              >
                {/* خلفية المسار مع الأيقونات الثابتة */}
                <div className={`absolute inset-0 flex items-center justify-between px-2`}>
                   <Sun size={14} className={`text-slate-400 ${darkMode ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`} />
                   <Moon size={14} className={`text-slate-400 ${darkMode ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`} />
                </div>
                
                {/* الكرة المتحركة مع الأيقونة النشطة */}
                <div 
                  className={`relative w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-500 flex items-center justify-center z-10 ${
                    darkMode ? 'translate-x-8' : 'translate-x-0'
                  }`}
                >
                  {darkMode ? (
                    <Moon size={12} className="text-slate-900 fill-slate-900" />
                  ) : (
                    <Sun size={12} className="text-amber-500 fill-amber-500" />
                  )}
                </div>
              </button>

              <button className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-sm shadow-xl shadow-teal-500/20 active:scale-95 transition-all duration-300">
                <Send size={16} />
                <span className="hidden sm:inline">Contribuer</span>
              </button>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
          
          {/* Hero Section */}
          {activeTab === 'dashboard' && (
            <div className="relative text-center mb-8 py-10 overflow-visible rounded-[3rem]">
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-teal-500/10 blur-[100px] -z-10 animate-float transition-all duration-500"></div>
              <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyan-500/10 blur-[100px] -z-10 animate-float transition-all duration-500" style={{ animationDelay: '2s' }}></div>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 border border-teal-100 dark:border-teal-800/50 mb-6 group cursor-default transition-all duration-500">
                <ShieldCheck size={16} className="group-hover:scale-110 transition-transform" />
                <span className="text-xs font-black uppercase tracking-wider">Référentiel Médical Certifié</span>
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.1] tracking-tight transition-colors duration-500 dark:text-white">
                L'excellence médicale <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500">
                  à portée de clic
                </span>
              </h1>
              
              <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400 text-lg md:text-xl font-medium mb-10 leading-relaxed transition-colors duration-500">
                Accédez instantanément aux derniers protocoles, scores et guides thérapeutiques validés par les experts.
              </p>

              {/* Search Component */}
              <div className="max-w-2xl mx-auto relative z-[100]" ref={searchRef}>
                <div className="group relative z-20">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-[1.5rem] blur opacity-15 group-focus-within:opacity-40 transition duration-500"></div>
                  <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-[1.25rem] border border-slate-200 dark:border-slate-800 p-1.5 shadow-2xl shadow-teal-500/10 transition-all duration-500">
                    <div className="pl-5 text-slate-400 group-focus-within:text-teal-500 transition-colors">
                      <Search size={24} />
                    </div>
                    <input 
                      type="text" 
                      value={searchQuery}
                      onFocus={() => setShowResults(true)}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setShowResults(true);
                      }}
                      placeholder="Rechercher un protocole, médicament, score..."
                      className="w-full bg-transparent border-none focus:ring-0 text-lg py-3.5 px-3 outline-none dark:text-white font-semibold placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-colors duration-500"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      >
                        <X size={18} />
                      </button>
                    )}
                  </div>
                </div>

                {showResults && searchQuery.length > 0 && (
                  <div className="absolute top-[calc(100%+12px)] left-0 right-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] overflow-hidden z-[110] max-h-[480px] flex flex-col ring-4 ring-slate-900/5 dark:ring-white/5 animate-in fade-in zoom-in-95 duration-200 transition-all duration-500">
                    <div className="p-4 bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 flex justify-between items-center transition-colors duration-500">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse"></div>
                        <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] transition-colors duration-500">
                          RÉSULTATS FILTRÉS ({searchResults.length})
                        </span>
                      </div>
                      <button onClick={() => setShowResults(false)} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                        <X size={14} />
                      </button>
                    </div>
                    
                    <div className="overflow-y-auto no-scrollbar py-2">
                      {searchResults.length > 0 ? (
                        <div className="px-2 space-y-1">
                          {searchResults.map((result) => (
                            <div 
                              key={result.id}
                              onClick={() => {
                                  handleOpenResource(result);
                                  setShowResults(false);
                              }}
                              className="flex items-center gap-4 p-3.5 rounded-2xl hover:bg-teal-50 dark:hover:bg-teal-900/20 cursor-pointer transition-all duration-300 group border border-transparent hover:border-teal-500/20"
                            >
                              <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 shadow-sm text-teal-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-all duration-500">
                                {mainCategories.find(c => c.id === result.category)?.icon || <FileText size={20} />}
                              </div>
                              <div className="flex-1 min-w-0 text-left">
                                <h5 className="text-[15px] font-bold truncate group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors duration-500 dark:text-white">
                                  {result.title}
                                </h5>
                                <div className="flex items-center gap-3 mt-1.5">
                                  <span className="text-[9px] font-black px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-900 text-teal-600 dark:text-teal-400 uppercase tracking-tighter transition-colors duration-500">
                                    {specialties.find(s => s.id === result.specialty)?.label}
                                  </span>
                                </div>
                              </div>
                              <ChevronRight size={16} className="text-teal-500" />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="p-12 text-center text-slate-400 font-bold transition-colors duration-500">Aucun résultat</div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="max-w-4xl mx-auto mb-16 transition-all duration-500">
            <AdPlaceholder className="h-28" />
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 shrink-0">
              <div className="lg:sticky lg:top-28 space-y-8">
                <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible no-scrollbar gap-2 lg:gap-1.5 p-1 lg:p-0 transition-all duration-500">
                  <h2 className="hidden lg:block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 pl-2 transition-colors duration-500">Menu Principal</h2>
                  {mainCategories.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => { setActiveTab(item.id); setVisibleItems(8); }}
                      className={`flex-shrink-0 lg:w-full flex items-center gap-3 p-2.5 lg:p-3 rounded-xl lg:rounded-2xl transition-all duration-500 whitespace-nowrap ${
                        activeTab === item.id 
                        ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/20' 
                        : 'bg-white lg:bg-transparent dark:bg-slate-900 lg:dark:bg-transparent border lg:border-transparent border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg ${activeTab === item.id ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'} transition-all duration-500`}>
                        {item.icon}
                      </div>
                      <span className="text-sm font-bold transition-colors duration-500">{item.label}</span>
                    </button>
                  ))}
                </div>
                <div className="hidden lg:block transition-all duration-500">
                  <AdPlaceholder type="sidebar" className="h-[400px] w-full" />
                </div>
              </div>
            </aside>

            <section className="flex-1 min-w-0 transition-all duration-500">
              {renderContent()}
            </section>
          </div>
        </main>

        <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 transition-all duration-500">
           <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 text-left transition-all duration-500">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <img 
                      src={logoUrl} 
                      alt="Footer Logo" 
                      className={`h-10 w-auto transition-all duration-500 ${darkMode ? 'brightness-0 invert opacity-90' : ''}`}
                      onError={(e) => { e.target.src = "https://via.placeholder.com/150x40?text=CLINIVIUM"; }}
                    />
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium transition-colors duration-500">
                    La plateforme de référence pour les professionnels de santé.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-widest mb-6 text-slate-900 dark:text-white transition-colors duration-500">Ressources</h4>
                  <ul className="space-y-4 text-sm font-semibold text-slate-500 transition-all duration-500">
                    <li onClick={() => setActiveTab('protocols')} className="hover:text-teal-600 cursor-pointer transition-colors duration-500">Protocoles</li>
                    <li onClick={() => setActiveTab('scores')} className="hover:text-teal-600 cursor-pointer transition-colors duration-500">Scores</li>
                    <li onClick={() => setActiveTab('news')} className="hover:text-teal-600 cursor-pointer transition-colors duration-500">Actualités</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-widest mb-6 text-slate-900 dark:text-white transition-colors duration-500">Légal & Support</h4>
                  <ul className="space-y-4 text-sm font-semibold text-slate-500 transition-all duration-500">
                    <li onClick={() => setActiveTab('about')} className="hover:text-teal-600 cursor-pointer transition-colors duration-500">À propos</li>
                    <li onClick={() => setActiveTab('contact')} className="hover:text-teal-600 cursor-pointer transition-colors duration-500">Contact</li>
                    <li onClick={() => setActiveTab('privacy')} className="hover:text-teal-600 cursor-pointer transition-colors duration-500">Politique de confidentialité</li>
                    <li onClick={() => setActiveTab('terms')} className="hover:text-teal-600 cursor-pointer transition-colors duration-500">Conditions d'utilisation</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-widest mb-6 text-slate-900 dark:text-white transition-colors duration-500">Newsletter</h4>
                  <div className="relative">
                    <input type="email" placeholder="votre@email.com" className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl py-3 px-4 text-xs font-bold focus:ring-2 ring-teal-500 outline-none transition-all duration-500 dark:text-white" />
                    <button className="absolute right-1 top-1 bottom-1 px-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors duration-300"><Send size={14} /></button>
                  </div>
                </div>
              </div>
              <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center transition-all duration-500">
                <p className="text-xs font-black text-slate-500 tracking-tight transition-colors duration-500">© 2024 CLINIVIUM. TOUS DROITS RÉSERVÉS.</p>
              </div>
           </div>
        </footer>
        
        {/* Render Modal */}
        <ResourceModal 
            resource={selectedResource} 
            isOpen={!!selectedResource} 
            onClose={() => setSelectedResource(null)} 
            isFavorite={selectedResource ? favorites.includes(selectedResource.id) : false}
            onToggleFavorite={toggleFavorite}
        />
        
      </div>
    </div>
  );
};

export default App;
