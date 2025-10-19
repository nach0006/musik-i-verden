//musik genrer hover effect//
//-pop//
const popDiv = document.querySelector(".pop");
const video = document.querySelector(".video");

popDiv.addEventListener("mouseover", () => {
  video.play();
});

popDiv.addEventListener("mouseleave", () => {
  video.pause();
  video.currentTime = 0; // Reset video to start
});

//-rock//
const rockDiv = document.querySelector(".rock");
const video1 = document.querySelector(".video1");

rockDiv.addEventListener("mouseover", () => {
  video1.play();
});

rockDiv.addEventListener("mouseleave", () => {
  video1.pause();
  video1.currentTime = 0;
});

//-rap//
const rapDiv = document.querySelector(".rap");
const video2 = document.querySelector(".video2");

rapDiv.addEventListener("mouseover", () => {
  video2.play();
});

rapDiv.addEventListener("mouseleave", () => {
  video2.pause();
  video2.currentTime = 0;
});

//-country//
const countryDiv = document.querySelector(".country");
const video3 = document.querySelector(".video3");

countryDiv.addEventListener("mouseover", () => {
  video3.play();
});

countryDiv.addEventListener("mouseleave", () => {
  video3.pause();
  video3.currentTime = 0;
});

//-elektronisk//
const elektroniskDiv = document.querySelector(".elektronisk");
const video4 = document.querySelector(".video4");

elektroniskDiv.addEventListener("mouseover", () => {
  video4.play();
});

elektroniskDiv.addEventListener("mouseleave", () => {
  video4.pause();
  video4.currentTime = 0;
});

//-jazz//
const jazzDiv = document.querySelector(".jazz");
const video5 = document.querySelector(".video5");

jazzDiv.addEventListener("mouseover", () => {
  video5.play();
});

jazzDiv.addEventListener("mouseleave", () => {
  video5.pause();
  video5.currentTime = 0;
});

//-metal//
const metalDiv = document.querySelector(".metal");
const video6 = document.querySelector(".video6");

metalDiv.addEventListener("mouseover", () => {
  video6.play();
});

metalDiv.addEventListener("mouseleave", () => {
  video6.pause();
  video6.currentTime = 0;
});

//-hiphop//
const hiphopDiv = document.querySelector(".hiphop");
const video7 = document.querySelector(".video7");

hiphopDiv.addEventListener("mouseover", () => {
  video7.play();
});

hiphopDiv.addEventListener("mouseleave", () => {
  video7.pause();
  video7.currentTime = 0;
});

//-reggaeton//
const reggaetonDiv = document.querySelector(".reggaeton");
const video8 = document.querySelector(".video8");

reggaetonDiv.addEventListener("mouseover", () => {
  video8.play();
});

reggaetonDiv.addEventListener("mouseleave", () => {
  video8.pause();
  video8.currentTime = 0;
});
