import { useState } from "react";

function Guestbook() {
  const [waves, setWaves] = useState(0);
  const [name, setName] = useState("");

  let greeting = "Hi, Visitor!";
  if (name !== "") {
    greeting = `Hi, ${name}! Thank you for visiting my first portfolio.`;
  }

  return (
    <main className="page page-contact">
      <h1>Guestbook</h1>
      <hr />

      <div className="spacer"></div>

      <div className="form">
        <div className="form-field">
          <label>Hello! Thanks for dropping by. Say hi before you go!</label>
          <button
            className="btn btn-primary"
            onClick={() => setWaves(waves + 1)}
          >
            &#128075; Wave on Me Please!
          </button>
          <div className="spacer"></div>
          <p className="card-tech">Total Guest Wave: {waves}</p>
          <div className="spacer"></div>
        </div>

        <div className="form-field">
          <div className="spacer"></div>
          <label htmlFor="visitor">Your Name</label>
          <input
            type="text"
            id="visitor"
            value={name}
            onChange={(get) => setName(get.target.value)}
          />
          <div className="spacer"></div>
          <p className="card-tech">{greeting}</p>
        </div>
      </div>
    </main>
  );
}

export default Guestbook;