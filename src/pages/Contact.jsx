import ContactForm from '../components/ContactForm';

function Contact() {
    return (
        <main>
            <section className="page-hero">
                <span className="eyebrow">
                    LET'S START A CONVERSATION
                </span>

                <h1>Get in Touch</h1>

                <p>
                    Have a project in mind or just want to connect?
                    I'd love to hear from you.
                </p>
            </section>

            <section className="contact-page">
                <div className="contact-details">
                    <h2>Let's Connect</h2>

                    <h3>Email</h3>

                    <a href="mailto:samaaalturk54@gmail.com">
                        samaaalturk54@gmail.com
                    </a>

                    <h3>LinkedIn</h3>

                    <a
                        href="https://www.linkedin.com/in/samaa-alturk-271659313/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Connect with me on LinkedIn
                    </a>

                    <h3>Location</h3>
                    <p>New Brunswick, Canada</p>
                </div>

                <div className="contact-form-container">
                    <h2>Send Me a Message</h2>

                    <ContactForm />
                </div>
            </section>
        </main>
    );
}

export default Contact;