function About() {
    const skills = [
        {
            id: 1,
            title: 'Communication & Collaboration',
            description: 'I enjoy working with different people, sharing ideas, and contributing to a team. My work and volunteer experiences have helped me become more confident in communicating with others and adapting to different situations.'
        },
        {
            id: 2,
            title: 'Creative Thinking & Content Creation',
            description: 'I enjoy turning ideas into creative content. Through my marketing and multimedia projects, I have explored visual storytelling, promotional materials, social media content, and video production.'
        },
        {
            id: 3,
            title: 'Organization & Time Management',
            description: 'Balancing school, work, and volunteer commitments has taught me how to manage my time, stay organized, and keep track of different responsibilities and deadlines.'
        },
        {
            id: 4,
            title: 'Marketing & Research',
            description: 'Through my marketing coursework, I have gained experience in understanding target audiences, conducting research, developing marketing strategies, and creating content that supports business goals.'
        }
    ];

    const certificates = [
        {
            id: 1,
            title: 'Learning Conversion Copywriting',
            date: 'September 30, 2026',
            image: '/samaa-portfolio/images/certificate1.png',
            description: 'Exploring copywriting techniques that encourage audiences to take action.'
        },
        {
            id: 2,
            title: 'Marketing: Copywriting for Social Media',
            date: 'October 2, 2026',
            image: '/samaa-portfolio/images/certificate2.png',
            description: 'Developing writing skills for social media marketing and online audiences.'
        },
        {
            id: 3,
            title: 'Video Editing Fundamentals',
            date: 'September 25, 2026',
            image: '/samaa-portfolio/images/certificate3.png',
            description: 'Learning about the creative and technical side of video production.'
        }
    ];

    return (
        <main>
            <section className="page-hero">
                <span className="eyebrow">
                    THE PERSON BEHIND THE WORK
                </span>

                <h1>So, Who's Samaa?</h1>

                <h3>
                    Creative mind. Curious thinker.
                    Future marketing professional.
                </h3>

                <p>
                    A little about me, my journey,
                    and what I bring to the table.
                </p>
            </section>

            <section className="mission-section">
                <h2>My Mission</h2>

                <p>
                    My goal is to work in a marketing agency,
                    where I can work with different clients
                    and explore creative ideas.
                </p>
            </section>

            <section className="background-section">
                <h2>My Journey</h2>

                <p>
                    My journey has been shaped by new experiences,
                    opportunities, and a willingness to step outside
                    my comfort zone. Through my education at NBCC,
                    I've developed an interest in marketing, media,
                    and communication while learning how brands
                    connect with people through meaningful content
                    and creative storytelling.
                </p>

                <p>
                    Outside the classroom, I've gained experience
                    through different work and volunteer opportunities.
                    From working in retail to participating in
                    community initiatives and youth programs,
                    each experience has helped me develop my
                    communication, teamwork, and problem-solving skills.
                </p>

                <div className="community-experience">
                    <img
                        className="volunteer-image"
                        src="/samaa-portfolio/images/volunteer.png"
                        alt="NB Racialized Youth Summit volunteers"
                    />

                    <div>
                        <h3>Giving Back to My Community</h3>

                        <p>
                            During my first year at NBCC, I volunteered
                            at the NB Racialized Youth Summit at
                            St. Thomas University. I helped with
                            registration, event setup, welcoming
                            participants, and supporting workshops.
                        </p>

                        <p>
                            This experience gave me the opportunity
                            to make meaningful connections and
                            contribute to my community.
                        </p>
                    </div>
                </div>
            </section>

            <section className="skills-section">
                <span className="eyebrow section-label">
                    SKILLS & STRENGTHS
                </span>

                <h2>What I Bring</h2>

                <div className="skills-grid">
                    {skills.map(skill => (
                        <div className="skill-card" key={skill.id}>
                            <h3>{skill.title}</h3>
                            <p>{skill.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="achievements-section">
                <h2>Certifications & Achievements</h2>

                <div className="certificate-grid">
                    {certificates.map(certificate => (
                        <div
                            className="certificate-card"
                            key={certificate.id}
                        >
                            <img
                                src={certificate.image}
                                alt={certificate.title}
                            />

                            <h3>{certificate.title}</h3>
                            <p>LinkedIn Learning</p>
                            <p>{certificate.date}</p>
                            <p>{certificate.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="quote-section">
                <blockquote>
                    “Your journey doesn't have to be perfect
                    to be meaningful.”
                </blockquote>

                <h2>Let's Connect!</h2>

                <p>
                    Have a project in mind or just want to connect?
                    I'd love to hear from you.
                </p>

                <a href="#contact" className="btn">
                    Get in Touch
                </a>
            </section>
        </main>
    );
}

export default About;