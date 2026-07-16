export default function About() {
  const education = [
    {
      school: "Chang Gung University",
      degree: "Ph.D. Candidate in Computer Science and Information Engineering (CSIE)",
      duration: "Sept 2023 - July 2027",
      status: "Currently Enrolled"
    },
    {
      school: "Asia University (亞洲大學)",
      degree: "Master's Degree in Computer Science",
      duration: "Sept 2019 - July 2022",
      status: "Graduated"
    }
  ];

  return (
    // 1. Change section background (bg-slate-50 dark:bg-slate-800/50 becomes dark:bg-slate-800/50)
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-800/50 dark:bg-slate-800/50 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6 space-y-16">
        
        <div>
          {/* 2. Change Text Colors */}
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white  dark:text-white mb-6">About My Journey</h2>
          <div className="space-y-4 text-slate-600 dark:text-slate-300   dark:text-slate-300 leading-relaxed text-lg">
            <p>
              Born in the vibrant landscapes of Pakistan, my journey began with an innate curiosity for languages and a passion for technology. Raised in a modest home where values of hard work and education were paramount, I quickly learned the importance of resilience.
            </p>
            <p>
              My career took a meaningful turn when I embraced the world of teaching. In pursuit of new challenges and growth, I moved to Taiwan in 2020. There, transitioning into a Teaching Assistant role at EasyTalk was more than a job; it was an opportunity to bridge cultural gaps and foster comfortable learning environments.
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white  dark:text-white mb-8">Academic Background</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              // 3. Change Card Backgrounds and Borders
              <div key={index} className="bg-white dark:bg-slate-900 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-700  dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2 block">{edu.duration}</span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white  dark:text-white mb-1">{edu.school}</h3>
                <p className="text-slate-600 dark:text-slate-300   dark:text-slate-400 mb-4">{edu.degree}</p>
                <span className="inline-block px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300   dark:text-slate-300 text-xs font-medium rounded-full">
                  {edu.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}