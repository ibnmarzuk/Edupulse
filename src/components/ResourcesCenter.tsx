import { useState } from 'react';
import { FileText, Download, Search, FileDown, BookOpen, Layers, Award, Sparkles } from 'lucide-react';
import { ResourceItem } from '../types';
import { INITIAL_RESOURCES } from '../data';

export default function ResourcesCenter() {
  const [items, setItems] = useState<ResourceItem[]>(INITIAL_RESOURCES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');

  // Increment download list
  const handleDownloadTrigger = (id: string, title: string) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, downloads: item.downloads + 1 } : item
      )
    );
    alert(`File Download Triggered successfully: ${title}. Preparing assets...`);
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'All' || item.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div id="resource-library-center" className="max-w-4xl mx-auto p-2 space-y-6 scroll-mt-20">
      
      {/* Search HUD */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-lg flex flex-col md:flex-row gap-4 justify-between items-center">
        <h1 className="font-heading font-extrabold text-sm sm:text-base text-gray-900 uppercase tracking-widest font-mono flex items-center gap-1.5 shrink-0">
          📚 Library Resource Center
        </h1>
        
        {/* Search bar */}
        <div className="relative w-full md:max-w-md">
          <input
            id="resource-search-input"
            type="text"
            placeholder="Search notes, folders, past questions, ebooks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs font-sans pl-10 pr-4 py-2.5 rounded-lg border bg-gray-50 focus:bg-white border-gray-200 focus:ring-1 focus:ring-primary outline-hidden"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* Type buttons filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {['All', 'E-book', 'Note', 'Past Question', 'Template', 'Research'].map((type) => (
          <button
            key={type}
            id={`tab-resource-cat-${type.replace(/\s+/g, '-')}`}
            type="button"
            onClick={() => setSelectedType(type)}
            className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
              selectedType === type
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'bg-white hover:bg-gray-50 text-gray-600 border border-gray-200'
            }`}
          >
            {type === 'All' ? '📑 All Assets' : type}
          </button>
        ))}
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredItems.length === 0 ? (
          <div className="col-span-full py-12 text-center text-gray-400 text-xs font-sans">
            No matching resources found. Clear some search keys!
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              id={`resource-item-${item.id}`}
              className="bg-white border rounded-xl p-4 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between items-start border-gray-100"
            >
              <div className="space-y-2 w-full">
                <div className="flex justify-between items-start gap-2">
                  <span className={`font-mono text-[9px] font-bold px-1.5 py-0.5 rounded ${
                    item.type === 'Past Question' ? 'bg-primary/10 text-primary' :
                    item.type === 'E-book' ? 'bg-emerald-50 text-emerald-800' :
                    'bg-amber-50 text-amber-800'
                  }`}>
                    {item.type}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">{item.fileSize}</span>
                </div>
                
                <h3 className="font-heading font-bold text-xs sm:text-sm text-gray-950 tracking-tight leading-snug">
                  {item.title}
                </h3>
                
                <p className="text-[10px] text-gray-500 font-sans">
                  Subject: {item.subject} {item.examType && `| Exam Node: ${item.examType}`}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 w-full mt-4 flex items-center justify-between text-[10px] font-mono text-gray-400">
                <span>{item.downloads} downloads</span>
                
                <button
                  id={`btn-download-resource-${item.id}`}
                  type="button"
                  onClick={() => handleDownloadTrigger(item.id, item.title)}
                  className="bg-primary hover:bg-slate-900 text-white font-bold p-1.5 rounded-lg flex items-center gap-1 transition-all"
                >
                  <FileDown className="w-3.5 h-3.5" /> Download
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
