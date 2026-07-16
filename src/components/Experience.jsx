export default function Experience() {
  const jobs = [
    {
      title: "Teaching Assistant / Foreign English Teacher",
      company: "EasyTalk",
      location: "Taiwan",
      period: "2020 - Present",
      description: "Facilitated English language learning for students by creating engaging lesson plans and maintaining a comfortable, interactive classroom environment. Bridged cultural gaps to enhance student comprehension and confidence.",
      skills: ["Curriculum Design", "Student Engagement", "Cross-cultural Communication"]
    },
    {
      title: "English Teacher",
      company: "Punjab Group of Colleges",
      location: "Pakistan",
      period: "2018 - 2020",
      description: "Delivered comprehensive English lectures, evaluated student progress, and developed tailored strategies to improve language proficiency among college-level students.",
      skills: ["Advanced English Grammar", "Academic Evaluation", "Public Speaking"]
    },
    {
      title: "English Teacher",
      company: "Private School",
      location: "Pakistan",
      period: "2016 - 2018",
      description: "Fostered early language development by teaching foundational English concepts, managing classroom dynamics, and communicating effectively with parents regarding student progress.",
      skills: ["Classroom Management", "Foundational Education", "Parent-Teacher Coordination"]
    }
  ];

  return (
    // Added border-t (border-top) and border-slate-200 dark:border-slate-700  to create a distinct line between sections
    <section id="experience" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 ">
      <div className="max-w-4xl mx-auto px-6">
        
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white  mb-12">Professional Experience</h2>
        
        <div className="space-y-8">
          {jobs.map((job, index) => (
            <div 
              key={index} 
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-5 md:gap-8 items-start">
                
                <div className="hidden md:block col-span-1 pt-1">
                  <span className="text-sm font-bold text-blue-600 block">{job.period}</span>
                  <span className="text-sm text-slate-500 font-medium block">{job.location}</span>
                </div>

                <div className="md:col-span-4 bg-slate-50 dark:bg-slate-800/50 p-6 md:p-8 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="md:hidden mb-3">
                    <span className="text-sm font-bold text-blue-600 mr-2">{job.period}</span>
                    <span className="text-sm text-slate-500">| {job.location}</span>
                  </div>

                  {/* FIXED: Changed {title} to {job.title} */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white  mb-1">{job.title}</h3>
                  <p className="text-lg font-medium text-slate-700 mb-4">{job.company}</p>
                  
                  <p className="text-slate-600 dark:text-slate-300   leading-relaxed mb-6">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex} 
                        className="px-3 py-1 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300   border border-slate-200 dark:border-slate-700  rounded-lg text-xs font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}