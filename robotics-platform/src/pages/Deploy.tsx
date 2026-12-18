
import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Cpu,
  Radio,
} from "lucide-react";

type FormData = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
};

function Deploy() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmitted(true);

    console.log("Deployment Request:", formData);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-360 px-4 py-16 md:px-8 lg:px-12">

        {/* HEADER */}
        <section className="border-b border-white/10 pb-14">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
            / Project Deployment
          </p>

          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Let's build something
            <span className="text-red-500"> intelligent.</span>
          </h1>

          <p className="mt-6 max-w-2xl leading-8 text-neutral-400">
            Tell us about your robotics project, automation requirements,
            or autonomous system idea. Let's explore what we can build together.
          </p>
        </section>

        {/* MAIN CONTENT */}
        <section className="grid grid-cols-1 gap-12 py-16 lg:grid-cols-3">

          {/* CONTACT INFORMATION */}
          <div className="lg:col-span-1">

            <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
              / Get In Touch
            </p>

            <h2 className="mt-5 text-3xl font-bold">
              Start a conversation.
            </h2>

            <p className="mt-5 leading-7 text-neutral-400">
              Whether you're planning a new robotic system or exploring
              automation, we'd like to hear about your project.
            </p>

            <div className="mt-10 space-y-7">

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/10">
                  <Mail size={21} className="text-red-500" />
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                    Email
                  </p>

                  <p className="mt-2 text-sm text-neutral-300">
                   danilolasakaismail@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/10">
                  <Phone size={21} className="text-red-500" />
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                    Phone
                  </p>

                  <p className="mt-2 text-sm text-neutral-300">
                    09043926612
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/10">
                  <MapPin size={21} className="text-red-500" />
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                    Location
                  </p>

                  <p className="mt-2 text-sm text-neutral-300">
                    Ikigbinsin Phase 3 No. 46
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-12 border border-white/10 bg-[#080808] p-6">
              <Cpu size={28} className="text-red-500" />

              <h3 className="mt-5 font-bold">
                Robotics Engineering
              </h3>

              <p className="mt-3 text-sm leading-6 text-neutral-500">
                From intelligent software to autonomous hardware,
                explore the future of robotics with DAMIBOT.
              </p>

              <Radio size={22} className="mt-6 text-neutral-600" />
            </div>

          </div>

          {/* REQUEST FORM */}
          <div className="border border-white/10 bg-[#080808] p-6 md:p-10 lg:col-span-2">

            {submitted ? (
              <div className="flex min-h-125 flex-col items-center justify-center text-center">

                <CheckCircle size={55} className="text-red-500" />

                <h2 className="mt-7 text-3xl font-bold">
                  Request received!
                </h2>

                <p className="mt-4 max-w-md leading-7 text-neutral-400">
                  Your form has been submitted in this demonstration.
                  {/* A backend or form service is needed to actually deliver
                  the request to DAMIBOT. */}
                </p>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      company: "",
                      projectType: "",
                      budget: "",
                      message: "",
                    });
                  }}
                  className="mt-8 border border-white/20 px-6 py-3 text-xs font-bold uppercase tracking-widest transition hover:border-red-500"
                >
                  Submit Another Request
                </button>

              </div>
            ) : (
              <>
                <div className="mb-9">
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-red-500">
                    / Deployment Inquiry
                  </p>

                  <h2 className="mt-4 text-2xl font-bold">
                    Tell us about your project.
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* NAME AND EMAIL */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    <div>
                      <label
                        htmlFor="name"
                        className="mb-3 block text-sm font-medium"
                      >
                        Full Name *
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full border border-white/10 bg-black px-4 py-4 text-sm outline-none transition focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-3 block text-sm font-medium"
                      >
                        Email Address *
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full border border-white/10 bg-black px-4 py-4 text-sm outline-none transition focus:border-red-500"
                      />
                    </div>

                  </div>

                  {/* COMPANY */}
                  <div>
                    <label
                      htmlFor="company"
                      className="mb-3 block text-sm font-medium"
                    >
                      Company / Organization
                    </label>

                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your company name"
                      className="w-full border border-white/10 bg-black px-4 py-4 text-sm outline-none transition focus:border-red-500"
                    />
                  </div>

                  {/* PROJECT TYPE AND BUDGET */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    <div>
                      <label
                        htmlFor="projectType"
                        className="mb-3 block text-sm font-medium"
                      >
                        Project Type *
                      </label>

                      <select
                        id="projectType"
                        name="projectType"
                        required
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full border border-white/10 bg-black px-4 py-4 text-sm text-neutral-300 outline-none transition focus:border-red-500"
                      >
                        <option value="">Select project type</option>
                        <option value="Robotics Development">
                          Robotics Development
                        </option>
                        <option value="Autonomous Systems">
                          Autonomous Systems
                        </option>
                        <option value="AI and Machine Learning">
                          AI and Machine Learning
                        </option>
                        <option value="Industrial Automation">
                          Industrial Automation
                        </option>
                        <option value="Research and Development">
                          Research and Development
                        </option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="budget"
                        className="mb-3 block text-sm font-medium"
                      >
                        Estimated Budget
                      </label>

                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full border border-white/10 bg-black px-4 py-4 text-sm text-neutral-300 outline-none transition focus:border-red-500"
                      >
                        <option value="">Select budget range</option>
                        <option value="Not decided">Not decided</option>
                        <option value="Below $1,000">Below $1,000</option>
                        <option value="$1,000 - $5,000">$1,000 - $5,000</option>
                        <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                        <option value="$10,000 - $50,000">$10,000 - $50,000</option>
                        <option value="Above $50,000">Above $50,000</option>
                      </select>
                    </div>

                  </div>

                  {/* MESSAGE */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-3 block text-sm font-medium"
                    >
                      Project Description *
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your project, goals, and requirements..."
                      className="w-full resize-none border border-white/10 bg-black px-4 py-4 text-sm outline-none transition focus:border-red-500"
                    />
                  </div>

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-3 bg-red-600 py-5 text-sm font-bold uppercase tracking-widest transition hover:bg-red-700"
                  >
                    <Send size={18} />
                    Submit Deployment Request
                    <ArrowUpRight size={18} />
                  </button>

                  <p className="text-center text-xs text-neutral-600">
                    Your project information will be handled through
                    the configured submission service once connected.
                  </p>

                </form>
              </>
            )}

          </div>
        </section>

      </div>
    </main>
  );
}

export default Deploy;
