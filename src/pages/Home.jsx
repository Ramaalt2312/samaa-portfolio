import ContactForm from '../components/ContactForm';

function Home() {
    return (
        <main>
            <section className="hero">
                <div className="hero-content">
                    <span className="eyebrow">
                        MARKETING & CREATIVE COMMUNICATION
                    </span>

                    <h1>
                        Hi, I'm Samaa.
                        <span> Creativity meets business.</span>
                    </h1>

                    <p>
                        Business student, creative thinker, and
                        future marketing professional turning ideas
                        into something meaningful.
                    </p>

                    <a href="#about" className="btn">
                        Get to Know Me
                    </a>
                </div>

                <div className="hero-image">
                    <img
                        src="/samaa-portfolio/images/profile.jpeg"
                        alt="Samaa Alturk"
                    />
                </div>
            </section>

            <section className="about-preview">
                <span className="eyebrow">GET TO KNOW ME</span>

                <h2>So, Who's Samaa?</h2>

                <p>
                    I'm a Business Administration – Marketing
                    student at NBCC with an interest in creativity,
                    communication, and bringing ideas to life.
                    I enjoy exploring new ideas, working with people,
                    and finding creative ways to connect with audiences.
                </p>

                <a href="#about" className="btn">
                    Discover My Story
                </a>
            </section>

            <section className="work-preview">
                <span className="eyebrow">MY CREATIVE JOURNEY</span>

                <h2>The Ideas I've Brought to Life</h2>

                <div className="home-project">
                    <img
                        src="/samaa-portfolio/samaa-portfolio/projects/junior-achievement.jpeg"
                        alt="Behind the scenes of the Soda Mischief commercial"
                    />

                    <div>
                        <h3>Junior Achievement – Soda Mischief</h3>

                        <p>
                            Working alongside my team and Junior
                            Achievement students from ECLA, I helped
                            young entrepreneurs develop their brands,
                            create promotional content, and bring
                            their commercial to life.
                        </p>

                        <a href="#work" className="btn">
                            Explore My Work
                        </a>
                    </div>
                </div>
            </section>

            <section className="contact-section">
                <h2>Let's Connect!</h2>

                <p>
                    Have a project in mind or just want to connect?
                    I'd love to hear from you.
                </p>

                <ContactForm />
            </section>
        </main>
    );
}

export default Home;