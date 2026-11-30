class Panel {
    constructor(registry, data) {
        this.songs = [];
        this.shown = true;
        this.title = "Unknown Playlist";
        
        if (data)
        {
            this.songs = data.songs;
            this.shown = data.shown;
            this.title = data.title;
        }

        /* i am outta time. 10 hour workdays hit hard.
        this.dragger = new Draggable("#drag-template", (e) => {
            let panel_id = registry.findItem(e.clientX, e.clientY, 'panel');
            this.showmodal(registry, panel_id, e.clientX, e.clientY);
        }, (e) => {
            registry.loglayout();

            let panel_id = registry.findItem(e.clientX, e.clientY, 'panel');
            this.showmodal(registry, panel_id, -1, -1);

            if (!panel_id) return;
            let panel = registry.getItem(panel_id);
            let rect = panel.element.getBoundingClientRect();
            let axis = Common.FindAxis(rect.x + (rect.width / 2), rect.y + (rect.height / 2), e.clientX, e.clientY);

            let me = registry.getMe('panel', this);
            registry.getItem('node:1').move(registry, me, panel_id, axis);
        });*/

        this.modal = null;
    }

    showmodal(registry, panel_id, X, Y) {
        let panel = null;
        if (panel_id)
            panel = registry.getItem(panel_id);
        
        if ((X == -1 || Y == -1) && this.modal) {
            document.body.removeChild(this.modal);
            this.modal = null;
            return;
        }

        if (this.modal == null) {
            this.modal = Common.CloneTemplate('#modal-template', {});
            document.body.appendChild(this.modal);
        }

        if (panel) {
            let rect = panel.element.getBoundingClientRect();

            let axis = Common.FindAxis(rect.left + (rect.width / 2), rect.top + (rect.height / 2), X, Y)
            switch (axis) {
                case 'top':
                    this.modal.style.top = rect.top + 'px';
                    this.modal.style.left = rect.left + 'px';
                    this.modal.style.width = rect.width + 'px';
                    this.modal.style.height = (rect.height / 2) + 'px';
                    break;
                case 'bottom':
                    this.modal.style.top = rect.top + (rect.height / 2) + 'px';
                    this.modal.style.left = rect.left + 'px';
                    this.modal.style.width = rect.width + 'px';
                    this.modal.style.height = (rect.height / 2) + 'px';
                    break;
                case 'left':
                    this.modal.style.top = rect.top + 'px';
                    this.modal.style.left = rect.left + 'px';
                    this.modal.style.width = (rect.width / 2) + 'px';
                    this.modal.style.height = rect.height + 'px';
                    break;
                case 'right':
                    this.modal.style.top = rect.top + 'px';
                    this.modal.style.left = rect.left + (rect.width / 2) + 'px';
                    this.modal.style.width = (rect.width / 2) + 'px';
                    this.modal.style.height = rect.height + 'px';
                    break;
            }
            
            this.modal.style.position = 'absolute';
        }

        

    }

    sanitize() {
        return {
            songs: this.songs,
            shown: this.shown,
            title: this.title,
        }
    }

    Toogle(registry) {
        this.shown = !this.shown;
        let id = registry.getMe('panel', this);
        registry.setItem(id, this);
    }

    addSong(id) {
        this.songs.push(id);
    }

    hasSong(id) {
        return (this.songs.indexOf(id) >= 0);
    }

    removeSong(id) {
        let index = this.songs.indexOf(id);
        this.songs.splice(index, 1);
    }

    Draw(X, Y, Width, Height, Parent, registry) {
        const sidenavlist = document.querySelector("#sidenav-list");

        if (Parent) {
            const totalduration = Common.ConvertSecondsToString(this.countDuration(registry));
            this.element = Common.CloneTemplate("#panel-template", {"header > h3": {"innerText": this.title}, "header > h4": {"innerText": totalduration}});
            Parent.appendChild(this.element);

            this.sideelement = Common.CloneTemplate("#nav-template", {"h3": {"innerText": this.title}, "#toggle-btn": {"onclick": () => this.Toogle(registry), "innerText": (this.shown ? "Hide" : "Show")}});
            sidenavlist.appendChild(this.sideelement);
        }

        if (!this.element) 
        {
            return false;
        }

        if (this.shown)
            Common.SetSizeAndPos(this.element, X, Y, Width, Height);

        let panelcontent = this.element.querySelector("#panel-content");
        Common.DestroyChildren(panelcontent);
        if (this.songs.length)
            panelcontent.innerText = "";

        
        this.songs.sort((a, b) => (registry.getItem(a).title).localeCompare(registry.getItem(b).title));
        const segments = registry.search.split(' ');
        for (let index = 0; index < segments.length; index++) {
            const segment = segments[index];
            switch (segment.toLowerCase()) {
                case 'sort=artist':
                    this.songs.sort((a, b) => (registry.getItem(a).artist).localeCompare(registry.getItem(b).artist));
                    break;
                case 'sort=duration':
                    this.songs.sort((a, b) => (registry.getItem(a).duration) - (registry.getItem(b).duration));
                    break;
                case 'sort=title':
                default:
                    break;
            }
        }

        let songsshown = 0;
        for (let index = 0; index < this.songs.length; index++) {
            let song = this.songs[index];

            let item = registry.getItem(song);
            let result = item.search(registry.search);
            if (result === true) {
                panelcontent.appendChild(item.getTemplate());
                songsshown++;
            }
        }
        if (songsshown == 0)
            this.element.querySelector('#panel-content').innerText = "No Results";

        this.element.style.display = this.shown ? "flex" : "none";
        return this.shown;
    }

    countDuration(registry) {
        let count = 0;

        this.songs.forEach(item => {
            const song = registry.getItem(item);

            count += song.duration;
        });

        return count;
    }

    findItem(registry, X, Y, targettype) {
        if (!this.shown)
            return false;

        if (!this.element)
            throw "No Box!";

        let rect = this.element.getBoundingClientRect();
        let isme = Common.inBounds(X, Y, rect.left, rect.top, rect.right, rect.bottom);
        if (isme && targettype == 'panel') return true;
    }
}