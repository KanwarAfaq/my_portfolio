import { useFetch } from "../hooks/useFetch";
export default function Gallery() {
   const{data:gallery_images, isLoading, error} = useFetch("gallery_images");

  return (
    <section id="gallery" className="py-24 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 ">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white  mb-4">Life & Teaching in Action</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300   max-w-2xl mx-auto">
            A glimpse into my professional journey, academic pursuits, and classroom experiences.
          </p>
        </div>

        {/* Masonry-style Modern Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery_images.map((img) => (
            // 1. The Group Container (overflow-hidden keeps the zooming image inside the box)
            <div 
              key={img.id} 
              className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              
              {/* 2. The Image (Zooms in when the group is hovered) */}
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              
              {/* 3. The Dark Gradient Overlay (Fades in on hover to make text readable) */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* 4. The Text Content (Starts slightly pushed down, slides up on hover) */}
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                <h3 className="text-xl font-bold text-white mb-2">{img.title}</h3>
                <p className="text-slate-200 text-sm font-medium leading-relaxed">
                  {img.desc}
                </p>
                
                {/* Decorative animated line under the text */}
                <div className="w-0 h-1 bg-blue-500 mt-4 group-hover:w-12 transition-all duration-500 delay-100 rounded-full"></div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}