function MyWork() {
    const projects = [
    {
        id: 1,
        title: 'Soda Mischief',
        category: 'Marketing & Commercial Production',
        description: 'Supporting young entrepreneurs through branding, promotional content, social media, and commercial production.',
        image: '/samaa-portfolio/samaa-portfolio/projects/junior-achievement.jpeg',
        file: '/samaa-portfolio/samaa-portfolio/projects/junior-achievement.jpeg',
        button: 'View Photograph'
    },
    {
        id: 2,
        title: 'Hadiya Gifts – E-Blast',
        category: 'Email Marketing & Copywriting',
        description: 'A promotional email campaign designed to showcase personalized gift boxes and encourage customers to shop.',
        image: '/samaa-portfolio/images/eblast-preview.png',
        file: '/samaa-portfolio/samaa-portfolio/projects/E-Blast.pdf',
        button: 'View E-Blast'
    },
    {
        id: 3,
        title: 'Podcast Production',
        category: 'Multimedia & Visual Storytelling',
        description: 'A podcast pre-production project exploring camera angles, shot composition, lighting, audio equipment, and visual storytelling through a storyboard and production diagram.',
        image: '/samaa-portfolio/images/podcast-preview.png',
        file: '/samaa-portfolio/samaa-portfolio/projects/birdseye.pdf',
        button: 'View Production Plan',
        storyboard: '/samaa-portfolio/samaa-portfolio/projects/storyboard.pdf'
    },
    {
        id: 4,
        title: 'Hero Web Copy',
        category: 'Website Copywriting',
        description: 'Creative website headlines, supporting copy, and calls to action developed for my personal brand.',
        image: '/samaa-portfolio/images/hero-preview.png',
        file: '/samaa-portfolio/samaa-portfolio/projects/hero-copy.pdf',
        button: 'View Web Copy'
    },
    {
        id: 5,
        title: 'Media Backgrounder',
        category: 'Professional Writing',
        description: 'A personal brand backgrounder presenting my professional mission, experience, skills, and achievements.',
        image: '/samaa-portfolio/images/media-preview.png',
        file: '/samaa-portfolio/samaa-portfolio/projects/media-backgrounder.docx',
        button: 'Download Backgrounder'
    }
];
    return (
        <main>
            <section className="page-hero">
                <span className="eyebrow">
                    CREATIVITY IN ACTION
                </span>

                <h1>The Ideas I've Brought to Life</h1>

                <p>
                    A collection of projects and creative
                    work I've developed along the way.
                </p>
            </section>

            <section className="featured-project">
                <span className="eyebrow">
                    FEATURED PROJECT 01
                </span>

                <div className="featured-layout">
                    <div>
                        <h2>Soda Mischief</h2>
                        <h3>Junior Achievement</h3>

                        <p>
                            Since November, I've had the opportunity
                            to work alongside my team and Junior
                            Achievement students from ECLA, helping
                            them develop their business ideas and
                            bring their brands to life through marketing.
                        </p>

                        <p>
                            From creating promotional content to
                            filming their commercial, this experience
                            allowed me to put what I've been learning
                            at NBCC into practice.
                        </p>

                        <a href="#project-gallery" className="btn">
                            Explore Project Gallery
                        </a>
                    </div>

                    <img
                        className="featured-image"
                        src="/samaa-portfolio/samaa-portfolio/projects/junior-achievement.jpeg"
                        alt="Soda Mischief commercial filming setup"
                    />
                </div>
            </section>

            <section className="featured-project">
                <span className="eyebrow">
                    FEATURED PROJECT 02
                </span>

                <div className="featured-layout">
                    <div>
                        <h2>Hadiya Gifts</h2>
                        <h3>Email Marketing Campaign</h3>

                        <p>
                            A creative email marketing project
                            featuring personalized gift boxes,
                            promotional copy, product visuals,
                            and a clear call to action.
                        </p>

                        <p>
                            This project allowed me to explore
                            how thoughtful writing and visual
                            design can work together to engage
                            an audience.
                        </p>

                        <a href="#project-gallery" className="btn">
                            Explore Project Gallery
                        </a>
                    </div>

                    <iframe
                        className="project-preview"
                        src="/samaa-portfolio/samaa-portfolio/projects/E-Blast.pdf"
                        title="Hadiya Gifts email marketing campaign"
                    />
                </div>
            </section>

            <section
                className="gallery-section"
                id="project-gallery"
            >
                <h2>Project Gallery</h2>

                <p>
                    Explore my journey through marketing,
                    multimedia, copywriting, and creative
                    communication.
                </p>

                <div className="project-grid">
                    {projects.map(project => (
                        <div
                            className="project-card"
                            key={project.id}
                        >
                            <span className="project-number">
                                0{project.id}
                            </span>

                            <span className="eyebrow">
                                {project.category}
                            </span>

                            <h3>{project.title}</h3>

                            <p>{project.description}</p>

                            <a
                                href={project.file}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn"
                            >
                                {project.button}
                            </a>
                            {project.storyboard && (
                            <a
                                href={project.storyboard}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn"
                            >
                                View Storyboard
                            </a>
                        )}
                        </div>
                    ))}
                </div>

                <a href="#contact" className="btn">
                    Let's Connect
                </a>
            </section>
        </main>
    );
}

export default MyWork;