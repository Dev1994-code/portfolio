"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, X, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

interface Project {
  id: number
  title: string
  description: string
  longDescription: string
  tech: string[]
  images: string[]
  video?: string
  poster?: string
  github?: string
  category: string
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [filter, setFilter] = useState("all")

  const projects: Project[] = [
    {
  id: 7,
  title: "Ethiopian VAT Filing Assistant",
  description:
    "A LangChain agent that answers Ethiopian VAT questions with guardrails and date-aware retrieval, evaluated with Ragas.",
  longDescription:
    "An AI agent built around a failure mode that breaks most RAG demos: repealed law is still written in the present tense. When Ethiopia raised its VAT registration threshold from ETB 1,000,000 to ETB 2,000,000, the old figure kept scoring as a near-perfect semantic match — and standard RAG metrics (faithfulness, answer relevancy) rated the stale answer as flawless, because they never check whether the retrieved text was still in force. The fix lives in code, not in the model: a date-validity filter runs at retrieval time, hiding superseded rules before the LLM ever sees them. The agent calls four deterministic tools (rule lookup, deadline calculation, penalty calculation, threshold lookup) over a custom Ethiopian calendar engine built from scratch to handle the Nehase + Pagumé month-merge that off-the-shelf date libraries get wrong. Five guardrails run before any model call, refusing out-of-scope, advice-seeking and evasion questions for free, in microseconds. The pipeline is evaluated end-to-end with Ragas across five metrics, deliberately surfacing where faithfulness and correctness disagree. Runs entirely on free-tier Groq for generation and Gemini for embeddings, with FAISS for local vector search.",
  tech: ["Python", "LangChain", "FastAPI", "React", "FAISS", "Groq", "Gemini API", "Ragas"],
  images: [],
  video: "/vat-filing-assistant/demo.mp4",
  poster: "/vat-filing-assistant/poster.jpg",
  github: "https://github.com/Dev1994-code/vat_filing_assistant",
  category: "fullstack",
},

{
  "id": 5,
  "title": "AkuLearning AI Tutor Platform",
  "description": "An innovative AI-powered tutor delivering personalized education with localized Ethiopian content in low-resource settings",
  "longDescription": "AkuLearning is a modern frontend application built with React, JavaScript, and TypeScript, providing an engaging and accessible AI tutor experience. It leverages Retrieval-Augmented Generation (RAG) with Gemini LLMs to offer personalized learning, interactive lessons, progress tracking, and culturally relevant content in Amharic/English. The intuitive interface focuses on user-friendly design, clear navigation, responsive layouts, and seamless educational interactions to bridge learning gaps in underserved areas.",
  "tech": ["React", "TypeScript", "JavaScript", "Next.js", "Gemini API", "RAG", "Tailwind CSS"],
  "images": [
    "/akulLearning/A1.jpg?height=100&width=200&text=AkuLearning+Home+Dashboard",
    "/akulLearning/A2.jpg?height=100&width=200&text=Personalized+Lesson+Interface",
    "/akulLearning/A3.jpg?height=100&width=200&text=Interactive+AI+Tutor+Chat",
    "/akulLearning/A4.jpg?height=100&width=200&text=Progress+Tracking+Screen",
    "/akulLearning/A5.jpg?height=100&width=200&text=Localized+Content+Viewer"
  ],
  // "github": "https://github.com/yourusername/akullearning",
  "category": "frontend"
},

{
  id: 1,
  title: "NahuPay Merchant Platform",
  description: "A powerful and secure platform for merchants to manage transactions and payments efficiently",
  longDescription: "An advanced NahuPay merchant platform built with React, offering seamless transaction management, payment processing, and real-time financial tracking. Key features include merchant authentication, multi-bank API integrations, wallet service support, and a comprehensive dashboard for monitoring sales and payouts. Designed with robust security measures and an intuitive interface, it empowers merchants to optimize their business operations with ease.",
  tech: ["React","Spring Boot","Java","MySQL", "Twilio", "JWT", "Postman"],
  images: [
    "/merchant/N1.png?height=100&width=200&text=Church+Donation+Home",
    "/merchant/N2.png?height=100&width=200&text=Donation+Tracker",
    "/merchant/N3.png?height=100&width=200&text=Donor+Management",
    "/merchant/N4.png?height=100&width=00&text=Admin+Dashboard",
    "/merchant/N5.png?height=100&width=00&text=Admin+Dashboard",
  ],
  // github: "https://github.com/nahusystems/nahupay_fpa",
  category: "backend"
},

{
  id: 2,
  title: "NahuPay Checkout System",
  description: "A secure and seamless checkout interface for processing mobile and bank payments in real-time.",
  longDescription: "A modern NahuPay checkout system designed to provide fast, secure, and reliable payment processing for customers. Built with React and integrated with Spring Boot backend services, the system supports mobile wallets and bank transfers with multi-provider integrations such as CBE Birr and Telebirr. Key features include dynamic payment method selection, real-time transaction validation, secure JWT-based authentication, API-driven payment processing, and responsive UI design. The checkout ensures smooth user experience while maintaining high-level security standards and transaction integrity.",
  tech: ["React", "Spring Boot", "Java", "MySQL", "JWT", "REST API", "Axios"],
  images: [
    "/checkout/ch1.png?height=100&width=200&text=Checkout+Home",
    "/checkout/ch2.png?height=100&width=200&text=Mobile+Payment+Selection",
    "/checkout/ch3.png?height=100&width=200&text=Bank+Transfer+Option",
  ],
  // github: "https://github.com/nahusystems/nahupay_fpa",
  category: "fullstack"
},

{
  id: 3,
  title: "Remittance App",
  description: "Cross-platform remittance solution with secure transfers",
  longDescription:
    "A full-featured cross-platform remittance application built using Flutter for the frontend and Spring Boot for the backend. The app enables users to send and receive money securely, manage transactions, and view real-time transfer statuses. Features include user authentication, multi-currency support, transaction history, and integration with secure payment gateways.",
  tech: ["Flutter", "Dart", "Spring Boot", "Java", "MySQL", "REST API"],
  images: [
    "/remit/r2.png?height=400&width=600&text=Send+Money+Screen",
    "/remit/r3.png?height=400&width=600&text=User+Dashboard",
    "/remit/r4.png?height=400&width=600&text=Login+and+Security",
    "/remit/r5.png?height=400&width=600&text=Login+and+Security",
    "/remit/r6.png?height=400&width=600&text=Login+and+Security",
    "/remit/r7.png?height=400&width=600&text=Login+and+Security",
    "/remit/r8.png?height=400&width=600&text=Login+and+Security",
    "/remit/r9.png?height=400&width=600&text=Login+and+Security",
    "/remit/r10.png?height=400&width=600&text=Transaction+History",
    "/remit/r1.png?height=400&width=600&text=Login+and+Security",
  ],
  // github: "https://github.com/Abol-Technologies/abolremitapi", // Replace with actual repo if different
  category: "backend",
},

{
  id: 6,
  title: "Nahu Payment Processor Documentation",
  description: "Comprehensive developer documentation and SDKs for Nahu Payment",
  longDescription:
    "A complete documentation portal for the Nahu Payment Processor, designed to help developers easily integrate secure payment services into their applications. The documentation includes API references, authentication guides, request/response samples, error handling details, and SDKs for multiple languages. It also provides a testing sandbox, Postman collections, and quick-start tutorials for common use cases like mobile, web, and backend integrations.",
  tech: ["Markdown", "Docusaurus","GitHub"],
  images: [
    "/documentation/d1.png?height=400&width=600&text=API+Docs+Overview",
    "/documentation/d2.png?height=400&width=600&text=Authentication+Guide",
    "/documentation/d3.png?height=400&width=600&text=SDKs+and+Examples",
    "/documentation/d4.png?height=400&width=600&text=Integration+Tutorials",
    "/documentation/d5.png?height=400&width=600&text=Integration+Tutorials",
    "/documentation/d6.png?height=400&width=600&text=Integration+Tutorials",
  ],
  // github: "https://github.com/Dev1994-code",
  category: "documentation",
},

{
  id: 4,
  title: "Spare Part Selling App",
  description: "E-commerce platform for automotive spare parts",
  longDescription:
    "An online spare part selling application built with the Laravel and macle. The platform allows users to browse and search for automotive spare parts, add items to their cart, manage orders, and securely complete purchases. Admins can manage inventory, update product details, and monitor sales analytics. Real-time updates ensure stock levels and order statuses are always current.",
  tech: ["Laravel", "Next.js", "Mysql", "Tailwind CSS", "GitHub Actions"],
  images: [
    "/spare/s1.png?height=400&width=600&text=Product+Listing",
    "/spare/s2.png?height=400&width=600&text=Product+Detail",
    "/spare/s3.png?height=400&width=600&text=Cart+&+Checkout"
  ],
  // github: "https://github.com/Dev1994-code",
  category: "backend",
},

// {
//   "id": 3,
//   "title": "Church Donation Platform",
//   "description": "A secure and user-friendly platform for church donations with payment integration",
//   "longDescription": "A robust church donation platform developed using React and Node.js, designed to streamline contributions with features like user authentication, donation tracking, payment processing via Stripe, donor management, and an admin dashboard. The system ensures secure transactions, provides real-time donation updates, and sends confirmation emails to donors, fostering transparency and engagement within the church community.",
//   "tech": ["Flutter", "Spring-boot", "Mysql", "Nahu Pay", "JWT"],
//   "images": [
//     "/donation/d1.png?height=100&width=200&text=Church+Donation+Home",
//     "/donation/d2.png?height=100&width=200&text=Donation+Tracker",
//     "/donation/d3.png?height=100&width=200&text=Donor+Management",
//     "/donation/d4.png?height=100&width=00&text=Admin+Dashboard",
//     "/donation/d5.png?height=100&width=00&text=Admin+Dashboard",
//     "/donation/d6.png?height=100&width=00&text=Admin+Dashboard",
//     "/donation/d7.png?height=100&width=00&text=Admin+Dashboard",
//   ],
//   "github": "https://github.com/nahusystems/eotc_donation_mobile",
//   "category": "backend"
// },
  ]

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "fullstack", label: "Full Stack" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
  ]

  const filteredProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter)

  const openProjectModal = (project: Project) => {
    setSelectedProject(project)
    setCurrentImageIndex(0)
  }

  const closeProjectModal = () => {
    setSelectedProject(null)
    setCurrentImageIndex(0)
  }

  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev === selectedProject.images.length - 1 ? 0 : prev + 1))
    }
  }

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev === 0 ? selectedProject.images.length - 1 : prev - 1))
    }
  }

  return (
    <section id="projects" className="section-padding">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">My Projects</h2>
          <div className="w-12 h-1 bg-orange-400 mx-auto mb-8"></div>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Here are some of the projects I've worked on. Each project represents a unique challenge and showcases
            different aspects of my development skills.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={filter === category.id ? "default" : "outline"}
              className={`${
                filter === category.id
                  ? "bg-orange-500 hover:bg-orange-600 rounded-xl"
                  : "border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white rounded-xl"
              } transition-all duration-300`}
              onClick={() => setFilter(category.id)}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className="bg-slate-800 border-slate-700 rounded-xl overflow-hidden group hover:border-orange-400 hover:shadow-lg hover:shadow-orange-400/20 transition-all duration-300 cursor-pointer animate-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => openProjectModal(project)}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={(project.video ? project.poster : project.images[0]) || "/placeholder.svg"}
                  alt={project.title}
                  width={400}
                  height={200}
                  className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                    View Details
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-orange-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-slate-300 mb-4 line-clamp-2 text-sm leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="secondary"
                      className="bg-slate-700 text-orange-300 font-medium border border-slate-600"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.tech.length > 3 && (
                    <Badge variant="secondary" className="bg-slate-700 text-slate-400">
                      +{project.tech.length - 3}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-slate-800 rounded-xl max-w-6xl w-full max-h-[95vh] overflow-y-auto border border-slate-700">
              <div className="sticky top-0 bg-slate-800 border-b border-slate-700 p-4 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
                <Button variant="ghost" size="sm" onClick={closeProjectModal}>
                  <X className="w-6 h-6" />
                </Button>
              </div>

              <div className="p-6">
                {/* Media: video demo or image gallery */}
                <div className="relative mb-6">
                  {selectedProject.video ? (
                    <div className="relative h-auto min-h-[300px] max-h-[500px] rounded-xl overflow-hidden border border-slate-700 bg-slate-900 flex items-center justify-center">
                      <video
                        src={selectedProject.video}
                        poster={selectedProject.poster}
                        controls
                        className="w-full h-auto rounded-lg"
                        style={{ maxHeight: "70vh" }}
                      />
                    </div>
                  ) : (
                    <>
                      <div className="relative h-auto min-h-[300px] max-h-[500px] rounded-xl overflow-hidden border border-slate-700 bg-slate-900 flex items-center justify-center p-4">
                        <Image
                          src={selectedProject.images[currentImageIndex] || "/placeholder.svg"}
                          alt={`${selectedProject.title} - Image ${currentImageIndex + 1}`}
                          width={800}
                          height={600}
                          className="w-full h-auto object-contain rounded-lg"
                          style={{ maxHeight: "70vh" }}
                        />
                        {selectedProject.images.length > 1 && (
                          <>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
                              onClick={prevImage}
                            >
                              <ChevronLeft className="w-6 h-6" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
                              onClick={nextImage}
                            >
                              <ChevronRight className="w-6 h-6" />
                            </Button>
                          </>
                        )}
                      </div>

                      {/* Image Thumbnails */}
                      {selectedProject.images.length > 1 && (
                        <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                          {selectedProject.images.map((image, index) => (
                            <button
                              key={index}
                              className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 bg-slate-900 flex items-center justify-center ${
                                index === currentImageIndex
                                  ? "border-orange-400 shadow-lg shadow-orange-400/30"
                                  : "border-slate-600 hover:border-slate-500"
                              }`}
                              onClick={() => setCurrentImageIndex(index)}
                            >
                              <Image
                                src={image || "/placeholder.svg"}
                                alt={`Thumbnail ${index + 1}`}
                                width={80}
                                height={64}
                                className="max-w-full max-h-full object-contain"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Project Details */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold mb-2 text-white">Description</h4>
                    <p className="text-slate-200 leading-relaxed">{selectedProject.longDescription}</p>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold mb-3 text-white">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((tech, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="bg-slate-700 text-orange-300 font-medium border border-slate-600"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    {/* <Button
                      className="bg-orange-500 hover:bg-orange-600"
                      onClick={() => window.open(selectedProject.live, "_blank")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button> */}
                    {selectedProject.github && (
                      <Button
                        variant="outline"
                        className="border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white"
                        onClick={() => window.open(selectedProject.github, "_blank")}
                      >
                        <Github className="w-4 h-4 mr-2" />
                        View Code
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
