
// ========================================
// INSIDE MY MIND
// Interactive Personal Portfolio
// ========================================


// LIVE CHANGE
// Change this number to adjust animation speed.

const RESPONSE_DURATION = 1.5;


// CONTENT FOR EACH PERSPECTIVE

const WORLDS = {

art: {
title: "Look a little closer.",

text: "Art and visual design make me curious about the way everyday things look and feel.",

about: "I notice colors, composition and small visual details.",

projects: "Look at the visual choices in my course projects.",

contact: "What kind of visual art inspires you?"
},

cinema: {
title: "Life through a different lens.",

text: "Films and series let me experience different perspectives and discover new ways to tell stories.",

about: "I enjoy the atmosphere and storytelling of films and series.",

projects: "Explore my projects through a storytelling lens.",

contact: "What film or series would you recommend?"
},

music: {
title: "Every feeling has a soundtrack.",

text: "Music, guitar and singing are ways for me to express myself.",

about: "Music is another way I connect with emotions and ideas.",

projects: "Notice the moods and experiences behind my creative work.",

contact: "What song has been on repeat for you?"
},

story: {
title: "Every idea has a story.",

text: "I explore how digital media can turn ideas into experiences.",

about: "I am learning to create experiences that invite participation.",

projects: "Start with my course archive and explore each project.",

contact: "Have a creative idea you would like to share?"
}
};


// DEFAULT WEBSITE CONTENT

const DEFAULT = {

title: "Where shall we begin?",

text: "Pick a card to change the colors and discover a new side of my world.",

about: "There is more than one way to get to know me.",

projects: "Explore my course projects in any order.",

contact: "I'd love to hear what inspires you."
};


// SELECT HTML ELEMENTS

const buttons = document.querySelectorAll("[data-world]");

const resetButton = document.querySelector("#reset");

const motion = window.matchMedia(
"(prefers-reduced-motion: reduce)"
);


// MAIN INTERACTION FUNCTION

function chooseWorld(world) {

const content = WORLDS[world] || DEFAULT;


// PREMISE 01: AGENCY
// Visitors choose their own perspective.

document.documentElement.dataset.theme = world;

buttons.forEach(function(button) {

const isSelected = button.dataset.world === world;

button.setAttribute(
"aria-pressed",
String(isSelected)
);

});


// PREMISE 02: RECIPROCITY
// The website responds to the visitor's choice.

document.querySelector("#response-label").textContent =
world === "default"
? "YOUR CHOICE, YOUR JOURNEY"
: "YOUR PERSPECTIVE / " + world.toUpperCase();

document.querySelector("#response-title").textContent =
content.title;

document.querySelector("#response-text").textContent =
content.text;

document.querySelector("#about-note").textContent =
content.about;

document.querySelector("#project-note").textContent =
content.projects;

document.querySelector("#contact-note").textContent =
content.contact;


// GSAP ANIMATION
// Skip animation if reduced motion is enabled.

if (window.gsap && !motion.matches) {

window.gsap.fromTo(

"#response",

{
opacity: 0.65,
y: 8
},

{
opacity: 1,
y: 0,
duration: RESPONSE_DURATION,
ease: "power2.out",
overwrite: true,
clearProps: "opacity,transform"
}

);

}

}


// CARD CLICK EVENTS

buttons.forEach(function(button) {

button.addEventListener("click", function() {

chooseWorld(button.dataset.world);

});

});


// RESET BUTTON

resetButton.addEventListener("click", function() {

chooseWorld("default");

});