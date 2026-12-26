import { Link } from 'react-router-dom';
import {
  FaHome,
  FaBuilding,
  FaDraftingCompass,
  FaEye,
  FaPalette,
  FaCheckCircle,
  FaClock,
} from 'react-icons/fa';
import { MdVilla } from 'react-icons/md';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const STATS = [
  { value: '30+', label: '3D Projects Completed' },
  { value: '100%', label: '3D Visualization Focus' },
  { value: '4+', label: 'Design Specialties' },
];

const SPECIALTIES = [
  { icon: FaHome, label: 'Residential Interiors' },
  { icon: MdVilla, label: 'Luxury Villas' },
  { icon: FaBuilding, label: 'Commercial Spaces' },
  { icon: FaDraftingCompass, label: '3D Elevations' },
];

const BENEFITS = [
  {
    icon: FaEye,
    title: 'Preview Before Building',
    description: 'Walk through your space in 3D before any construction or furniture order begins.',
  },
  {
    icon: FaPalette,
    title: 'Explore Layouts & Finishes',
    description:
      'Compare lighting, textures, layouts, and color palettes effortlessly to find your style.',
  },
  {
    icon: FaCheckCircle,
    title: 'Decide With Confidence',
    description: 'Photorealistic renders eliminate guesswork so every detail feels right.',
  },
  {
    icon: FaClock,
    title: 'Save Time & Money',
    description: 'Catch design adjustments early and avoid costly on-site mistakes and rework.',
  },
];

export default function About() {
  useDocumentTitle('About');

  return (
    <div className="bg-secondary">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-12 md:space-y-16">
        {/* Page Heading */}
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-primary mb-4">About Design Dazz</h1>
          <p className="text-brown/85 text-lg md:text-xl max-w-2xl mx-auto">
            Meet the team bringing thoughtful 3D interior design and seamless project experiences to
            life.
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>
        </div>

        {/* Founders Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {/* Founder */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 flex flex-col items-center text-center border border-primary/10">
            <img
              src="/founder-new.png"
              alt="Sandhya Puppala"
              decoding="async"
              className="w-60 h-72 sm:w-64 sm:h-80 rounded-2xl object-cover object-top shadow-md mb-6 border-4 border-secondary"
            />
            <h2 className="text-2xl md:text-3xl font-bold text-brown mb-1">Sandhya Puppala</h2>
            <p className="text-lg text-primary font-medium mb-4">Founder & Lead Designer</p>
            <p className="text-brown/80 text-sm md:text-base leading-relaxed">
              Specializing in photorealistic 3D interiors and architectural visualization, turning
              design concepts into vivid spaces clients can experience before execution begins.
            </p>
          </div>

          {/* Co-Founder */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 flex flex-col items-center text-center border border-primary/10">
            <img
              src="/co-founder.jpg"
              alt="Mahesh Naidu Chikkam"
              decoding="async"
              className="w-60 h-72 sm:w-64 sm:h-80 rounded-2xl object-cover object-top shadow-md mb-6 border-4 border-secondary"
            />
            <h2 className="text-2xl md:text-3xl font-bold text-brown mb-1">
              Mahesh Naidu Chikkam
            </h2>
            <p className="text-lg text-primary font-medium mb-4">Co-Founder & Strategy Lead</p>
            <p className="text-brown/80 text-sm md:text-base leading-relaxed">
              Leading studio strategy, client experience, and digital growth to ensure every
              project moves smoothly from initial consultation through final delivery.
            </p>
          </div>
        </div>

        {/* Highlights / Stats Strip */}
        <section
          aria-label="Studio highlights"
          className="bg-white rounded-2xl shadow-md border border-primary/10 p-6 md:p-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-secondary">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center sm:px-6">
                <p className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-sm md:text-base text-brown/80 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Studio Story & Specialties */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-md border border-primary/10 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Our Story
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-brown leading-tight">
                Bringing Your Vision to Life in Three Dimensions
              </h2>
              <p className="text-brown/85 text-sm sm:text-base leading-relaxed">
                At Design Dazz, we combine creative 3D interior visualization with structured
                project planning so every client experience feels clear, inspiring, and effortless.
                From material textures and color harmony to natural lighting and spatial balance,
                every render is crafted to reflect your unique vision.
              </p>
              <p className="text-brown/85 text-sm sm:text-base leading-relaxed">
                Whether it's a cozy apartment, a custom villa, a commercial space, or an exterior
                elevation, we help you see, refine, and feel confident about every decision long
                before execution starts.
              </p>
            </div>

            <blockquote className="border-l-4 border-primary pl-4 py-1 text-brown font-semibold text-base sm:text-lg">
              "At Design Dazz, we don't just visualize spaces — we bring possibilities to life."
            </blockquote>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl shadow-md border border-primary/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2">
                What We Design
              </p>
              <h3 className="text-xl md:text-2xl font-bold text-brown mb-6">
                Spaces Crafted for Every Vision
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {SPECIALTIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="bg-secondary rounded-xl p-4 sm:p-5 flex flex-col items-center text-center border border-primary/10"
                  >
                    <div className="bg-primary text-white w-11 h-11 rounded-full flex items-center justify-center mb-3 shadow-sm">
                      <Icon className="text-lg" />
                    </div>
                    <p className="text-sm font-semibold text-brown leading-snug">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose 3D Design */}
        <section>
          <div className="text-center mb-8 md:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2">
              Why 3D Visualization
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-brown">Why Choose 3D Design?</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="bg-white rounded-2xl shadow-md border border-primary/10 p-6 flex flex-col items-start hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="text-xl" />
                  </div>
                  <h3 className="text-lg font-bold text-brown mb-2">{benefit.title}</h3>
                  <p className="text-sm text-brown/80 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Closing Quote & CTA */}
        <section className="bg-primary text-white rounded-2xl shadow-lg px-6 py-10 sm:p-12 text-center">
          <p className="text-2xl sm:text-3xl font-bold mb-3">"Every space tells a story."</p>
          <p className="text-white/85 text-base sm:text-lg max-w-xl mx-auto mb-8">
            Let us help you write yours in three dimensions — from initial ideas to photorealistic
            renders.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/portfolio"
              className="w-full sm:w-auto inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition-colors duration-300"
            >
              View Our Portfolio
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-block bg-transparent text-white border border-white/60 px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors duration-300"
            >
              Get In Touch
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
