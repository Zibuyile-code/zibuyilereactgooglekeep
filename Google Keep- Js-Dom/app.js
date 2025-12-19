class Note {
  constructor(id, title, text, color = '#ffffff', pinned = false) {
    this.id = id;
    this.title = title;
    this.text = text;
    this.color = color;
    this.pinned = pinned;
  }
}

class App {
  constructor() {
    localStorage.setItem('test', JSON.stringify(['123']));
    console.log(JSON.parse(localStorage.getItem('test')));
    this.notes = JSON.parse(localStorage.getItem('notes')) || [];
    this.selectedNoteId = "";
    this.miniSidebar = true;
    this.showColorPicker = false;
    this.colorPickerNoteId = null;
    this.darkMode = JSON.parse(localStorage.getItem('darkMode')) || false;
    this.searchQuery = "";

    this.$activeForm = document.querySelector(".active-form");
    this.$inactiveForm = document.querySelector(".inactive-form");
    this.$noteTitle = document.querySelector("#note-title");
    this.$noteText = document.querySelector("#note-text");
    this.$notes = document.querySelector(".notes");
    this.$form = document.querySelector("#form");
    this.$modal = document.querySelector(".modal");
    this.$modalForm = document.querySelector("#modal-form");
    this.$modalTitle = document.querySelector("#modal-title");
    this.$modalText = document.querySelector("#modal-text");
    this.$closeModalForm = document.querySelector("#modal-btn");
    this.$sidebar = document.querySelector(".sidebar");
    this.$sidebarActiveItem = document.querySelector(".active-item");
    this.$darkModeToggle = document.querySelector("#dark-mode-toggle");
    this.$searchInput = document.querySelector(".search-area input");

    this.addEventListeners();
    this.displayNotes();
    this.applyDarkMode();
  }

  addEventListeners() {
    document.body.addEventListener("click", (event) => {
      this.handleFormClick(event);
      this.closeModal(event);
      this.openModal(event);
      this.handleArchiving(event);
      this.handleColorPicker(event);
      this.handlePinNote(event);
    });

    this.$form.addEventListener("submit", (event) => {
      event.preventDefault();
      const title = this.$noteTitle.value;
      const text = this.$noteText.value;
      this.addNote({ title, text });
      this.closeActiveForm();
    });

    this.$modalForm.addEventListener("submit", (event) => {
      event.preventDefault();
    });

    this.$sidebar.addEventListener("mouseover", (event) => {
      this.handleToggleSidebar();
    })

    this.$sidebar.addEventListener("mouseout", (event) => {
      this.handleToggleSidebar();
    })

    this.$darkModeToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      this.toggleDarkMode();
    })

    this.$searchInput.addEventListener("input", (event) => {
      this.searchQuery = event.target.value.toLowerCase();
      this.displayNotes();
    })

  }

  handleFormClick(event) {
    const isActiveFormClickedOn = this.$activeForm.contains(event.target);
    const isInactiveFormClickedOn = this.$inactiveForm.contains(event.target);
    const title = this.$noteTitle.value;
    const text = this.$noteText.value;

    if (isInactiveFormClickedOn) {
      this.openActiveForm();
    } else if (!isInactiveFormClickedOn && !isActiveFormClickedOn) {
      this.addNote({ title, text });
      this.closeActiveForm();
    }
  }

  openActiveForm() {
    this.$inactiveForm.style.display = "none";
    this.$activeForm.style.display = "block";
    this.$noteText.focus();
  }

  closeActiveForm() {
    this.$inactiveForm.style.display = "block";
    this.$activeForm.style.display = "none";
    this.$noteText.value = "";
    this.$noteTitle.value = "";
  }

  openModal(event) {
    const $selectedNote = event.target.closest(".note");
    // Don't open modal if clicking on interactive icons
    const isIconClick = event.target.closest(".palette-icon") || 
                        event.target.closest(".pin-icon") || 
                        event.target.closest(".archive") ||
                        event.target.closest(".color-picker");
    
    if ($selectedNote && !isIconClick) {
      this.selectedNoteId = $selectedNote.id;
      const titleElement = $selectedNote.querySelector('.title');
      const textElement = $selectedNote.querySelector('.text');
      this.$modalTitle.value = titleElement ? titleElement.innerHTML : '';
      this.$modalText.value = textElement ? textElement.innerHTML : '';
      this.$modal.classList.add("open-modal");
    } else {
      return;
    }
  }

  closeModal(event) {
    const isModalFormClickedOn = this.$modalForm.contains(event.target);
    const isCloseModalBtnClickedOn = this.$closeModalForm.contains(event.target);
    if ((!isModalFormClickedOn || isCloseModalBtnClickedOn) && this.$modal.classList.contains("open-modal")) {
      this.editNote(this.selectedNoteId, {
        title: this.$modalTitle.value,
        text: this.$modalText.value,
      });
      this.$modal.classList.remove("open-modal");
    }
  }

  handleArchiving(event) {
    const $selectedNote = event.target.closest(".note");
    if ($selectedNote && event.target.closest(".archive")) {
      this.selectedNoteId = $selectedNote.id;
      this.deleteNote(this.selectedNoteId);
    } else {
      return;
    }
  }

  handleColorPicker(event) {
    // Check for color option click first
    if (event.target.closest(".color-option")) {
      event.stopPropagation();
      const color = event.target.closest(".color-option").dataset.color;
      this.changeNoteColor(this.colorPickerNoteId, color);
      this.showColorPicker = false;
      this.colorPickerNoteId = null;
      return;
    }
    
    const $selectedNote = event.target.closest(".note");
    if ($selectedNote && event.target.closest(".palette-icon")) {
      event.stopPropagation();
      this.colorPickerNoteId = $selectedNote.id;
      this.showColorPicker = true;
      this.displayNotes();
    } else if (!event.target.closest(".color-picker")) {
      this.showColorPicker = false;
      this.colorPickerNoteId = null;
      if (this.notes.length > 0) this.displayNotes();
    }
  }

  handlePinNote(event) {
    const $selectedNote = event.target.closest(".note");
    if ($selectedNote && event.target.closest(".pin-icon")) {
      event.stopPropagation();
      this.selectedNoteId = $selectedNote.id;
      this.togglePin(this.selectedNoteId);
    }
  }

  changeNoteColor(id, color) {
    this.notes = this.notes.map((note) => {
      if (note.id == id) {
        note.color = color;
      }
      return note;
    });
    this.render();
  }

  togglePin(id) {
    this.notes = this.notes.map((note) => {
      if (note.id == id) {
        note.pinned = !note.pinned;
      }
      return note;
    });
    this.render();
  }

  addNote({ title, text }) {
    if (text != "") {
      const newNote = new Note(cuid(), title, text);
      this.notes = [...this.notes, newNote];
      this.render();
    }
  }

  editNote(id, { title, text }) {
    this.notes = this.notes.map((note) => {
      if (note.id == id) {
        note.title = title;
        note.text = text;
      }
      return note;
    });
    this.render();
  }

  handleMouseOverNote(element) {
    const $note = document.querySelector("#" + element.id);
    const $checkNote = $note.querySelector(".check-circle");
    const $noteFooter = $note.querySelector(".note-footer");
    $checkNote.style.visibility = "visible";
    $noteFooter.style.visibility = "visible";
  }

  handleMouseOutNote(element) {
    const $note = document.querySelector("#" + element.id);
    const $checkNote = $note.querySelector(".check-circle");
    const $noteFooter = $note.querySelector(".note-footer");
    $checkNote.style.visibility = "hidden";
    $noteFooter.style.visibility = "hidden";
  }

  handleToggleSidebar() {
    if(this.miniSidebar) {
      this.$sidebar.style.width = "250px";
      this.$sidebar.classList.add("sidebar-hover")
      this.$sidebarActiveItem.classList.add("sidebar-active-item");
      this.miniSidebar = false
    }
    else {
      this.$sidebar.style.width = "80px";
      this.$sidebar.classList.remove("sidebar-hover")
      this.$sidebarActiveItem.classList.remove("sidebar-active-item");
      this.miniSidebar = true;
    }
  }

  saveNotes() {
    localStorage.setItem('notes', JSON.stringify(this.notes));
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    localStorage.setItem('darkMode', JSON.stringify(this.darkMode));
    this.applyDarkMode();
  }

  applyDarkMode() {
    if (this.darkMode) {
      document.body.classList.add('dark-mode');
      const icon = this.$darkModeToggle.querySelector('.material-symbols-outlined');
      icon.textContent = 'light_mode';
      this.$darkModeToggle.querySelector('.tooltip-text').textContent = 'Light mode';
    } else {
      document.body.classList.remove('dark-mode');
      const icon = this.$darkModeToggle.querySelector('.material-symbols-outlined');
      icon.textContent = 'dark_mode';
      this.$darkModeToggle.querySelector('.tooltip-text').textContent = 'Dark mode';
    }
  }

  render() {
    this.saveNotes();
    this.displayNotes();
  }

// onmouseover="app.handleMouseOverNote(this)" onmouseout="app.handleMouseOutNote(this)"

  displayNotes() {
    const pinnedNotes = this.notes.filter(note => note.pinned);
    const unpinnedNotes = this.notes.filter(note => !note.pinned);
    const sortedNotes = [...pinnedNotes, ...unpinnedNotes];
    
    // Filter notes based on search query
    const filteredNotes = sortedNotes.filter(note => {
      if (!this.searchQuery) return true;
      const titleMatch = note.title.toLowerCase().includes(this.searchQuery);
      const textMatch = note.text.toLowerCase().includes(this.searchQuery);
      return titleMatch || textMatch;
    });
    
    this.$notes.innerHTML = filteredNotes
      .map(
        (note) =>
          `
        <div class="note" id="${note.id}" style="background-color: ${note.color};" onmouseover="app.handleMouseOverNote(this)" onmouseout="app.handleMouseOutNote(this)">
          <span class="material-symbols-outlined check-circle"
            >check_circle</span
          >
          ${note.pinned ? '<span class="material-symbols-outlined pin-badge">push_pin</span>' : ''}
          <div class="title">${note.title}</div>
          <div class="text">${note.text}</div>
          <div class="note-footer">
            <div class="tooltip">
              <span class="material-symbols-outlined hover small-icon"
                >add_alert</span
              >
              <span class="tooltip-text">Remind me</span>
            </div>
            <div class="tooltip">
              <span class="material-symbols-outlined hover small-icon"
                >person_add</span
              >
              <span class="tooltip-text">Collaborator</span>
            </div>
            <div class="tooltip palette-icon">
              <span class="material-symbols-outlined hover small-icon"
                >palette</span
              >
              <span class="tooltip-text">Change Color</span>
              ${this.showColorPicker && this.colorPickerNoteId === note.id ? `
                <div class="color-picker">
                  <div class="color-option" data-color="#ffffff" style="background-color: #ffffff;"></div>
                  <div class="color-option" data-color="#f28b82" style="background-color: #f28b82;"></div>
                  <div class="color-option" data-color="#fbbc04" style="background-color: #fbbc04;"></div>
                  <div class="color-option" data-color="#fff475" style="background-color: #fff475;"></div>
                  <div class="color-option" data-color="#ccff90" style="background-color: #ccff90;"></div>
                  <div class="color-option" data-color="#a7ffeb" style="background-color: #a7ffeb;"></div>
                  <div class="color-option" data-color="#cbf0f8" style="background-color: #cbf0f8;"></div>
                  <div class="color-option" data-color="#aecbfa" style="background-color: #aecbfa;"></div>
                  <div class="color-option" data-color="#d7aefb" style="background-color: #d7aefb;"></div>
                  <div class="color-option" data-color="#fdcfe8" style="background-color: #fdcfe8;"></div>
                  <div class="color-option" data-color="#e8eaed" style="background-color: #e8eaed;"></div>
                  <div class="color-option" data-color="#e6c9a8" style="background-color: #e6c9a8;"></div>
                </div>
              ` : ''}
            </div>
            <div class="tooltip">
              <span class="material-symbols-outlined hover small-icon"
                >image</span
              >
              <span class="tooltip-text">Add Image</span>
            </div>
            <div class="tooltip archive">
              <span class="material-symbols-outlined hover small-icon"
                >archive</span
              >
              <span class="tooltip-text">Archive</span>
            </div>
            <div class="tooltip pin-icon">
              <span class="material-symbols-outlined hover small-icon ${note.pinned ? 'pinned' : ''}"
                >push_pin</span
              >
              <span class="tooltip-text">${note.pinned ? 'Unpin' : 'Pin note'}</span>
            </div>
            <div class="tooltip">
              <span class="material-symbols-outlined hover small-icon"
                >more_vert</span
              >
              <span class="tooltip-text">More</span>
            </div>
          </div>
        </div>
        `
      )
      .join("");
  }

  deleteNote(id) {
    this.notes = this.notes.filter((note) => note.id != id);
    this.displayNotes();
  }
}

const app = new App();


