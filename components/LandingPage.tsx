import React, { useState } from 'react';
import { Menu, Sparkles, Lock, Send, Stethoscope, ClipboardPlus, Check, Link as LinkIcon, FlaskConical, Paperclip, HeartPulse, FileText, Calendar } from 'lucide-react';

interface LandingPageProps {
  onStartChat: (initialMessage: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartChat }) => {
  const [heroInput, setHeroInput] = useState('');
  const [footerInput, setFooterInput] = useState('');

  const handleHeroSubmit = () => {
    if (heroInput.trim()) onStartChat(heroInput);
  };

  const handleFooterSubmit = () => {
    if (footerInput.trim()) onStartChat(footerInput);
  };

  return (
    <div id="landing-view" className="transition-opacity duration-500 bg-[#fbfaf9]">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 p-6 flex justify-between items-center z-50">
        <button className="p-2 hover:bg-stone-200/50 rounded-lg transition-colors">
          <Menu className="w-6 h-6 text-stone-600" />
        </button>
        <a href="#" className="px-5 py-2 bg-blue-50 text-blue-600 text-sm font-medium rounded-lg hover:bg-blue-100 transition-colors">
          Log in
        </a>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-4 md:px-6 flex flex-col items-center text-center max-w-4xl mx-auto">
        <div className="flex -space-x-3 mb-6">
          <div className="w-12 h-12 rounded-full border-2 border-[#fbfaf9] flex items-center justify-center bg-white shadow-sm z-30">
            <Sparkles className="w-5 h-5 text-stone-800" />
          </div>
          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=100&h=100" alt="Doctor" className="w-12 h-12 rounded-full border-2 border-[#fbfaf9] object-cover z-20" />
          <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=100&h=100" alt="Doctor" className="w-12 h-12 rounded-full border-2 border-[#fbfaf9] object-cover z-10" />
        </div>

        <h1 className="text-6xl md:text-7xl lg:text-8xl text-stone-900 mb-8 tracking-tight font-normal font-serif">
          Hi, I'm <span className="relative inline-block">Aria<span className="absolute -bottom-2 left-0 w-full h-1.5 border-b-[3px] border-blue-300 border-dotted"></span></span>
        </h1>

        <div className="space-y-4 max-w-2xl text-lg md:text-xl text-stone-600 font-light leading-relaxed">
          <p>I’m your private and personal AI doctor.</p>
          <p>As an AI doctor, my service is fast and free. I’ve already helped people <span className="font-medium text-stone-900">18,931,320</span> times!</p>
          <p>After we chat, if you want you can have a video visit with a top doctor for only $39.</p>
          <p className="mt-4">What can I help you with today?</p>
        </div>

        {/* Input Box Hero */}
        <div className="mt-12 w-full max-w-2xl relative group text-left">
          <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 p-2 pl-6 flex flex-col h-40 transition-shadow group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
            <input 
              type="text" 
              placeholder="Ask me anything about your health" 
              className="w-full mt-2 bg-transparent text-lg outline-none placeholder:text-stone-400 text-stone-800 font-light" 
              value={heroInput}
              onChange={(e) => setHeroInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleHeroSubmit()}
            />
            <div className="mt-auto flex justify-between items-end pb-2 pr-2">
              <span className="text-xs text-stone-300 font-medium ml-1">{heroInput.length} / 1152</span>
              <button onClick={handleHeroSubmit} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-colors text-sm">
                Get Started <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="flex justify-end mt-2 gap-1 items-center text-stone-400">
            <Lock className="w-3 h-3" />
            <span className="text-[10px] font-medium tracking-wide uppercase">HIPAA · Private</span>
          </div>
        </div>

        <div className="mt-16 inline-flex items-center gap-3 bg-white border border-stone-100 px-4 py-2 rounded-full shadow-sm">
          <div className="flex -space-x-2">
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=60&h=60" className="w-6 h-6 rounded-full border border-white" alt="User 1"/>
            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=60&h=60" className="w-6 h-6 rounded-full border border-white" alt="User 2"/>
          </div>
          <span className="text-xs font-medium text-stone-600">Over 18.9M+ consultations</span>
        </div>
      </header>

      {/* Divider Line */}
      <div className="w-px h-24 bg-gradient-to-b from-stone-200 to-transparent mx-auto"></div>

      {/* AI Service Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm border border-stone-100 mb-8">
            <Sparkles className="w-6 h-6 text-blue-500 fill-blue-500/20" />
          </div>
          
          <h2 className="text-5xl md:text-6xl text-stone-900 mb-6 tracking-tight font-normal font-serif">
            As an AI doctor, I provide fast<br/>and free service
          </h2>
          <p className="text-lg text-stone-500 font-light max-w-xl mx-auto leading-relaxed">
            I prioritize your privacy and our conversation is totally anonymous by default. With over 18.9 million consultations completed, I can help you get up to date information, answer questions, or get treatment.
          </p>

          <div className="relative mt-20 h-96 w-full flex items-end justify-center">
            <div className="relative z-10">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" alt="Patient" className="w-64 h-80 object-cover rounded-t-[100px] grayscale contrast-125 opacity-90 mask-image-b" />
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#fbfaf9] to-transparent"></div>
            </div>
            <div className="absolute inset-0 max-w-2xl mx-auto hidden md:block">
              <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=80&h=80" className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full border-2 border-white shadow-md object-cover" alt="Doc 1"/>
              <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=80&h=80" className="absolute top-10 left-[35%] w-12 h-12 rounded-full border-2 border-white shadow-md object-cover" alt="Doc 2"/>
              <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=80&h=80" className="absolute top-10 right-[35%] w-12 h-12 rounded-full border-2 border-white shadow-md object-cover" alt="Doc 3"/>
              <img src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=80&h=80" className="absolute top-32 left-[28%] w-12 h-12 rounded-full border-2 border-white shadow-md object-cover" alt="Doc 4"/>
              <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=80&h=80" className="absolute top-32 right-[28%] w-12 h-12 rounded-full border-2 border-white shadow-md object-cover" alt="Doc 5"/>
            </div>
          </div>
        </div>
      </section>

      {/* Chat Experience Section */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-5xl md:text-6xl text-stone-900 mb-6 tracking-tight font-normal font-serif">
            You can talk to me just like you<br/>would your regular doctor
          </h2>
          <p className="text-lg text-stone-500 font-light max-w-xl mx-auto">
            I can help you understand health issues, refill medications, answer health and lifestyle questions, and much more. I give you expert medical insights at your fingertips.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-[#efece8] rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="space-y-6">
            <div className="flex items-end gap-3">
              <div className="bg-white rounded-2xl rounded-bl-none shadow-sm p-4 max-w-[80%]">
                <p className="text-sm font-medium text-stone-800">Hey there Adam, what issue or question can I help you with today?</p>
              </div>
              <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=40&h=40" className="w-6 h-6 rounded-full mb-1" alt="AI Avatar"/>
            </div>
            <div className="flex items-center justify-end">
              <div className="bg-blue-50 text-blue-900 rounded-2xl rounded-br-none shadow-sm px-5 py-3">
                <p className="text-sm font-medium">I've got a rash on my arm</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="w-px h-32 bg-stone-200 mx-auto"></div>

      {/* Connection / Pricing Section */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center -space-x-3 mb-8">
            <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=80&h=80" className="w-14 h-14 rounded-full border-[3px] border-[#fbfaf9] object-cover" alt="Doc"/>
            <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=80&h=80" className="w-14 h-14 rounded-full border-[3px] border-[#fbfaf9] object-cover" alt="Doc"/>
            <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=80&h=80" className="w-14 h-14 rounded-full border-[3px] border-[#fbfaf9] object-cover" alt="Doc"/>
            <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=80&h=80" className="w-14 h-14 rounded-full border-[3px] border-[#fbfaf9] object-cover" alt="Doc"/>
          </div>

          <h2 className="text-5xl md:text-6xl text-stone-900 mb-8 tracking-tight font-normal leading-tight font-serif">
            When we're done chatting, I can connect you to a human doctor for just $39
          </h2>

          <div className="inline-block px-4 py-1.5 rounded-full border border-green-200 bg-green-50 text-green-700 text-xs font-semibold mb-12 tracking-wide uppercase">
            Appointments available instantly, 24/7
          </div>

          <p className="text-lg text-stone-500 font-light max-w-xl mx-auto mb-16">
            If you want, you can book a follow up with one of our doctors to get your prescriptions, talk about our AI findings, confirm a diagnosis, or get specialist help.
          </p>

          <div className="max-w-lg mx-auto space-y-4 text-left">
            <div className="bg-white p-5 rounded-2xl shadow-[0_2px_10px_rgb(0,0,0,0.03)] border border-stone-100 flex gap-5 items-center">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                <Stethoscope className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-stone-900">Top licensed U.S doctors</h4>
                <p className="text-sm text-stone-500">Available in all 50 states</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-[0_2px_10px_rgb(0,0,0,0.03)] border border-stone-100 flex gap-5 items-center">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                <ClipboardPlus className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-stone-900">Full service care</h4>
                <p className="text-sm text-stone-500">Prescriptions, referrals & treatment</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-[0_2px_10px_rgb(0,0,0,0.03)] border border-stone-100 flex gap-5 items-center">
              <div className="w-10 h-10 rounded-full bg-stone-50 flex items-center justify-center shrink-0">
                <Check className="w-5 h-5 text-stone-600" />
              </div>
              <div>
                <h4 className="font-semibold text-stone-900">No insurance needed</h4>
                <p className="text-sm text-stone-500">All notes available in Medifly</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History / Memory Section */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl text-stone-900 mb-6 tracking-tight font-normal font-serif">
            I'll remember your health history so you don't have to
          </h2>
          <p className="text-lg text-stone-500 font-light max-w-xl mx-auto mb-20">
            Skip the repetitive intake forms. I maintain your complete health timeline, remembering things like medications, lab results, and more.
          </p>

          <div className="relative w-80 h-80 mx-auto flex items-center justify-center">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg relative z-10">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200" className="w-full h-full object-cover" alt="Patient History"/>
            </div>
            <div className="absolute inset-0 animate-spin-slow">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 bg-white p-3 rounded-full shadow-sm border border-stone-100">
                <LinkIcon className="w-5 h-5 text-blue-500" />
              </div>
              <div className="absolute top-[25%] right-[5%] bg-white p-3 rounded-full shadow-sm border border-stone-100">
                <FlaskConical className="w-5 h-5 text-blue-500" />
              </div>
              <div className="absolute bottom-[25%] right-[5%] bg-white p-3 rounded-full shadow-sm border border-stone-100">
                <Paperclip className="w-5 h-5 text-blue-500" />
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4 bg-white p-3 rounded-full shadow-sm border border-stone-100">
                <HeartPulse className="w-5 h-5 text-blue-500" />
              </div>
              <div className="absolute bottom-[25%] left-[5%] bg-white p-3 rounded-full shadow-sm border border-stone-100">
                <FileText className="w-5 h-5 text-blue-500" />
              </div>
              <div className="absolute top-[25%] left-[5%] bg-white p-3 rounded-full shadow-sm border border-stone-100">
                <Calendar className="w-5 h-5 text-blue-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="py-24 px-4 bg-[#fbfaf9]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl text-stone-900 mb-8 tracking-tight font-normal font-serif">
            Don't worry, everything is private, HIPAA secure, and your data is yours
          </h2>
          <p className="text-lg text-stone-500 font-light max-w-2xl mx-auto mb-12">
            Every conversation, diagnosis, and health detail is encrypted and stored securely. I never use your chat data for AI training without permission.
          </p>

          <div className="relative w-full max-w-2xl mx-auto h-64 overflow-hidden rounded-t-[3rem] mt-12">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover object-top opacity-80" alt="Privacy"/>
            <div className="absolute inset-0 fade-overlay"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
              <Lock className="w-4 h-4 text-stone-800" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="py-24 px-4 bg-[#fbfaf9] border-t border-stone-200">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          
          <div className="w-12 h-12 rounded-full border border-stone-200 flex items-center justify-center bg-white shadow-sm mb-6">
            <Sparkles className="w-5 h-5 text-blue-600" />
          </div>

          <h2 className="text-5xl md:text-6xl text-stone-900 mb-10 tracking-tight font-normal font-serif">
            Start a <span className="border-b-[3px] border-blue-200 border-dotted pb-1">FREE</span> Consult
          </h2>

          {/* Input Box Repeat */}
          <div className="w-full max-w-xl relative group mb-20 text-left">
            <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 p-2 pl-6 flex flex-col h-32 transition-shadow group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
              <input 
                type="text" 
                placeholder="Ask me anything about your health" 
                className="w-full mt-2 bg-transparent text-lg outline-none placeholder:text-stone-400 text-stone-800 font-light" 
                value={footerInput}
                onChange={(e) => setFooterInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleFooterSubmit()}
              />
              <div className="mt-auto flex justify-between items-end pb-2 pr-2">
                <span className="text-xs text-stone-300 font-medium ml-1">{footerInput.length} / 1152</span>
                <button onClick={handleFooterSubmit} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors text-sm">
                  Get Started <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="flex justify-end mt-2 gap-1 items-center text-stone-400">
              <Lock className="w-3 h-3" />
              <span className="text-[10px] font-medium tracking-wide uppercase">HIPAA · Private</span>
            </div>
          </div>

          {/* Footer Links */}
          <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center pt-10 border-t border-stone-100 gap-8">
            <div className="flex flex-col items-start gap-2">
              <span className="text-xl font-serif font-semibold text-blue-600">medifly<span className="text-blue-400 text-sm align-top">+</span></span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 text-left">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-stone-900 mb-1">Company</span>
                <a href="#" className="text-xs text-stone-500 hover:text-stone-800">About</a>
                <a href="#" className="text-xs text-stone-500 hover:text-stone-800">Contact Us</a>
                <a href="#" className="text-xs text-stone-500 hover:text-stone-800">Careers</a>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-stone-900 mb-1">Legal</span>
                <a href="#" className="text-xs text-stone-500 hover:text-stone-800">Privacy Policy</a>
                <a href="#" className="text-xs text-stone-500 hover:text-stone-800">Terms of Service</a>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-stone-900 mb-1">Certifications</span>
                <a href="#" className="text-xs text-stone-500 hover:text-stone-800">Legit Script</a>
                <a href="#" className="text-xs text-stone-500 hover:text-stone-800">HIPAA</a>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-stone-900 mb-1">Support</span>
                <a href="#" className="text-xs text-stone-500 hover:text-stone-800">FAQ</a>
                <a href="#" className="text-xs text-stone-500 hover:text-stone-800">Feedback</a>
              </div>
            </div>
          </div>
          
          <div className="w-full mt-10 text-left text-[10px] text-stone-400 leading-relaxed border-t border-stone-100 pt-6">
            Always discuss Medifly output with a doctor. Medifly is an AI doctor, not a licensed doctor, does not practice medicine, and does not provide medical advice or patient care. By using Medifly, you agree to our <a href="#" className="underline">Terms of Service</a> & <a href="#" className="underline">Privacy Policy</a>.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
