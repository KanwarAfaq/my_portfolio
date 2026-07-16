export default function Skills() {
  const skillCategories = [
    {
      title: "Teaching Expertise",
      icon: "🎓",
      skills: [
        "Motivational Teaching Methods",
        "Cultural Adaptation & Integration",
        "Assessment & Feedback",
        "Phonics & Story Reading",
        "Curriculum Planning"
      ]
    },
    {
      title: "Languages",
      icon: "🌍",
      skills: [
        "English (Fluent / TOEIC: 850)",
        "Urdu/Hindi (Native/Fluent)",
        "Chinese (Beginner/Learning)"
      ]
    },
    {
      title: "Technical & Administrative",
      icon: "💻",
      skills: [
        "Educational Technology",
        "Microsoft Word, Excel, PowerPoint",
        "Data Processing & Integration",
        "Administrative Tasks"
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 ">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white  mb-4">Skills & Languages</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300   max-w-2xl mx-auto">
            Combining a strong foundation in Computer Science with advanced language proficiency to deliver modern, effective educational experiences.
          </p>
        </div>

        {/* Grid for Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 shadow-sm"
            >
              <div className="text-3xl mb-4">{category.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white  mb-6">{category.title}</h3>
              
              {/* Increased space-y-4 to give the animated lines room to breathe */}
              <ul className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  // 1. We declare this whole line as a "group"
                  <li key={skillIndex} className="group flex items-start cursor-default">
                    
                    {/* The bullet point */}
                    <span className="text-blue-600 mr-2 mt-0.5">•</span>
                    
                    {/* 2. The Text container (relative positioning is required for the line below) */}
                    <span className="relative text-slate-700 font-medium group-hover:font-bold group-hover:text-slate-900 dark:text-white  transition-colors duration-200">
                      
                      {skill}
                      
                      {/* 3. The Animated Line: Starts at 0 width (w-0), expands to full width (group-hover:w-full) on hover */}
                      <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                    
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}