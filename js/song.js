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
            this.duration = data.duration
        }

        this.dragger = new Draggable("#card-template", (e) => {}, (e) => {});
    }
    
    getTemplate() {
        return Common.CloneTemplate("#card-template", {"": {"onmousedown": (e) => this.dragger.StartDrag(e)}, "#title": {"innerText": this.title}, "#artist": {"innerText": this.artist}, "#genre": {"innerText": this.genre}, "#time": {"innerText": Common.ConvertSecondsToString(this.duration)}});
    }
}