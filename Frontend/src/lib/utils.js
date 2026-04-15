export const getDifficultyBadgeClass = (difficulty) => {
  if (!difficulty) return "badge-ghost"; // prevents crash

  switch (difficulty.toLowerCase()) {
    case "easy":
      return "badge-success";
    case "medium":
      return "badge-warning";
    case "hard":
      return "badge-error";
    default:
      return "badge-ghost";
  }
};