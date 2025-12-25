import React, { useState } from 'react';
import { BookOpen, Monitor, Keyboard, CheckCircle, ChevronDown, ChevronUp, Cpu, Sparkles, Clock, FileText } from 'lucide-react';

function Courses() {
  // State for syllabus accordions
  const [openSyllabus, setOpenSyllabus] = useState(null);

  const toggleSyllabus = (id) => {
    setOpenSyllabus(openSyllabus === id ? null : id);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-white dark:bg-slate-950 overflow-hidden transition-colors duration-300">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
             <div className="absolute -top-[10%] right-[10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
             <div className="absolute top-[20%] left-[10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-[10px] sm:text-xs font-bold text-slate-600 dark:text-slate-400 mb-6 shadow-sm animate-fade-in-up">
            <Sparkles size={14} className="text-yellow-500" /> Professional Curriculum
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-heading font-extrabold text-slate-900 dark:text-white mb-6 leading-tight animate-fade-in-up animation-delay-200">
            Curriculum Built for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Real-World Careers</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-400 px-2">
            We don't just help you pass exams. We equip you with the practical skills, shortcuts, and industry knowledge needed to succeed in the workplace.
          </p>
        </div>
      </section>

      {/* Course 1: RSCIT */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold rounded-lg mb-4">
                Government Certified
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-6">RSCIT Course</h2>
              <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Rajasthan State Certificate in Information Technology (RSCIT) is a high-quality and low-cost IT literacy course which offers a novel curriculum, excellent study material and learning management system in both Hindi and English.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8">
                <div className="flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
                  <div className="bg-blue-50 dark:bg-slate-700 p-2 rounded-lg">
                    <Clock className="text-blue-500" size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Duration</p>
                    <p className="text-slate-900 dark:text-white font-bold">3 Months</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
                  <div className="bg-blue-50 dark:bg-slate-700 p-2 rounded-lg">
                    <FileText className="text-blue-500" size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Certificate</p>
                    <p className="text-slate-900 dark:text-white font-bold">VMOU / RKCL</p>
                  </div>
                </div>
              </div>

              {/* Accordion */}
              <div className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => toggleSyllabus('rscit')}
                  className="w-full flex justify-between items-center p-5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base text-left">View Syllabus Breakdown</span>
                  {openSyllabus === 'rscit' ? <ChevronUp size={20} className="flex-shrink-0" /> : <ChevronDown size={20} className="flex-shrink-0" />}
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openSyllabus === 'rscit' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="p-5 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
                    <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-blue-500 mt-0.5 flex-shrink-0" /> Introduction to Computers & Internet</li>
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-blue-500 mt-0.5 flex-shrink-0" /> Microsoft Word (Professional Documentation)</li>
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-blue-500 mt-0.5 flex-shrink-0" /> Microsoft Excel (Spreadsheets & Formulas)</li>
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-blue-500 mt-0.5 flex-shrink-0" /> Microsoft PowerPoint (Presentations)</li>
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-blue-500 mt-0.5 flex-shrink-0" /> Cyber Security & Digital Payments</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2 relative group">
               <div className="absolute inset-0 bg-blue-500/20 rounded-3xl blur-3xl transform group-hover:scale-105 transition-transform duration-500"></div>
               <div className="relative bg-gradient-to-br from-blue-50 to-white dark:from-slate-800 dark:to-slate-900 rounded-3xl p-8 sm:p-12 flex items-center justify-center min-h-[300px] md:min-h-[400px] border border-blue-100 dark:border-slate-700 shadow-xl group-hover:-translate-y-2 transition-transform duration-500">
                  <BookOpen size={100} className="text-blue-500 dark:text-blue-400 drop-shadow-2xl md:w-[140px] md:h-[140px]" strokeWidth={1} />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course 2: Tally */}
      <section className="py-16 md:py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="relative group">
               <div className="absolute inset-0 bg-teal-500/20 rounded-3xl blur-3xl transform group-hover:scale-105 transition-transform duration-500"></div>
               <div className="relative bg-gradient-to-br from-teal-50 to-white dark:from-slate-800 dark:to-slate-900 rounded-3xl p-8 sm:p-12 flex items-center justify-center min-h-[300px] md:min-h-[400px] border border-teal-100 dark:border-slate-700 shadow-xl group-hover:-translate-y-2 transition-transform duration-500">
                  <Monitor size={100} className="text-teal-500 dark:text-teal-400 drop-shadow-2xl md:w-[140px] md:h-[140px]" strokeWidth={1} />
               </div>
            </div>

            <div>
              <div className="inline-block px-3 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 text-xs font-bold rounded-lg mb-4">
                Job Oriented
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-6">Tally Prime & GST</h2>
              <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Become a professional accountant. This course covers everything from basic journal entries to advanced GST filing, inventory management, and payroll. We use the latest licensed version of Tally Prime.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8">
                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
                  <div className="bg-teal-50 dark:bg-slate-800 p-2 rounded-lg">
                    <Clock className="text-teal-500" size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Duration</p>
                    <p className="text-slate-900 dark:text-white font-bold">45 - 90 Days</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
                  <div className="bg-teal-50 dark:bg-slate-800 p-2 rounded-lg">
                    <FileText className="text-teal-500" size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Projects</p>
                    <p className="text-slate-900 dark:text-white font-bold">Real-time Data</p>
                  </div>
                </div>
              </div>

              {/* Accordion */}
              <div className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => toggleSyllabus('tally')}
                  className="w-full flex justify-between items-center p-5 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base text-left">View Syllabus Breakdown</span>
                  {openSyllabus === 'tally' ? <ChevronUp size={20} className="flex-shrink-0" /> : <ChevronDown size={20} className="flex-shrink-0" />}
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openSyllabus === 'tally' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="p-5 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
                    <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-teal-500 mt-0.5 flex-shrink-0" /> Company Creation & Accounting Masters</li>
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-teal-500 mt-0.5 flex-shrink-0" /> Inventory Management (Stock Groups/Items)</li>
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-teal-500 mt-0.5 flex-shrink-0" /> GST Calculation (IGST, CGST, SGST)</li>
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-teal-500 mt-0.5 flex-shrink-0" /> Payroll Management & Banking</li>
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-teal-500 mt-0.5 flex-shrink-0" /> Generating Balance Sheet & P/L Account</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course 3: Typing */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-bold rounded-lg mb-4">
                Skill Builder
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-6">Professional Typing</h2>
              <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Essential for LDC (Lower Division Clerk), Data Entry Operators, and Stenographer exams. We focus on proper finger placement (Touch Typing) to ensure speed without looking at the keyboard.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8">
                <div className="flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
                  <div className="bg-orange-50 dark:bg-slate-700 p-2 rounded-lg">
                    <Clock className="text-orange-500" size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Duration</p>
                    <p className="text-slate-900 dark:text-white font-bold">Monthly</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
                  <div className="bg-orange-50 dark:bg-slate-700 p-2 rounded-lg">
                    <Keyboard className="text-orange-500" size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Software</p>
                    <p className="text-slate-900 dark:text-white font-bold">Sony / Tutor</p>
                  </div>
                </div>
              </div>

              {/* Accordion */}
              <div className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => toggleSyllabus('typing')}
                  className="w-full flex justify-between items-center p-5 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base text-left">View Details</span>
                  {openSyllabus === 'typing' ? <ChevronUp size={20} className="flex-shrink-0" /> : <ChevronDown size={20} className="flex-shrink-0" />}
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openSyllabus === 'typing' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="p-5 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
                    <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-orange-500 mt-0.5 flex-shrink-0" /> Hindi Typing (Devlys 010 & Kruti Dev)</li>
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-orange-500 mt-0.5 flex-shrink-0" /> English Speed Building</li>
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-orange-500 mt-0.5 flex-shrink-0" /> Accuracy Workshops</li>
                      <li className="flex items-start gap-3"><CheckCircle size={18} className="text-orange-500 mt-0.5 flex-shrink-0" /> Exam-Simulation Tests</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2 relative group">
               <div className="absolute inset-0 bg-orange-500/20 rounded-3xl blur-3xl transform group-hover:scale-105 transition-transform duration-500"></div>
               <div className="relative bg-gradient-to-br from-orange-50 to-white dark:from-slate-800 dark:to-slate-900 rounded-3xl p-8 sm:p-12 flex items-center justify-center min-h-[300px] md:min-h-[400px] border border-orange-100 dark:border-slate-700 shadow-xl group-hover:-translate-y-2 transition-transform duration-500">
                  <Keyboard size={100} className="text-orange-500 dark:text-orange-400 drop-shadow-2xl md:w-[140px] md:h-[140px]" strokeWidth={1} />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Special Section */}
      <section className="py-16 md:py-24 bg-slate-950 text-white relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/30 rounded-full blur-[120px] animate-pulse"></div>
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-[100px] animate-pulse"></div>
         
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 md:p-16 relative overflow-hidden shadow-2xl group hover:border-purple-500/50 transition-colors duration-500">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500"></div>
               
               <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
                  <div>
                     <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-500/20 border border-purple-500/50 text-purple-300 text-xs font-bold rounded-full mb-6 md:mb-8 shadow-lg shadow-purple-500/20">
                        <Cpu size={14} className="animate-pulse" /> Coming Soon
                     </div>
                     <h2 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold mb-6 leading-tight">
                        AI & Prompt <br className="hidden sm:block" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Engineering</span>
                     </h2>
                     <p className="text-base sm:text-lg text-slate-300 mb-8 md:mb-10 max-w-lg leading-relaxed">
                        The future belongs to those who can command AI. Learn how to use ChatGPT, Midjourney, and other AI tools to automate tasks and boost productivity 10x.
                     </p>
                     
                     <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-purple-50 hover:scale-105 transition-all shadow-xl shadow-purple-500/20">
                        Join Priority Waitlist
                     </button>
                  </div>
                  
                  <div className="hidden md:flex justify-center relative">
                     <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full blur-3xl opacity-40 animate-pulse"></div>
                     <Cpu size={220} className="relative z-10 text-white drop-shadow-[0_0_30px_rgba(168,85,247,0.5)] transform group-hover:rotate-12 transition-transform duration-700" strokeWidth={0.8} />
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 md:py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 md:mb-12 text-slate-900 dark:text-white">Quick Comparison</h2>
            <div className="overflow-x-auto rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg">
               <table className="w-full bg-white dark:bg-slate-900 text-left border-collapse min-w-[600px]">
                  <thead className="bg-slate-50 dark:bg-slate-950">
                     <tr>
                        <th className="p-4 sm:p-6 text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">Course</th>
                        <th className="p-4 sm:p-6 text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">Duration</th>
                        <th className="p-4 sm:p-6 text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">Eligibility</th>
                        <th className="p-4 sm:p-6 text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">Ideal For</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                     <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="p-4 sm:p-6 font-bold text-slate-900 dark:text-white text-sm sm:text-base">RSCIT</td>
                        <td className="p-4 sm:p-6 text-slate-600 dark:text-slate-400 text-sm sm:text-base">3 Months</td>
                        <td className="p-4 sm:p-6 text-slate-600 dark:text-slate-400 text-sm sm:text-base">10th Pass</td>
                        <td className="p-4 sm:p-6 text-slate-600 dark:text-slate-400 text-sm sm:text-base">Govt. Job Aspirants</td>
                     </tr>
                     <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="p-4 sm:p-6 font-bold text-slate-900 dark:text-white text-sm sm:text-base">Tally Prime</td>
                        <td className="p-4 sm:p-6 text-slate-600 dark:text-slate-400 text-sm sm:text-base">2-3 Months</td>
                        <td className="p-4 sm:p-6 text-slate-600 dark:text-slate-400 text-sm sm:text-base">12th / Commerce</td>
                        <td className="p-4 sm:p-6 text-slate-600 dark:text-slate-400 text-sm sm:text-base">Accountants</td>
                     </tr>
                     <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="p-4 sm:p-6 font-bold text-slate-900 dark:text-white text-sm sm:text-base">Pro Typing</td>
                        <td className="p-4 sm:p-6 text-slate-600 dark:text-slate-400 text-sm sm:text-base">Monthly</td>
                        <td className="p-4 sm:p-6 text-slate-600 dark:text-slate-400 text-sm sm:text-base">Anyone</td>
                        <td className="p-4 sm:p-6 text-slate-600 dark:text-slate-400 text-sm sm:text-base">Data Entry / LDC</td>
                     </tr>
                  </tbody>
               </table>
            </div>
            <p className="mt-4 text-center text-xs text-slate-400 block md:hidden">Swipe left/right to see full table</p>
         </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
         <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-center mb-10 md:mb-12 text-slate-900 dark:text-white">Frequently Asked Questions</h2>
            <div className="space-y-4">
               {[
                 { q: "Is the RSCIT certificate valid for all government jobs?", a: "Yes, the RSCIT certificate issued by VMOU/RKCL is mandatory and valid for almost all Rajasthan state government vacancies like Patwari, LDC, and Police Constable." },
                 { q: "Can I pay the fees in installments?", a: "Yes, we understand student needs. You can pay the course fees in 2-3 easy installments." },
                 { q: "Do you provide study material?", a: "Absolutely. For RSCIT, we provide the official RKCL book. For Tally and Typing, we provide our own practice notes and worksheets." },
                 { q: "Can I join the AI course now?", a: "The AI course is currently in the planning phase. You can join our waitlist to get notified as soon as admissions open." }
               ].map((faq, i) => (
                  <div key={i} className="bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                     <h4 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-3">{faq.q}</h4>
                     <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">{faq.a}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>
    </>
  );
}

export default Courses;
