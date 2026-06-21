import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Hook this up to an email service (e.g. Formspree, EmailJS) for real delivery.
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <>
      <section id="contact" className="section">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Let's work together</h2>
          <p className="section-lead">
            Have a project in mind or just want to say hi? Drop me a message.
          </p>

          <div className="contact-grid">
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                name="name" placeholder="Your name" value={form.name}
                onChange={handleChange} required
              />
              <input
                name="email" type="email" placeholder="Your email" value={form.email}
                onChange={handleChange} required
              />
              <textarea
                name="message" rows="5" placeholder="Your message" value={form.message}
                onChange={handleChange} required
              />
              <button type="submit" className="btn btn-primary">Send message</button>
              {sent && <p style={{ color: '#2e7d32', margin: 0 }}>Thanks! Your message has been sent.</p>}
            </form>

            <div className="contact-links">
              <div className="contact-link">
                <strong>Email</strong>
                <span>aayush@example.com</span>
              </div>
              <div className="contact-link">
                <strong>GitHub</strong>
                <span>github.com/your-username</span>
              </div>
              <div className="contact-link">
                <strong>LinkedIn</strong>
                <span>linkedin.com/in/your-profile</span>
              </div>
              <div className="contact-link">
                <strong>Location</strong>
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} Aayush · Built with React
        </div>
      </footer>
    </>
  )
}

export default Contact
