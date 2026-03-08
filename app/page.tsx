export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center text-center">

      <nav className="w-full flex justify-center gap-8 py-6 border-b">
        <a href="#about" className="font-medium">About</a>
        <a href="#skills" className="font-medium">Skills</a>
        <a href="#projects" className="font-medium">Projects</a>
        <a href="#contact" className="font-medium">Contact</a>
      </nav>

      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-5xl font-bold">Monika Gundecha</h1>
        <p className="mt-4 text-xl">Data Analyst | Data Science | AI</p>

        <p className="mt-6 max-w-xl text-gray-600">
          I work with data to build analytics solutions, dashboards, and intelligent tools that help teams make better decisions.
        </p>

        <div className="mt-8 flex gap-4">
          <a href="#projects" className="px-6 py-3 bg-black text-white rounded-lg">
            View Projects
          </a>

          <a href="#contact" className="px-6 py-3 border border-black rounded-lg">
            Contact
          </a>
        </div>
      </div>

      <section id="about" className="py-20 max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>

        <p className="text-gray-600">
         I am a Data Analyst with experience in SQL, Python, Tableau, and modern data
        pipelines. I enjoy working on data problems that involve analytics,
        dashboards, and intelligent systems that help teams make better decisions.
       </p>
      </section>

      <section id="skills" className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>

        <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
          <span className="border px-4 py-2 rounded-lg">SQL</span>
          <span className="border px-4 py-2 rounded-lg">Python</span>
          <span className="border px-4 py-2 rounded-lg">Tableau</span>
          <span className="border px-4 py-2 rounded-lg">Excel</span>
          <span className="border px-4 py-2 rounded-lg">Snowflake</span>
          <span className="border px-4 py-2 rounded-lg">dbt</span>
          <span className="border px-4 py-2 rounded-lg">Machine Learning</span>
        </div>
      </section>

      <section id="projects" className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-10">Projects</h2>

        <div className="flex flex-col gap-6 max-w-xl mx-auto">
          <div className="border p-6 rounded-lg">
            <h3 className="text-xl font-semibold">Retail Analytics Dashboard</h3>
            <p className="text-gray-600 mt-2">
              Built SQL pipelines and Tableau dashboards to analyze vendor performance and sales trends.
            </p>
          </div>

          <div className="border p-6 rounded-lg">
            <h3 className="text-xl font-semibold">Finance Analytics Dashboard</h3>
            <p className="text-gray-600 mt-2">
              Developed Snowflake and dbt data models with Tableau dashboards for financial insights.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>

        <p className="text-gray-600 mb-4">
          If you would like to connect or discuss opportunities, feel free to reach out.
       </p>

      <p className="font-medium">monikagundecha513@gmail.com
      </p>
      </section>

    </main>
  );
}