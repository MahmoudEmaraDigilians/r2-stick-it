var addNoteVisible = false
var apiUrl = 'https://x8ki-letl-twmt.n7.xano.io/api:1X0yhXEN/notes'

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
            var noteBox = document.createElement('section')
            noteBox.classList.add('note-box')
            var noteDetails = 
            `
            <div>
                <section>
                    <h2 class="note-title">${note.title}</h2>
                </section>
                <section>
                    <i class="fa-solid fa-pen-to-square fa-lg" style="color: rgb(116, 192, 252);"></i>
                    <i class="fa-solid fa-trash fa-lg" style="color: rgb(241, 66, 97);"></i>
                </section>
            </div>
            <p class="note-desc">${note.description}</p>
            <p class="note-date">Created: ${ new Date(note.created_at).toDateString() }</p>
            `
            noteBox.innerHTML = noteDetails
            document.querySelector('.notes-container').appendChild(noteBox)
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
        var data = await response.json()
        console.log(data)
    } else {
        console.log("Couldn't Save New Note")
    }
}

getAllNotes()