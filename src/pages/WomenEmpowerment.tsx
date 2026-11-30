import React, { useEffect } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export const WomenEmpowerment: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const stories: Array<{
    title: string;
    subtitle: string;
    description: string;
    image: string;
    alt: string;
    imageClass?: string;
    aspectClass?: string;
  }> = [
    {
      title: 'Stewards of the Forest Canopy',
      subtitle: 'Sustainable Wild Leaf Gathering',
      description:
        'Women travel into natural forest landscapes to carefully gather broad, mature leaves without harming the trees or vines. Their deep ecological knowledge ensures only healthy, sturdy leaves are selected while preserving natural regeneration.',
      image: '/leaf-opt/xhkqrkmsdfpoluteo9go.webp',
      alt: 'Woman gathering fresh broad natural leaves in the forest',
    },
    {
      title: 'Collective Strength & Tradition',
      subtitle: 'Working Together in Harmony with Nature',
      description:
        'Gathering, sorting, and preparing natural leaves is a shared cultural tradition passed across generations. Together, women transform humble forest foliage into durable, biodegradable tableware valued across Indian homes and celebrations.',
      image: '/leaf-opt/aesa-blog-204-1pic-edited-990x611.webp',
      alt: 'Group of women holding freshly harvested Siali broad leaves in forest',
    },
    {
      title: 'Mastery of Traditional Hand-Stitching',
      subtitle: 'The Art of Pulla Kuttu',
      description:
        'With patient skill and practiced hands, artisans stitch broad leaves together using fine natural splints (Pulla Kuttu). Every overlap is placed with precision to form balanced, leak-resistant traditional leaf plates (Vistaraku).',
      image: '/leaf-opt/siali-leaves-emerge-as-alternative-to-plastic-750x375.webp',
      alt: 'Artisan woman hand-stitching broad leaves with natural splints',
    },
    {
      title: 'Skilled Machine Stitching',
      subtitle: 'Bridging Heritage Craft with Modern Precision',
      description:
        'Alongside traditional hand-stitching, women artisans skillfully operate sewing machines to stitch natural leaves together, creating strong and durable leaf plates. This process combines traditional craftsmanship with modern techniques to produce high-quality eco-friendly tableware.',
      image: '/leaf-opt/hq720.webp',
      alt: 'Woman artisan machine-stitching natural broad leaf plate',
    },
    {
      title: 'Precision Shaping & Finishing',
      subtitle: 'Uniform Size & Beautiful Finish',
      description:
        'After stitching, the leaf plates are carefully shaped and pressed to achieve a uniform size and smooth finish. This process transforms stitched natural leaves into beautifully finished plates and bowls, ready for serving food at weddings, celebrations, temples, and other occasions.',
      image: '/leaf-opt/shaping.webp',
      alt: 'Artisan precision shaping and heated pressing of finished natural leaf plates',
      imageClass: 'object-top',
    },
    {
      title: 'Pride in Nature-Friendly Craft',
      subtitle: 'Dignified, Sustainable Livelihoods',
      description:
        'Every plate served at a wedding, temple gathering, or family meal carries the pride and dedication of the women whose hands shaped it — keeping traditional Indian craftsmanship alive while reducing single-use plastic waste.',
      image: '/leaf-opt/pride-in-nature-friendly-craft.webp',
      alt: 'Traditional Indian snacks and rice meal served on stitched natural leaf plates',
      aspectClass: 'aspect-square sm:aspect-[5/4] lg:aspect-[5/4]',
      imageClass: 'object-center',
    },
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Banner */}
      <section className="relative bg-forest-dark text-cream py-10 sm:py-14 md:py-16 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-3 sm:space-y-4 relative z-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-leaf-light">
            <Heart className="w-4 h-4" />
            Hands Behind Every Leaf Plate
          </span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl md:text-5xl text-white leading-tight">
            Empowering Women. Preserving Nature.
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-cream/90 max-w-2xl mx-auto leading-relaxed">
            Behind every natural leaf plate is a story of traditional craftsmanship, dedication, and
            hard work. BHAGYA celebrates the skills and contributions of women while supporting
            nature-friendly livelihoods.
          </p>
        </div>
      </section>

      {/* Featured Visual Storytelling Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-10 sm:py-12 lg:py-14 space-y-6 sm:space-y-10 lg:space-y-12">
        {stories.map((story, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <div
              key={story.title}
              className="bg-white rounded-2xl sm:rounded-3xl border border-forest/10 shadow-subtle overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                <div
                  className={`lg:col-span-6 order-2 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  } h-full`}
                >
                  <div className={`${story.aspectClass ?? 'aspect-[4/3] sm:aspect-[16/10]'} lg:h-full w-full overflow-hidden bg-stone-100 flex items-center justify-center`}>
                    <img
                      src={story.image}
                      alt={story.alt}
                      loading="lazy"
                      className={`w-full h-full object-cover ${story.imageClass ?? 'object-center'}`}
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 p-5 sm:p-8 md:p-10 space-y-2.5 sm:space-y-3 order-1 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-leaf-dark">
                    <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
                    {story.subtitle}
                  </span>
                  <h2 className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-forest-dark leading-snug">
                    {story.title}
                  </h2>
                  <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                    {story.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
