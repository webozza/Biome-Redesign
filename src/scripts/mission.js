export const initMission = () => {
  const mission = document.querySelector("[data-scene='mission']");

  if (!mission) {
    return;
  }

  mission.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const storeLink = event.target.closest("[data-mission-store-link]");

    if (storeLink?.getAttribute("href") === "#") {
      event.preventDefault();
    }
  });
};
