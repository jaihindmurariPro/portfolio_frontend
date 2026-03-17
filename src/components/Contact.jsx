function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Message Sent!")
  }

  return (
    <section id="contact" className="bg-dark text-white py-5">
      <div className="container text-center">
        <h2>Contact Me</h2>

        <form onSubmit={handleSubmit} className="mt-4">
          <input className="form-control mb-3" placeholder="Name" required />
          <input className="form-control mb-3" placeholder="Email" required />
          <textarea className="form-control mb-3" placeholder="Message"></textarea>

          <button className="btn btn-primary">Send</button>
        </form>

        <a href="https://www.linkedin.com/in/jaihind-murari-b8480336a/" target="_blank" className="text-info">
          LinkedIn Profile
        </a>
      </div>
    </section>
  )
}

export default Contact