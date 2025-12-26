import React, { useState } from 'react';
import { BookOpen, Monitor, Keyboard, CheckCircle, ArrowRight, MapPin, Phone, Mail, Star, Award, Users, Loader2 } from 'lucide-react';

function Home() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // REPLACE THIS with your Google Apps Script Web App URL
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyp4zOpKsqIsGx0krhMLMBTRzoTjfRIwxJp75eU4N5c_boP3sV51BZANgqpM8zgs-59/exec'; 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      if (SCRIPT_URL === '#') {
        throw new Error("Please configure the SCRIPT_URL with your Google Apps Script URL.");
      }

      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      setSubmitStatus('success');
      setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('Error submitting inquiry:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const courses = [
    {
      id: 'rscit',
      title: 'RSCIT Course',
      desc: 'Govt. recognized IT diploma essential for state jobs. Covers Word, Excel, PowerPoint, and Internet basics.',
      icon: <BookOpen size={28} />,
      badge: 'Govt. Certified',
      isPopular: false
    },
    {
      id: 'tally',
      title: 'Tally Prime & GST',
      desc: 'Complete accounting solution. Learn voucher entry, inventory, payroll, and GST return filing from experts.',
      icon: <Monitor size={28} />,
      badge: 'Job Ready',
      isPopular: true
    },
    {
      id: 'typing',
      title: 'Pro Typing',
      desc: 'Hindi & English typing mastery. We use specialized software to boost your speed to 40+ WPM with 100% accuracy.',
      icon: <Keyboard size={28} />,
      badge: 'Exam Special',
      isPopular: false
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10 bg-slate-50 dark:bg-slate-950">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-[100px] opacity-60 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] opacity-60"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Text Content */}
            <div className="hero-content space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-teal-700 dark:text-teal-400 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                </span>
                Admissions Open for 2025 Batch
              </div>
              
              <h1 className="text-5xl md:text-7xl font-heading font-extrabold leading-tight">
                Future-Ready <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-600">
                  Computer Skills
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Master <strong>RSCIT, Tally Prime, and Typing</strong> at Shree Shyam Computers. We blend traditional teaching with modern technology to build your career.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href="#courses" className="group px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl transition-all hover:scale-105 hover:shadow-xl hover:shadow-teal-500/20 flex items-center justify-center gap-2">
                  Start Learning 
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#contact" className="px-8 py-4 bg-transparent border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-white font-bold rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                  Book Demo
                </a>
              </div>

              <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-wrap justify-center lg:justify-start gap-8">
                <div>
                  <h4 className="text-3xl font-bold text-slate-900 dark:text-white">100%</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Practical</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-slate-900 dark:text-white">5k+</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Students</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-slate-900 dark:text-white">10+</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Years</p>
                </div>
              </div>
            </div>

            {/* Visual */}
            <div className="hero-image relative hidden lg:block">
              <div className="relative z-10 bg-gradient-to-br from-slate-100 to-white dark:from-slate-800 dark:to-slate-900 p-2 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 transform rotate-2 hover:rotate-0 transition-all duration-700">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden relative bg-slate-200 dark:bg-slate-800 group">
                   {/* Abstract Tech Illustration Placeholder */}
                   <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-300 dark:text-slate-600">
                      <Monitor size={80} strokeWidth={1} />
                      <div className="mt-4 flex gap-2">
                        <div className="w-16 h-2 bg-current rounded-full opacity-20"></div>
                        <div className="w-8 h-2 bg-current rounded-full opacity-20"></div>
                      </div>
                      <div className="mt-2 w-24 h-2 bg-current rounded-full opacity-20"></div>
                   </div>
                   
                   {/* Floating Elements */}
                   <div className="absolute top-6 left-6 p-4 bg-white dark:bg-slate-800/90 backdrop-blur rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 animate-bounce delay-700">
                      <div className="flex items-center gap-3">
                        <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg text-green-600 dark:text-green-400">
                          <CheckCircle size={20} />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 dark:text-white">ISO Certified</p>
                          <p className="text-[10px] text-slate-500">Quality Education</p>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
              
              {/* Decorative Blur */}
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500 to-blue-500 rounded-3xl blur-2xl opacity-20 -z-10"></div>
            </div>

          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-teal-600 dark:text-teal-400 tracking-wider uppercase mb-3">Our Programs</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-6">Master In-Demand Skills</h3>
            <p className="text-slate-600 dark:text-slate-400">Industry-standard curriculum designed to get you hired.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div 
                key={course.id} 
                className={`service-card group rounded-2xl p-8 border transition-all duration-500 relative overflow-hidden flex flex-col ${
                  course.isPopular 
                    ? 'bg-slate-900 dark:bg-slate-800 border-slate-800 dark:border-slate-700 shadow-xl md:-translate-y-4' 
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-teal-500/50'
                }`}
              >
                {course.isPopular && (
                  <div className="absolute inset-0 bg-gradient-to-b from-teal-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                )}
                
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-all duration-300 ${
                  course.isPopular 
                    ? 'bg-teal-500 text-white' 
                    : 'bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-teal-600 dark:text-teal-400'
                }`}>
                  {course.icon}
                </div>
                
                <div className="mb-4">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded ${
                    course.isPopular ? 'bg-teal-500/20 text-teal-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}>
                    {course.badge}
                  </span>
                </div>

                <h4 className={`text-xl font-bold mb-3 ${course.isPopular ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                  {course.title}
                </h4>
                
                <p className={`text-sm leading-relaxed mb-8 flex-grow ${course.isPopular ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'}`}>
                  {course.desc}
                </p>
                
                <div className={`flex items-center gap-2 text-sm font-bold cursor-pointer group-hover:gap-4 transition-all ${
                  course.isPopular ? 'text-teal-400' : 'text-teal-600 dark:text-teal-400'
                }`}>
                  {course.isPopular ? 'Enroll Now' : 'Learn More'} <ArrowRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="about" className="py-24 bg-white dark:bg-slate-900/50 relative overflow-hidden transition-colors duration-300">
         {/* Background Grid */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <div className="order-2 md:order-1 grid grid-cols-2 gap-4">
                <div className="stat-item bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:border-teal-500 transition-colors">
                  <Award className="text-teal-500 mb-4" size={32} />
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white">Certified</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Govt Approved Center</p>
                </div>
                <div className="stat-item bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 translate-y-8 hover:border-blue-500 transition-colors">
                  <Users className="text-blue-500 mb-4" size={32} />
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white">Expert</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Dedicated Faculty</p>
                </div>
                <div className="stat-item bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:border-orange-500 transition-colors">
                  <Monitor className="text-orange-500 mb-4" size={32} />
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white">1:1 Lab</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">One Student One PC</p>
                </div>
                <div className="stat-item bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 translate-y-8 hover:border-purple-500 transition-colors">
                  <Star className="text-purple-500 mb-4" size={32} />
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white">Top Rated</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Student Choice</p>
                </div>
             </div>
             
             <div className="order-1 md:order-2 section-header">
                <h2 className="text-sm font-bold text-teal-600 dark:text-teal-400 tracking-wider uppercase mb-3">Why SSC?</h2>
                <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-6">
                  Experience the <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-500">SSC Difference</span>
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  We don't just teach software; we build confidence. Our labs are equipped with high-performance systems, and our faculty brings years of real-world industry experience to the classroom.
                </p>
                
                <button className="px-6 py-3 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white font-bold rounded-lg hover:bg-teal-500 hover:text-white dark:hover:bg-teal-600 transition-all flex items-center gap-2">
                  Visit Campus <MapPin size={18} />
                </button>
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-slate-100 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-header text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-teal-600 dark:text-teal-400 tracking-wider uppercase mb-3">Student Stories</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-6">What Our Students Say</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Rahul Sharma", course: "Tally Prime", text: "The practical training at SSC is unmatched. I learned GST filling here and got a job immediately after the course." },
              { name: "Priya Gupta", course: "RSCIT", text: "Best center for RSCIT. The teachers are very helpful and the computer lab is fully air-conditioned and modern." },
              { name: "Amit Verma", course: "Typing Pro", text: "My typing speed went from 15 to 45 WPM in just 2 months. Highly recommend SSC for anyone preparing for LDC exams." }
            ].map((testimonial, i) => (
              <div key={i} className="testimonial-card bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 relative">
                <div className="absolute -top-4 left-8 bg-teal-500 text-white p-2 rounded-lg">
                  <Star size={20} fill="currentColor" />
                </div>
                <p className="text-slate-600 dark:text-slate-300 italic mb-6 pt-4">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-500 dark:text-slate-400">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white text-sm">{testimonial.name}</h5>
                    <p className="text-xs text-teal-600 dark:text-teal-400 font-medium">{testimonial.course} Student</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Section */}
      <section id="contact" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 dark:bg-black rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            
            <div className="p-12 md:w-1/2 flex flex-col justify-between bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-black text-white relative overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
               
               <div>
                 <h3 className="text-3xl font-heading font-bold mb-2">Send an Inquiry</h3>
                 <p className="text-slate-400 mb-8">Have questions? Our team is here to help you choose the right course.</p>
                 
                 <div className="space-y-6">
                    <div className="flex items-start gap-4">
                       <MapPin className="text-teal-500 mt-1" size={24} />
                       <div>
                         <h5 className="font-bold text-lg">Visit Us</h5>
                         <p className="text-slate-400 mt-1 text-sm">Near Main Market, Opp. City Bank<br />Jaipur Road, Sikar (Raj.)</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-4">
                       <Phone className="text-teal-500 mt-1" size={24} />
                       <div>
                         <h5 className="font-bold text-lg">Call Us</h5>
                         <p className="text-slate-400 mt-1 text-sm">+91 98765 43210</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-4">
                       <Mail className="text-teal-500 mt-1" size={24} />
                       <div>
                         <h5 className="font-bold text-lg">Email Us</h5>
                         <p className="text-slate-400 mt-1 text-sm">info@shreeshyamcomputers.com</p>
                       </div>
                    </div>
                 </div>
               </div>
               
               <div className="mt-12">
                 <p className="text-slate-500 text-xs">Mon - Sat: 08:00 AM - 08:00 PM</p>
               </div>
            </div>

            <div className="p-12 md:w-1/2 bg-white dark:bg-slate-900">
               <form onSubmit={handleSubmit} className="space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">First Name</label>
                     <input 
                        type="text" 
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-colors" 
                      />
                   </div>
                   <div className="space-y-2">
                     <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Last Name</label>
                     <input 
                        type="text" 
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-colors" 
                      />
                   </div>
                 </div>

                 <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Email Address</label>
                   <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-colors" 
                    />
                 </div>
                 
                 <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Phone</label>
                   <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-colors" 
                    />
                 </div>
                 
                 <div className="space-y-2">
                   <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Message</label>
                   <textarea 
                      rows="3" 
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-teal-500 transition-colors"
                    ></textarea>
                 </div>
                 
                 <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-teal-500/30 flex items-center justify-center gap-2 disabled:opacity-70"
                 >
                   {isSubmitting ? (
                     <>
                       <Loader2 size={20} className="animate-spin" />
                       Sending...
                     </>
                   ) : 'Submit Inquiry'}
                 </button>

                 {submitStatus === 'success' && (
                   <p className="text-sm font-bold text-green-600 dark:text-green-400 text-center animate-fade-in-up">
                     Inquiry submitted successfully! We'll contact you soon.
                   </p>
                 )}
                 {submitStatus === 'error' && (
                   <p className="text-sm font-bold text-red-600 dark:text-red-400 text-center animate-fade-in-up">
                     Something went wrong. Please try again later.
                   </p>
                 )}
               </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
