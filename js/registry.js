class Registry {
    //Keeps all objects in dictionaries.
    //Each object like a song has its own ID.

    //ID:
    //Type:Uniquekey

    //Counters are never saved & rebuilt on load.

    //{
    //  song: {
    //      1: {...},
    //      2: {...},
    //      ...
    //    },
    //  panel: {
    //    1: {...},
    //    ...
    //  },
    //}

    //Object such as playlists don't store the song data just its ID.

    constructor(ondatachanged) {
        this.data = {};
        this.counters = {};
        this.ondatachanged = ondatachanged;
        this.search = "";
    }

    getId(type, internal_id) {
        return String(type) + ":" + String(internal_id);
    }

    load() {
        //1. Load data
        const json = localStorage.getItem("appdata");

        //2. Do we have data
        if (json) {
            const Data = JSON.parse(json);
            //2.Yes Parse some how
            for (const [type, value] of Object.entries(Data)) {
                for (const [internal_id, item] of Object.entries(value)) {
                    const ID = this.getId(type, internal_id);
                    
                    switch (type) {
                        case 'song':
                            this.setItem(ID, new Song(this, item));
                            break;
                        case 'node':
                            this.setItem(ID, new Node(this, item));
                            break;
                        case 'panel':
                            this.setItem(ID, new Panel(this, item));
                            break;
                        default:
                            throw "Unknown type";
                    }
                }
            }

        } else {
            //2.No.1 Load Seeder
            let seeder = new Seeder();
            
            //2.No.2 Run Seeder
            seeder.Run(this);
        }
    }

    save() {
        if (Object.keys(this.data).length == 0) return; //always save something

        //rebuild data to prevent issues.
        let structure = {};
        for (const [type, value] of Object.entries(this.data)) {
            let items = {};
            for (const [internal_id, item] of Object.entries(value)) {
                items[internal_id] = item.sanitize();
            }

            structure[type] = items;
        }

        localStorage.setItem("appdata", JSON.stringify(structure));
    }

    loglayout() {
        Object.values(this.data['node']).forEach(element => {
            console.log(element.sanitize());
        });
        Object.values(this.data['panel']).forEach(element => {
            console.log(element.sanitize());
        });
    }

    //Adds an item and returns the Unique ID
    addItem(item) {
        let type = "unknown";
        
        switch (item.constructor) {
            case Song:
                type = "song";
                break;
            case Panel:
                type = "panel";
                break;
            case Node:
                type = "node";
                break;
            default:
                throw "Invalid type";
        }

        if (!this.data[type]) {
            this.data[type] = {};
            this.counters[type] = 1;
        }
        const internal_id = this.counters[type];

        const ID = this.getId(type, internal_id);

        this.setItem(ID, item);

        this.ondatachanged();

        return ID;
    }

    getCount(type) {
        return this.counters[type] - 1; //It starts at one.
    }

    setItem(id, item) {
        const type = id.split(':')[0];
        const key = Number(id.split(':')[1]);

        if (!this.data[type]) {
            this.data[type] = {};
            this.counters[type] = 1;
        }

        if (this.counters[type] <= key)
            this.counters[type] = key + 1;

        this.data[type][key] = item;

        this.ondatachanged();
    }

    getItem(id) {
        const type = id.split(':')[0];
        const key = id.split(':')[1];

        return this.data[type][key];
    }

    //Removes that item
    removeItem(id) {
        const type = id.split(':')[0];
        const key = id.split(':')[1];

        delete this.data[type][key];
        this.ondatachanged();
    }

    getMe(type, me) {
        return type + ":" + Object.keys(this.data[type]).find(key => this.data[type][key] === me);
    }

    findItem(X, Y, targettype) {
        return this.getItem('node:1').findItem(this, X, Y, targettype);
    }
}