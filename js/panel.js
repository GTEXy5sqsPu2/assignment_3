class Panel {
    constructor(registry, data) {
        this.songs = [];
        this.shown = true;

        if (data)
        {
            this.songs = data.songs;
            this.shown = data.shown;
        }

        this.dragger = new Draggable("#drag-template", (e) => {
            console.log("Dragged");
        }, () => {});

    }

    Toogle() {
        this.shown = !this.shown;
    }

    AddSong(id) {
        this.songs.push(id);
    }

    Draw(X, Y, Width, Height, Parent, registry) {
        const sidenavlist = document.querySelector("#sidenav-list");

        if (Parent) {
            this.element = Common.CloneTemplate("#panel-template", {"header": {"onmousedown": (e) => this.dragger.StartDrag(e)}});
            Parent.appendChild(this.element);

            this.sideelement = Common.CloneTemplate("#nav-template", {"#toggle-btn": {"onclick": () => this.Toogle()}});
            sidenavlist.appendChild(this.sideelement);
        }

        if (!this.element) 
            return false;

        if (this.shown)
            Common.SetSizeAndPos(this.element, X, Y, Width, Height);

        let panelcontent = this.element.querySelector("#panel-content");
        if (this.songs.length)
            panelcontent.innerText = "";

        for (let index = 0; index < this.songs.length; index++) {
            let song = this.songs[index];
            let item = registry.getItem(song);


            panelcontent.appendChild(item.getTemplate());
        }

        this.element.style.display = this.shown ? "flex" : "none";
        return this.shown;
    }
}