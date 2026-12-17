function ContactForm() {
    return (
        <form className="contact-form">
            <label htmlFor="name">Full Name</label>
            <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                required
            />

            <label htmlFor="email">Email Address</label>
            <input
                type="email"
                id="email"
                name="email"
                placeholder="Your email"
                required
            />

            <label htmlFor="message">Message</label>
            <textarea
                id="message"
                name="message"
                placeholder="Tell me what's on your mind..."
                rows="5"
                required
            />

            <button type="submit" className="btn">
                Send Message
            </button>
        </form>
    );
}

export default ContactForm;