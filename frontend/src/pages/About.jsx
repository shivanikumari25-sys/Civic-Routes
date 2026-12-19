
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  MapPin,
  Users,
  Activity,
  ArrowRight,
  CheckCircle2,
  FileText,
  Search,
  Building2,
  HeartHandshake,
  Target,
  Eye,
} from "lucide-react";

import "./About.css";

const features = [
  {
    icon: FileText,
    title: "Easy Issue Reporting",
    description:
      "Report potholes, garbage, water leakage, damaged roads and other civic problems easily.",
  },
  {
    icon: MapPin,
    title: "Location-Based Reports",
    description:
      "Share the location of civic problems so the responsible department can find them quickly.",
  },
  {
    icon: Activity,
    title: "Real-Time Tracking",
    description:
      "Track your complaints and stay updated on their progress from submission to resolution.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Process",
    description:
      "Promote accountability with a clear complaint management and status tracking process.",
  },
  {
    icon: Users,
    title: "Community Participation",
    description:
      "Encourage citizens to work together and build cleaner, safer neighbourhoods.",
  },
  {
    icon: Building2,
    title: "Department Coordination",
    description:
      "Connect civic complaints with the departments and staff responsible for resolving them.",
  },
];

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Report an Issue",
    description:
      "Create an account and submit your civic complaint with a description, photo and location.",
  },
  {
    number: "02",
    icon: Search,
    title: "Track Progress",
    description:
      "The responsible team reviews the complaint and updates its status as work progresses.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Get Resolution",
    description:
      "Follow the progress and see when the reported civic issue has been resolved.",
  },
];

function About() {
  return (
    <main className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-container about-hero-grid">
          <div className="about-hero-content">
            <span className="about-eyebrow">
              <HeartHandshake size={16} />
              Building Better Communities
            </span>

            <h1>
              Making Our Cities
              <span> Better Together.</span>
            </h1>

            <p>
              Civic Routes connects citizens with civic authorities to make
              reporting, tracking and resolving everyday community problems
              easier and more transparent.
            </p>

            <div className="about-hero-actions">
              <Link to="/register" className="about-primary-btn">
                Join Our Community
                <ArrowRight size={18} />
              </Link>

              <Link to="/report-issue" className="about-secondary-btn">
                Report an Issue
              </Link>
            </div>

            <div className="about-hero-note">
              <ShieldCheck size={18} />
              <span>Technology for cleaner and better communities</span>
            </div>
          </div>

          <div className="about-hero-visual">
            <div className="about-visual-card">
              <div className="about-visual-icon">
                <Building2 size={42} />
              </div>

              <span className="about-visual-label">
                SMART CIVIC MANAGEMENT
              </span>

              <h2>Small Actions. Better Cities.</h2>

              <p>
                Every reported issue is a step towards a better neighbourhood.
              </p>

              <div className="about-visual-status">
                <span className="about-status-dot" />
                Citizen-powered change
              </div>
            </div>

            <div className="about-floating-card about-floating-one">
              <MapPin size={19} />
              <span>Location Based</span>
            </div>

            <div className="about-floating-card about-floating-two">
              <CheckCircle2 size={19} />
              <span>Track Resolution</span>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="about-intro section-space">
        <div className="about-container about-intro-grid">
          <div>
            <span className="about-section-label">WHO WE ARE</span>
            <h2 className="about-heading">
              Creating a smarter connection between citizens and authorities.
            </h2>
          </div>

          <div className="about-intro-text">
            <p>
              Civic Routes is a smart civic issue management platform designed
              to help citizens report everyday public infrastructure and
              sanitation problems.
            </p>

            <p>
              From potholes and overflowing garbage to water leakage and
              damaged streetlights, the platform helps organize complaints
              and makes it easier to follow their resolution.
            </p>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="about-purpose">
        <div className="about-container about-purpose-grid">
          <article className="about-purpose-card mission-card">
            <div className="about-purpose-icon">
              <Target size={28} />
            </div>

            <span>OUR MISSION</span>
            <h2>Make civic problem-solving easier for everyone.</h2>

            <p>
              Our mission is to provide a simple and accessible platform
              where citizens can report local problems and responsible teams
              can manage them efficiently.
            </p>
          </article>

          <article className="about-purpose-card vision-card">
            <div className="about-purpose-icon">
              <Eye size={28} />
            </div>

            <span>OUR VISION</span>
            <h2>Build cleaner, safer and more connected communities.</h2>

            <p>
              We envision communities where citizens participate actively,
              civic departments coordinate effectively and public issues
              receive timely attention.
            </p>
          </article>
        </div>
      </section>

      {/* Features */}
      <section className="about-features section-space">
        <div className="about-container">
          <div className="about-section-header">
            <span className="about-section-label">WHAT WE OFFER</span>
            <h2 className="about-heading">
              Everything needed for smarter civic management.
            </h2>
            <p>
              Simple tools that help citizens report problems and support
              transparent issue management.
            </p>
          </div>

          <div className="about-feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="about-feature-card" key={feature.title}>
                  <div className="about-feature-icon">
                    <Icon size={26} />
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <div className="about-feature-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="about-process section-space">
        <div className="about-container">
          <div className="about-section-header">
            <span className="about-section-label">HOW IT WORKS</span>
            <h2 className="about-heading">
              Three simple steps towards a better community.
            </h2>
            <p>
              Reporting and tracking civic issues should be simple for
              everyone.
            </p>
          </div>

          <div className="about-process-grid">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article className="about-process-card" key={step.number}>
                  <div className="about-process-top">
                    <span>{step.number}</span>
                    <Icon size={28} />
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta-section">
        <div className="about-container">
          <div className="about-cta">
            <div>
              <span>BE PART OF THE CHANGE</span>
              <h2>Let's build better neighbourhoods together.</h2>
              <p>
                Join Civic Routes and take the first step towards improving
                your community.
              </p>
            </div>

            <Link to="/register" className="about-cta-btn">
              Get Started
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
