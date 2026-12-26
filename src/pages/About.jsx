import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function About() {
  useDocumentTitle('About');

  return (
    <div className="bg-secondary">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-16 flex flex-col items-center">
          <img
            src="/founder.jpeg"
            alt="Sandhya Puppala"
            decoding="async"
            className="w-72 h-96 md:w-[26rem] md:h-[34rem] rounded-2xl object-cover object-top shadow-2xl mb-8 border-8 border-white"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-brown mb-3">Sandhya Puppala</h1>
          <p className="text-xl text-primary font-medium mb-6">Founder & Lead Designer</p>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-primary mb-4">
              Bringing Your Vision to Life in Three Dimensions
            </h2>

            <p className="text-brown/85 leading-relaxed">
              At Design Dazz, we transform ideas into visually captivating spaces through the art of
              3D design and visualization. As a 3D Interior and Architectural Visualizer, I
              specialize in bringing design concepts to life through detailed, realistic, and
              immersive visual experiences.
            </p>

            <p className="text-brown/85 leading-relaxed">
              Using advanced 3D modeling and rendering techniques, I create lifelike representations
              of residential interiors, commercial spaces, villas, and architectural elevations.
              Every element, from material textures and color combinations to lighting and spatial
              details, is carefully crafted to reflect the vision behind each project.
            </p>

            <p className="text-brown/85 leading-relaxed">
              My passion is to help clients see, experience, and understand their spaces before they
              become reality. By combining creativity, precision, and functionality, I aim to make
              every design journey clearer, more confident, and inspiring.
              <br />
              <br />
              <strong className="text-brown">
                At Design Dazz, we don't just visualize spaces; we bring possibilities to life.
              </strong>
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-primary/10">
                <h3 className="text-xl font-bold text-primary">30+</h3>
                <p className="text-sm text-brown/80">3D Projects Completed</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-primary/10">
                <h3 className="text-xl font-bold text-primary">100%</h3>
                <p className="text-sm text-brown/80">3D Visualization Focus</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-primary/15 shadow-sm p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-primary mb-4">Why Choose 3D Design?</h3>
              <ul className="space-y-3 text-brown/85">
                <li className="flex items-start">
                  <span className="text-primary font-bold mr-2">•</span>
                  Visualize your space before any construction begins
                </li>
                <li className="flex items-start">
                  <span className="text-primary font-bold mr-2">•</span>
                  Experiment with different layouts and color schemes
                </li>
                <li className="flex items-start">
                  <span className="text-primary font-bold mr-2">•</span>
                  Make informed decisions with photorealistic previews
                </li>
                <li className="flex items-start">
                  <span className="text-primary font-bold mr-2">•</span>
                  Save time and money by avoiding costly mistakes
                </li>
              </ul>
            </div>

            <div className="text-center">
              <p className="text-lg font-medium text-brown mb-2">"Every space tells a story."</p>
              <p className="text-brown/80 italic">
                Let me help you write yours in three dimensions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
