import React, { useEffect, useState } from 'react';
import { X, Sparkles, Clock, AlertCircle, Link as LinkIcon, BookOpen, Lightbulb } from 'lucide-react';
import { useHelp } from '../../contexts/HelpContext';
import { Link } from 'react-router-dom';

export default function HelpDrawer() {
  const { isOpen, activeTopic, closeHelp } = useHelp();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => setMounted(false), 300);
      document.body.style.overflow = 'unset';
      return () => clearTimeout(timer);
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!mounted || !activeTopic) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[100] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}
        onClick={closeHelp}
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 bottom-0 z-[101] w-full max-w-md shadow-2xl transition-transform duration-300 transform flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          background: 'rgba(15, 15, 15, 0.95)',
          backdropFilter: 'blur(20px)',
          borderLeft: '1px solid var(--color-border)',
        }}
      >
        {/* Header */}
        <div 
          className="flex items-center justify-between p-6 border-b"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)]">
              <BookOpen size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
                {activeTopic.title}
              </h2>
              <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                Contextual Help
              </p>
            </div>
          </div>
          <button
            onClick={closeHelp}
            className="p-2 rounded-full hover:bg-white/5 transition-colors"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
          
          {/* 1. What is this? & 2. Why does it matter? */}
          <section className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold mb-2 flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
                What is this?
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {activeTopic.whatIsThis}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-2 flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
                Why does it matter?
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {activeTopic.whyDoesItMatter}
              </p>
            </div>
          </section>

          {/* 6. AI Insight (Highlighted early for impact) */}
          <section 
            className="p-4 rounded-xl border relative overflow-hidden"
            style={{ 
              background: 'var(--color-bg-card)', 
              borderColor: 'var(--color-accent-violet)/30'
            }}
          >
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <Sparkles size={48} />
            </div>
            <h3 className="text-sm font-bold mb-2 flex items-center gap-2" style={{ color: 'var(--color-accent-violet)' }}>
              <Sparkles size={16} /> AI Insight
            </h3>
            <p className="text-sm leading-relaxed relative z-10" style={{ color: 'var(--color-text-primary)' }}>
              {activeTopic.aiInsight}
            </p>
          </section>

          {/* 3. How is it calculated? */}
          <section>
            <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-primary)' }}>
              How is it calculated?
            </h3>
            <div className="space-y-2">
              {activeTopic.howIsItCalculated.map((factor, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm p-2 rounded-lg bg-white/5">
                  <span style={{ color: 'var(--color-text-secondary)' }}>{factor.factor}</span>
                  {factor.weight && (
                    <span className="font-bold font-mono" style={{ color: 'var(--color-accent-teal)' }}>
                      {factor.weight}%
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 4. How should I use it? */}
          <section>
            <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--color-text-primary)' }}>
              How should I use it?
            </h3>
            <div className="border rounded-lg overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
              {activeTopic.howShouldIUseIt.map((rule, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col sm:flex-row sm:items-center gap-2 p-3 ${idx !== 0 ? 'border-t' : ''}`}
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  <span className="text-xs font-bold w-1/3" style={{ color: 'var(--color-text-primary)' }}>
                    {rule.condition}
                  </span>
                  <span className="text-xs w-2/3" style={{ color: 'var(--color-text-secondary)' }}>
                    {rule.action}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 5. What affects this value? */}
          <section>
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
              <AlertCircle size={16} className="text-orange-400" /> What affects this value?
            </h3>
            <ul className="list-disc list-inside space-y-1.5">
              {activeTopic.whatAffectsThisValue.map((item, idx) => (
                <li key={idx} className="text-sm text-[var(--color-text-secondary)]">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* 7. Recommended Actions */}
          {activeTopic.recommendedActions.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
                <Lightbulb size={16} className="text-yellow-400" /> Recommended Actions
              </h3>
              <div className="space-y-2">
                {activeTopic.recommendedActions.map((action, idx) => (
                  <div key={idx} className="flex items-start gap-2 p-3 rounded-lg bg-white/5 border border-white/5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-teal)] mt-1.5 shrink-0" />
                    <span className="text-sm text-[var(--color-text-secondary)]">{action}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 9. Example */}
          <section className="p-4 rounded-xl bg-white/5 border border-white/5">
            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
              Real-world Example
            </h3>
            <p className="text-sm whitespace-pre-wrap leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              {activeTopic.example}
            </p>
          </section>

          {/* 8. Related Features */}
          {activeTopic.relatedFeatures.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
                <LinkIcon size={16} /> Related Features
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeTopic.relatedFeatures.map((link, idx) => (
                  <Link
                    key={idx}
                    to={link.href}
                    onClick={closeHelp}
                    className="px-3 py-1.5 rounded-full text-xs font-medium border transition-colors hover:bg-white/5"
                    style={{ 
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-accent-teal)'
                    }}
                  >
                    {link.label} &rarr;
                  </Link>
                ))}
              </div>
            </section>
          )}
          
        </div>

        {/* 10. Footer / Last Updated */}
        <div 
          className="p-4 border-t flex items-center justify-between text-xs"
          style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}
        >
          <div className="flex items-center gap-2" style={{ color: 'var(--color-text-muted)' }}>
            <Clock size={14} />
            Last calculated: {new Date(activeTopic.lastUpdated).toLocaleDateString()}
          </div>
          <div className="font-mono" style={{ color: 'var(--color-success)' }}>
            Confidence: {activeTopic.confidence}%
          </div>
        </div>

      </div>
    </>
  );
}
