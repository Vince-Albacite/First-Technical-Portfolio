function About() {
  return (
    <main className="page page-about">
      <h1> About me</h1>
      <hr />
      <p>
        I am Vince, a 3rd-year BSIT student. I started my schooling for the
        program when I was 18 years old and I enjoy programming, building, and
        making code readable.
      </p>

      <p>
        Right now, I am learning React and Typescript. My current goal is to learn new
        ways to build my web apps while finding ways to be efficient on user interface design.
      </p>

      <hr />

      <h2>Skills</h2>

      <h3>Web</h3>
      <ul className="chip-list">
        <li>HTML and CSS</li>
        <li>JavaScript</li>
        <li>TypeScript</li>
        <li>React</li>
        <li>PHP</li>
        <li>Git and Version Control</li>
        <li>Vercel Hosting</li>
      </ul>
      <hr />
      <h3>Software</h3>
      <ul className="chip-list">
        <li>Java</li>
        <li>C</li>
      </ul>
      <hr />
      <h3>Database</h3>
      <ul className="chip-list">
        <li>Supabase</li>
        <li>XAMPP (PHPMyAdmin)</li>
      </ul>
    </main>
  );
}
export default About;
