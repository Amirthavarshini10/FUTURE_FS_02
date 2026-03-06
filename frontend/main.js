const leadsList = document.getElementById("leads");
const leadForm = document.getElementById("leadForm");
const statusFilter = document.getElementById("statusFilter");

// Fetch and display leads
async function fetchLeads() {
  try {
    const res = await fetch("http://localhost:5000/api/leads");
    let data = await res.json();

    // Apply filter
    const filter = statusFilter.value;
    if (filter !== "all") {
      data = data.filter(lead => lead.status === filter);
    }

    leadsList.innerHTML = "";

    data.forEach(lead => {
      const tr = document.createElement("tr");

      // Name
      const tdName = document.createElement("td");
      tdName.textContent = lead.name;
      tr.appendChild(tdName);

      // Email
      const tdEmail = document.createElement("td");
      tdEmail.textContent = lead.email;
      tr.appendChild(tdEmail);

      // Source
      const tdSource = document.createElement("td");
      tdSource.textContent = lead.source;
      tr.appendChild(tdSource);

      // Status dropdown
      const tdStatus = document.createElement("td");
      const statusSelect = document.createElement("select");
      ["new","contacted","converted"].forEach(s => {
        const option = document.createElement("option");
        option.value = s;
        option.text = s;
        if (lead.status === s) option.selected = true;
        statusSelect.appendChild(option);
      });
      statusSelect.addEventListener("change", async () => {
        await fetch(`http://localhost:5000/api/leads/${lead._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: statusSelect.value })
        });
        fetchLeads();
      });
      tdStatus.appendChild(statusSelect);
      tr.appendChild(tdStatus);

      // Notes input
      const tdNotes = document.createElement("td");
      const notesInput = document.createElement("input");
      notesInput.value = lead.notes;
      notesInput.placeholder = "Add note";
      notesInput.addEventListener("blur", async () => {
        await fetch(`http://localhost:5000/api/leads/${lead._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ notes: notesInput.value })
        });
        fetchLeads();
      });
      tdNotes.appendChild(notesInput);
      tr.appendChild(tdNotes);

      // Delete button
      const tdAction = document.createElement("td");
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "delete-btn";
      deleteBtn.addEventListener("click", async () => {
        await fetch(`http://localhost:5000/api/leads/${lead._id}`, { method: "DELETE" });
        tr.remove(); // remove row immediately
      });
      tdAction.appendChild(deleteBtn);
      tr.appendChild(tdAction);

      leadsList.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
  }
}

// Add new lead
leadForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const newLead = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    source: document.getElementById("source").value,
    notes: document.getElementById("notes").value,
    status: "new"
  };

  try {
    await fetch("http://localhost:5000/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newLead)
    });

    leadForm.reset();
    fetchLeads();
  } catch (err) {
    console.error(err);
  }
});

// Filter leads
statusFilter.addEventListener("change", fetchLeads);

// Initial fetch
fetchLeads();