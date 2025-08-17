// search.js – fetches train data from trains.json & displays results

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("searchForm");
  const resultsSection = document.getElementById("results");
  const resultsBody = document.querySelector("#trainResults tbody");

  let trains = [];

  // Load external train data
  fetch("data/trains.json")
    .then(response => {
      if (!response.ok) throw new Error("Failed to load train data.");
      return response.json();
    })
    .then(data => {
      trains = data;
    })
    .catch(err => {
      console.error(err);
      alert("Could not load train data. Please try again later.");
    });

  // Search form handler
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fromInput = document.getElementById("fromStation").value.trim().toLowerCase();
    const toInput = document.getElementById("toStation").value.trim().toLowerCase();
    const dateInput = document.getElementById("travelDate").value;

    if (!fromInput || !toInput || !dateInput) {
      alert("Please fill all search fields.");
      return;
    }

    // Save last search in localStorage
    localStorage.setItem("lastSearch", JSON.stringify({
      from: fromInput,
      to: toInput,
      date: dateInput
    }));

    // Filter trains
    const matchedTrains = trains.filter(train =>
      train.from.toLowerCase() === fromInput &&
      train.to.toLowerCase() === toInput
    );

    // Clear old results
    resultsBody.innerHTML = "";

    if (matchedTrains.length === 0) {
      resultsBody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align:center; color: red;">
            No trains found for the selected route.
          </td>
        </tr>`;
    } else {
      matchedTrains.forEach(train => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${train.number}</td>
          <td>${train.name}</td>
          <td>${train.departure}</td>
          <td>${train.arrival}</td>
          <td>${train.classes.join(", ")}</td>
        `;
        resultsBody.appendChild(row);
      });
    }

    resultsSection.style.display = "block";
  });
});
