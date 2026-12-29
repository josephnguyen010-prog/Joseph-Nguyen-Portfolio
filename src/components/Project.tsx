// JPEG rather than PNG: it is a photographic screenshot, so PNG cost 1.7MB
// against 215KB here for no visible difference.
import netflixCaseStudy from '../assets/images/netflix-case-study.jpg';
// Same reasoning - the device mockup is 878KB as a PNG, 186KB here.
import venus from '../assets/images/venus.jpg';
// Same again - a screenshot of the app itself.
import arrivals from '../assets/images/arrivals.jpg';
import jjk from '../assets/images/jjk.jpg';
// Same again - a screenshot of the prototype with food piled on the plate.
import roiPot from '../assets/images/roi-pot.jpg';
// Captured out of the game itself, headless, so it is a real frame.
import wildWest from '../assets/images/joes-wild-west-game.jpg';
// Both captured from the running Flask apps, on their demo data.
import hokieHouse from '../assets/images/hokie-house-swiper.jpg';
import weewoo from '../assets/images/weewoo.jpg';
import ProjectPreview from './ProjectPreview';
import Reveal from './Reveal';
import '../assets/styles/Project.scss';

// Served from public/, so it needs PUBLIC_URL to stay correct under the
// GitHub Pages sub-path - same reason as the resume link in Navigation.
const caseStudyUrl = `${process.env.PUBLIC_URL}/netflix-case-study/`;
// Arrivals routes on the hash, so it survives a refresh under this sub-path.
const arrivalsUrl = `${process.env.PUBLIC_URL}/arrivals/`;
// A static page in public/, rebuilt from the jjk-hand-signs repo by build_web.py.
const handSignsUrl = `${process.env.PUBLIC_URL}/jjk/`;
// Vite build from the ROI-Pot Prototype repo, copied into public/. Built with
// base './' so its own assets resolve from this sub-path.
const roiPotUrl = `${process.env.PUBLIC_URL}/roi-pot/`;
// One self-contained HTML file in public/, built from the joes-western-game
// repo. No relative asset paths, so it serves from this sub-path as is.
const wildWestUrl = `${process.env.PUBLIC_URL}/joes-wild-west-game/`;
// The browser version of the Flask app, built by browser/ in the hokie-house-swiper
// repo and copied into public/.
const hokieHouseUrl = `${process.env.PUBLIC_URL}/hokie-house-swiper/`;

// Built the same way, by browser/ in the private WeeWoo repo.
const weewooUrl = `${process.env.PUBLIC_URL}/weewoo/`;

// Five seconds of each app in use, recorded by scripts/record-previews.mjs.
const preview = (name: string) => `${process.env.PUBLIC_URL}/previews/${name}.mp4`;

interface ProjectItem {
    image: string;
    /** Plays over the image on hover. */
    preview?: string;
    title: string;
    /** Left out when there is nothing public to open; the card is then not a link. */
    href?: string;
    description: string;
}

// The layout, hover states and stagger all come from this one array, so adding
// a project means adding an entry here and nothing else.
const projects: ProjectItem[] = [
    {
        image: venus,
        preview: preview('venus'),
        title: "Venus: Dating, Gamified",
        href: "https://joinvenusapp.com",
        description: "An iOS dating app for college students, built and shipped end to end. Match on Monday, play a week of icebreakers that unlock clues about each other, then meet at a surprise venue by the weekend. React, Supabase and Capacitor, with the Claude API scoring compatibility; the link opens an interactive demo.",
    },
    {
        image: arrivals,
        preview: preview('arrivals'),
        title: "Arrivals: Letterboxd for Cities",
        href: arrivalsUrl,
        description: "Log the cities you have been to and rate them out of five. Ties are settled by asking which one you preferred, so a new city lands by binary search - three questions for an eight-city band, not eight. React, TypeScript and Vite; the link opens the working app.",
    },
    {
        image: jjk,
        preview: preview('jjk'),
        title: "Jujutsu Kaisen Computer Vision Project",
        href: handSignsUrl,
        description: "Throw one of five anime hand signs at your webcam and it names the character. Machine learning end to end: a neural network trained on a 3,000-sample dataset built from scratch, scoring 95% on held-out sessions where a random split would have flattered it to 100%. Runs in the browser; no video leaves the tab.",
    },
    {
        image: netflixCaseStudy,
        preview: preview('netflix'),
        title: "SaaS Subscription Business Analysis",
        href: caseStudyUrl,
        description: "An end-to-end business analysis of Netflix, built as a browse interface instead of a slide deck - pick a profile, then open a chapter for market position, pricing, regional revenue, content operations, risks and recommendations. Built from public FY2021-FY2024 reporting.",
    },
    {
        image: roiPot,
        preview: preview('roi-pot'),
        title: "ROI-Pot: Did You Eat Your Money's Worth?",
        href: roiPotUrl,
        description: "An all-you-can-eat Korean BBQ and hot pot tally. Tap each plate off the grill and it prices the order against retail meat costs to settle who won the meal. Plates fall and stack on a hand-rolled physics sim - gravity, restitution, collision resolution. React and Vite; the link opens it.",
    },
    {
        image: wildWest,
        preview: preview('wild-west'),
        title: "Joe's Wild West Game",
        href: wildWestUrl,
        description: "A first-person western in one HTML file with no assets on disk - geometry, canvas textures and Web Audio gunshots are all generated at load. Analytic height-field terrain, height-aware AABB collision with walkable roofs, hitscan combat, waypoint-driven AI. Three.js and ~3,000 lines of vanilla JS; the link opens it.",
    },
    {
        image: hokieHouse,
        preview: preview('hokie-house'),
        title: "Hokie House Swiper",
        href: hokieHouseUrl,
        description: "Swipe Like or Pass on student housing floor plans around Virginia Tech. Roommates start a house hunt together, and the deck shows only places with a bedroom for everyone within the lowest budget. Maps the drive, walk and bus stops to campus. Built with Flask and MySQL, on demo rents; the link opens a version that runs in your browser.",
    },
    {
        image: weewoo,
        preview: preview('weewoo'),
        title: "WeeWoo: AMBER Alert Response Messaging",
        href: weewooUrl,
        description: "A messaging prototype for police teams responding to an AMBER Alert, built in a team of four. I owned the response groups module: create a group for an alert, assign officers, search, archive and chart by county. Role-based access for coordinators, officers and partners. Flask, MySQL and Bootstrap, on fictional data; the link opens a version that runs in your browser.",
    },
];

function Project() {
    return(
    <div className="projects-container" id="projects">
        <Reveal><h1>Personal Projects</h1></Reveal>
        <div className="projects-grid">
            {projects.map((project, index) => (
                // Offset by column so the two cards in a row arrive in sequence
                // rather than together.
                <Reveal
                    key={project.title}
                    className="project"
                    delay={(index % 2) * 110}
                    distance={30}
                >
                    {project.href ? (
                        <>
                            <a href={project.href} target="_blank" rel="noreferrer">
                                <ProjectPreview image={project.image} preview={project.preview} />
                            </a>
                            <a href={project.href} target="_blank" rel="noreferrer">
                                <h2>{project.title}</h2>
                            </a>
                        </>
                    ) : (
                        <>
                            <img src={project.image} alt="thumbnail" width="100%" style={{ borderRadius: 5 }}/>
                            <h2 style={{ textDecoration: 'none' }}>{project.title}</h2>
                        </>
                    )}
                    <p>{project.description}</p>
                </Reveal>
            ))}
        </div>
    </div>
    );
}

export default Project;
