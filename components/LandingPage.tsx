import React, { useState, useEffect } from 'react';
import { SearchIcon, GearIcon, CloudIcon, PuzzleIcon, BotIcon, SunIcon, MoonIcon, CodeBracketIcon, ServerStackIcon, AcademicCapIcon, ChevronDownIcon, StarIcon } from './Icons';

interface LandingPageProps {
  onNavigateToChat: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const AnimatedCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode; delay: string }> = ({ icon, title, children, delay }) => (
    <div
        className="bg-component-light/60 dark:bg-component-dark/60 p-6 rounded-2xl shadow-lg backdrop-blur-lg border border-border-light/20 dark:border-border-dark/20 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:border-primary-dark/50"
        style={{ animation: `fadeInUp 0.8s ease-out ${delay} forwards`, opacity: 0 }}
    >
        <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-gradient-to-br from-primary-light/10 to-transparent dark:from-primary-dark/10 dark:to-transparent mb-4 ring-1 ring-inset ring-primary-light/20 dark:ring-primary-dark/20">
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-2 text-text-light dark:text-text-dark">{title}</h3>
        <p className="text-text-secondary-light dark:text-text-secondary-dark">{children}</p>
    </div>
);

const FaqItem: React.FC<{ question: string; children: React.ReactNode }> = ({ question, children }) => {
    const [isOpen, setIsOpen] = useState(false);
  
    return (
      <div className="border-b border-border-light dark:border-border-dark">
        <button
          className="flex justify-between items-center w-full py-5 text-left"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="text-lg font-medium text-text-light dark:text-text-dark">{question}</span>
          <ChevronDownIcon className={`w-6 h-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        <div className={`grid overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
            <div className="overflow-hidden">
                 <div className="pb-5 pr-4 text-text-secondary-light dark:text-text-secondary-dark">
                    {children}
                 </div>
            </div>
        </div>
      </div>
    );
};


const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToChat, theme, toggleTheme }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
        setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark transition-colors duration-300 overflow-x-hidden antialiased">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl z-50 border-b border-border-light dark:border-border-dark">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
             <BotIcon className="w-8 h-8 text-primary-light dark:text-primary-dark"/>
             <span className="text-xl font-bold">DevOps AI</span>
          </div>
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={onNavigateToChat}
                className="font-medium text-text-secondary-light dark:text-text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-all transform hover:-translate-y-0.5"
              >
                AI Assistant
              </button>
            </div>
            <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-text-secondary-light dark:text-text-secondary-dark hover:bg-component-light dark:hover:bg-component-dark hover:text-primary-light dark:hover:text-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light dark:focus:ring-primary-dark focus:ring-offset-background-light dark:focus:ring-offset-background-dark transition-all transform hover:scale-110"
                aria-label="Toggle theme"
            >
                {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative text-center pt-32 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden">
            <div className="absolute inset-0 h-full w-full bg-background-light dark:bg-background-dark bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] -z-20"></div>
            <div 
                className="pointer-events-none absolute -inset-px transition duration-300"
                style={{
                    background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.1), transparent 80%)`
                }}
            ></div>
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-blue-400 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-subtleFloat -z-10 dark:opacity-20"></div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-indigo-400 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-subtleFloat [animation-delay:-4s] -z-10 dark:opacity-20"></div>
            
            <div className="container mx-auto relative z-10 animate-fadeInUp">
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary-light to-accent-light dark:from-primary-dark dark:to-blue-400 leading-tight">Build, Deploy & Automate with an AI Co-Pilot</h1>
                <p className="text-lg md:text-xl max-w-3xl mx-auto text-text-secondary-light dark:text-text-secondary-dark mb-8" style={{animation: 'fadeInUp 0.8s ease-out 0.2s forwards', opacity: 0}}>
                    Streamline your entire DevOps lifecycle. From generating Dockerfiles and Kubernetes manifests to debugging CI/CD pipelines, get expert assistance in seconds.
                </p>
                <div style={{animation: 'fadeInUp 0.8s ease-out 0.4s forwards', opacity: 0}}>
                    <button onClick={onNavigateToChat} className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-lg font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-blue-500 to-indigo-500 group-hover:from-blue-500 group-hover:to-indigo-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 transition-all transform hover:scale-105 hover:shadow-2xl">
                         <span className="relative px-8 py-3 transition-all ease-in duration-75 bg-component-light dark:bg-component-dark rounded-md group-hover:bg-opacity-0">
                           Ask the AI
                         </span>
                    </button>
                </div>
                <div className="mt-12" style={{animation: 'fadeInUp 0.8s ease-out 0.6s forwards', opacity: 0}}>
                    <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-4">
                        <div className="flex items-center gap-2 text-text-secondary-light dark:text-text-secondary-dark">
                            <PuzzleIcon className="w-5 h-5 text-primary-light dark:text-primary-dark" />
                            <span className="font-medium text-sm">Kubernetes</span>
                        </div>
                        <div className="flex items-center gap-2 text-text-secondary-light dark:text-text-secondary-dark">
                            <ServerStackIcon className="w-5 h-5 text-primary-light dark:text-primary-dark" />
                            <span className="font-medium text-sm">Docker</span>
                        </div>
                        <div className="flex items-center gap-2 text-text-secondary-light dark:text-text-secondary-dark">
                            <CloudIcon className="w-5 h-5 text-primary-light dark:text-primary-dark" />
                            <span className="font-medium text-sm">AWS & Cloud</span>
                        </div>
                        <div className="flex items-center gap-2 text-text-secondary-light dark:text-text-secondary-dark">
                            <GearIcon className="w-5 h-5 text-primary-light dark:text-primary-dark" />
                            <span className="font-medium text-sm">CI/CD Pipelines</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        {/* Features Section */}
        <section id="features" className="py-20 px-6">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for the Modern Engineer</h2>
            <p className="max-w-3xl mx-auto text-text-secondary-light dark:text-text-secondary-dark mb-12">
              From suggesting Docker commands to generating complex Kubernetes configurations, the assistant delivers instant, context-aware solutions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <AnimatedCard delay="0.2s" icon={<SearchIcon className="w-6 h-6 text-primary-light dark:text-primary-dark" />} title="Natural Language Query">NLP-powered understanding of your technical questions.</AnimatedCard>
              <AnimatedCard delay="0.4s" icon={<GearIcon className="w-6 h-6 text-primary-light dark:text-primary-dark" />} title="Instant CI/CD Scripts">Get suggestions for shell, Python, or YAML scripts.</AnimatedCard>
              <AnimatedCard delay="0.6s" icon={<CloudIcon className="w-6 h-6 text-primary-light dark:text-primary-dark" />} title="Cloud Deployment">Receive recommendations for your cloud infrastructure.</AnimatedCard>
              <AnimatedCard delay="0.8s" icon={<PuzzleIcon className="w-6 h-6 text-primary-light dark:text-primary-dark" />} title="Docker & Kubernetes">Integrated knowledge for container configurations.</AnimatedCard>
            </div>
          </div>
        </section>
        
        {/* Who It's For Section */}
        <section className="py-20 px-6 bg-component-light dark:bg-component-dark border-y border-border-light dark:border-border-dark">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Who Can Benefit?</h2>
            <p className="max-w-3xl mx-auto text-text-secondary-light dark:text-text-secondary-dark mb-12">
              An indispensable tool for anyone involved in the software development lifecycle.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <AnimatedCard delay="0.2s" icon={<CodeBracketIcon className="w-6 h-6 text-primary-light dark:text-primary-dark" />} title="Developers">Quickly generate boilerplate, Dockerfiles, or CI configuration. Spend less time on ops and more time coding.</AnimatedCard>
              <AnimatedCard delay="0.4s" icon={<ServerStackIcon className="w-6 h-6 text-primary-light dark:text-primary-dark" />} title="SREs & DevOps">Troubleshoot complex issues, optimize cloud spending, and automate monitoring tasks with intelligent suggestions.</AnimatedCard>
              <AnimatedCard delay="0.6s" icon={<AcademicCapIcon className="w-6 h-6 text-primary-light dark:text-primary-dark" />} title="Students & Learners">Understand complex DevOps concepts with clear explanations and practical examples. A perfect learning companion.</AnimatedCard>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 px-6">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">A Simple, Powerful Workflow</h2>
            <div className="relative flex flex-col md:flex-row justify-center items-start md:items-center gap-8 md:gap-16">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border-light dark:bg-border-dark -translate-y-8 -z-10"></div>
              <div className="hidden md:block absolute top-1/2 left-0 w-full border-t-2 border-dashed border-border-light dark:border-border-dark -translate-y-8 -z-10"></div>
               
               <div className="flex flex-col items-center text-center max-w-xs z-10">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-white flex items-center justify-center text-2xl font-bold mb-4 border-4 border-background-light dark:border-background-dark ring-4 ring-primary-light dark:ring-primary-dark">1</div>
                <h3 className="text-2xl font-semibold mb-2">Ask Anything</h3>
                <p className="text-text-secondary-light dark:text-text-secondary-dark">Type your DevOps question, e.g., “How to deploy a Flask app using Docker?”</p>
              </div>
              <div className="flex flex-col items-center text-center max-w-xs z-10">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-white flex items-center justify-center text-2xl font-bold mb-4 border-4 border-background-light dark:border-background-dark ring-4 ring-primary-light dark:ring-primary-dark">2</div>
                <h3 className="text-2xl font-semibold mb-2">AI Analyzes</h3>
                <p className="text-text-secondary-light dark:text-text-secondary-dark">The chatbot processes your query using advanced models to find the best solution.</p>
              </div>
              <div className="flex flex-col items-center text-center max-w-xs z-10">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 text-white flex items-center justify-center text-2xl font-bold mb-4 border-4 border-background-light dark:border-background-dark ring-4 ring-primary-light dark:ring-primary-dark">3</div>
                <h3 className="text-2xl font-semibold mb-2">Receive Solution</h3>
                <p className="text-text-secondary-light dark:text-text-secondary-dark">Get instant suggestions, scripts, or troubleshooting steps to solve your problem.</p>
              </div>
            </div>
             <div className="mt-16">
               <button onClick={onNavigateToChat} className="bg-gradient-to-r from-primary-light to-accent-light dark:from-primary-dark dark:to-blue-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:opacity-90 transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20">
                 Get Started
               </button>
             </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 px-6 bg-component-light dark:bg-component-dark border-y border-border-light dark:border-border-dark">
            <div className="container mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by Engineers Worldwide</h2>
                <p className="max-w-3xl mx-auto text-text-secondary-light dark:text-text-secondary-dark mb-12">Don't just take our word for it. Here's what people are saying.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-background-light dark:bg-background-dark p-8 rounded-xl shadow-lg border border-border-light dark:border-border-dark">
                        <div className="flex text-yellow-400 mb-4">
                            <StarIcon className="w-5 h-5" /><StarIcon className="w-5 h-5" /><StarIcon className="w-5 h-5" /><StarIcon className="w-5 h-5" /><StarIcon className="w-5 h-5" />
                        </div>
                        <p className="text-text-secondary-light dark:text-text-secondary-dark italic mb-4">"This tool is a lifesaver. It cut down our CI pipeline setup time by 50%. The suggestions are accurate and context-aware."</p>
                        <p className="font-bold text-text-light dark:text-text-dark">Alex Johnson</p>
                        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Lead DevOps Engineer, TechCorp</p>
                    </div>
                    <div className="bg-background-light dark:bg-background-dark p-8 rounded-xl shadow-lg border border-border-light dark:border-border-dark transform md:scale-105">
                        <div className="flex text-yellow-400 mb-4">
                            <StarIcon className="w-5 h-5" /><StarIcon className="w-5 h-5" /><StarIcon className="w-5 h-5" /><StarIcon className="w-5 h-5" /><StarIcon className="w-5 h-5" />
                        </div>
                        <p className="text-text-secondary-light dark:text-text-secondary-dark italic mb-4">"As a frontend developer who has to touch infrastructure occasionally, DevOps AI is my go-to. It explains complex topics clearly and provides ready-to-use snippets."</p>
                        <p className="font-bold text-text-light dark:text-text-dark">Samantha Lee</p>
                        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Senior Software Engineer, InnovateIO</p>
                    </div>
                    <div className="bg-background-light dark:bg-background-dark p-8 rounded-xl shadow-lg border border-border-light dark:border-border-dark">
                        <div className="flex text-yellow-400 mb-4">
                            <StarIcon className="w-5 h-5" /><StarIcon className="w-5 h-5" /><StarIcon className="w-5 h-5" /><StarIcon className="w-5 h-5" /><StarIcon className="w-5 h-5" />
                        </div>
                        <p className="text-text-secondary-light dark:text-text-secondary-dark italic mb-4">"I'm learning about cloud infrastructure, and this assistant has been more helpful than any textbook. It's like having a senior engineer guiding me."</p>
                        <p className="font-bold text-text-light dark:text-text-dark">Michael Chen</p>
                        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Cloud Engineering Student</p>
                    </div>
                </div>
            </div>
        </section>
        
        {/* FAQ Section */}
        <section id="faq" className="py-20 px-6">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <FaqItem question="Is my data and code secure?">
                Absolutely. We do not store any of your conversations or the code you provide. Every session is ephemeral and your privacy is our top priority. The assistant processes data in-memory and does not use it for training.
              </FaqItem>
              <FaqItem question="What technologies does the AI specialize in?">
                Our AI is trained on a vast corpus of data covering technologies like Docker, Kubernetes, AWS, Google Cloud, Azure, Terraform, Ansible, Jenkins, GitHub Actions, and various programming languages including Python, Go, and Bash.
              </FaqItem>
              <FaqItem question="Can it help with debugging complex errors?">
                Yes. You can paste error logs or describe the issue you're facing, and the AI will analyze the context to provide potential causes and solutions. It can help identify misconfigurations, syntax errors, and common pitfalls.
              </FaqItem>
              <FaqItem question="Is there a limit to how much I can use it?">
                Currently, the DevOps AI Assistant is free to use with generous rate limits. We are committed to keeping it accessible for individual developers and small teams. For enterprise use, please contact us for dedicated solutions.
              </FaqItem>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-6">
            <div className="container mx-auto">
                <div className="relative rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-800 p-12 text-center text-white overflow-hidden">
                     <div className="absolute -top-10 -left-10 w-48 h-48 bg-white/10 rounded-full filter blur-2xl"></div>
                     <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/10 rounded-full filter blur-2xl"></div>
                     <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Revolutionize Your Workflow?</h2>
                        <p className="max-w-2xl mx-auto mb-8">Stop searching through endless documentation. Get the answers you need, right when you need them. Try the DevOps AI Assistant now.</p>
                        <button onClick={onNavigateToChat} className="bg-white text-primary-light dark:text-primary-dark font-bold py-3 px-8 rounded-lg text-lg hover:bg-gray-100 transition-all transform hover:scale-105 hover:shadow-2xl">
                          Start for Free
                        </button>
                    </div>
                </div>
            </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-background-light dark:bg-background-dark border-t border-border-light dark:border-border-dark">
        <div className="container mx-auto px-6 py-6 text-center text-text-secondary-light dark:text-text-secondary-dark">
          <p>&copy; 2025 DevOps AI Assistant. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;