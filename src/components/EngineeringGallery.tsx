import React, { useState } from 'react';
import { Code2, Cpu, ExternalLink, Layers, Maximize2, X } from 'lucide-react';
import { CadModelPreset, ThreeModelViewer } from './ThreeModelViewer';
import { ErrorBoundary } from './ErrorBoundary';

type EngineeringFilter = 'All' | 'OpenSCAD & FreeCAD' | 'Embedded Prototypes' | 'Sensors & Tomography' | 'Electronics & PCB';

interface EngineeringArtifact {
  id: string;
  title: string;
  category: Exclude<EngineeringFilter, 'All'>;
  summary: string;
  specs: string[];
  details: string;
  image?: string;
  video?: string;
  repoUrl: string;
  cadPreset?: CadModelPreset;
  stlUrl?: string;
  scadFileUrl?: string;
}

const ENGINEERING_ARTIFACTS: EngineeringArtifact[] = [
  {
    id: 'cad-steps',
    title: 'Parametric Staircase Geometry & STL Export',
    category: 'OpenSCAD & FreeCAD',
    summary: 'OpenSCAD CSG stair model with exported printable STL mesh from open-scad-general.',
    specs: ['OpenSCAD', 'Binary/ASCII STL', 'Parametric Steps'],
    details:
      'Constructed with declarative OpenSCAD geometry primitives and exported to STL for 3D slicing inspection. Rendered live in the interactive Three.js viewer.',
    repoUrl: 'https://github.com/ZaccyDreamer/open-scad-general',
    cadPreset: 'steps-stl',
    stlUrl: '/media/models/steps-design.stl',
    scadFileUrl: '/media/models/steps-design.scad',
  },
  {
    id: 'cad-rpi4',
    title: 'Raspberry Pi 4 Custom Enclosure (final ZD RASP4.scad)',
    category: 'OpenSCAD & FreeCAD',
    summary: 'Custom parametric housing for Raspberry Pi 4 featuring I/O cutouts, standoffs, and lid clearances.',
    specs: ['OpenSCAD', 'Raspberry Pi 4', '3D Printable Housing'],
    details:
      'Designed in OpenSCAD to house Raspberry Pi 4 hardware securely with aligned USB, Ethernet, HDMI, and power port tolerances.',
    repoUrl: 'https://github.com/ZaccyDreamer/open-scad-general',
    cadPreset: 'rpi4-enclosure',
    scadFileUrl: '/media/models/final-rasp4.scad',
  },
  {
    id: 'cad-rpi5',
    title: 'Raspberry Pi 5 Group Enclosure (group work rassberry 5.scad)',
    category: 'OpenSCAD & FreeCAD',
    summary: 'Collaborative OpenSCAD enclosure tailored for Raspberry Pi 5 thermal clearance and port layout.',
    specs: ['OpenSCAD', 'Raspberry Pi 5', 'Thermal Venting'],
    details:
      'Group engineering CAD assembly modeling Raspberry Pi 5 mechanical mounting points and ventilation cutouts.',
    repoUrl: 'https://github.com/ZaccyDreamer/open-scad-general',
    cadPreset: 'rpi5-enclosure',
    scadFileUrl: '/media/models/group-rasp5.scad',
  },
  {
    id: 'tomography-bench',
    title: 'Spatiotemporal Acoustic Tomography Array',
    category: 'Sensors & Tomography',
    summary: 'ESP32 Wi-Fi AP + 4x Pico W nodes + LM358 op-amp receiver circuit measuring air temperature via sound Time-of-Flight.',
    specs: ['ESP32 + 4x Pico W', 'HC-SR04 Desoldered TX/RX', 'LM358 Op-Amp', 'ART Solver'],
    details:
      'Desoldered ultrasonic transducers fire microsecond pulses across a 2x2 grid; LM358 operational amplifiers boost raw RX voltages before ART matrix reconstruction solves cell temperatures.',
    repoUrl: 'https://github.com/ZaccyDreamer/greensense2',
  },
  {
    id: 'pico-w-classroom',
    title: 'Raspberry Pi Pico W Smart Classroom & Web Telemetry',
    category: 'Embedded Prototypes',
    summary: 'Networked Pico W hardware bench tests running Wi-Fi HTTP server controls and sensor interfacing.',
    specs: ['RP2040 / Pico W', 'CYW43439 Wi-Fi', 'MicroPython / C', 'Breadboard Hardware'],
    details:
      'Hands-on Week 4 & Week 5 Afretec hardware builds connecting physical LEDs, sensors, and browser telemetry dashboards over local Wi-Fi.',
    image: '/media/pico.png',
    video: 'https://raw.githubusercontent.com/ZaccyDreamer/Embedded-systems/main/vid1.mp4',
    repoUrl: 'https://github.com/ZaccyDreamer/Embedded-systems',
  },
  {
    id: 'pico-evb-pcb',
    title: 'Industrial Relay & Optoisolated I/O Reference (PICO-EVB)',
    category: 'Electronics & PCB',
    summary: 'Hardware architecture study for 3.3–30VDC / 110–220VAC optoisolated inputs and four 15A/240VAC relays.',
    specs: ['Optoisolation', '4x 15A Relays', 'Pico / Pico W', 'PCB Layout Study'],
    details:
      'Forked open-hardware schematic & PCB layout reference for safely driving high-voltage AC loads from low-voltage 3.3V RP2040 GPIOs.',
    image: '/media/tinker.png',
    repoUrl: 'https://github.com/ZaccyDreamer/PICO-EVB',
  },
];

const FILTERS: EngineeringFilter[] = [
  'All',
  'OpenSCAD & FreeCAD',
  'Embedded Prototypes',
  'Sensors & Tomography',
  'Electronics & PCB',
];

export const EngineeringGallery: React.FC = () => {
  const [filter, setFilter] = useState<EngineeringFilter>('All');
  const [activeCadId, setActiveCadId] = useState<'cad-steps' | 'cad-rpi4' | 'cad-rpi5'>('cad-steps');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [scadModalCode, setScadModalCode] = useState<{ title: string; code: string } | null>(null);

  const activeCad = ENGINEERING_ARTIFACTS.find((a) => a.id === activeCadId) || ENGINEERING_ARTIFACTS[0];
  const filteredItems = ENGINEERING_ARTIFACTS.filter(
    (item) => filter === 'All' || item.category === filter
  );

  const openScadSource = async (title: string, url: string) => {
    try {
      const res = await fetch(url);
      const text = await res.text();
      setScadModalCode({ title, code: text });
    } catch {
      setScadModalCode({
        title,
        code: '// Source file could not be fetched locally. View directly on GitHub: open-scad-general.',
      });
    }
  };

  return (
    <section id="engineering" className="border-b border-parchment-300/70 py-14 dark:border-charcoal-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-bronze-500 dark:text-bronze-300">
              03 // CAD, Hardware &amp; Laboratory Bench
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-charcoal-900 sm:text-3xl dark:text-parchment-50">
              Engineering &amp; 3D CAD Gallery
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-muted dark:text-slate-soft">
            Inspect interactive 3D CAD geometry exported from OpenSCAD alongside embedded circuit builds,
            tomography instrumentation, and PCB references.
          </p>
        </div>

        {/* Interactive Browser 3D CAD Workbench */}
        <div className="mt-8 grid gap-6 rounded-2xl border border-parchment-300 bg-parchment-50 p-5 lg:grid-cols-12 dark:border-charcoal-700 dark:bg-charcoal-900">
          <div className="lg:col-span-7">
            <ErrorBoundary
              fallback={
                <div className="flex h-[320px] items-center justify-center rounded-xl border border-charcoal-700 bg-charcoal-950 p-6 text-center font-mono text-xs text-slate-soft">
                  3D CAD Viewer unavailable in this browser context. Inspect the .scad source or GitHub repo instead.
                </div>
              }
            >
              <ThreeModelViewer
                preset={activeCad.cadPreset || 'steps-stl'}
                stlUrl={activeCad.stlUrl}
              />
            </ErrorBoundary>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-olive-700 dark:text-olive-400">
                <Layers className="h-4 w-4" />
                <span>Interactive Browser 3D Viewer</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-charcoal-900 dark:text-parchment-50">
                {activeCad.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-muted dark:text-slate-soft">
                {activeCad.details}
              </p>

              {/* Model Selector */}
              <div className="mt-4 space-y-2">
                <p className="font-mono text-[11px] uppercase text-slate-muted dark:text-slate-soft">
                  Select CAD Model
                </p>
                <div className="grid gap-2">
                  {(
                    [
                      { id: 'cad-steps', label: 'my steps disign.stl (Real STL Mesh)' },
                      { id: 'cad-rpi4', label: 'final ZD RASP4.scad (Pi 4 Enclosure)' },
                      { id: 'cad-rpi5', label: 'group work rassberry 5.scad (Pi 5 Enclosure)' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setActiveCadId(opt.id)}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left font-mono text-xs transition-colors ${
                        activeCadId === opt.id
                          ? 'border-bronze-400 bg-bronze-400/15 font-semibold text-charcoal-900 dark:text-parchment-50'
                          : 'border-parchment-300 bg-parchment-100/70 text-slate-muted hover:border-olive-500 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-slate-soft'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <Maximize2 className="h-3.5 w-3.5 shrink-0 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-parchment-200 pt-4 dark:border-charcoal-800">
              {activeCad.scadFileUrl && (
                <button
                  type="button"
                  onClick={() => openScadSource(activeCad.title, activeCad.scadFileUrl!)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-300 bg-parchment-100 px-3 py-2 font-mono text-xs text-charcoal-900 transition-colors hover:border-bronze-400 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-100"
                >
                  <Code2 className="h-3.5 w-3.5 text-bronze-400" />
                  Inspect .scad Source
                </button>
              )}
              <a
                href={activeCad.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-olive-600 px-3 py-2 font-mono text-xs text-parchment-50 transition-colors hover:bg-olive-700 dark:bg-olive-500 dark:hover:bg-olive-400 dark:hover:text-charcoal-950"
              >
                open-scad-general
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Category Filters for Engineering Artifacts */}
        <div className="mt-8 flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                filter === f
                  ? 'bg-olive-600 font-medium text-parchment-50 dark:bg-olive-500 dark:text-charcoal-950'
                  : 'border border-parchment-300 bg-parchment-50 text-charcoal-800 hover:border-bronze-400 dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-parchment-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Expandable Hardware & CAD Cards */}
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-parchment-300 bg-parchment-50 p-4 dark:border-charcoal-800 dark:bg-charcoal-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-bronze-500 dark:text-bronze-300">
                      {item.category}
                    </span>
                    <Cpu className="h-3.5 w-3.5 text-olive-600 dark:text-olive-400" />
                  </div>

                  {item.image && (
                    <div className="mt-3 overflow-hidden rounded-lg border border-parchment-200 bg-charcoal-950 dark:border-charcoal-800">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-36 w-full object-cover"
                      />
                    </div>
                  )}

                  <h3 className="mt-3 font-display text-base font-semibold text-charcoal-900 dark:text-parchment-50">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-muted dark:text-slate-soft">
                    {item.summary}
                  </p>

                  {isExpanded && (
                    <div className="mt-3 rounded-lg border border-parchment-200 bg-parchment-100/80 p-3 text-xs leading-relaxed text-charcoal-800 dark:border-charcoal-800 dark:bg-charcoal-850 dark:text-parchment-200">
                      {item.details}
                      {item.video && (
                        <video
                          src={item.video}
                          controls
                          playsInline
                          preload="metadata"
                          className="mt-2.5 max-h-44 w-full rounded bg-charcoal-950"
                        />
                      )}
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.specs.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-parchment-300/80 bg-parchment-100 px-2 py-0.5 font-mono text-[10px] text-charcoal-800 dark:border-charcoal-700 dark:bg-charcoal-850 dark:text-parchment-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-parchment-200 pt-3 dark:border-charcoal-800">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="font-mono text-xs font-medium text-olive-700 hover:text-bronze-500 dark:text-olive-400"
                  >
                    {isExpanded ? 'Hide Specs −' : 'Expand Details +'}
                  </button>
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-slate-muted hover:text-charcoal-900 dark:text-slate-soft dark:hover:text-parchment-100"
                  >
                    Repo
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* OpenSCAD Source Inspector Modal */}
      {scadModalCode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/80 p-4 backdrop-blur-sm"
          onClick={() => setScadModalCode(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-xl border border-charcoal-700 bg-charcoal-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-charcoal-800 px-4 py-3">
              <span className="font-mono text-xs font-semibold text-parchment-100">
                OpenSCAD Source // {scadModalCode.title}
              </span>
              <button
                type="button"
                onClick={() => setScadModalCode(null)}
                aria-label="Close OpenSCAD source"
                className="rounded p-1 text-slate-soft hover:text-parchment-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <pre className="max-h-[70vh] overflow-auto p-4 font-mono text-xs leading-relaxed text-olive-400">
              <code>{scadModalCode.code}</code>
            </pre>
          </div>
        </div>
      )}
    </section>
  );
};
