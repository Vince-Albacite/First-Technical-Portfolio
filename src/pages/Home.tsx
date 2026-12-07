import {Link} from "react-router-dom";

function Home(){
    return (
        <main className="page page-home">
            <p className="hero-eyebrow">Hello, I am</p>
            <h1>Vince Andrey Albacite</h1>
            <h2>Third-Year Information Technology Student</h2>
            <hr />
            <p>
                I am learning programming since my first year in college. I enjoy doing problem solving, finding ways to make code readable, and making user interfaces look pleasant.
            </p>

            <Link to="/Projects">View my Projects</Link>
        </main>
    );
}

export default Home;