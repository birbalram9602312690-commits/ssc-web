import React from 'react';
import { Award, Users, Monitor, ShieldCheck, Clock, CheckCircle, GraduationCap, Trophy, Target } from 'lucide-react';

function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300">
         {/* Abstract Background */}
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
             <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] bg-teal-500/10 rounded-full blur-3xl animate-float"></div>
             <div className="absolute top-[20%] -left-[10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
         </div>

         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 dark:bg-teal-900/30 border border-teal-100 dark:border-teal-800 text-teal-700 dark:text-teal-400 rounded-full text-xs font-bold uppercase tracking-wider mb-6 animate-fade-in-up">
               <Award size={14} /> Since 2015
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-extrabold mb-6 text-slate-900 dark:text-white leading-tight animate-fade-in-up animation-delay-200">
              Building Careers, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600">One Skill at a Time.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-400">
              We are Sikar's premier institute for digital literacy, bridging the gap between academic education and industry requirements.
            </p>
         </div>
      </section>

      {/* Stats Strip */}
      <section className="py-10 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 relative z-20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
               {[
                 { label: 'Students Trained', value: '5,000+', icon: <Users className="text-blue-500" /> },
                 { label: 'Years Experience', value: '10+', icon: <Clock className="text-teal-500" /> },
                 { label: 'Computer Systems', value: '50+', icon: <Monitor className="text-purple-500" /> },
                 { label: 'Job Placements', value: '1,200+', icon: <BriefcaseIcon className="text-orange-500" /> },
               ].map((stat, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-center text-center group hover:-translate-y-1 transition-transform duration-300">
                     <div className="mb-2 p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform">
                        {stat.icon}
                     </div>
                     <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
                     <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{stat.label}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Director's Desk */}
      <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <div className="relative group">
                {/* Decorative Frame */}
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-blue-600 rounded-3xl transform rotate-3 group-hover:rotate-2 transition-transform duration-500 opacity-20 dark:opacity-40"></div>
                
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xl">
                   {/* Placeholder for Director's Image */}
                   <div className="w-full h-full flex flex-col items-center justify-center bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600">
                      <Users size={80} strokeWidth={1} />
                      <p className="mt-4 text-sm font-medium">Director Image Placeholder</p>
                   </div>
                   
                   {/* Floating Quote Card */}
                   <div className="absolute bottom-6 left-6 right-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-lg">
                      <p className="text-sm italic text-slate-700 dark:text-slate-300">
                        "Education is not just about learning software; it's about building the confidence to use it."
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <div className="h-0.5 w-8 bg-teal-500"></div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white uppercase">Rajesh Kumar</p>
                      </div>
                   </div>
                </div>
             </div>
             
             <div>
                <h2 className="text-sm font-bold text-teal-600 dark:text-teal-400 tracking-wider uppercase mb-3">Director's Message</h2>
                <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-8">
                  Committed to Excellence <br/> in Education
                </h3>
                
                <div className="space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                   <p>
                     Welcome to <strong>Shree Shyam Computers</strong>. Since our inception in 2015, we have had a singular vision: to make high-quality computer education accessible to every student in Sikar.
                   </p>
                   <p>
                     We understand that every student learns differently. That's why we maintain a strictly <strong>1:1 Student-Computer ratio</strong>. Whether you are learning basic typing or advanced accounting with Tally, you get your own system for the entire duration of the class.
                   </p>
                   <p>
                     Our focus is not just on passing exams like RSCIT, but on developing real-world skills that employers value. Discipline, punctuality, and accuracy are the core pillars of our training methodology.
                   </p>
                </div>
                
                <div className="mt-10 flex items-center gap-6">
                   <div className="flex flex-col">
                      <span className="text-3xl font-heading font-bold text-slate-900 dark:text-white">98%</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold">Pass Rate</span>
                   </div>
                   <div className="h-10 w-px bg-slate-200 dark:bg-slate-800"></div>
                   <div className="flex flex-col">
                      <span className="text-3xl font-heading font-bold text-slate-900 dark:text-white">4.9/5</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold">Student Rating</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
             <h2 className="text-sm font-bold text-teal-600 dark:text-teal-400 tracking-wider uppercase mb-3">Our Campus</h2>
             <h3 className="text-3xl font-heading font-bold text-slate-900 dark:text-white mb-4">World-Class Infrastructure</h3>
             <p className="text-slate-600 dark:text-slate-400">Designed to provide a distraction-free, professional learning environment.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-2 gap-6 h-auto md:h-[600px]">
             {/* Large Card - Lab */}
             <div className="md:col-span-2 md:row-span-2 bg-white dark:bg-black p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-12 opacity-5 dark:opacity-10 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity duration-500 transform group-hover:scale-110">
                   <Monitor size={300} />
                </div>
                
                <div className="relative z-10 h-full flex flex-col justify-end">
                   <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6 border border-blue-100 dark:border-blue-800">
                      <Monitor size={32} />
                   </div>
                   <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">Advanced Computer Lab</h3>
                   <ul className="space-y-3 text-slate-600 dark:text-slate-400 mb-6">
                      <li className="flex items-center gap-3"><CheckCircle size={18} className="text-teal-500" /> 50+ Latest Gen i5 Systems</li>
                      <li className="flex items-center gap-3"><CheckCircle size={18} className="text-teal-500" /> High-Speed Fiber Internet</li>
                      <li className="flex items-center gap-3"><CheckCircle size={18} className="text-teal-500" /> Licensed Software (MS Office, Tally)</li>
                      <li className="flex items-center gap-3"><CheckCircle size={18} className="text-teal-500" /> Ergonomic Seating</li>
                   </ul>
                </div>
             </div>
             
             {/* Small Card 1 - Comfort */}
             <div className="bg-white dark:bg-black p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-teal-500 dark:hover:border-teal-500 transition-colors group">
                 <div className="w-12 h-12 bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <ShieldCheck size={24} />
                 </div>
                 <h4 className="font-bold text-slate-900 dark:text-white text-xl mb-2">Fully AC Labs</h4>
                 <p className="text-sm text-slate-500 dark:text-slate-400">Climate controlled environment for comfortable learning all year round.</p>
             </div>

             {/* Small Card 2 - Timing */}
             <div className="bg-white dark:bg-black p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-orange-500 dark:hover:border-orange-500 transition-colors group">
                 <div className="w-12 h-12 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Clock size={24} />
                 </div>
                 <h4 className="font-bold text-slate-900 dark:text-white text-xl mb-2">Flexible Batches</h4>
                 <p className="text-sm text-slate-500 dark:text-slate-400">Batches available from 7:00 AM to 8:00 PM. Choose a time that suits you.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
               <h2 className="text-sm font-bold text-teal-600 dark:text-teal-400 tracking-wider uppercase mb-3">Our Team</h2>
               <h3 className="text-3xl font-heading font-bold text-slate-900 dark:text-white">Meet Your Mentors</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
               {[
                 { name: "Suresh Sharma", role: "Tally Expert", exp: "8 Years Exp", color: "blue" },
                 { name: "Anita Verma", role: "RSCIT Instructor", exp: "5 Years Exp", color: "teal" },
                 { name: "Vikram Singh", role: "Typing Coach", exp: "4 Years Exp", color: "orange" }
               ].map((member, i) => (
                  <div key={i} className="group bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                     <div className="w-24 h-24 mx-auto bg-white dark:bg-slate-800 rounded-full mb-4 flex items-center justify-center border-4 border-white dark:border-slate-700 shadow-md">
                        <Users className="text-slate-300 dark:text-slate-600" size={40} />
                     </div>
                     <h4 className="text-xl font-bold text-slate-900 dark:text-white">{member.name}</h4>
                     <p className={`text-sm font-medium text-${member.color}-600 dark:text-${member.color}-400 mb-2`}>{member.role}</p>
                     <span className="inline-block px-3 py-1 bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-full">
                        {member.exp}
                     </span>
                  </div>
               ))}
            </div>
         </div>
      </section>
    </>
  );
}

// Icon helper component
function BriefcaseIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

export default About;