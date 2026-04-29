function showFact() {
  const facts = [
    "Siamese cats can live up to 20 years!",
    "They are known for being very talkative.",
    "Seal Point Siamese are the original and most common type.",
    "Snowshoe cats are relatively rare compared to Siamese.",
    "Siamese cats form strong bonds with their owners."
  ];

  const randomIndex = Math.floor(Math.random() * facts.length);
  document.getElementById("fact").textContent = facts[randomIndex];
}