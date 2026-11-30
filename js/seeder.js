class Seeder { //Seeder class that runs a DB import when there is no existing data
    Run(registry) {
        let loadedsongs = [];
        songs.forEach((song) => {
            const songid = registry.addItem(new Song(registry, song));
            loadedsongs.push(songid);
        });

        let panel_a = registry.addItem(new Panel(registry, {songs: loadedsongs, shown: true, title:"Library"}));
        let panel_b = registry.addItem(new Panel(registry, {songs: [], title:"Favorites"}));
        let panel_c = registry.addItem(new Panel(registry, {songs: [], title:"Playlist 2"}));

        let rootnode = registry.addItem(new Node(registry));
        let subnode = registry.addItem(new Node(registry, {children: [panel_b, panel_c], horizontal: false}));
        
        registry.setItem(rootnode, new Node(registry, {children: [panel_a, subnode], horizontal: true}));
        //rootnode will always be 1 for simplicity
        //but the tree like structure the node uses needs the subnode to be created first.
        //so rootnode 1 is updated here to fix add the children.

        registry.save();
    }
}