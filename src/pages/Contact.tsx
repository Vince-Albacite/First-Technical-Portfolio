function Contact() {
  return (
    <main className="page page-contact">
      <h1>Contact</h1>
      <hr />
      <p><b>Email:</b> www.vincealbacite2@gmail.com</p>
      <p><b>Github:</b> Vince-Albacite</p>
      <hr />

      <form className="form">
        <div className="form-field">
          <label htmlFor="name"><b>Name</b></label> <input type="text" id="name"/>
        </div>

        <div className="form-field">
          <label htmlFor="email"><b>Email</b></label>
          <input type="email" id="email"/>
        </div>

        <div className="form-field">
          <label htmlFor="message-area"><b>Message</b></label>
          <textarea rows={5} id="message-area"/>
        </div>

        <button type="button" className="btn btn-primary">Submit</button>
      </form>
    </main>
  );
}

export default Contact;
