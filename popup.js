document.getElementById("lock").addEventListener("click", () => {
  browser.runtime.sendMessage({ action: "lockTab" }).then((response) => {
    const messageBox = document.createElement("div");
    messageBox.textContent = response.status;
    messageBox.style.position = "fixed";
    messageBox.style.top = "50%";
    messageBox.style.left = "50%";
    messageBox.style.transform = "translate(-50%, -50%)";
    messageBox.style.backgroundColor = "#0078d7";
    messageBox.style.color = "white";
    messageBox.style.padding = "20px";
    messageBox.style.borderRadius = "5px";
    messageBox.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)";
    document.body.appendChild(messageBox);

    setTimeout(() => {
      document.body.removeChild(messageBox);
    }, 2000);
  });
});

document.getElementById("unlock").addEventListener("click", () => {
  browser.runtime.sendMessage({ action: "unlockTab" }).then((response) => {
    const messageBox = document.createElement("div");
    messageBox.textContent = response.status;
    messageBox.style.position = "fixed";
    messageBox.style.top = "50%";
    messageBox.style.left = "50%";
    messageBox.style.transform = "translate(-50%, -50%)";
    messageBox.style.backgroundColor = "#0078d7";
    messageBox.style.color = "white";
    messageBox.style.padding = "20px";
    messageBox.style.borderRadius = "5px";
    messageBox.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)";
    document.body.appendChild(messageBox);

    setTimeout(() => {
      document.body.removeChild(messageBox);
    }, 2000);
  });
});
