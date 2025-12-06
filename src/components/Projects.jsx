import { useState } from 'react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Modern Living Room",
      category: "Residential",
      model: { type: "image", src: "/images/projects/living-room-model.jpg" },
      measurements: { type: "pdf", src: "/pdfs/projects/living-room-measurements.pdf" },
      finalProduct: { type: "image", src: "/images/projects/living-room-final.jpg" },
      description: "Contemporary living space with minimalist design and natural lighting"
    },
    {
      id: 2,
      title: "Corporate Office",
      category: "Commercial",
      model: { type: "image", src: "/images/projects/office-model.jpg" },
      measurements: { type: "pdf", src: "/pdfs/projects/office-measurements.pdf" },
      finalProduct: { type: "video", src: "/videos/projects/office-final.mp4" },
      description: "Professional workspace designed for productivity and collaboration"
    },
    {
      id: 3,
      title: "Master Bedroom Suite",
      category: "Residential",
      model: { type: "image", src: "/images/projects/bedroom-model.jpg" },
      measurements: { type: "pdf", src: "/pdfs/projects/bedroom-measurements.pdf" },
      finalProduct: { type: "image", src: "/images/projects/bedroom-final.jpg" },
      description: "Luxurious bedroom with custom furniture and elegant finishes"
    },
    {
      id: 4,
      title: "Restaurant Interior",
      category: "Commercial",
      model: { type: "image", src: "/images/projects/restaurant-model.jpg" },
      measurements: { type: "pdf", src: "/pdfs/projects/restaurant-measurements.pdf" },
      finalProduct: { type: "video", src: "/videos/projects/restaurant-final.mp4" },
      description: "Inviting dining space with modern ambiance and efficient layout"
    },
    {
      id: 5,
      title: "Kitchen Renovation",
      category: "Residential",
      model: { type: "image", src: "/images/projects/kitchen-model.jpg" },
      measurements: { type: "pdf", src: "/pdfs/projects/kitchen-measurements.pdf" },
      finalProduct: { type: "image", src: "/images/projects/kitchen-final.jpg" },
      description: "Functional kitchen design with premium appliances and smart storage"
    },
    {
      id: 6,
      title: "Boutique Store",
      category: "Commercial",
      model: { type: "image", src: "/images/projects/boutique-model.jpg" },
      measurements: { type: "pdf", src: "/pdfs/projects/boutique-measurements.pdf" },
      finalProduct: { type: "video", src: "/videos/projects/boutique-final.mp4" },
      description: "Elegant retail space optimized for customer experience"
    }
  ];

  const ProjectModal = ({ project, onClose }) => {
    const [activeTab, setActiveTab] = useState('model');

    const renderContent = () => {
      let content;
      
      switch(activeTab) {
        case 'model':
          content = project.model;
          break;
        case 'measurements':
          content = project.measurements;
          break;
        case 'final':
          content = project.finalProduct;
          break;
        default:
          content = project.model;
      }

      // Render based on content type
      if (content.type === 'image') {
        return (
          <div className="w-full h-96 bg-slate-700/50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <svg className="w-24 h-24 mx-auto text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-gray-400 text-lg">Image Preview</p>
              <p className="text-gray-500 text-sm mt-2">{content.src}</p>
            </div>
          </div>
        );
      } else if (content.type === 'pdf') {
        return (
          <div className="w-full">
            <iframe
              src={content.src}
              className="w-full h-[600px] rounded-lg border border-slate-600"
              title="PDF Viewer"
            />
            <div className="mt-4 flex justify-end">
              <a 
                href={content.src} 
                download
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-white text-sm font-medium"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download PDF
              </a>
            </div>
          </div>
        );
      } else if (content.type === 'video') {
        return (
          <div className="w-full h-96 bg-slate-700/50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <svg className="w-24 h-24 mx-auto text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-400 text-lg">Video Preview</p>
              <p className="text-gray-500 text-sm mt-2">{content.src}</p>
            </div>
          </div>
        );
      }
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={onClose}>
        <div className="bg-slate-800 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
          <div className="p-6">
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400">{project.description}</p>
                <span className="inline-block mt-2 px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-sm">
                  {project.category}
                </span>
              </div>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-4 border-b border-slate-700">
              <button
                onClick={() => setActiveTab('model')}
                className={`px-6 py-3 font-medium transition-colors ${
                  activeTab === 'model' 
                    ? 'text-blue-400 border-b-2 border-blue-400' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                3D Model
              </button>
              <button
                onClick={() => setActiveTab('measurements')}
                className={`px-6 py-3 font-medium transition-colors ${
                  activeTab === 'measurements' 
                    ? 'text-blue-400 border-b-2 border-blue-400' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Measurements
              </button>
              <button
                onClick={() => setActiveTab('final')}
                className={`px-6 py-3 font-medium transition-colors ${
                  activeTab === 'final' 
                    ? 'text-blue-400 border-b-2 border-blue-400' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Final Product
              </button>
            </div>

            {/* Image Display */}
            <div className="bg-slate-900 rounded-lg overflow-hidden">
              <div className="p-8">
                {renderContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="bg-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore my portfolio of residential and commercial interior design projects
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500 transition-all cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Project Thumbnail */}
              <div className="relative aspect-video bg-slate-700 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-16 h-16 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-semibold">View Details</span>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-xs font-medium">
                    {project.category}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                
                {/* Components Indicator */}
                <div className="flex gap-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    Photo
                  </span>
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    PDF
                  </span>
                  <span className="flex items-center gap-1">
                    <div className={`w-2 h-2 ${project.finalProduct.type === 'video' ? 'bg-purple-500' : 'bg-green-500'} rounded-full`}></div>
                    {project.finalProduct.type === 'video' ? 'Video' : 'Photo'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
};

export default Projects;
