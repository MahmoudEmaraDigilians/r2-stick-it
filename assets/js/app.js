var addNoteVisible = false
var apiUrl = 'https://x8ki-letl-twmt.n7.xano.io/api:1X0yhXEN/notes'

// Show & Hide New Note Form
function displayAddNote(){
    if(addNoteVisible){
        document.querySelector('#new-note > form').style.display = 'none'
        addNoteVisible = false
    } else {
        document.querySelector('#new-note > form').style.display = 'block'
        addNoteVisible = true
    }
}

// Get All Resource Records 
async function getAllNotes(){
    var response = await fetch(apiUrl)
    if(response.ok && response.status == 200){
        var data = await response.json()
        data.forEach(note => {
            createNoteBox(note)
        })
    } else {
        console.log('An Error loading Your data...')
    }
    
    
}

// Store New Resource Record 
async function saveNote(){
    var nTitle = document.getElementById('note-title').value
    var nDesc = document.getElementById('note-description').value

    var response = await fetch(apiUrl, { 
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ "title": nTitle, "description": nDesc })
    })

    if(response.ok && response.status == 200){
        var note = await response.json()
        createNoteBox(note)
        resetForm()
    } else {
        document.getElementById('error-msg').style.display = "block"
    }
}

// Delete Existing Resource Record
async function deleteNote(id){    
    var response = await fetch(`${apiUrl}/${id}`, {
        method: "DELETE",
        headers: { "content-type": "application/json" }
    })

    if(response.ok && response.status == 200){        
        alert("Note Deleted Successfully.")
        window.location.reload()
    } else {
        alert("Couldn't Delete the Note. Please try again.")
    }
}

// Update Existing Resource Record
async function updateNote(id){
    var updatedTitle = document.getElementById(`note-title-edit-${id}`).value
    var updatedDesc = document.getElementById(`note-desc-edit-${id}`).value
    var response = await fetch(`${apiUrl}/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title: updatedTitle, description: updatedDesc })
    })

    if(response.ok && response.status == 200){        
        alert("Note Updated Successfully.")
        window.location.reload()
    } else {
        alert("Couldn't Update the Note. Please try again.")
    }
}


// Helper Methods
// Create Note Section and Display it 
function createNoteBox(note){
    var noteBox = document.createElement('section')
    noteBox.classList.add('note-box')
    var noteDetails = 
    `
    <div>
        <section>
            <h2 class="note-title" id="note-title-${note.id}">${note.title}</h2>
            <input type="text" id="note-title-edit-${note.id}" class="note-title-edit" value="${note.title}">
        </section>
        <section>
            <i onclick="showEditControls(${note.id})" class="fa-solid fa-pen-to-square fa-lg" style="color: rgb(116, 192, 252);"></i>
            <i onclick="deleteNote(${note.id})" class="fa-solid fa-trash fa-lg" style="color: rgb(241, 66, 97);"></i>
        </section>
    </div>
    <p class="note-desc" id="note-desc-${note.id}">${note.description}</p>
    <textarea id="note-desc-edit-${note.id}" class="note-desc-edit">${note.description}</textarea>
    <button type="button" class="note-edit-button" id="note-edit-button-${note.id}" onclick="updateNote(${note.id})">Save</button>
    <p class="note-date">Created: ${ new Date(note.created_at).toDateString() }</p>
    `
    noteBox.innerHTML = noteDetails
    document.querySelector('.notes-container').appendChild(noteBox)
}

// Clean & Hide form 
function resetForm(){
    document.getElementById('note-title').value = ""
    document.getElementById('note-description').value = ""
    document.getElementById('error-msg').style.display = "none"
    displayAddNote()
}

// Show Edit Controls
function showEditControls(id){
    document.querySelector(`#note-title-${id}`).style.display = "none"
    document.querySelector(`#note-title-edit-${id}`).style.display = "block" 
    document.querySelector(`#note-desc-${id}`).style.display = "none"
    document.querySelector(`#note-desc-edit-${id}`).style.display = "block"
    document.querySelector(`#note-edit-button-${id}`).style.display = "block"
}

getAllNotes()