
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { projects } from "@/data";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

// NextJS 15 Page Props Type Definition
type Params = Promise<{ slug: string }>;

export default async function ProjectDetails({ params }: { params: Params }) {
  const { slug } = await params; // Await params in Next.js 15
  const project = projects.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-16 min-h-screen bg-[#1a1a1a] text-white">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/#projects"
            className="inline-flex items-center text-gray-400 hover:text-primary mb-8 transition-colors"
          >
            <FaArrowLeft className="mr-2" /> Back to Projects
          </Link>

          <h1 className="text-4xl lg:text-5xl font-bold mb-6">{project.title}</h1>
          
          <div className="relative w-full h-auto rounded-3xl overflow-hidden mb-8 border border-gray-800 bg-gray-800">
             <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover"
             />
          </div>

          <div className="flex flex-wrap gap-3 mb-8">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 bg-[#2a2a2a] text-primary border border-gray-700 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
             <div className="md:col-span-2 space-y-6 text-gray-300 leading-relaxed text-lg">
                <p>{project.detailedDescription}</p>
                
                {project.challenges && (
                    <div className="bg-[#2a2a2a]/50 p-6 rounded-2xl border border-gray-800">
                        <h3 className="text-xl font-bold text-white mb-4">Challenges Faced</h3>
                        <ul className="list-disc list-inside space-y-2">
                            {project.challenges.map((challenge, i) => (
                                <li key={i}>{challenge}</li>
                            ))}
                        </ul>
                    </div>
                )}

                 {project.futureImprovements && (
                    <div className="bg-[#2a2a2a]/50 p-6 rounded-2xl border border-gray-800">
                        <h3 className="text-xl font-bold text-white mb-4">Future Improvements</h3>
                         <ul className="list-disc list-inside space-y-2">
                            {project.futureImprovements.map((improvement, i) => (
                                <li key={i}>{improvement}</li>
                            ))}
                        </ul>
                    </div>
                )}
             </div>

             <div className="bg-[#2a2a2a] p-6 rounded-2xl border border-gray-700 h-fit sticky top-32">
                <h3 className="text-xl font-bold text-white mb-6">Project Links</h3>
                <div className="space-y-4">
                    {project.githubLink && (
                        <a href={project.githubLink} target="_blank" className="flex items-center justify-between p-4 bg-[#3a3a3a] rounded-xl hover:bg-primary hover:text-white transition-all group">
                            <span className="font-semibold">View Source</span>
                            <FaGithub className="text-xl" />
                        </a>
                    )}
                    {project.liveLink && project.liveLink !== "#" && (
                         <a href={project.liveLink} target="_blank" className="flex items-center justify-between p-4 bg-[#3a3a3a] rounded-xl hover:bg-primary hover:text-white transition-all group">
                            <span className="font-semibold">Live Demo</span>
                            <FaExternalLinkAlt className="text-lg" />
                        </a>
                    )}
                </div>
             </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
