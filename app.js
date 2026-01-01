let TextMessage = document.getElementById("text");
let NewQuote = document.getElementById("newQuote");
let Tweet = document.getElementById("tweet");
let Name = document.getElementById("name");

const api_url = "http://api.quotable.io/random";

fetch(api_url)
  .then((res) => res.json())
  .then((data) => {
    TextMessage.innerHTML = data.content;
    Name.innerHTML = data.author;
  });
NewQuote.addEventListener("click", async () => {
  await fetch(api_url)
    .then((res) => res.json())
    .then((data) => {
      TextMessage.innerHTML = data.content;
      Name.innerHTML = data.author;
    });
});
Tweet.addEventListener("click", () => {
  window.open(
    "https://twitter.com/intent/tweet?text=" +
      TextMessage.innerHTML +
      " ---- by " +
      Name.innerHTML,
    "Tweet Window",
    "width=600, height=350"
  );
});
