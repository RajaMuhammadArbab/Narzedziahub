'use client';

import { useState } from 'react';
import { Download, Plus, Trash2 } from 'lucide-react';
import { generateCvPdf, type CvEducationItem, type CvExperienceItem } from '@/lib/pdf';

export function CvMakerTool() {
  const [fullName, setFullName] = useState('Anna Nowak');
  const [jobTitle, setJobTitle] = useState('Specjalistka ds. marketingu cyfrowego');
  const [email, setEmail] = useState('anna.nowak@example.pl');
  const [phone, setPhone] = useState('+48 600 123 456');
  const [city, setCity] = useState('Warszawa');
  const [links, setLinks] = useState('linkedin.com/in/annanowak');
  const [summary, setSummary] = useState(
    'Specjalistka z 4-letnim doświadczeniem w prowadzeniu kampanii performance oraz content marketingu. Skutecznie łączę analizę danych z tworzeniem angażujących treści.'
  );

  const [experience, setExperience] = useState<CvExperienceItem[]>([
    {
      id: 'exp-1',
      role: 'Digital Marketing Specialist',
      company: 'Agencja Kreatywna XYZ Sp. z o.o.',
      period: '03.2024 – obecnie',
      description:
        '• Prowadzenie kampanii Google Ads i Meta Ads dla 12 klientów z branży e-commerce.\n• Optymalizacja stron docelowych i wzrost współczynnika konwersji o 24%.',
    },
  ]);

  const [education, setEducation] = useState<CvEducationItem[]>([
    {
      id: 'edu-1',
      school: 'Szkoła Główna Handlowa w Warszawie',
      degree: 'Magister – E-biznes i marketing',
      period: '2019 – 2024',
    },
  ]);

  const [skills, setSkills] = useState(
    'Google Ads, Google Analytics 4, SEO, Copywriting, Canva, Excel, Podstawy HTML/CSS'
  );
  const [languages, setLanguages] = useState('Polski (ojczysty), Angielski (C1 – zaawansowany)');
  const [rodoClause, setRodoClause] = useState(
    'Wyrażam zgodę na przetwarzanie moich danych osobowych dla potrzeb niezbędnych do realizacji procesu rekrutacji zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO).'
  );

  const [downloading, setDownloading] = useState(false);

  const addExperience = () => {
    setExperience((prev) => [
      ...prev,
      { id: String(Date.now()), role: '', company: '', period: '', description: '' },
    ]);
  };

  const addEducation = () => {
    setEducation((prev) => [
      ...prev,
      { id: String(Date.now()), school: '', degree: '', period: '' },
    ]);
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await generateCvPdf({
        fullName,
        jobTitle,
        email,
        phone,
        city,
        links,
        summary,
        experience,
        education,
        skills,
        languages,
        rodoClause,
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Formularz CV */}
      <div className="space-y-6 lg:col-span-6">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="cv-name" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Imię i nazwisko
            </label>
            <input
              id="cv-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="cv-title" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Stanowisko / nagłówek
            </label>
            <input
              id="cv-title"
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="cv-email" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              E-mail
            </label>
            <input
              id="cv-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="cv-phone" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Telefon
            </label>
            <input
              id="cv-phone"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="cv-city" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Miasto
            </label>
            <input
              id="cv-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="cv-links" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              LinkedIn / Portfolio
            </label>
            <input
              id="cv-links"
              type="text"
              value={links}
              onChange={(e) => setLinks(e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        <div>
          <label htmlFor="cv-summary" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Podsumowanie zawodowe
          </label>
          <textarea
            id="cv-summary"
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="input-field"
          />
        </div>

        {/* Doświadczenie */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
              Doświadczenie zawodowe
            </h2>
            <button type="button" onClick={addExperience} className="btn-secondary px-3 py-1.5 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Dodaj
            </button>
          </div>
          {experience.map((exp) => (
            <div
              key={exp.id}
              className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  placeholder="Stanowisko"
                  value={exp.role}
                  onChange={(e) =>
                    setExperience((prev) =>
                      prev.map((x) => (x.id === exp.id ? { ...x, role: e.target.value } : x))
                    )
                  }
                  className="input-field"
                />
                <button
                  type="button"
                  aria-label="Usuń doświadczenie"
                  onClick={() => setExperience((prev) => prev.filter((x) => x.id !== exp.id))}
                  className="rounded-lg p-2 text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Nazwa firmy"
                  value={exp.company}
                  onChange={(e) =>
                    setExperience((prev) =>
                      prev.map((x) => (x.id === exp.id ? { ...x, company: e.target.value } : x))
                    )
                  }
                  className="input-field"
                />
                <input
                  type="text"
                  placeholder="Okres (np. 2022 – obecnie)"
                  value={exp.period}
                  onChange={(e) =>
                    setExperience((prev) =>
                      prev.map((x) => (x.id === exp.id ? { ...x, period: e.target.value } : x))
                    )
                  }
                  className="input-field"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Zakres obowiązków i osiągnięcia"
                value={exp.description}
                onChange={(e) =>
                  setExperience((prev) =>
                    prev.map((x) => (x.id === exp.id ? { ...x, description: e.target.value } : x))
                  )
                }
                className="input-field"
              />
            </div>
          ))}
        </div>

        {/* Wykształcenie */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
              Wykształcenie
            </h2>
            <button type="button" onClick={addEducation} className="btn-secondary px-3 py-1.5 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Dodaj
            </button>
          </div>
          {education.map((edu) => (
            <div
              key={edu.id}
              className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  placeholder="Nazwa uczelni lub szkoły"
                  value={edu.school}
                  onChange={(e) =>
                    setEducation((prev) =>
                      prev.map((x) => (x.id === edu.id ? { ...x, school: e.target.value } : x))
                    )
                  }
                  className="input-field"
                />
                <button
                  type="button"
                  aria-label="Usuń wykształcenie"
                  onClick={() => setEducation((prev) => prev.filter((x) => x.id !== edu.id))}
                  className="rounded-lg p-2 text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Kierunek i tytuł"
                  value={edu.degree}
                  onChange={(e) =>
                    setEducation((prev) =>
                      prev.map((x) => (x.id === edu.id ? { ...x, degree: e.target.value } : x))
                    )
                  }
                  className="input-field"
                />
                <input
                  type="text"
                  placeholder="Lata nauki (np. 2019 – 2024)"
                  value={edu.period}
                  onChange={(e) =>
                    setEducation((prev) =>
                      prev.map((x) => (x.id === edu.id ? { ...x, period: e.target.value } : x))
                    )
                  }
                  className="input-field"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3">
          <div>
            <label htmlFor="cv-skills" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Umiejętności (oddzielone przecinkami)
            </label>
            <textarea
              id="cv-skills"
              rows={2}
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="cv-langs" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Języki obce
            </label>
            <input
              id="cv-langs"
              type="text"
              value={languages}
              onChange={(e) => setLanguages(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="cv-rodo" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Klauzula RODO
            </label>
            <textarea
              id="cv-rodo"
              rows={2}
              value={rodoClause}
              onChange={(e) => setRodoClause(e.target.value)}
              className="input-field text-xs"
            />
          </div>
        </div>
      </div>

      {/* Podgląd na żywo */}
      <div className="space-y-4 lg:col-span-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-bold text-slate-900 dark:text-white">
            Podgląd na żywo
          </h2>
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="btn-primary"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {downloading ? 'Generowanie PDF...' : 'Pobierz CV (PDF)'}
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-md">
          <div className="bg-indigo-900 px-6 py-5 text-white">
            <h3 className="font-heading text-2xl font-bold">{fullName || 'Imię i Nazwisko'}</h3>
            {jobTitle && <p className="mt-0.5 text-sm text-indigo-100">{jobTitle}</p>}
            <p className="mt-2.5 text-xs text-indigo-200">
              {[email, phone, city, links].filter(Boolean).join(' • ')}
            </p>
          </div>

          <div className="space-y-4 p-6 text-xs leading-relaxed">
            {summary.trim() && (
              <div>
                <h4 className="border-b border-slate-200 pb-1 font-heading text-xs font-bold uppercase tracking-wider text-indigo-700">
                  Podsumowanie zawodowe
                </h4>
                <p className="mt-1.5 whitespace-pre-line text-slate-700">{summary}</p>
              </div>
            )}

            {experience.length > 0 && (
              <div>
                <h4 className="border-b border-slate-200 pb-1 font-heading text-xs font-bold uppercase tracking-wider text-indigo-700">
                  Doświadczenie zawodowe
                </h4>
                <div className="mt-2 space-y-3">
                  {experience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex justify-between gap-2 font-bold text-slate-900">
                        <span>{exp.role || 'Stanowisko'}</span>
                        <span className="font-normal text-slate-500">{exp.period}</span>
                      </div>
                      {exp.company && <p className="font-semibold text-slate-600">{exp.company}</p>}
                      {exp.description && (
                        <p className="mt-1 whitespace-pre-line text-slate-700">{exp.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {education.length > 0 && (
              <div>
                <h4 className="border-b border-slate-200 pb-1 font-heading text-xs font-bold uppercase tracking-wider text-indigo-700">
                  Wykształcenie
                </h4>
                <div className="mt-2 space-y-2">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <div className="flex justify-between gap-2 font-bold text-slate-900">
                        <span>{edu.school || 'Uczelnia / Szkoła'}</span>
                        <span className="font-normal text-slate-500">{edu.period}</span>
                      </div>
                      {edu.degree && <p className="text-slate-700">{edu.degree}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {skills.trim() && (
              <div>
                <h4 className="border-b border-slate-200 pb-1 font-heading text-xs font-bold uppercase tracking-wider text-indigo-700">
                  Umiejętności
                </h4>
                <p className="mt-1.5 text-slate-700">{skills}</p>
              </div>
            )}

            {languages.trim() && (
              <div>
                <h4 className="border-b border-slate-200 pb-1 font-heading text-xs font-bold uppercase tracking-wider text-indigo-700">
                  Języki obce
                </h4>
                <p className="mt-1.5 text-slate-700">{languages}</p>
              </div>
            )}

            {rodoClause.trim() && (
              <p className="border-t border-slate-100 pt-3 text-[10px] text-slate-400">
                {rodoClause}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
