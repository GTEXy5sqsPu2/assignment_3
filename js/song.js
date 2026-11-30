class Song {
    constructor(registry, data) {
        this.title = "unknown title";
        this.artist = "unknown artist";
        this.genre = "unknown genre";
        this.duration = "unknown duration";

        if (data) {
            this.title = data.title;
            this.artist = data.artist;
            this.genre = data.genre;
            this.duration = data.duration;
        }

        this.dragger = new Draggable("#card-template", (e) => {}, (e) => {
            //Drag done
            //Resolve playlist.
            //Simple loop trough values until playlist / panel found.
            const panel_id = registry.findItem(e.clientX, e.clientY, 'panel');
            const myself = registry.getMe('song', this);
            if (panel_id) {
                for (let index = 1; index < registry.getCount('panel') + 1; index++) {
                    let old_panel_id = registry.getId('panel', String(index));
                    let old_panel = registry.getItem(old_panel_id);
                    
                    if (old_panel.songs.find(value => value === myself)) {
                        old_panel.songs.splice(old_panel.songs.indexOf(myself), 1);
                        registry.setItem(old_panel_id, old_panel);
                        break;
                    }
                }

                let newpanel = registry.getItem(panel_id);

                newpanel.addSong(myself);

                registry.setItem(panel_id, newpanel);
            }
            
        });

        this.element = null;
    }
    
    sanitize() {
        return {
            title: this.title,
            artist: this.artist,
            genre: this.genre,
            duration: this.duration,
        }
    }

    search(query) {
        //Split by spaces
        const queries = query.split(' '); 

        for (let index = 0; index < queries.length; index++) {
            const element = queries[index];
            
            if (element.indexOf('=') >= 0) {
                const parts = element.split('=');
                if (!parts[0] || !parts[1])
                    continue;

                switch (parts[0].toLowerCase()) {
                    case 'genre':
                        if (!this.genre.toLowerCase().includes(parts[1].toLowerCase())) {
                            return false;
                        }
                        continue;
                    case 'sort':
                        continue;
                    default:
                        break;
                }
            }

            if (!this.title.toLowerCase().includes(element.toLowerCase()) && !this.artist.toLowerCase().includes(element.toLowerCase()))
            {
                return false;   
            }
        }
        
        return true;
    }

    getTemplate() {
        this.element = Common.CloneTemplate("#card-template", {"": {"onmousedown": (e) => this.dragger.StartDrag(e)}, "#title": {"innerText": this.title}, "#artist": {"innerText": this.artist}, "#genre": {"innerText": this.genre}, "#time": {"innerText": Common.ConvertSecondsToString(this.duration)}});
        return this.element;
    }
}