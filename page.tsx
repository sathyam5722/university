"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUp } from "lucide-react"
import Navbar from "@/components/navbar"
import HeroSlider from "@/components/hero-slider"
import AboutSection from "@/components/about-section"
import CoursesSection from "@/components/courses-section"
import StatsCounter from "@/components/stats-counter"
import Footer from "@/components/footer"
import QuickLinks from "@/components/quick-links"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="text-sm">Welcome to AMC Engineering College</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="#" className="text-sm hover:text-primary transition-colors">
              Staff Login
            </Link>
            <span className="text-gray-400">|</span>
            <Link href="#" className="text-sm hover:text-primary transition-colors">
              Student Login
            </Link>
            <span className="text-gray-400">|</span>
            <Link href="#" className="text-sm hover:text-primary transition-colors">
              Careers @ AMC
            </Link>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Announcement Bar */}
      <div className="bg-white shadow-sm py-2">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <marquee className="text-red-600 font-medium">
              <span className="mr-8">
                IEEE International Conference on Computing for Sustainability and Intelligent Future (Comp-SIF)
              </span>
              <span className="mr-8">Cyber Security Expert Talk</span>
              <span className="mr-8">Hostel Fees</span>
              <span className="mr-8">Circulars</span>
              <span className="mr-8">Syllabus</span>
              <span className="mr-8">Bus Routes</span>
            </marquee>
          </div>
        </div>
      </div>

      {/* Hero Slider */}
      <HeroSlider />

      {/* About Section */}
      <AboutSection />

      {/* Programs Section */}
      <section className="py-16 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">M.TECH IN CYBER SECURITY</h2>
            <p className="max-w-4xl mx-auto">
              AMC Institute of Technology and Management offers a 2 year Master of Technology in Cyber Security.
              Affiliated to Visvesvaraya Technological University, also offers students to explore the possibilities of
              Entrepreneurship through its incubation programme and much more.
            </p>
            <Link
              href="#"
              className="mt-6 inline-block px-6 py-3 bg-white text-slate-900 font-semibold rounded hover:bg-gray-200 transition-colors"
            >
              ENQUIRE NOW
            </Link>
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-4 text-center">Master of Business Administration - MBA</h2>
            <p className="max-w-4xl mx-auto text-center">
              AMC Institute of Technology and Management offers a 2 year Master of Business Administration programme
              with an option to opt for International Immersion. Affiliated to Visvesvaraya Technological University,
              also offers students to explore the possibilities of Entrepreneurship through its incubation programme and
              much more.
            </p>
            <div className="text-center mt-6">
              <Link
                href="#"
                className="inline-block px-6 py-3 bg-white text-slate-900 font-semibold rounded hover:bg-gray-200 transition-colors"
              >
                ENQUIRE NOW
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
              <h2 className="text-3xl font-bold mb-4 text-slate-900">Impact your world through study</h2>
              <p className="text-slate-700">
                Encourage Students and Faculty to catalyze development of innovation-driven enterprises
              </p>
            </div>
            <div className="md:w-1/2">
              <Image
                src="/placeholder.svg?height=350&width=500"
                alt="Campus facility"
                width={500}
                height={350}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <CoursesSection />

      {/* Stats Counter */}
      <StatsCounter />

      {/* Important Information */}
      <section className="py-16 bg-slate-800 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 text-center">IMPORTANT INFORMATION</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <ul className="space-y-4 text-slate-800">
                <li className="p-3 bg-gray-100 rounded shadow-inner">
                  <Link href="#" className="flex items-center hover:text-primary">
                    <ArrowRight className="mr-2 h-5 w-5" />
                    Conferment of Autonomous
                  </Link>
                </li>
                <li className="p-3">
                  <Link href="#" className="flex items-center hover:text-primary">
                    <ArrowRight className="mr-2 h-5 w-5" />
                    UG and PG program have been Accreditated by NBA
                  </Link>
                </li>
                <li className="p-3 bg-gray-100 rounded shadow-inner">
                  <Link href="#" className="flex items-center hover:text-primary">
                    <ArrowRight className="mr-2 h-5 w-5" />
                    Accreditated by NAAC with 'A+' Grade
                  </Link>
                </li>
                <li className="p-3">
                  <Link href="#" className="flex items-center hover:text-primary">
                    <ArrowRight className="mr-2 h-5 w-5" />
                    College Development Details
                  </Link>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <ul className="space-y-4 text-slate-800">
                <li className="p-3 bg-gray-100 rounded shadow-inner">
                  <Link href="#" className="flex items-center hover:text-primary">
                    <ArrowRight className="mr-2 h-5 w-5" />
                    Hostel Admission Application
                  </Link>
                </li>
                <li className="p-3">
                  <Link href="#" className="flex items-center hover:text-primary">
                    <ArrowRight className="mr-2 h-5 w-5" />
                    Bus Routes Information
                  </Link>
                </li>
                <li className="p-3 bg-gray-100 rounded shadow-inner">
                  <Link href="#" className="flex items-center hover:text-primary">
                    <ArrowRight className="mr-2 h-5 w-5" />
                    Scholarships Available to Students
                  </Link>
                </li>
                <li className="p-3">
                  <Link href="#" className="flex items-center hover:text-primary">
                    <ArrowRight className="mr-2 h-5 w-5" />
                    College Internal Compliant Committee (CICC)
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* NEP Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6 text-center">National Education Policy (NEP) 2020</h2>
          <p className="max-w-4xl mx-auto text-center">
            The NEP 2020 is the first education policy of the 21st century and replaces the thirty-four year old
            National Policy on Education (NPE), 1986. Built on the foundational pillars of Access, Equity, Quality,
            Affordability and Accountability, this policy is aligned to the 2030 Agenda for Sustainable Development and
            aims to transform India into a vibrant knowledge society and global knowledge superpower by making college
            education more holistic, flexible, multidisciplinary, suited to 21st century needs and aimed at bringing out
            the unique capabilities of each student.
          </p>
        </div>
      </section>

      {/* Accolades */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 text-center text-slate-900">Accolades</h2>
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="w-40 h-24 flex items-center justify-center p-4 bg-white shadow-md rounded">
              <Image src="/placeholder.svg?height=80&width=120" alt="NBA" width={120} height={80} />
            </div>
            <div className="w-40 h-24 flex items-center justify-center p-4 bg-white shadow-md rounded">
              <Image src="/placeholder.svg?height=80&width=120" alt="NAAC" width={120} height={80} />
            </div>
            <div className="w-40 h-24 flex items-center justify-center p-4 bg-white shadow-md rounded">
              <Image src="/placeholder.svg?height=80&width=120" alt="NIRF" width={120} height={80} />
            </div>
            <div className="w-40 h-24 flex items-center justify-center p-4 bg-white shadow-md rounded">
              <Image src="/placeholder.svg?height=80&width=120" alt="ARIIA" width={120} height={80} />
            </div>
            <div className="w-40 h-24 flex items-center justify-center p-4 bg-white shadow-md rounded">
              <Image src="/placeholder.svg?height=80&width=120" alt="AICTE" width={120} height={80} />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Sidebar */}
      <QuickLinks />

      {/* Back to Top Button */}
      <button
        className="fixed bottom-8 right-8 bg-primary text-white p-3 rounded-full shadow-lg hover:bg-primary/80 transition-colors z-50"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp className="h-6 w-6" />
      </button>

      {/* Footer */}
      <Footer />
    </main>
  )
}

